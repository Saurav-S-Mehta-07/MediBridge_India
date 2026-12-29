import crypto from 'node:crypto'

const CSRF_COOKIE = 'medibridge_csrf'
const SESSION_COOKIE = 'medibridge_session'

export function cookieOptions(env) {
  const options = {
    secure: env.NODE_ENV === 'production',
    sameSite: env.NODE_ENV === 'production' ? 'none' : 'strict',
    path: '/',
  }
  if (env.COOKIE_DOMAIN) options.domain = env.COOKIE_DOMAIN
  return options
}

export function csrfToken(secret) {
  const nonce = crypto.randomBytes(32).toString('base64url')
  const signature = crypto.createHmac('sha256', secret).update(nonce).digest('base64url')
  return `${nonce}.${signature}`
}

export function validCsrfToken(token, secret) {
  if (typeof token !== 'string') return false
  const [nonce, signature, extra] = token.split('.')
  if (!nonce || !signature || extra) return false
  const expected = crypto.createHmac('sha256', secret).update(nonce).digest()
  let received
  try {
    received = Buffer.from(signature, 'base64url')
  } catch {
    return false
  }
  return received.length === expected.length && crypto.timingSafeEqual(received, expected)
}

export function setSessionCookies(res, token, csrf, env) {
  const options = cookieOptions(env)
  const units = { s: 1000, m: 60000, h: 3600000, d: 86400000 }
  const duration = Number(env.JWT_EXPIRES_IN.slice(0, -1)) * units[env.JWT_EXPIRES_IN.at(-1)]
  const base = { ...options, maxAge: duration }
  res.cookie(SESSION_COOKIE, token, { ...base, httpOnly: true })
  res.cookie(CSRF_COOKIE, csrf, { ...base, httpOnly: false })
}

export function setCsrfCookie(res, csrf, env) {
  const options = cookieOptions(env)
  const units = { s: 1000, m: 60000, h: 3600000, d: 86400000 }
  const duration = Number(env.JWT_EXPIRES_IN.slice(0, -1)) * units[env.JWT_EXPIRES_IN.at(-1)]
  res.cookie(CSRF_COOKIE, csrf, { ...options, maxAge: duration, httpOnly: false })
}

export function clearSessionCookies(res, env) {
  const options = cookieOptions(env)
  res.clearCookie(SESSION_COOKIE, { ...options, httpOnly: true })
  res.clearCookie(CSRF_COOKIE, { ...options, httpOnly: false })
}

export function csrfCookieName() {
  return CSRF_COOKIE
}

export function sessionCookieName() {
  return SESSION_COOKIE
}
