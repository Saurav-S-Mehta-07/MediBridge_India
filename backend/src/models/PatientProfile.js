import mongoose from 'mongoose'

const patientProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  preferredCountry: { type: String, trim: true, maxlength: 80 },
  preferredLanguage: { type: String, trim: true, maxlength: 40, default: 'English' },
  phone: { type: String, trim: true, maxlength: 32, select: false },
  timezone: { type: String, trim: true, maxlength: 60 },
}, { timestamps: true, versionKey: false })

export default mongoose.models.PatientProfile || mongoose.model('PatientProfile', patientProfileSchema)
