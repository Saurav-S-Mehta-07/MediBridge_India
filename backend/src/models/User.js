import mongoose from 'mongoose'
import { ROLES, USER_STATUSES } from '../constants/roles.js'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254 },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: Object.values(ROLES), required: true, default: ROLES.PATIENT, immutable: true },
  status: { type: String, enum: Object.values(USER_STATUSES), default: USER_STATUSES.ACTIVE, required: true },
  tokenVersion: { type: Number, default: 0, select: false },
  hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', default: null },
}, { timestamps: true, versionKey: false })

userSchema.index({ role: 1, status: 1 })

export default mongoose.models.User || mongoose.model('User', userSchema)
