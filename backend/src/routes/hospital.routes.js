import { Router } from 'express'
import * as hospitalController from '../controllers/hospital.controller.js'
import { validate } from '../middleware/validate.js'
import { directoryQuery, slugParams } from '../validators/directory.validators.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { ROLES } from '../constants/roles.js'
import Hospital from '../models/Hospital.js'
import { successResponse, publicHospital } from '../views/response.view.js'
import { AppError } from '../utils/AppError.js'
import { writeAuditEvent } from '../services/audit.service.js'

const router = Router()

router.get('/', validate({ query: directoryQuery }), hospitalController.list)
router.get('/profile', authenticate, authorize(ROLES.HOSPITAL), async (req, res) => {
  const hospital = await Hospital.findOne({ _id: req.user.hospitalId, owner: req.user._id })
  if (!hospital) throw new AppError(404, 'Hospital profile not found', 'HOSPITAL_NOT_FOUND')
  res.json(successResponse(publicHospital(hospital)))
})
router.patch('/profile', authenticate, authorize(ROLES.HOSPITAL), async (req, res) => {
  const allowed = {}
  for (const key of ['name', 'city', 'state', 'country', 'description', 'facilities']) {
    if (req.body[key] !== undefined) allowed[key] = req.body[key]
  }
  const hospital = await Hospital.findOneAndUpdate(
    { _id: req.user.hospitalId, owner: req.user._id },
    { $set: allowed },
    { new: true, runValidators: true },
  )
  if (!hospital) throw new AppError(404, 'Hospital profile not found', 'HOSPITAL_NOT_FOUND')
  await writeAuditEvent(req, { action: 'HOSPITAL_PROFILE_UPDATED', resourceType: 'Hospital', resourceId: hospital._id })
  res.json(successResponse(publicHospital(hospital)))
})
router.get('/:slug', validate({ params: slugParams }), hospitalController.detail)

export default router
