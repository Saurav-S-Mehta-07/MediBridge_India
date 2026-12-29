# AI Architecture

AI calls are server-side and use a Gemini/Groq provider abstraction. The primary and fallback providers, models and timeout are environment-configured. Providers never receive API keys from the browser.

## Provider flow

1. Validate and length-limit the user request.
2. Detect prompt-injection patterns and clinical-intent patterns.
3. Build an authorized, patient-specific context on the server.
4. Call the primary provider with a timeout.
5. Fall back to the configured provider on provider/key/network failures.
6. Validate output shape and length.
7. Add the healthcare safety notice to chat responses.

## Capabilities

- Patient journey and platform chat.
- Authorized quotation explanation using stored quotation records.
- Natural-language hospital search using database filters.
- PDF, DOCX and image document extraction with patient review.
- English, Hindi, Arabic, French and Spanish responses.

Document text extraction does not establish medical accuracy. OCR output and AI metadata require patient review and professional verification.
