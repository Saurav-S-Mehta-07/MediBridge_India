import mongoose from 'mongoose'
import { QUOTATION_STATUSES } from '../constants/workflow.js'

const COST_KEYS = Object.freeze([
  'consultationCharges',
  'professionalCharges',
  'roomCharges',
  'procedureCharges',
  'medicationEstimate',
  'diagnostics',
  'otherCharges',
  'travelAccommodationEstimate',
])

const costSchema = new mongoose.Schema(Object.fromEntries(COST_KEYS.map((key) => [key, {
  type: Number,
  min: 0,
  required: true,
  validate: { validator: Number.isFinite, message: 'Cost values must be finite numbers' },
}])), { _id: false })

const quotationSchema = new mongoose.Schema({
  enquiry: { type: mongoose.Schema.Types.ObjectId, ref: 'TreatmentEnquiry', required: true, index: true },
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true, index: true },
  submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: Object.values(QUOTATION_STATUSES), default: QUOTATION_STATUSES.DRAFT, index: true },
  type: { type: String, enum: ['INDICATIVE_ESTIMATE', 'HOSPITAL_ISSUED_QUOTATION'], default: 'INDICATIVE_ESTIMATE' },
  version: { type: Number, required: true, min: 1 },
  currency: { type: String, required: true, uppercase: true, trim: true, minlength: 3, maxlength: 3 },
  costBreakdown: { type: costSchema, required: true },
  totalEstimatedAmount: { type: Number, min: 0, required: true },
  includedServices: { type: [String], default: [], validate: (items) => items.length <= 50 },
  excludedServices: { type: [String], default: [], validate: (items) => items.length <= 50 },
  validity: { type: Date, required: true },
  notes: { type: String, trim: true, maxlength: 3000, default: '' },
  hospitalDocumentStorageKey: { type: String, select: false, default: null },
  submittedAt: { type: Date, default: null },
  withdrawnAt: { type: Date, default: null },
}, { timestamps: true, versionKey: false })

quotationSchema.index({ enquiry: 1, hospital: 1, version: 1 }, { unique: true })
quotationSchema.index({ hospital: 1, status: 1, createdAt: -1 })
quotationSchema.index({ enquiry: 1, status: 1, submittedAt: -1 })
quotationSchema.pre('validate', function computeTotal() {
  if (this.costBreakdown) {
    this.totalEstimatedAmount = COST_KEYS.reduce((total, key) => total + (this.costBreakdown[key] ?? 0), 0)
  }
})

export { COST_KEYS }
export default mongoose.models.Quotation || mongoose.model('Quotation', quotationSchema)
