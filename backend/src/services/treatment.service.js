import Treatment from '../models/Treatment.js'
import { paginationMeta } from '../utils/pagination.js'
import { AppError } from '../utils/AppError.js'

export async function listTreatments(query) {
  const { page, limit, skip, search, specialty, sort, order } = query
  const filter = { isActive: true }
  if (specialty) filter.specialty = specialty
  if (search) filter.name = new RegExp(escapeRegex(search), 'i')
  const [records, total] = await Promise.all([
    Treatment.find(filter).sort({ [sort]: order === 'desc' ? -1 : 1 }).skip(skip).limit(limit),
    Treatment.countDocuments(filter),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function getTreatment(slug) {
  const treatment = await Treatment.findOne({ slug, isActive: true })
  if (!treatment) throw new AppError(404, 'Treatment information not found', 'TREATMENT_NOT_FOUND')
  return treatment
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
