import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import PatientProfile from '../models/PatientProfile.js'
import User from '../models/User.js'
import { env } from '../config/env.js'
import { ROLES, USER_STATUSES } from '../constants/roles.js'
import { AppError } from '../utils/AppError.js'
import { csrfToken, setSessionCookies } from '../utils/csrf.js'
import { publicUser } from '../views/response.view.js'

const dummyPasswordHash = bcrypt.hash(crypto.randomBytes(32).toString('hex'), 12)

export async function registerPatient({ name, email, password, preferredCountry, preferredLanguage }) {
  const passwordHash = await bcrypt.hash(password, 12)
  let user
  try {
    user = await User.create({
      name,
      email: email.toLowerCase(),
      passwordHash,
      role: ROLES.PATIENT,
      status: USER_STATUSES.ACTIVE,
    })
    const profile = await PatientProfile.create({
      user: user._id,
      preferredCountry,
      preferredLanguage,
    })
    return { user, profile }
  } catch (error) {
    if (user?._id) await User.deleteOne({ _id: user._id })
    if (error.code === 11000) throw new AppError(409, 'An account with that email already exists', 'EMAIL_IN_USE')
    throw error
  }
}

export async function verifyCredentials(email, password) {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash +tokenVersion')
  const passwordHash = user?.passwordHash || await dummyPasswordHash
  const matches = await bcrypt.compare(password, passwordHash)
  if (!user || !matches || user.status !== USER_STATUSES.ACTIVE) {
    throw new AppError(401, 'Email or password is incorrect', 'INVALID_CREDENTIALS')
  }
  return user
}

export function issueSession(user, res) {
  const token = jwt.sign(
    { role: user.role, tokenVersion: user.tokenVersion },
    env.JWT_SECRET,
    {
      subject: String(user._id),
      issuer: 'medibridge-api',
      audience: 'medibridge-web',
      algorithm: 'HS256',
      expiresIn: env.JWT_EXPIRES_IN,
    },
  )
  const csrf = csrfToken(env.JWT_SECRET)
  setSessionCookies(res, token, csrf, env)
  return { user: publicUser(user), csrfToken: csrf }
}

export async function revokeSessions(user) {
  await User.updateOne({ _id: user._id }, { $inc: { tokenVersion: 1 } })
}

export async function getCurrentProfile(userId) {
  const [user, profile] = await Promise.all([
    User.findById(userId),
    PatientProfile.findOne({ user: userId }).select('+phone'),
  ])
  if (!user) throw new AppError(404, 'Account not found', 'ACCOUNT_NOT_FOUND')
  return { user: publicUser(user), profile }
}
