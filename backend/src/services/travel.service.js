import Notification from '../models/Notification.js'
import TravelRequest from '../models/TravelRequest.js'
import { getPatientEnquiry } from './enquiry.service.js'
import { AppError } from '../utils/AppError.js'
import { paginationMeta } from '../utils/pagination.js'

export async function createPatientTravelRequest(patientId, input) {
  if (input.enquiryId) await getPatientEnquiry(patientId, input.enquiryId)
  return TravelRequest.create({ ...input, patient: patientId, isBookingConfirmed: false })
}

export async function listPatientTravelRequests(patientId, { page, limit }) {
  const filter = { patient: patientId }
  const [records, total] = await Promise.all([
    TravelRequest.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    TravelRequest.countDocuments(filter),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function listAdminTravelRequests({ page, limit }) {
  const [records, total] = await Promise.all([
    TravelRequest.find({}).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    TravelRequest.countDocuments(),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function cancelPatientTravelRequest(patientId, requestId) {
  const request = await TravelRequest.findOneAndUpdate(
    { _id: requestId, patient: patientId, status: { $in: ['REQUESTED', 'IN_REVIEW'] } },
    { $set: { status: 'CANCELLED' } },
    { new: true },
  )
  if (!request) throw new AppError(409, 'This travel request cannot be cancelled', 'TRAVEL_TRANSITION_INVALID')
  return request
}

export async function updateTravelRequestStatus(requestId, status) {
  const allowedFrom = status === 'IN_REVIEW' ? ['REQUESTED'] : status === 'INFORMATION_PROVIDED' ? ['IN_REVIEW'] : ['IN_REVIEW', 'INFORMATION_PROVIDED']
  const request = await TravelRequest.findOneAndUpdate(
    { _id: requestId, status: { $in: allowedFrom } },
    { $set: { status } },
    { new: true },
  )
  if (!request) throw new AppError(409, 'Travel request cannot transition to that status', 'TRAVEL_TRANSITION_INVALID')
  await Notification.create({
    recipient: request.patient,
    type: 'TRAVEL_REQUEST_UPDATED',
    title: 'Your travel coordination request was updated',
    message: `Your ${request.type.replaceAll('_', ' ').toLowerCase()} request is now ${status.toLowerCase().replaceAll('_', ' ')}.`,
    resourceType: 'TravelRequest',
    resourceId: request._id,
  })
  return request
}
