import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { USER_STATUSES } from '../constants/roles.js'
import User from '../models/User.js'
import { AppError } from '../utils/AppError.js'
import { sessionCookieName } from '../utils/csrf.js'

export async function authenticate(req, res, next) {
  try {
    const token = req.cookies?.[sessionCookieName()]
    if (!token) throw new AppError(401, 'Authentication required', 'AUTH_REQUIRED')

    const claims = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ['HS256'],
      issuer: 'medibridge-api',
      audience: 'medibridge-web',
    })
    const user = await User.findById(claims.sub).select('+tokenVersion')
    if (!user || user.status !== USER_STATUSES.ACTIVE || user.tokenVersion !== claims.tokenVersion || user.role !== claims.role) {
      throw new AppError(401, 'Session is no longer valid', 'SESSION_INVALID')
    }

    req.user = user
    next()
  } catch (error) {
    if (error instanceof AppError) return next(error)
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError(401, 'Session is invalid or expired', 'SESSION_INVALID'))
    }
    next(error)
  }
}
