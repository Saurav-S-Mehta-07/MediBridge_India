import { z } from 'zod'

export const notificationIdParams = z.object({ notificationId: z.string().regex(/^[a-f\d]{24}$/i) })
export const notificationListQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  unreadOnly: z.enum(['true', 'false']).optional().transform((value) => value === 'true'),
})
