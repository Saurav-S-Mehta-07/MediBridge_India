import { ROLES } from '../constants/roles.js'
import { writeAuditEvent } from '../services/audit.service.js'
import { listAdminQuotations, listHospitalQuotations, listPatientQuotations, submitHospitalQuotation } from '../services/quotation.service.js'
import { AppError } from '../utils/AppError.js'
import { successResponse, publicQuotation } from '../views/response.view.js'

export async function create(req, res) {
  const quotation = await submitHospitalQuotation(req.user, req.body)
  await writeAuditEvent(req, { action: 'QUOTATION_SUBMITTED', resourceType: 'Quotation', resourceId: quotation._id })
  res.status(201).json(successResponse(publicQuotation(quotation)))
}

export async function list(req, res) {
  let result
  if (req.user.role === ROLES.PATIENT) {
    if (!req.validatedQuery.enquiryId) throw new AppError(400, 'enquiryId is required', 'ENQUIRY_ID_REQUIRED')
    result = await listPatientQuotations(req.user._id, req.validatedQuery.enquiryId, req.validatedQuery)
  } else if (req.user.role === ROLES.HOSPITAL) {
    result = await listHospitalQuotations(req.user, req.validatedQuery)
  } else {
    result = await listAdminQuotations(req.validatedQuery)
  }
  res.json(successResponse(result.records.map(publicQuotation), result.meta))
}
