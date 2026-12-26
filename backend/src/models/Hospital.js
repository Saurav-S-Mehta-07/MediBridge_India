import mongoose from 'mongoose'
import { REVIEW_STATUSES } from '../constants/workflow.js'
import { SPECIALTIES } from '../constants/specialties.js'

const accreditationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  evidenceStorageKey: { type: String, required: true, select: false },
  status: { type: String, enum: Object.values(REVIEW_STATUSES), default: REVIEW_STATUSES.PENDING },
  verifiedAt: { type: Date, default: null },
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { _id: false })

const hospitalSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true },
  name: { type: String, required: true, trim: true, maxlength: 180 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  city: { type: String, required: true, trim: true, maxlength: 100 },
  state: { type: String, trim: true, maxlength: 100 },
  country: { type: String, trim: true, maxlength: 80, default: 'India' },
  specialties: { type: [{ type: String, enum: SPECIALTIES }], required: true, default: [] },
  description: { type: String, trim: true, maxlength: 2500, default: '' },
  facilities: { type: [String], default: [] },
  accreditations: { type: [accreditationSchema], default: [] },
  reviewStatus: { type: String, enum: Object.values(REVIEW_STATUSES), default: REVIEW_STATUSES.PENDING, index: true },
  isPublished: { type: Boolean, default: false, index: true },
  isDemo: { type: Boolean, default: false, required: true },
}, { timestamps: true, versionKey: false })

hospitalSchema.index({ city: 1, specialties: 1, reviewStatus: 1, isPublished: 1 })
hospitalSchema.index({ name: 'text', city: 'text', description: 'text' })

export default mongoose.models.Hospital || mongoose.model('Hospital', hospitalSchema)
