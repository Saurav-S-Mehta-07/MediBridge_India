import { z } from 'zod'

const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'A valid record ID is required')
const costAmount = z.number().finite().min(0).max(1000000000000)

export const createQuotationBody = z.object({
  enquiryId: objectId,
  currency: z.string().trim().length(3).transform((value) => value.toUpperCase()),
  costBreakdown: z.object({
    consultationCharges: costAmount,
    professionalCharges: costAmount,
    roomCharges: costAmount,
    procedureCharges: costAmount,
    medicationEstimate: costAmount,
    diagnostics: costAmount,
    otherCharges: costAmount,
    travelAccommodationEstimate: costAmount,
  }).strict(),
  includedServices: z.array(z.string().trim().min(1).max(150)).max(50).default([]),
  excludedServices: z.array(z.string().trim().min(1).max(150)).max(50).default([]),
  validity: z.coerce.date().refine((value) => value.getTime() > Date.now(), 'Quotation validity must be in the future'),
  notes: z.string().trim().max(3000).optional(),
}).strict()

export const quotationIdParams = z.object({ quotationId: objectId })
export const quotationListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  enquiryId: objectId.optional(),
})
