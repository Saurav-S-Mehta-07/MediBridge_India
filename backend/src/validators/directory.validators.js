import { z } from 'zod'
import { SPECIALTIES } from '../constants/specialties.js'

export const directoryQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional(),
  city: z.string().trim().max(100).optional(),
  specialty: z.enum(SPECIALTIES).optional(),
  sort: z.enum(['name', 'city', 'createdAt']).default('name'),
  order: z.enum(['asc', 'desc']).default('asc'),
})

export const slugParams = z.object({ slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(180) })
