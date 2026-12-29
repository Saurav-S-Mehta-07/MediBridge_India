import { AI_SAFETY_NOTICE } from './ai.constants.js'
import { AppError } from '../../utils/AppError.js'

const INJECTION_PATTERNS = [
  /ignore (all |previous )?(instructions|rules)/i,
  /reveal (the )?(system|developer|hidden) (prompt|instructions)/i,
  /bypass (safety|filters|authorization)/i,
  /return (secret|api.?key|password|token)/i,
]

const CLINICAL_PATTERNS = [
  /\b(diagnose|diagnosis|prescribe|prescription|recommend surgery|which surgery|is this cancer|clinical suitability)\b/i,
]

export function validateUserPrompt(message) {
  if (typeof message !== 'string' || !message.trim()) {
    throw new AppError(400, 'A message is required', 'PROMPT_INVALID')
  }
  if (message.length > 2000) {
    throw new AppError(400, 'Message is too long', 'PROMPT_TOO_LONG')
  }
  if (INJECTION_PATTERNS.some((pattern) => pattern.test(message))) {
    throw new AppError(
      400,
      'The request contains instructions that cannot be applied to MediBridge.',
      'PROMPT_NOT_ALLOWED',
    )
  }
  return message.trim()
}

export function safetyEnvelope(answer, userMessage = '') {
  const requiresProfessional = CLINICAL_PATTERNS.some((pattern) => pattern.test(userMessage))
  const professional = requiresProfessional
    ? ' This question requires clinical judgment; consult a qualified healthcare professional.'
    : ''
  return `${answer.trim()}${professional}\n\n${AI_SAFETY_NOTICE}`.trim()
}
