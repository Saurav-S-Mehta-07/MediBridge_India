import crypto from 'node:crypto'
import { Router } from 'express'
import multer from 'multer'
import { authenticate } from '../middleware/authenticate.js'
import { ROLES } from '../constants/roles.js'
import { authorize } from '../middleware/authorize.js'
import MedicalDocument from '../models/MedicalDocument.js'
import { AppError } from '../utils/AppError.js'
import { successResponse } from '../views/response.view.js'
import { writeAuditEvent } from '../services/audit.service.js'
import { paginationMeta } from '../utils/pagination.js'
import { processDocumentForPatient } from '../services/document.service.js'
import { z } from 'zod'
import { validate } from '../middleware/validate.js'
import { getPrivateFile, putPrivateFile } from '../services/storage.service.js'

const router = Router()
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'].includes(file.mimetype)) return cb(new AppError(400, 'Only PDF, DOCX, JPEG or PNG files are accepted', 'FILE_TYPE_UNSUPPORTED'))
    cb(null, true)
  },
})

router.use(authenticate)

router.post('/', authorize(ROLES.PATIENT), upload.single('document'), async (req, res) => {
  if (!req.file) throw new AppError(400, 'A document file is required', 'FILE_REQUIRED')
  const safeName = req.file.originalname.replace(/[^a-zA-Z0-9_.-]/g, '_')
  const storageKey = `${req.user._id}/${crypto.randomUUID()}-${safeName}`
  await putPrivateFile(storageKey, req.file.buffer, req.file.mimetype)
  const document = await MedicalDocument.create({
    owner: req.user._id,
    enquiry: req.body.enquiryId || null,
    originalName: req.file.originalname,
    mediaType: req.file.mimetype,
    byteSize: req.file.size,
    sha256: crypto.createHash('sha256').update(req.file.buffer).digest('hex'),
    storageKey,
  })
  await writeAuditEvent(req, { action: 'MEDICAL_DOCUMENT_UPLOADED', resourceType: 'MedicalDocument', resourceId: document._id })
  res.status(201).json(successResponse({
    id: String(document._id), originalName: document.originalName, mediaType: document.mediaType,
    byteSize: document.byteSize, createdAt: document.createdAt,
  }))
})

router.get('/', authorize(ROLES.PATIENT), async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20))
  const filter = { owner: req.user._id }
  const [records, total] = await Promise.all([
    MedicalDocument.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    MedicalDocument.countDocuments(filter),
  ])
  res.json(successResponse(records.map((document) => ({
    id: String(document._id), originalName: document.originalName, mediaType: document.mediaType,
    byteSize: document.byteSize, createdAt: document.createdAt,
    processingStatus: document.processingStatus,
    documentTitle: document.documentTitle,
    documentType: document.documentType,
    documentDate: document.documentDate,
    issuingOrganization: document.issuingOrganization,
    administrativeSummary: document.administrativeSummary,
  })), paginationMeta(page, limit, total)))
})

router.post('/:documentId/process', authorize(ROLES.PATIENT), async (req, res) => {
  const document = await processDocumentForPatient(req.params.documentId, req.user._id)
  await writeAuditEvent(req, { action: 'MEDICAL_DOCUMENT_PROCESSED', resourceType: 'MedicalDocument', resourceId: document._id })
  res.json(successResponse({
    id: String(document._id),
    processingStatus: document.processingStatus,
    documentTitle: document.documentTitle,
    documentType: document.documentType,
    documentDate: document.documentDate,
    issuingOrganization: document.issuingOrganization,
    administrativeSummary: document.administrativeSummary,
  }))
})

router.patch('/:documentId/review', authorize(ROLES.PATIENT), validate({ body: z.object({
  documentTitle: z.string().trim().max(240).optional(),
  documentType: z.string().trim().max(120).optional(),
  documentDate: z.coerce.date().nullable().optional(),
  issuingOrganization: z.string().trim().max(240).optional(),
}).strict() }), async (req, res) => {
  const document = await MedicalDocument.findOneAndUpdate(
    { _id: req.params.documentId, owner: req.user._id },
    { $set: { ...req.body, processingStatus: 'COMPLETED', patientReviewedAt: new Date() } },
    { new: true, runValidators: true },
  )
  if (!document) throw new AppError(404, 'Document not found', 'DOCUMENT_NOT_FOUND')
  await writeAuditEvent(req, { action: 'MEDICAL_DOCUMENT_REVIEWED', resourceType: 'MedicalDocument', resourceId: document._id })
  res.json(successResponse({ id:String(document._id), processingStatus:document.processingStatus, documentTitle:document.documentTitle, documentType:document.documentType, documentDate:document.documentDate, issuingOrganization:document.issuingOrganization, administrativeSummary:document.administrativeSummary }))
})

router.patch('/:documentId/share', authorize(ROLES.PATIENT), validate({ body: z.object({
  hospitalIds: z.array(z.string().regex(/^[a-f\d]{24}$/i)).max(20),
}).strict() }), async (req, res) => {
  const document = await MedicalDocument.findOneAndUpdate(
    { _id: req.params.documentId, owner: req.user._id },
    { $set: { consentedHospitals: req.body.hospitalIds, consentedAt: req.body.hospitalIds.length ? new Date() : null, revokedAt: req.body.hospitalIds.length ? null : new Date() } },
    { new: true, runValidators: true },
  )
  if (!document) throw new AppError(404, 'Document not found', 'DOCUMENT_NOT_FOUND')
  await writeAuditEvent(req, { action: 'MEDICAL_DOCUMENT_SHARING_UPDATED', resourceType: 'MedicalDocument', resourceId: document._id })
  res.json(successResponse({ id:String(document._id), sharedHospitalCount:document.consentedHospitals.length }))
})

router.get('/:documentId/download', async (req, res) => {
  const document = await MedicalDocument.findById(req.params.documentId).select('+storageKey')
  if (!document) throw new AppError(404, 'Document not found', 'DOCUMENT_NOT_FOUND')
  let permitted = String(document.owner) === String(req.user._id)
  if (req.user.role === ROLES.HOSPITAL && !document.revokedAt) {
    permitted = document.consentedHospitals.some((hospital) => String(hospital) === String(req.user.hospitalId))
  }
  if (req.user.role === ROLES.ADMIN) permitted = true
  if (!permitted) throw new AppError(403, 'You are not authorized to access this document', 'DOCUMENT_FORBIDDEN')
  await writeAuditEvent(req, { action: 'MEDICAL_DOCUMENT_DOWNLOADED', resourceType: 'MedicalDocument', resourceId: document._id })
  res.setHeader('Content-Type', document.mediaType)
  res.setHeader('Content-Disposition', `attachment; filename="${document.originalName.replace(/["\\r\\n]/g, '_')}"`)
  res.send(await getPrivateFile(document.storageKey))
})

export default router
