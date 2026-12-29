import { REVIEW_STATUSES } from '../constants/workflow.js'
import Hospital from '../models/Hospital.js'
import { AppError } from '../utils/AppError.js'
import { paginationMeta } from '../utils/pagination.js'

export async function listPublicHospitals(query) {
  const { page, limit, skip, search, city, specialty, sort, order } = query
  const filter = { isPublished: true, reviewStatus: REVIEW_STATUSES.APPROVED }
  if (city) filter.city = new RegExp(`^${escapeRegex(city)}$`, 'i')
  if (specialty) filter.specialties = specialty
  if (search) {
    const safeSearch = new RegExp(escapeRegex(search), 'i')
    filter.$or = [{ name: safeSearch }, { city: safeSearch }, { description: safeSearch }]
  }
  const [records, total] = await Promise.all([
    Hospital.find(filter).sort({ [sort]: order === 'desc' ? -1 : 1 }).skip(skip).limit(limit),
    Hospital.countDocuments(filter),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function getPublicHospital(slug) {
  const hospital = await Hospital.findOne({ slug, isPublished: true, reviewStatus: REVIEW_STATUSES.APPROVED })
  if (!hospital) throw new AppError(404, 'Hospital profile not found', 'HOSPITAL_NOT_FOUND')
  return hospital
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
