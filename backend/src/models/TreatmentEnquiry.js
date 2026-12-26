import crypto from 'node:crypto'
import mongoose from 'mongoose'
import { ENQUIRY_STATUSES } from '../constants/workflow.js'
import { SPECIALTIES } from '../constants/specialties.js'

const assignmentSchema = new mongoose.Schema({
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true },
  assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedAt: { type: Date, default: Date.now },
}, { _id: false })

const budgetSchema = new mongoose.Schema({
  currency: { type: String, uppercase: true, trim: true, minlength: 3, maxlength: 3, default: 'USD' },
  minimum: { type: Number, min: 0 },
  maximum: { type: Number, min: 0 },
}, { _id: false })

const consentSchema = new mongoose.Schema({
  shareContactWithAssignedHospitals: { type: Boolean, default: false },
  shareDocumentsWithAssignedHospitals: { type: Boolean, default: false },
  consentedAt: { type: Date, default: null },
}, { _id: false })

const enquirySchema = new mongoose.Schema({
  reference: { type: String, required: true, unique: true, immutable: true },
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  treatment: { type: mongoose.Schema.Types.ObjectId, ref: 'Treatment', default: null },
  specialty: { type: String, required: true, enum: SPECIALTIES, index: true },
  preferredCity: { type: String, trim: true, maxlength: 100 },
  preferredHospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', default: null },
  requirements: { type: String, trim: true, maxlength: 3000, default: '' },
  expectedTravelPeriod: { type: String, trim: true, maxlength: 80 },
  budget: { type: budgetSchema, default: () => ({}) },
  preferredLanguage: { type: String, trim: true, maxlength: 40, default: 'English' },
  consent: { type: consentSchema, default: () => ({}) },
  status: { type: String, enum: Object.values(ENQUIRY_STATUSES), default: ENQUIRY_STATUSES.SUBMITTED, index: true },
  assignments: { type: [assignmentSchema], default: [] },
}, { timestamps: true, versionKey: false })

enquirySchema.index({ patient: 1, createdAt: -1 })
enquirySchema.index({ 'assignments.hospital': 1, status: 1, createdAt: -1 })
enquirySchema.index({ status: 1, createdAt: -1 })
enquirySchema.pre('validate', function setReference() {
  if (!this.reference) this.reference = `MB-${new Date().getFullYear()}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`
  if (this.budget?.minimum !== undefined && this.budget?.maximum !== undefined && this.budget.minimum > this.budget.maximum) {
    this.invalidate('budget.maximum', 'Maximum budget must be greater than or equal to minimum budget')
  }
})

export default mongoose.models.TreatmentEnquiry || mongoose.model('TreatmentEnquiry', enquirySchema)
