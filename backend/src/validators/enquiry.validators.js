import { z } from 'zod'
import { ENQUIRY_STATUSES } from '../constants/workflow.js'
import { SPECIALTIES } from '../constants/specialties.js'

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'A valid record ID is required')
const budget = z.object({
  currency: z.string().trim().length(3).transform((value) => value.toUpperCase()).default('USD'),
  minimum: z.number().finite().min(0).optional(),
  maximum: z.number().finite().min(0).optional(),
}).strict().optional()

export const createEnquiryBody = z.object({
  treatment: objectId.optional(),
  specialty: z.enum(SPECIALTIES),
  preferredCity: z.string().trim().max(100).optional(),
  preferredHospital: objectId.optional(),
  requirements: z.string().trim().max(3000).optional(),
  expectedTravelPeriod: z.string().trim().max(80).optional(),
  budget,
  preferredLanguage: z.string().trim().min(2).max(40).default('English'),
  consent: z.object({
    shareContactWithAssignedHospitals: z.boolean().default(false),
    shareDocumentsWithAssignedHospitals: z.boolean().default(false),
  }).strict().default({}),
}).strict()

export const assignHospitalBody = z.object({ hospitalId: objectId }).strict()
export const enquiryIdParams = z.object({ enquiryId: objectId })
export const enquiryListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  status: z.enum(Object.values(ENQUIRY_STATUSES)).optional(),
})
export const withdrawEnquiryBody = z.object({ reason: z.string().trim().max(400).optional() }).strict()
