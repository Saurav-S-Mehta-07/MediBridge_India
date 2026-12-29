import { AI_SAFETY_NOTICE, SUPPORTED_LANGUAGES } from './ai.constants.js'

export function buildChatPrompt({ message, language, context }) {
  const selectedLanguage = SUPPORTED_LANGUAGES.includes(language) ? language : 'English'
  return [
    'You are the MediBridge India administrative coordination assistant.',
    AI_SAFETY_NOTICE,
    'Use only the supplied authorized context. Never claim a booking, visa decision, provider relationship, outcome or cost is confirmed unless it is explicitly present.',
    'Never determine clinical suitability or provide diagnosis, prescriptions or surgical recommendations.',
    `Respond in ${selectedLanguage}.`,
    'Authorized patient context:',
    JSON.stringify(context),
    'User message:',
    message,
  ].join('\n\n')
}

export function buildDocumentPrompt({ extractedText, originalName }) {
  return [
    'Organize this document for administrative patient-review only.',
    'Do not infer medical facts. Extract only clearly supported metadata.',
    'Return JSON with title, documentType, documentDate (YYYY-MM-DD or null), issuingOrganization, administrativeSummary.',
    'Administrative summary must be concise and explicitly say that OCR/extraction requires patient and professional verification.',
    `Original filename: ${originalName}`,
    'Extracted text:',
    extractedText.slice(0, 12000),
  ].join('\n\n')
}
