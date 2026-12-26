import mongoose from 'mongoose'
import { REVIEW_STATUSES } from '../constants/workflow.js'
import { SPECIALTIES } from '../constants/specialties.js'

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 140 },
  specialty: { type: String, required: true, trim: true, enum: SPECIALTIES },
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
  profileSummary: { type: String, trim: true, maxlength: 1500, default: '' },
  reviewStatus: { type: String, enum: Object.values(REVIEW_STATUSES), default: REVIEW_STATUSES.PENDING, index: true },
  isPublished: { type: Boolean, default: false, index: true },
  isDemo: { type: Boolean, default: false, required: true },
}, { timestamps: true, versionKey: false })

doctorSchema.index({ specialty: 1, hospital: 1, reviewStatus: 1, isPublished: 1 })
doctorSchema.index({ name: 'text', specialty: 'text', profileSummary: 'text' })

export default mongoose.models.Doctor || mongoose.model('Doctor', doctorSchema)
