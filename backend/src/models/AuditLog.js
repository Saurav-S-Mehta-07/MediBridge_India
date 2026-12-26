import mongoose from 'mongoose'

const auditLogSchema = new mongoose.Schema({
  actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true },
  actorRole: { type: String, trim: true, maxlength: 20 },
  action: { type: String, required: true, trim: true, maxlength: 80, index: true },
  resourceType: { type: String, required: true, trim: true, maxlength: 60 },
  resourceId: { type: mongoose.Schema.Types.ObjectId, default: null },
  ipHash: { type: String, select: false, maxlength: 64 },
  userAgent: { type: String, select: false, maxlength: 300 },
}, { timestamps: { createdAt: true, updatedAt: false }, versionKey: false })

auditLogSchema.index({ createdAt: -1 })

export default mongoose.models.AuditLog || mongoose.model('AuditLog', auditLogSchema)
