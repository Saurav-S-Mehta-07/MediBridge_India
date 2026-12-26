import { env } from '../../../config/env.js'

export async function generateGroq(prompt, signal) {
  if (!env.GROQ_API_KEY) throw new Error('GROQ_API_KEY is not configured')
  if (!env.GROQ_MODEL) throw new Error('GROQ_MODEL is not configured')
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.GROQ_MODEL,
      messages: [{ role: 'system', content: 'You are a safe administrative healthcare coordination assistant.' }, { role: 'user', content: prompt }],
      temperature: 0.2,
      max_tokens: 1500,
    }),
    signal,
  })
  if (!response.ok) {
    if (response.status === 429) throw Object.assign(new Error('Groq rate limit exceeded'), { status: 429, provider: 'groq' })
    throw Object.assign(new Error(`Groq provider error (${response.status})`), { status: response.status, provider: 'groq' })
  }
  const payload = await response.json()
  return { text: payload?.choices?.[0]?.message?.content?.trim() || '', usage: payload?.usage || null, provider: 'groq' }
}
