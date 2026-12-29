import { ENQUIRY_STATUSES, REVIEW_STATUSES } from '../constants/workflow.js'
import { ROLES } from '../constants/roles.js'
import Hospital from '../models/Hospital.js'
import Notification from '../models/Notification.js'
import Treatment from '../models/Treatment.js'
import TreatmentEnquiry from '../models/TreatmentEnquiry.js'
import User from '../models/User.js'
import { AppError } from '../utils/AppError.js'
import { paginationMeta } from '../utils/pagination.js'

export async function createPatientEnquiry(patient, input) {
  if (input.treatment) {
    const treatment = await Treatment.findOne({ _id: input.treatment, isActive: true })
    if (!treatment || treatment.specialty !== input.specialty) {
      throw new AppError(400, 'Treatment does not match the selected specialty', 'TREATMENT_MISMATCH')
    }
  }
  if (input.preferredHospital) {
    const hospital = await Hospital.findOne({
      _id: input.preferredHospital,
      isPublished: true,
      reviewStatus: REVIEW_STATUSES.APPROVED,
    })
    if (!hospital) throw new AppError(400, 'Preferred hospital is not available in the directory', 'HOSPITAL_UNAVAILABLE')
  }

  const consented = input.consent.shareContactWithAssignedHospitals || input.consent.shareDocumentsWithAssignedHospitals
  return TreatmentEnquiry.create({
    ...input,
    patient: patient._id,
    consent: { ...input.consent, consentedAt: consented ? new Date() : null },
    status: ENQUIRY_STATUSES.SUBMITTED,
  })
}

export async function listPatientEnquiries(patientId, { page, limit, status }) {
  const filter = { patient: patientId, ...(status ? { status } : {}) }
  const [records, total] = await Promise.all([
    TreatmentEnquiry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    TreatmentEnquiry.countDocuments(filter),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function getPatientEnquiry(patientId, enquiryId) {
  const enquiry = await TreatmentEnquiry.findOne({ _id: enquiryId, patient: patientId })
  if (!enquiry) throw new AppError(404, 'Enquiry not found', 'ENQUIRY_NOT_FOUND')
  return enquiry
}

export async function listAssignedEnquiries(user, { page, limit, status }) {
  const hospital = await getAuthorizedHospital(user)
  const filter = { 'assignments.hospital': hospital._id, ...(status ? { status } : {}) }
  const [records, total] = await Promise.all([
    TreatmentEnquiry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    TreatmentEnquiry.countDocuments(filter),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function getAssignedEnquiry(user, enquiryId) {
  const hospital = await getAuthorizedHospital(user)
  const enquiry = await TreatmentEnquiry.findOne({ _id: enquiryId, 'assignments.hospital': hospital._id })
  if (!enquiry) throw new AppError(404, 'Assigned enquiry not found', 'ENQUIRY_NOT_FOUND')
  const patient = enquiry.consent.shareContactWithAssignedHospitals
    ? await User.findById(enquiry.patient).select('name email')
    : null
  return { enquiry, patient }
}

export async function assignHospital(enquiryId, hospitalId, admin) {
  const hospital = await Hospital.findOne({
    _id: hospitalId,
    owner: { $ne: null },
    isPublished: true,
    reviewStatus: REVIEW_STATUSES.APPROVED,
  })
  if (!hospital) throw new AppError(404, 'Approved hospital not found', 'HOSPITAL_NOT_FOUND')

  const enquiry = await TreatmentEnquiry.findOneAndUpdate(
    {
      _id: enquiryId,
      status: { $in: [ENQUIRY_STATUSES.SUBMITTED, ENQUIRY_STATUSES.REVIEWING, ENQUIRY_STATUSES.ASSIGNED] },
      'assignments.hospital': { $ne: hospital._id },
    },
    {
      $push: { assignments: { hospital: hospital._id, assignedBy: admin._id, assignedAt: new Date() } },
      $set: { status: ENQUIRY_STATUSES.ASSIGNED },
    },
    { new: true, runValidators: true },
  )
  if (!enquiry) throw new AppError(409, 'Enquiry is not assignable or this hospital is already assigned', 'ASSIGNMENT_CONFLICT')

  await Promise.all([
    Notification.create({
      recipient: enquiry.patient,
      type: 'HOSPITAL_ASSIGNED',
      title: 'A hospital was assigned to your enquiry',
      message: `Enquiry ${enquiry.reference} has a new assigned provider.`,
      resourceType: 'TreatmentEnquiry',
      resourceId: enquiry._id,
    }),
    Notification.create({
      recipient: hospital.owner,
      type: 'NEW_ASSIGNED_ENQUIRY',
      title: 'A new enquiry was assigned',
      message: 'A patient enquiry is available in your hospital workspace.',
      resourceType: 'TreatmentEnquiry',
      resourceId: enquiry._id,
    }),
  ])
  return enquiry
}

export async function withdrawPatientEnquiry(patientId, enquiryId) {
  const enquiry = await TreatmentEnquiry.findOneAndUpdate(
    {
      _id: enquiryId,
      patient: patientId,
      status: { $in: [ENQUIRY_STATUSES.SUBMITTED, ENQUIRY_STATUSES.REVIEWING] },
    },
    { $set: { status: ENQUIRY_STATUSES.WITHDRAWN } },
    { new: true, runValidators: true },
  )
  if (!enquiry) throw new AppError(409, 'This enquiry cannot be withdrawn', 'ENQUIRY_TRANSITION_INVALID')
  return enquiry
}

export async function listAdminEnquiries({ page, limit, status }) {
  const filter = status ? { status } : {}
  const [records, total] = await Promise.all([
    TreatmentEnquiry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    TreatmentEnquiry.countDocuments(filter),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function getAdminEnquiry(enquiryId) {
  const enquiry = await TreatmentEnquiry.findById(enquiryId)
  if (!enquiry) throw new AppError(404, 'Enquiry not found', 'ENQUIRY_NOT_FOUND')
  return enquiry
}

export async function markEnquiryReviewing(enquiryId) {
  const enquiry = await TreatmentEnquiry.findOneAndUpdate(
    { _id: enquiryId, status: ENQUIRY_STATUSES.SUBMITTED },
    { $set: { status: ENQUIRY_STATUSES.REVIEWING } },
    { new: true, runValidators: true },
  )
  if (!enquiry) throw new AppError(409, 'Enquiry cannot transition to review from its current status', 'ENQUIRY_TRANSITION_INVALID')
  return enquiry
}

export async function getAuthorizedHospital(user) {
  if (user.role !== ROLES.HOSPITAL || !user.hospitalId) throw new AppError(403, 'Hospital account is not linked to a provider', 'HOSPITAL_ACCOUNT_UNLINKED')
  const hospital = await Hospital.findOne({ _id: user.hospitalId, owner: user._id, reviewStatus: REVIEW_STATUSES.APPROVED })
  if (!hospital) throw new AppError(403, 'Hospital access is not approved', 'HOSPITAL_ACCESS_PENDING')
  return hospital
}
