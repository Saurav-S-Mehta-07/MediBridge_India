import { writeAuditEvent } from '../services/audit.service.js'
import { listNotifications, markAllNotificationsRead, markNotificationRead } from '../services/notification.service.js'
import { successResponse } from '../views/response.view.js'

function publicNotification(notification) {
  return {
    id: String(notification._id),
    type: notification.type,
    title: notification.title,
    message: notification.message,
    resourceType: notification.resourceType,
    resourceId: notification.resourceId ? String(notification.resourceId) : null,
    readAt: notification.readAt,
    createdAt: notification.createdAt,
  }
}

export async function list(req, res) {
  const { records, meta } = await listNotifications(req.user._id, req.validatedQuery)
  res.json(successResponse(records.map(publicNotification), meta))
}

export async function markRead(req, res) {
  const notification = await markNotificationRead(req.user._id, req.params.notificationId)
  await writeAuditEvent(req, { action: 'NOTIFICATION_READ', resourceType: 'Notification', resourceId: notification._id })
  res.json(successResponse(publicNotification(notification)))
}

export async function markReadAll(req, res) {
  const result = await markAllNotificationsRead(req.user._id)
  await writeAuditEvent(req, { action: 'NOTIFICATIONS_MARKED_READ', resourceType: 'Notification' })
  res.json(successResponse(result))
}
