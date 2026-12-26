import { REVIEW_STATUSES } from '../constants/workflow.js'
import Doctor from '../models/Doctor.js'
import Hospital from '../models/Hospital.js'
import { paginationMeta } from '../utils/pagination.js'
import { AppError } from '../utils/AppError.js'

export async function listPublicDoctors(query) {
  const { page, limit, skip, search, city, specialty, sort, order } = query
  const hospitalFilter = { isPublished: true, reviewStatus: REVIEW_STATUSES.APPROVED }
  if (city) hospitalFilter.city = new RegExp(`^${escapeRegex(city)}$`, 'i')
  const approvedHospitals = await Hospital.find(hospitalFilter).select('_id')
  const filter = {
    hospital: { $in: approvedHospitals.map((hospital) => hospital._id) },
    isPublished: true,
    reviewStatus: REVIEW_STATUSES.APPROVED,
  }

  if (specialty) filter.specialty = specialty
  if (search) {
    const safeSearch = new RegExp(escapeRegex(search), 'i')
    filter.$or = [{ name: safeSearch }, { specialty: safeSearch }, { profileSummary: safeSearch }]
  }
  const [records, total] = await Promise.all([
    Doctor.find(filter).populate('hospital', 'name city isDemo').sort({ [sort]: order === 'desc' ? -1 : 1 }).skip(skip).limit(limit),
    Doctor.countDocuments(filter),
  ])
  return { records, meta: paginationMeta(page, limit, total) }
}

export async function getPublicDoctor(doctorId) {
  const doctor = await Doctor.findOne({
    _id: doctorId,
    isPublished: true,
    reviewStatus: REVIEW_STATUSES.APPROVED,
  }).populate('hospital', 'name city isDemo')
  if (!doctor) throw new AppError(404, 'Doctor profile not found', 'DOCTOR_NOT_FOUND')
  return doctor
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
