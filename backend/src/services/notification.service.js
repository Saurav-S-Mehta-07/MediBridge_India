import Notification from '../models/Notification.js'
import { AppError } from '../utils/AppError.js'
import { paginationMeta } from '../utils/pagination.js'

export function createNotification({ recipient, type, title, message, resourceType, resourceId }) {
  return Notification.create({ recipient, type, title, message, resourceType, resourceId })
}

export async function listNotifications(userId, { page, limit, unreadOnly }) {
  const filter = { recipient: userId, ...(unreadOnly ? { readAt: null } : {}) }
  const [records, total, unreadCount] = await Promise.all([
    Notification.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Notification.countDocuments(filter),
    Notification.countDocuments({ recipient: userId, readAt: null }),
  ])
  return { records, meta: { ...paginationMeta(page, limit, total), unreadCount } }
}

export async function markNotificationRead(userId, notificationId) {
  const notification = await Notification.findOneAndUpdate(
    { _id: notificationId, recipient: userId },
    { $set: { readAt: new Date() } },
    { new: true },
  )
  if (!notification) throw new AppError(404, 'Notification not found', 'NOTIFICATION_NOT_FOUND')
  return notification
}

export async function markAllNotificationsRead(userId) {
  const result = await Notification.updateMany({ recipient: userId, readAt: null }, { $set: { readAt: new Date() } })
  return { updatedCount: result.modifiedCount }
}
