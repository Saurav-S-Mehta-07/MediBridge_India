import { z } from 'zod'
import { SPECIALTIES } from '../../constants/specialties.js'
import { AppError } from '../../utils/AppError.js'

const hospitalSearchPreferencesSchema = z.object({
  city: z.string().trim().min(1).max(100).optional(),
  specialties: z.array(z.enum(SPECIALTIES)).max(SPECIALTIES.length).optional(),
  budgetCurrency: z.string().trim().length(3).optional(),
  budgetMaximum: z.number().finite().nonnegative().optional(),
})

export function validateChatResponse(value) {
  if (typeof value !== 'string') throw new Error('AI provider returned invalid output')
  const text = value.trim()
  if (!text) throw new Error('AI provider returned an empty response')
  if (text.length > 12000) throw new Error('AI provider response is too long')
  return text
}

export function parseHospitalSearchPreferences(value) {
  if (typeof value !== 'string') {
    throw new AppError(502, 'AI provider returned invalid search preferences', 'AI_RESPONSE_INVALID')
  }

  const start = value.indexOf('{')
  const end = value.lastIndexOf('}')
  if (start < 0 || end <= start) {
    throw new AppError(502, 'AI provider returned invalid search preferences', 'AI_RESPONSE_INVALID')
  }

  let decoded
  try {
    decoded = JSON.parse(value.slice(start, end + 1))
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new AppError(502, 'AI provider returned invalid search preferences', 'AI_RESPONSE_INVALID')
    }
    throw error
  }

  const result = hospitalSearchPreferencesSchema.safeParse(decoded)
  if (!result.success) {
    throw new AppError(502, 'AI provider returned invalid search preferences', 'AI_RESPONSE_INVALID')
  }
  return result.data
}

export function parseDocumentJson(value) {
  if (typeof value !== 'string') throw new Error('AI provider returned invalid document output')
  const start = value.indexOf('{')
  const end = value.lastIndexOf('}')
  if (start < 0 || end <= start) throw new Error('AI provider returned invalid document JSON')
  const parsed = JSON.parse(value.slice(start, end + 1))
  return {
    title: typeof parsed.title === 'string' ? parsed.title.slice(0, 240) : '',
    documentType: typeof parsed.documentType === 'string' ? parsed.documentType.slice(0, 120) : '',
    documentDate: typeof parsed.documentDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.documentDate) ? parsed.documentDate : null,
    issuingOrganization: typeof parsed.issuingOrganization === 'string' ? parsed.issuingOrganization.slice(0, 240) : '',
    administrativeSummary: typeof parsed.administrativeSummary === 'string' ? parsed.administrativeSummary.slice(0, 3000) : '',
  }
}
