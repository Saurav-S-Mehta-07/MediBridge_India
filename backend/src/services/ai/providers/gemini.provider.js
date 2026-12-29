import { env } from '../../../config/env.js'

export async function generateGemini(prompt, signal) {
  if (!env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is not configured')
  if (!env.GEMINI_MODEL) throw new Error('GEMINI_MODEL is not configured')
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(env.GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 1500 },
    }),
    signal,
  })
  if (!response.ok) {
    if (response.status === 429) throw Object.assign(new Error('Gemini rate limit exceeded'), { status: 429, provider: 'gemini' })
    throw Object.assign(new Error(`Gemini provider error (${response.status})`), { status: response.status, provider: 'gemini' })
  }
  const payload = await response.json()
  const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('').trim()
  return { text, usage: payload?.usageMetadata || null, provider: 'gemini' }
}
