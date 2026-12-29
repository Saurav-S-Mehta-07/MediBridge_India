import { z } from 'zod'

const objectId = z.string().regex(/^[a-f\d]{24}$/i)
const appointmentTime = z.coerce.date().refine((date) => date.getTime() > Date.now(), 'Appointment time must be in the future')

export const createAppointmentBody = z.object({
  enquiryId: objectId,
  hospitalId: objectId,
  scheduledAt: appointmentTime,
  timezone: z.string().trim().min(1).max(60).default('UTC'),
}).strict()

export const appointmentIdParams = z.object({ appointmentId: objectId })
export const appointmentTimeBody = z.object({
  scheduledAt: appointmentTime,
  timezone: z.string().trim().min(1).max(60).default('UTC'),
  coordinationNote: z.string().trim().max(600).optional(),
}).strict()
export const appointmentListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
})
