import { AppError } from '../utils/AppError.js'

export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) return next(new AppError(401, 'Authentication required', 'AUTH_REQUIRED'))
    if (!allowedRoles.includes(req.user.role)) return next(new AppError(403, 'You are not allowed to perform this action', 'ROLE_FORBIDDEN'))
    next()
  }
}
