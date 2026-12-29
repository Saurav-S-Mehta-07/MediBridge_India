import { env } from '../config/env.js'
import { AppError } from '../utils/AppError.js'
import { csrfCookieName, sessionCookieName, validCsrfToken } from '../utils/csrf.js'

const writeMethods = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])

export function protectMutations(req, res, next) {
  if (!writeMethods.has(req.method)) return next()

  const origin = req.get('origin')
  if (origin && origin !== env.FRONTEND_URL) {
    return next(new AppError(403, 'Request origin is not allowed', 'ORIGIN_FORBIDDEN'))
  }

  if (!req.cookies?.[sessionCookieName()]) return next()

  const cookieToken = req.cookies[csrfCookieName()]
  const headerToken = req.get('x-csrf-token')
  if (!cookieToken || cookieToken !== headerToken || !validCsrfToken(headerToken, env.JWT_SECRET)) {
    return next(new AppError(403, 'CSRF validation failed', 'CSRF_INVALID'))
  }

  next()
}
