import { Router } from 'express'
import { z } from 'zod'
import { env } from '../config/env.js'
import { authenticate } from '../middleware/authenticate.js'
import { validate } from '../middleware/validate.js'
import { AppError } from '../utils/AppError.js'
import { successResponse } from '../views/response.view.js'
import { generateAiText } from '../services/ai/ai.service.js'
import { buildChatPrompt } from '../services/ai/prompt.service.js'
import { parseHospitalSearchPreferences } from '../services/ai/response.validator.js'
import { safetyEnvelope, validateUserPrompt } from '../services/ai/safety.service.js'
import TreatmentEnquiry from '../models/TreatmentEnquiry.js'
import Quotation from '../models/Quotation.js'
import Appointment from '../models/Appointment.js'
import TravelRequest from '../models/TravelRequest.js'
import MedicalDocument from '../models/MedicalDocument.js'
import Hospital from '../models/Hospital.js'
import { ROLES } from '../constants/roles.js'
import { REVIEW_STATUSES } from '../constants/workflow.js'
import { rateLimit } from 'express-rate-limit'

const router = Router()
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: env.AI_RATE_LIMIT_PER_MINUTE,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) => next(new AppError(429, 'AI requests are temporarily limited', 'AI_RATE_LIMITED')),
})
router.use(aiLimiter)
router.post('/chat', authenticate, validate({ body: z.object({ message: z.string().trim().min(1).max(2000), language: z.enum(['English', 'Hindi', 'Arabic', 'French', 'Spanish']).default('English') }).strict() }), async (req, res) => {
  if (req.user.role !== ROLES.PATIENT) throw new AppError(403, 'AI assistance is currently available to patient accounts', 'AI_PATIENT_REQUIRED')
  const message = validateUserPrompt(req.body.message)
  const [enquiries, quotations, appointments, travel, documents] = await Promise.all([
    TreatmentEnquiry.find({ patient: req.user._id }).sort({ createdAt: -1 }).limit(20).select('reference specialty status preferredCity budget createdAt'),
    Quotation.find({ enquiry: { $in: await TreatmentEnquiry.distinct('_id', { patient: req.user._id }) }, status: 'SUBMITTED' }).sort({ submittedAt: -1 }).limit(20).select('currency totalEstimatedAmount validity status type hospital'),
    Appointment.find({ patient: req.user._id }).sort({ scheduledAt: 1 }).limit(20).select('scheduledAt timezone status hospital'),
    TravelRequest.find({ patient: req.user._id }).sort({ createdAt: -1 }).limit(20).select('type destinationCity requestedPeriod status'),
    MedicalDocument.find({ owner: req.user._id }).sort({ createdAt: -1 }).limit(20).select('originalName processingStatus documentType administrativeSummary'),
  ])
  const context = {
    enquiries: enquiries.map((item) => item.toObject()),
    quotations: quotations.map((item) => item.toObject()),
    appointments: appointments.map((item) => item.toObject()),
    travelRequests: travel.map((item) => item.toObject()),
    documents: documents.map((item) => item.toObject()),
  }
  try {
    const result = await generateAiText(buildChatPrompt({ message, language: req.body.language || 'English', context }))
    res.json(successResponse({ reply: safetyEnvelope(result.text, message), provider: result.provider, usage: result.usage }))
  } catch (error) {
    throw new AppError(error.status || 503, error.message, error.code || 'AI_UNAVAILABLE')
  }
})

router.post('/journey', authenticate, async (req, res) => {
  if (req.user.role !== ROLES.PATIENT) throw new AppError(403, 'Journey assistance is available to patient accounts', 'AI_PATIENT_REQUIRED')
  const [enquiries, quotations, appointments, travel, documents] = await Promise.all([
    TreatmentEnquiry.find({ patient: req.user._id }).sort({ createdAt: -1 }).limit(10),
    Quotation.find({ enquiry: { $in: await TreatmentEnquiry.distinct('_id', { patient: req.user._id }) }, status: 'SUBMITTED' }).limit(10),
    Appointment.find({ patient: req.user._id }).sort({ scheduledAt: 1 }).limit(10),
    TravelRequest.find({ patient: req.user._id }).sort({ createdAt: -1 }).limit(10),
    MedicalDocument.find({ owner: req.user._id }).sort({ createdAt: -1 }).limit(10),
  ])
  const summary = {
    activeEnquiries: enquiries.filter((item) => !['CLOSED', 'WITHDRAWN'].includes(item.status)).length,
    submittedQuotations: quotations.length,
    upcomingAppointments: appointments.filter((item) => new Date(item.scheduledAt) > new Date() && item.status !== 'CANCELLED').length,
    travelRequests: travel.map((item) => ({ type: item.type, status: item.status })),
    pendingDocuments: documents.filter((item) => ['PENDING', 'PROCESSING', 'REVIEW_REQUIRED'].includes(item.processingStatus)).length,
  }
  res.json(successResponse({ summary, safety: 'Administrative coordination summary only.' }))
})

