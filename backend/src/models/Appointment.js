import mongoose from 'mongoose'
import { APPOINTMENT_STATUSES } from '../constants/workflow.js'

const appointmentSchema = new mongoose.Schema({
  enquiry: { type: mongoose.Schema.Types.ObjectId, ref: 'TreatmentEnquiry', required: true, index: true },
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
  proposedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  scheduledAt: { type: Date, required: true, index: true },
  timezone: { type: String, trim: true, maxlength: 60, default: 'UTC' },
  status: { type: String, enum: Object.values(APPOINTMENT_STATUSES), default: APPOINTMENT_STATUSES.REQUESTED, index: true },
  coordinationNote: { type: String, trim: true, maxlength: 600, default: '' },
  statusUpdatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { timestamps: true, versionKey: false })

appointmentSchema.index({ hospital: 1, scheduledAt: 1, status: 1 })
appointmentSchema.index({ patient: 1, scheduledAt: 1, status: 1 })

export default mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema)
