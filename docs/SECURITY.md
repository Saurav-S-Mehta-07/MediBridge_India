# Security

- Passwords use bcrypt with a cost factor of 12.
- JWT claims contain subject, role and token version only; roles are always checked again against the database.
- Browser sessions use HTTP-only cookies and CSRF protection for authenticated mutations.
- CORS is restricted to `FRONTEND_URL`.
- Helmet and rate limiting are enabled.
- Zod validates request bodies, parameters and list queries.
- Medical document metadata and bytes are private. Local development storage is file-based and production requires private S3-compatible object storage.
- Registration cannot accept a role; server-side role assignment is used.
- Hospital and document access requires assignment or ownership/consent checks.
- Audit events exclude passwords, JWTs and medical document contents.
- Demo seed data and credentials are development-only and must not run in production.
- Production sessions use secure, cross-site cookies where the frontend and backend are separate Render domains.
- Provider API keys and document text must remain server-side.
- AI responses require safety wrapping and must not establish clinical or regulatory conclusions.
