import PatientProfile from '../models/PatientProfile.js'
import User from '../models/User.js'
import { env } from '../config/env.js'
import { clearSessionCookies, csrfCookieName, csrfToken, setCsrfCookie } from '../utils/csrf.js'
import { AppError } from '../utils/AppError.js'
import { successResponse, publicUser } from '../views/response.view.js'
import { writeAuditEvent } from '../services/audit.service.js'
import { getCurrentProfile, issueSession, registerPatient, revokeSessions, verifyCredentials } from '../services/auth.service.js'

export async function getCsrf(req, res) {
  const token = csrfToken(env.JWT_SECRET)
  setCsrfCookie(res, token, env)
  res.json(successResponse({ csrfToken: token }))
}

export async function register(req, res) {
  const account = await registerPatient(req.body)
  try {
    await writeAuditEvent(req, { action: 'PATIENT_REGISTERED', resourceType: 'User', resourceId: account.user._id, actor: account.user })
  } catch (error) {
    await PatientProfile.deleteOne({ user: account.user._id })
    await User.deleteOne({ _id: account.user._id })
    throw error
  }
  res.status(201).json(successResponse(issueSession(account.user, res)))
}

export async function login(req, res) {
  const user = await verifyCredentials(req.body.email, req.body.password)
  await writeAuditEvent(req, { action: 'SESSION_CREATED', resourceType: 'User', resourceId: user._id, actor: user })
  res.json(successResponse(issueSession(user, res)))
}

export async function logout(req, res) {
  await revokeSessions(req.user)
  clearSessionCookies(res, env)
  await writeAuditEvent(req, { action: 'SESSIONS_REVOKED', resourceType: 'User', resourceId: req.user._id })
  res.json(successResponse({ loggedOut: true }))
}

export async function me(req, res) {
  const account = await getCurrentProfile(req.user._id)
  res.json(successResponse({ ...account, csrfToken: req.cookies?.[csrfCookieName()] || null }))
}

export async function updatePatientProfile(req, res) {
  if (req.user.role !== 'PATIENT') throw new AppError(403, 'Patient account required', 'ROLE_FORBIDDEN')
  const profile = await PatientProfile.findOneAndUpdate(
    { user: req.user._id },
    { $set: req.body },
    { new: true, runValidators: true },
  ).select('+phone')
  if (!profile) throw new AppError(404, 'Patient profile not found', 'PROFILE_NOT_FOUND')
  await writeAuditEvent(req, { action: 'PATIENT_PROFILE_UPDATED', resourceType: 'PatientProfile', resourceId: profile._id })
  res.json(successResponse({ user: publicUser(req.user), profile }))
}
