import * as pdfParseModule from 'pdf-parse'
import mammoth from 'mammoth'
import { createWorker } from 'tesseract.js'
import MedicalDocument from '../models/MedicalDocument.js'

import { AppError } from '../utils/AppError.js'
import { generateAiText } from './ai/ai.service.js'
import { buildDocumentPrompt } from './ai/prompt.service.js'
import { parseDocumentJson } from './ai/response.validator.js'
import { getPrivateFile } from './storage.service.js'

export async function extractDocumentText(document) {
  const buffer = await getPrivateFile(document.storageKey)

  if (document.mediaType === 'application/pdf') {
    const pdfParse = pdfParseModule.default || pdfParseModule
    const parsed = await pdfParse(buffer)
    return parsed.text || ''
  }
  if (document.mediaType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    const parsed = await mammoth.extractRawText({ buffer })
    return parsed.value || ''
  }
  if (['image/jpeg', 'image/png'].includes(document.mediaType)) {
    const worker = await createWorker('eng')
    try {
      const result = await worker.recognize(buffer)
      return result.data?.text || ''
    } finally {
      await worker.terminate()
    }
  }
  return ''
}

export async function processDocumentForPatient(documentId, patientId) {
  const document = await MedicalDocument.findOne({ _id: documentId, owner: patientId }).select('+storageKey +extractedText')
  if (!document) throw new AppError(404, 'Document not found', 'DOCUMENT_NOT_FOUND')

  await MedicalDocument.updateOne({ _id: documentId }, { $set: { processingStatus: 'PROCESSING' } })
  try {
    const extractedText = await extractDocumentText(document)
    if (!extractedText.trim()) {
      await MedicalDocument.updateOne({ _id: documentId }, {
        $set: { processingStatus: 'REVIEW_REQUIRED', extractedText: '', administrativeSummary: 'No readable text was extracted. Patient review and a professional verification are required.' },
      })
      return MedicalDocument.findById(documentId)
    }
    const ai = await generateAiText(buildDocumentPrompt({ extractedText, originalName: document.originalName }))
    const metadata = parseDocumentJson(ai.text)
    await MedicalDocument.updateOne({ _id: documentId }, {
      $set: {
        processingStatus: 'REVIEW_REQUIRED',
        extractedText,
        documentTitle: metadata.title,
        documentType: metadata.documentType,
        documentDate: metadata.documentDate ? new Date(`${metadata.documentDate}T00:00:00.000Z`) : null,
        issuingOrganization: metadata.issuingOrganization,
        administrativeSummary: metadata.administrativeSummary,
        aiProcessedAt: new Date(),
      },
    })
    return MedicalDocument.findById(documentId)
  } catch (error) {
    await MedicalDocument.updateOne({ _id: documentId }, { $set: { processingStatus: 'FAILED' } })
    throw error
  }
}
