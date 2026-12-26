import mongoose from 'mongoose'

const notificationSchema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, required: true, trim: true, maxlength: 60 },
  title: { type: String, required: true, trim: true, maxlength: 140 },
  message: { type: String, required: true, trim: true, maxlength: 500 },
  resourceType: { type: String, trim: true, maxlength: 60 },
  resourceId: { type: mongoose.Schema.Types.ObjectId },
  readAt: { type: Date, default: null, index: true },
}, { timestamps: true, versionKey: false })

notificationSchema.index({ recipient: 1, createdAt: -1 })

export default mongoose.models.Notification || mongoose.model('Notification', notificationSchema)
