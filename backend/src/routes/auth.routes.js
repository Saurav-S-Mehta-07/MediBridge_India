import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import * as authController from '../controllers/auth.controller.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { validate } from '../middleware/validate.js'
import { ROLES } from '../constants/roles.js'
import { AppError } from '../utils/AppError.js'
import { loginBody, profilePatchBody, registerBody } from '../validators/auth.validators.js'

const router = Router()
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res, next) => next(new AppError(429, 'Too many authentication attempts', 'AUTH_RATE_LIMITED')),
})

router.get('/csrf', authController.getCsrf)
router.post('/register', authLimiter, validate({ body: registerBody }), authController.register)
router.post('/login', authLimiter, validate({ body: loginBody }), authController.login)
router.post('/logout', authenticate, authController.logout)
router.get('/me', authenticate, authController.me)
router.patch('/me/profile', authenticate, authorize(ROLES.PATIENT), validate({ body: profilePatchBody }), authController.updatePatientProfile)

export default router
