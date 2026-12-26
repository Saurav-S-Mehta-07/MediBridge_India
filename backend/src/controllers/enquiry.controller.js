import { ROLES } from '../constants/roles.js'
import { writeAuditEvent } from '../services/audit.service.js'
import { createNotification } from '../services/notification.service.js'
import {
  assignHospital,
  createPatientEnquiry,
  getAdminEnquiry,
  getAssignedEnquiry,
  getPatientEnquiry,
  listAdminEnquiries,
  listAssignedEnquiries,
  listPatientEnquiries,
  markEnquiryReviewing,
  withdrawPatientEnquiry,
} from '../services/enquiry.service.js'
import { successResponse, patientEnquiry, hospitalEnquiry } from '../views/response.view.js'

export async function create(req, res) {
  const enquiry = await createPatientEnquiry(req.user, req.body)
  await Promise.all([
    writeAuditEvent(req, { action: 'ENQUIRY_CREATED', resourceType: 'TreatmentEnquiry', resourceId: enquiry._id }),
    createNotification({
      recipient: req.user._id,
      type: 'ENQUIRY_SUBMITTED',
      title: 'Your enquiry was received',
      message: `Enquiry ${enquiry.reference} is ready for review.`,
      resourceType: 'TreatmentEnquiry',
      resourceId: enquiry._id,
    }),
  ])
  res.status(201).json(successResponse(patientEnquiry(enquiry)))
}

export async function listMine(req, res) {
  const { records, meta } = await listPatientEnquiries(req.user._id, req.validatedQuery)
  res.json(successResponse(records.map(patientEnquiry), meta))
}

export async function listAssigned(req, res) {
  const { records, meta } = await listAssignedEnquiries(req.user, req.validatedQuery)
  res.json(successResponse(records.map((record) => hospitalEnquiry(record, null)), meta))
}

export async function detail(req, res) {
  if (req.user.role === ROLES.PATIENT) {
    const record = await getPatientEnquiry(req.user._id, req.params.enquiryId)
    return res.json(successResponse(patientEnquiry(record)))
  }
  if (req.user.role === ROLES.HOSPITAL) {
    const { enquiry, patient } = await getAssignedEnquiry(req.user, req.params.enquiryId)
    return res.json(successResponse(hospitalEnquiry(enquiry, patient)))
  }
  const record = await getAdminEnquiry(req.params.enquiryId)
  res.json(successResponse(patientEnquiry(record)))
}

export async function withdraw(req, res) {
  const enquiry = await withdrawPatientEnquiry(req.user._id, req.params.enquiryId)
  await writeAuditEvent(req, { action: 'ENQUIRY_WITHDRAWN', resourceType: 'TreatmentEnquiry', resourceId: enquiry._id })
  res.json(successResponse(patientEnquiry(enquiry)))
}

export async function listAdmin(req, res) {
  const { records, meta } = await listAdminEnquiries(req.validatedQuery)
  res.json(successResponse(records.map(patientEnquiry), meta))
}

export async function assign(req, res) {
  const enquiry = await assignHospital(req.params.enquiryId, req.body.hospitalId, req.user)
  await writeAuditEvent(req, { action: 'HOSPITAL_ASSIGNED', resourceType: 'TreatmentEnquiry', resourceId: enquiry._id })
  res.json(successResponse(patientEnquiry(enquiry)))
}

export async function startReview(req, res) {
  const enquiry = await markEnquiryReviewing(req.params.enquiryId)
  await writeAuditEvent(req, { action: 'ENQUIRY_REVIEW_STARTED', resourceType: 'TreatmentEnquiry', resourceId: enquiry._id })
  res.json(successResponse(patientEnquiry(enquiry)))
}
