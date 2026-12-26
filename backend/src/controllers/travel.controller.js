import { writeAuditEvent } from '../services/audit.service.js'
import { createNotification } from '../services/notification.service.js'
import { cancelPatientTravelRequest, createPatientTravelRequest, listAdminTravelRequests, listPatientTravelRequests, updateTravelRequestStatus } from '../services/travel.service.js'
import { successResponse } from '../views/response.view.js'

function publicTravelRequest(request) {
  return {
    id: String(request._id),
    enquiry: request.enquiry ? String(request.enquiry) : null,
    type: request.type,
    destinationCity: request.destinationCity,
    requestedPeriod: request.requestedPeriod,
    language: request.language,
    coordinationNotes: request.coordinationNotes,
    status: request.status,
    isBookingConfirmed: request.isBookingConfirmed,
    isDemo: request.isDemo,
    createdAt: request.createdAt,
    updatedAt: request.updatedAt,
  }
}

export async function create(req, res) {
  const request = await createPatientTravelRequest(req.user._id, req.body)
  await Promise.all([
    writeAuditEvent(req, { action: 'TRAVEL_REQUEST_CREATED', resourceType: 'TravelRequest', resourceId: request._id }),
    createNotification({
      recipient: req.user._id,
      type: 'TRAVEL_REQUEST_RECEIVED',
      title: 'Your travel coordination request was received',
      message: 'A coordination request is ready for review. No booking has been made.',
      resourceType: 'TravelRequest',
      resourceId: request._id,
    }),
  ])
  res.status(201).json(successResponse(publicTravelRequest(request)))
}

export async function listMine(req, res) {
  const { records, meta } = await listPatientTravelRequests(req.user._id, req.validatedQuery)
  res.json(successResponse(records.map(publicTravelRequest), meta))
}

export async function listAdmin(req, res) {
  const { records, meta } = await listAdminTravelRequests(req.validatedQuery)
  res.json(successResponse(records.map(publicTravelRequest), meta))
}

export async function cancel(req, res) {
  const request = await cancelPatientTravelRequest(req.user._id, req.params.travelRequestId)
  await writeAuditEvent(req, { action: 'TRAVEL_REQUEST_CANCELLED', resourceType: 'TravelRequest', resourceId: request._id })
  res.json(successResponse(publicTravelRequest(request)))
}

export async function updateStatus(req, res) {
  const request = await updateTravelRequestStatus(req.params.travelRequestId, req.body.status)
  await writeAuditEvent(req, { action: 'TRAVEL_REQUEST_STATUS_UPDATED', resourceType: 'TravelRequest', resourceId: request._id })
  res.json(successResponse(publicTravelRequest(request)))
}
