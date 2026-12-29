import crypto from 'node:crypto'
import { env } from '../config/env.js'
import AuditLog from '../models/AuditLog.js'

export async function writeAuditEvent(req, { action, resourceType, resourceId = null, actor = req.user }) {
  const ipHash = req.ip
    ? crypto.createHmac('sha256', env.JWT_SECRET).update(req.ip).digest('hex')
    : undefined
  const userAgent = req.get('user-agent')?.slice(0, 300)

  await AuditLog.create({
    actor: actor?._id || null,
    actorRole: actor?.role,
    action,
    resourceType,
    resourceId,
    ipHash,
    userAgent,
  })
}
