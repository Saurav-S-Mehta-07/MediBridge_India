import { z } from 'zod'

const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.string().max(80).optional(),
  search: z.string().trim().max(120).optional(),
})

export function getPagination(query) {
  const parsed = paginationSchema.parse(query)
  return {
    page: parsed.page,
    limit: parsed.limit,
    skip: (parsed.page - 1) * parsed.limit,
    sort: parsed.sort,
    search: parsed.search,
  }
}

export function paginationMeta(page, limit, total) {
  return { page, limit, total, pageCount: Math.ceil(total / limit) }
}