router.post('/hospital-search', authenticate, validate({ body: z.object({ message: z.string().trim().min(3).max(1000), language: z.enum(['English', 'Hindi', 'Arabic', 'French', 'Spanish']).default('English') }).strict() }), async (req, res) => {
  const message = validateUserPrompt(req.body.message)
  const prompt = `Parse this hospital discovery request into JSON with city, specialties array, and budgetCurrency/budgetMaximum if clearly stated: "${message}". Do not invent values.`
  const parsed = await generateAiText(buildChatPrompt({ message: prompt, language: 'English', context: { source: 'hospital_directory' } }))
  const preferences = parseHospitalSearchPreferences(parsed.text)
  const filter = { isPublished: true, reviewStatus: REVIEW_STATUSES.APPROVED }
  if (preferences.city) filter.city = new RegExp(preferences.city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
  if (Array.isArray(preferences.specialties) && preferences.specialties.length) filter.specialties = { $in: preferences.specialties }
  const hospitals = await Hospital.find(filter).sort({ name: 1 }).limit(20)
  res.json(successResponse({
    hospitals: hospitals.map((item) => ({ id:String(item._id), name:item.name, slug:item.slug, city:item.city, state:item.state, specialties:item.specialties, isDemo:item.isDemo, accreditations:item.accreditations.filter((entry) => entry.status === 'APPROVED').map((entry) => entry.name) })),
    matchCriteria: { city: preferences.city || null, specialties: preferences.specialties || [], budgetRequested: preferences.budgetMaximum ? `${preferences.budgetCurrency || ''} ${preferences.budgetMaximum}` : null },
    disclaimer: 'Matches use published directory information only. This is not a clinical suitability or accreditation recommendation.',
  }))
})

router.post('/quotation-explanation', authenticate, validate({ body: z.object({
  quotationIds: z.array(z.string().regex(/^[a-f\d]{24}$/i)).min(1).max(5),
  message: z.string().trim().min(1).max(2000).default('Explain these quotations and highlight differences.'),
  language: z.enum(['English', 'Hindi', 'Arabic', 'French', 'Spanish']).default('English'),
}).strict() }), async (req, res) => {
  if (req.user.role !== ROLES.PATIENT) throw new AppError(403, 'Quotation explanations are available to patient accounts', 'AI_PATIENT_REQUIRED')
  const patientEnquiries = await TreatmentEnquiry.distinct('_id', { patient: req.user._id })
  const quotations = await Quotation.find({
    _id: { $in: req.body.quotationIds },
    enquiry: { $in: patientEnquiries },
  }).select('hospital enquiry currency costBreakdown totalEstimatedAmount includedServices excludedServices validity notes type status submittedAt')
  if (!quotations.length) throw new AppError(404, 'No authorized quotations found', 'QUOTATION_NOT_FOUND')
  const context = quotations.map((item) => item.toObject())
  const prompt = buildChatPrompt({
    message: `${req.body.message}\nExplain only the supplied quotation fields. Do not invent missing fields or assign clinical superiority.`,
    language: req.body.language,
    context: { quotations: context },
  })
  try {
    const result = await generateAiText(prompt)
    res.json(successResponse({ reply: safetyEnvelope(result.text, req.body.message), quotations: context, provider: result.provider, usage: result.usage }))
  } catch (error) {
    throw new AppError(error.status || 503, error.message, error.code || 'AI_UNAVAILABLE')
  }
})

export default router
