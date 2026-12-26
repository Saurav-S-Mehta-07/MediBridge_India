import mongoose from 'mongoose'
import { ENQUIRY_STATUSES, QUOTATION_STATUSES } from '../constants/workflow.js'
import Notification from '../models/Notification.js'
import Quotation from '../models/Quotation.js'
import TreatmentEnquiry from '../models/TreatmentEnquiry.js'
import { AppError } from '../utils/AppError.js'
import { paginationMeta } from '../utils/pagination.js'
import { getAuthorizedHospital, getPatientEnquiry } from './enquiry.service.js'

export async function submitHospitalQuotation(user, input) {
  const hospital = await getAuthorizedHospital(user)
  const session = await mongoose.startSession()
  let submitted
  try {
    await session.withTransaction(async () => {
      const enquiry = await TreatmentEnquiry.findOne({
        _id: input.enquiryId,
        'assignments.hospital': hospital._id,
        status: { $in: [ENQUIRY_STATUSES.ASSIGNED, ENQUIRY_STATUSES.QUOTATION_RECEIVED] },
      }).session(session)
      if (!enquiry) throw new AppError(404, 'Assigned enquiry not found', 'ENQUIRY_NOT_FOUND')

      const latest = await Quotation.findOne({ enquiry: enquiry._id, hospital: hospital._id })
        .sort({ version: -1 }).select('version').session(session)
      const version = (latest?.version || 0) + 1
      const [quotation] = await Quotation.create([{
        enquiry: enquiry._id,
        hospital: hospital._id,
        submittedBy: user._id,
        status: QUOTATION_STATUSES.SUBMITTED,
        version,
        currency: input.currency,
        costBreakdown: input.costBreakdown,
        includedServices: input.includedServices,
        excludedServices: input.excludedServices,
        validity: input.validity,
        notes: input.notes,
        submittedAt: new Date(),
      }], { session })
      await TreatmentEnquiry.updateOne(
        { _id: enquiry._id, status: { $in: [ENQUIRY_STATUSES.ASSIGNED, ENQUIRY_STATUSES.QUOTATION_RECEIVED] } },
        { $set: { status: ENQUIRY_STATUSES.QUOTATION_RECEIVED } },
        { session },
      )
      await Notification.create([{
        recipient: enquiry.patient,
        type: 'QUOTATION_SUBMITTED',
        title: 'A provider submitted a quotation',
        message: `A quotation for enquiry ${enquiry.reference} is ready to review.`,
        resourceType: 'Quotation',
        resourceId: quotation._id,
      }], { session })
      submitted = quotation
    })
  } catch (error) {
    if (error.code === 11000) throw new AppError(409, 'A quotation version was submitted concurrently; retry the request', 'QUOTATION_VERSION_CONFLICT')
    throw error
  } finally {
    await session.endSession()
  }
  return submitted
}

export async function listPatientQuotations(patientId, enquiryId, { page, limit }) {
  await getPatientEnquiry(patientId, enquiryId)
  const filter = { enquiry: enquiryId, status: QUOTATION_STATUSES.SUBMITTED }
  const [records, total] = await Promise.all([
    Quotation.find(filter).sort({ submittedAt: -1 }).skip((page - 1) * limit).limit(limit),
    Quotation.countDocuments(filter),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function listHospitalQuotations(user, { page, limit }) {
  const hospital = await getAuthorizedHospital(user)
  const filter = { hospital: hospital._id }
  const [records, total] = await Promise.all([
    Quotation.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Quotation.countDocuments(filter),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function listAdminQuotations({ page, limit }) {
  const [records, total] = await Promise.all([
    Quotation.find({}).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Quotation.countDocuments(),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}
