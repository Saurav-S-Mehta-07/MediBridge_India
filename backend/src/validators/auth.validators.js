import { z } from 'zod'

const email = z.string().trim().email().max(254).transform((value) => value.toLowerCase())
const password = z.string().min(12).max(128)

export const registerBody = z.object({
  name: z.string().trim().min(2).max(100),
  email,
  password,
  preferredCountry: z.string().trim().max(80).optional(),
  preferredLanguage: z.string().trim().min(2).max(40).optional(),
  role: z.never().optional(),
}).strict()

export const loginBody = z.object({
  email,
  password: z.string().min(1).max(128),
}).strict()

export const profilePatchBody = z.object({
  preferredCountry: z.string().trim().max(80).optional(),
  preferredLanguage: z.string().trim().min(2).max(40).optional(),
  timezone: z.string().trim().max(60).optional(),
  phone: z.string().trim().max(32).optional(),
}).strict().refine((value) => Object.keys(value).length > 0, 'At least one profile field is required')
