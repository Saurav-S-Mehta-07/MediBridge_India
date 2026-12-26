import { Router } from 'express'
import { ROLES } from '../constants/roles.js'
import Appointment from '../models/Appointment.js'
import TreatmentEnquiry from '../models/TreatmentEnquiry.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { validate } from '../middleware/validate.js'
import { createAppointmentBody, appointmentIdParams, appointmentTimeBody, appointmentListQuery } from '../validators/appointment.validators.js'
import { successResponse } from '../views/response.view.js'
import { paginationMeta } from '../utils/pagination.js'
import { AppError } from '../utils/AppError.js'
import { writeAuditEvent } from '../services/audit.service.js'

const router = Router()
router.use(authenticate)

function publicAppointment(record) {
  return {
    id: String(record._id),
    enquiry: String(record.enquiry),
    patient: String(record.patient),
    hospital: String(record.hospital),
    scheduledAt: record.scheduledAt,
    timezone: record.timezone,
    status: record.status,
    coordinationNote: record.coordinationNote,
  }
}

router.get('/', authorize(ROLES.PATIENT, ROLES.HOSPITAL, ROLES.ADMIN), validate({ query: appointmentListQuery }), async (req, res) => {
  const filter = {}
  if (req.user.role === ROLES.PATIENT) filter.patient = req.user._id
  if (req.user.role === ROLES.HOSPITAL) filter.hospital = req.user.hospitalId
  const { page, limit } = req.validatedQuery
  const [records, total] = await Promise.all([
    Appointment.find(filter).sort({ scheduledAt: 1 }).skip((page - 1) * limit).limit(limit),
    Appointment.countDocuments(filter),
  ])
  res.json(successResponse(records.map(publicAppointment), paginationMeta(page, limit, total)))
})

router.post('/', authorize(ROLES.PATIENT), validate({ body: createAppointmentBody }), async (req, res) => {
  const enquiry = await TreatmentEnquiry.findOne({ _id: req.body.enquiryId, patient: req.user._id })
  if (!enquiry) throw new AppError(404, 'Enquiry not found', 'ENQUIRY_NOT_FOUND')
  if (!enquiry.assignments.some((item) => String(item.hospital) === req.body.hospitalId)) {
    throw new AppError(403, 'Hospital is not assigned to this enquiry', 'HOSPITAL_NOT_ASSIGNED')
  }
  const record = await Appointment.create({
    ...req.body,
    enquiry: req.body.enquiryId,
    patient: req.user._id,
    hospital: req.body.hospitalId,
    proposedBy: req.user._id,
  })
  await writeAuditEvent(req, { action: 'APPOINTMENT_REQUESTED', resourceType: 'Appointment', resourceId: record._id })
  res.status(201).json(successResponse(publicAppointment(record)))
})

router.patch('/:appointmentId', authorize(ROLES.HOSPITAL), validate({ params: appointmentIdParams, body: appointmentTimeBody }), async (req, res) => {
  const record = await Appointment.findOneAndUpdate(
    { _id: req.params.appointmentId, hospital: req.user.hospitalId },
    { $set: { scheduledAt: req.body.scheduledAt, timezone: req.body.timezone, coordinationNote: req.body.coordinationNote || '', status: 'PROPOSED', statusUpdatedBy: req.user._id } },
    { new: true, runValidators: true },
  )
  if (!record) throw new AppError(404, 'Appointment not found or not assigned to this hospital', 'APPOINTMENT_NOT_FOUND')
  await writeAuditEvent(req, { action: 'APPOINTMENT_UPDATED', resourceType: 'Appointment', resourceId: record._id })
  res.json(successResponse(publicAppointment(record)))
})

router.patch('/:appointmentId/status', authorize(ROLES.PATIENT), validate({ params: appointmentIdParams }), async (req, res) => {
  const status = req.body.status
  if (!['CONFIRMED', 'RESCHEDULE_REQUESTED', 'CANCELLED'].includes(status)) {
    throw new AppError(400, 'Invalid appointment status', 'VALIDATION_ERROR')
  }
  const filter = { _id: req.params.appointmentId, patient: req.user._id }
  if (status === 'CANCELLED') filter.status = { $in: ['REQUESTED', 'PROPOSED', 'RESCHEDULE_REQUESTED'] }
  if (status === 'CONFIRMED') filter.status = 'PROPOSED'
  if (status === 'RESCHEDULE_REQUESTED') filter.status = { $in: ['CONFIRMED', 'PROPOSED'] }
  const record = await Appointment.findOneAndUpdate(
    filter,
    { $set: { status, statusUpdatedBy: req.user._id } },
    { new: true, runValidators: true },
  )
  if (!record) throw new AppError(409, 'Appointment cannot transition to that status', 'APPOINTMENT_TRANSITION_INVALID')
  await writeAuditEvent(req, { action: 'APPOINTMENT_STATUS_UPDATED', resourceType: 'Appointment', resourceId: record._id })
  res.json(successResponse(publicAppointment(record)))
})

export default router
