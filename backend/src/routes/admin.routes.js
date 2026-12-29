import { Router } from 'express'
import { ROLES } from '../constants/roles.js'
import * as enquiryController from '../controllers/enquiry.controller.js'
import { list as listQuotations } from '../controllers/quotation.controller.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { validate } from '../middleware/validate.js'
import { enquiryIdParams, enquiryListQuery, assignHospitalBody } from '../validators/enquiry.validators.js'
import { quotationListQuery } from '../validators/quotation.validators.js'
import { listAdmin as listTravel, updateStatus as updateTravelStatus } from '../controllers/travel.controller.js'
import { travelIdParams, travelListQuery, updateTravelStatusBody } from '../validators/travel.validators.js'
import Hospital from '../models/Hospital.js'
import Doctor from '../models/Doctor.js'
import Treatment from '../models/Treatment.js'
import AuditLog from '../models/AuditLog.js'
import Appointment from '../models/Appointment.js'
import Quotation from '../models/Quotation.js'
import TravelRequest from '../models/TravelRequest.js'
import User from '../models/User.js'
import TreatmentEnquiry from '../models/TreatmentEnquiry.js'
import { successResponse, publicHospital, publicDoctor } from '../views/response.view.js'
import { paginationMeta } from '../utils/pagination.js'
import { AppError } from '../utils/AppError.js'
import { writeAuditEvent } from '../services/audit.service.js'

const router = Router()
router.use(authenticate, authorize(ROLES.ADMIN))
router.get('/enquiries', validate({ query: enquiryListQuery }), enquiryController.listAdmin)
router.get('/quotations', validate({ query: quotationListQuery }), listQuotations)
router.post('/enquiries/:enquiryId/review', validate({ params: enquiryIdParams }), enquiryController.startReview)
router.post('/enquiries/:enquiryId/assign', validate({ params: enquiryIdParams, body: assignHospitalBody }), enquiryController.assign)
router.get('/travel', validate({ query: travelListQuery }), listTravel)
router.patch('/travel/:travelRequestId/status', validate({ params: travelIdParams, body: updateTravelStatusBody }), updateTravelStatus)

router.get('/analytics', async (req, res) => {
  const [users, patients, hospitals, doctors, treatments, enquiries, quotations, appointments, travelRequests, auditLogs] = await Promise.all([
    User.countDocuments(), User.countDocuments({ role: ROLES.PATIENT }), Hospital.countDocuments(),
    Doctor.countDocuments(), Treatment.countDocuments(), TreatmentEnquiry.countDocuments(),
    Quotation.countDocuments(), Appointment.countDocuments(), TravelRequest.countDocuments(), AuditLog.countDocuments(),
  ])
  res.json(successResponse({ users, patients, hospitals, doctors, treatments, enquiries, quotations, appointments, travelRequests, auditLogs }))
})

router.get('/hospitals', async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20))
  const [records, total] = await Promise.all([
    Hospital.find({}).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Hospital.countDocuments(),
  ])
  res.json(successResponse(records.map(publicHospital), paginationMeta(page, limit, total)))
})

router.patch('/hospitals/:hospitalId/review', async (req, res) => {
  if (!['PENDING', 'APPROVED', 'REJECTED'].includes(req.body.reviewStatus)) throw new AppError(400, 'Invalid hospital review status', 'VALIDATION_ERROR')
  const hospital = await Hospital.findByIdAndUpdate(req.params.hospitalId, { $set: { reviewStatus: req.body.reviewStatus, isPublished: req.body.reviewStatus === 'APPROVED' } }, { new: true, runValidators: true })
  if (!hospital) throw new AppError(404, 'Hospital not found', 'HOSPITAL_NOT_FOUND')
  await writeAuditEvent(req, { action: 'HOSPITAL_REVIEW_UPDATED', resourceType: 'Hospital', resourceId: hospital._id })
  res.json(successResponse(publicHospital(hospital)))
})

router.get('/doctors', async (req, res) => {
  const records = await Doctor.find({}).populate('hospital', 'name city isDemo').sort({ createdAt: -1 }).limit(100)
  res.json(successResponse(records.map(publicDoctor)))
})

router.patch('/doctors/:doctorId/review', async (req, res) => {
  if (!['PENDING', 'APPROVED', 'REJECTED'].includes(req.body.reviewStatus)) throw new AppError(400, 'Invalid doctor review status', 'VALIDATION_ERROR')
  const doctor = await Doctor.findByIdAndUpdate(req.params.doctorId, { $set: { reviewStatus: req.body.reviewStatus, isPublished: req.body.reviewStatus === 'APPROVED' } }, { new: true, runValidators: true })
  if (!doctor) throw new AppError(404, 'Doctor not found', 'DOCTOR_NOT_FOUND')
  await writeAuditEvent(req, { action: 'DOCTOR_REVIEW_UPDATED', resourceType: 'Doctor', resourceId: doctor._id })
  res.json(successResponse(publicDoctor(doctor)))
})

router.get('/treatments', async (req, res) => {
  const records = await Treatment.find({}).sort({ name: 1 }).limit(200)
  res.json(successResponse(records.map((record) => ({ id:String(record._id), name:record.name, slug:record.slug, specialty:record.specialty, isActive:record.isActive, isDemo:record.isDemo }))))
})

router.patch('/treatments/:treatmentId/status', async (req, res) => {
  if (typeof req.body.isActive !== 'boolean') throw new AppError(400, 'isActive must be boolean', 'VALIDATION_ERROR')
  const record = await Treatment.findByIdAndUpdate(req.params.treatmentId, { $set: { isActive: req.body.isActive } }, { new: true, runValidators: true })
  if (!record) throw new AppError(404, 'Treatment not found', 'TREATMENT_NOT_FOUND')
  await writeAuditEvent(req, { action: 'TREATMENT_STATUS_UPDATED', resourceType: 'Treatment', resourceId: record._id })
  res.json(successResponse({ id:String(record._id), name:record.name, isActive:record.isActive }))
})

router.get('/audit', async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20))
  const [records, total] = await Promise.all([
    AuditLog.find({}).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    AuditLog.countDocuments(),
  ])
  res.json(successResponse(records.map((record) => ({
    id:String(record._id), action:record.action, resourceType:record.resourceType,
    resourceId:record.resourceId ? String(record.resourceId) : null,
    actorRole:record.actorRole, createdAt:record.createdAt,
  })), paginationMeta(page, limit, total)))
})

export default router
