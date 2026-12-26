import mongoose from 'mongoose'
import { SPECIALTIES } from '../constants/specialties.js'

const treatmentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 140 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  specialty: { type: String, required: true, enum: SPECIALTIES },
  description: { type: String, trim: true, maxlength: 1800, default: '' },
  isActive: { type: Boolean, default: true, index: true },
  isDemo: { type: Boolean, default: false, required: true },
}, { timestamps: true, versionKey: false })

treatmentSchema.index({ specialty: 1, isActive: 1 })

export default mongoose.models.Treatment || mongoose.model('Treatment', treatmentSchema)
