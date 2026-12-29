import { Router } from 'express'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { ROLES } from '../constants/roles.js'
import PatientProfile from '../models/PatientProfile.js'
import { successResponse } from '../views/response.view.js'

const router = Router()
router.use(authenticate, authorize(ROLES.PATIENT))

router.get('/me/profile', async (req, res) => {
  const profile = await PatientProfile.findOne({ user: req.user._id }).select('+phone')
  res.json(successResponse({ profile }))
})

export default router
