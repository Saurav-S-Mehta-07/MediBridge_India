import mongoose from 'mongoose'
import { TRAVEL_TYPES } from '../constants/workflow.js'

const travelRequestSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  enquiry: { type: mongoose.Schema.Types.ObjectId, ref: 'TreatmentEnquiry', default: null, index: true },
  type: { type: String, enum: Object.values(TRAVEL_TYPES), required: true, index: true },
  destinationCity: { type: String, trim: true, maxlength: 100 },
  requestedPeriod: { type: String, trim: true, maxlength: 80 },
  language: { type: String, trim: true, maxlength: 40 },
  coordinationNotes: { type: String, trim: true, maxlength: 1000, default: '' },
  status: { type: String, enum: ['REQUESTED', 'IN_REVIEW', 'INFORMATION_PROVIDED', 'CANCELLED', 'CLOSED'], default: 'REQUESTED', index: true },
  isBookingConfirmed: { type: Boolean, default: false },
  isDemo: { type: Boolean, default: false, required: true },
}, { timestamps: true, versionKey: false })

travelRequestSchema.index({ patient: 1, createdAt: -1 })

export default mongoose.models.TravelRequest || mongoose.model('TravelRequest', travelRequestSchema)
