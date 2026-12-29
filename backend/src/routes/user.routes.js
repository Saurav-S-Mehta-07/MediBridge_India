import { Router } from 'express'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { ROLES } from '../constants/roles.js'
import User from '../models/User.js'
import { successResponse, publicUser } from '../views/response.view.js'
import { paginationMeta } from '../utils/pagination.js'
import { AppError } from '../utils/AppError.js'
import { writeAuditEvent } from '../services/audit.service.js'

const router = Router()
router.use(authenticate)

router.get('/', authorize(ROLES.ADMIN), async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1)
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20))
  const filter = req.query.role ? { role: req.query.role } : {}
  const [records, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    User.countDocuments(filter),
  ])
  res.json(successResponse(records.map(publicUser), paginationMeta(page, limit, total)))
})

router.patch('/:userId/status', authorize(ROLES.ADMIN), async (req, res) => {
  if (!['ACTIVE', 'SUSPENDED'].includes(req.body.status)) throw new AppError(400, 'Status must be ACTIVE or SUSPENDED', 'VALIDATION_ERROR')
  const user = await User.findByIdAndUpdate(req.params.userId, { $set: { status: req.body.status } }, { new: true, runValidators: true })
  if (!user) throw new AppError(404, 'User not found', 'USER_NOT_FOUND')
  await writeAuditEvent(req, { action: 'USER_STATUS_UPDATED', resourceType: 'User', resourceId: user._id })
  res.json(successResponse(publicUser(user)))
})

export default router
