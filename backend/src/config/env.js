import { z } from 'zod'

const durationUnits = { s: 1000, m: 60000, h: 3600000, d: 86400000 }
const durationMs = (value) => Number(value.slice(0, -1)) * durationUnits[value.at(-1)]

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  MONGODB_URI: z.string().default('mongodb://127.0.0.1:27017/medibridge'),
  JWT_SECRET: z.string().default('development-only-secret-change-before-production-32'),
  JWT_EXPIRES_IN: z.string()
    .regex(/^\d{1,4}[smhd]$/, 'JWT_EXPIRES_IN must be a duration such as 15m or 1d')
    .refine((value) => durationMs(value) > 0 && durationMs(value) <= 7 * 86400000, 'JWT_EXPIRES_IN cannot exceed 7d')
    .default('1d'),
  FRONTEND_URL: z.string().url().default('http://localhost:5173'),
  COOKIE_DOMAIN: z.string().optional(),
  STORAGE_DRIVER: z.enum(['local', 's3']).default('local'),
  PRIVATE_STORAGE_DIR: z.string().default('.private-uploads'),
  AWS_S3_BUCKET: z.string().optional(),
  AWS_REGION: z.string().optional(),
  AWS_S3_ENDPOINT: z.string().url().optional(),
  GROQ_API_KEY: z.string().optional(),
  GEMINI_API_KEY: z.string().optional(),
  GEMINI_MODEL: z.string().optional(),
  GROQ_MODEL: z.string().optional(),
  AI_PRIMARY_PROVIDER: z.enum(['gemini', 'groq']).default('gemini'),
  AI_FALLBACK_PROVIDER: z.enum(['gemini', 'groq']).default('groq'),
  AI_REQUEST_TIMEOUT_MS: z.coerce.number().int().min(1000).max(120000).default(30000),
  AI_RATE_LIMIT_PER_MINUTE: z.coerce.number().int().min(1).max(1000).default(20),
}).superRefine((config, context) => {
  if (config.NODE_ENV === 'production' && /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(config.FRONTEND_URL)) {
    context.addIssue({ code: 'custom', path: ['FRONTEND_URL'], message: 'Production requires the deployed frontend URL' })
  }
  if (config.NODE_ENV === 'production' && config.MONGODB_URI === 'mongodb://127.0.0.1:27017/medibridge') {
    context.addIssue({ code: 'custom', path: ['MONGODB_URI'], message: 'Production requires MONGODB_URI' })
  }
  if (config.NODE_ENV === 'production' && config.JWT_SECRET === 'development-only-secret-change-before-production-32') {
    context.addIssue({ code: 'custom', path: ['JWT_SECRET'], message: 'Production requires JWT_SECRET' })
  }
  if (config.NODE_ENV === 'production' && config.STORAGE_DRIVER !== 's3') {
    context.addIssue({ code: 'custom', path: ['STORAGE_DRIVER'], message: 'Production requires private object storage (STORAGE_DRIVER=s3)' })
  }
  if (config.STORAGE_DRIVER === 's3' && (!config.AWS_S3_BUCKET || !config.AWS_REGION)) {
    context.addIssue({ code: 'custom', path: ['AWS_S3_BUCKET'], message: 'S3 storage requires AWS_S3_BUCKET and AWS_REGION' })
  }
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  const messages = parsed.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`)
  throw new Error(`Invalid environment configuration:\n${messages.join('\n')}`)
}

export const env = parsed.data
