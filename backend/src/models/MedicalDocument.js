import mongoose from 'mongoose'

const medicalDocumentSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  enquiry: { type: mongoose.Schema.Types.ObjectId, ref: 'TreatmentEnquiry', default: null, index: true },
  originalName: { type: String, required: true, trim: true, maxlength: 180 },
  mediaType: { type: String, required: true, enum: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'] },
  byteSize: { type: Number, required: true, min: 1, max: 10485760 },
  sha256: { type: String, required: true, match: /^[a-f0-9]{64}$/i },
  storageKey: { type: String, required: true, unique: true, select: false },
  consentedHospitals: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Hospital' }],
  consentedAt: { type: Date, default: null },
  revokedAt: { type: Date, default: null },
  isDemo: { type: Boolean, default: false, required: true },
  processingStatus: { type: String, enum: ['PENDING', 'PROCESSING', 'REVIEW_REQUIRED', 'COMPLETED', 'FAILED'], default: 'PENDING', index: true },
  documentTitle: { type: String, trim: true, maxlength: 240, default: '' },
  documentType: { type: String, trim: true, maxlength: 120, default: '' },
  documentDate: { type: Date, default: null },
  issuingOrganization: { type: String, trim: true, maxlength: 240, default: '' },
  extractedText: { type: String, select: false, default: '' },
  administrativeSummary: { type: String, maxlength: 3000, default: '' },
  aiProcessedAt: { type: Date, default: null },
  patientReviewedAt: { type: Date, default: null },
}, { timestamps: true, versionKey: false })

medicalDocumentSchema.index({ owner: 1, createdAt: -1 })
medicalDocumentSchema.index({ enquiry: 1, owner: 1 })

export default mongoose.models.MedicalDocument || mongoose.model('MedicalDocument', medicalDocumentSchema)
