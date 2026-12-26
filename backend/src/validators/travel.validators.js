import { z } from 'zod'
import { TRAVEL_TYPES } from '../constants/workflow.js'

const objectId = z.string().regex(/^[a-f\d]{24}$/i)

export const createTravelBody = z.object({
  enquiryId: objectId.optional(),
  type: z.enum(Object.values(TRAVEL_TYPES)),
  destinationCity: z.string().trim().max(100).optional(),
  requestedPeriod: z.string().trim().max(80).optional(),
  language: z.string().trim().max(40).optional(),
  coordinationNotes: z.string().trim().max(1000).optional(),
}).strict()

export const travelIdParams = z.object({ travelRequestId: objectId })
export const travelListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})
export const updateTravelStatusBody = z.object({ status: z.enum(['IN_REVIEW', 'INFORMATION_PROVIDED', 'CLOSED']) }).strict()
