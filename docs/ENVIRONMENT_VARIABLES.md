# Environment Variables

Required for database and authentication:

- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `FRONTEND_URL`

AI configuration:

- `GEMINI_API_KEY`
- `GEMINI_MODEL`
- `GROQ_API_KEY`
- `GROQ_MODEL`
- `AI_PRIMARY_PROVIDER` (`gemini` or `groq`)
- `AI_FALLBACK_PROVIDER` (`gemini` or `groq`)
- `AI_REQUEST_TIMEOUT_MS`
- `AI_RATE_LIMIT_PER_MINUTE`

Models and providers must be configured through environment variables. No provider key belongs in frontend code or repository files.
