import { env } from '../../config/env.js'
import { generateGemini } from './providers/gemini.provider.js'
import { generateGroq } from './providers/groq.provider.js'
import { validateChatResponse } from './response.validator.js'

const providerMap = Object.freeze({
  gemini: generateGemini,
  groq: generateGroq,
})

export async function generateAiText(prompt) {
  const providers = [...new Set([env.AI_PRIMARY_PROVIDER, env.AI_FALLBACK_PROVIDER])]
  let lastError
  for (const name of providers) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), env.AI_REQUEST_TIMEOUT_MS)
    try {
      const result = await providerMap[name](prompt, controller.signal)
      return { ...result, text: validateChatResponse(result.text) }
    } catch (error) {
      lastError = error
    } finally {
      clearTimeout(timer)
    }
  }
  if (lastError?.name === 'AbortError') {
    throw Object.assign(new Error('AI provider timed out'), { status: 504, code: 'AI_TIMEOUT' })
  }
  if (lastError?.status === 429) {
    throw Object.assign(new Error('AI service is rate limited; please try again shortly'), { status: 429, code: 'AI_RATE_LIMITED' })
  }
  throw Object.assign(new Error('AI providers are unavailable'), { status: 503, code: 'AI_NOT_CONFIGURED' })
}
