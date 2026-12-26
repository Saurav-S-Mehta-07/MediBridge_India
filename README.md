# MediBridge India

AI-assisted international medical travel and patient coordination platform.

## 1. Overview

MediBridge India connects patients, hospitals and administrators through enquiry, quotation, appointment, document and travel-coordination workflows. It does not provide diagnosis, treatment recommendations or regulated clinical services.

## 2. Problem

International care journeys require repeated communication across providers, documents, costs and travel logistics. MediBridge organizes these administrative steps in a single role-based system.

## 3. Proposed solution

- Database-backed public hospital and doctor discovery.
- Patient account, profile, enquiry and document management.
- Hospital-only access to assigned enquiries and consent-authorized information.
- Structured hospital quotations and patient comparison.
- Appointment and travel coordination workflows.
- Persistent notifications and administrative audit records.
- Server-side Gemini/Groq assistance with safety limits.

## 4. Features

Patient: profile, enquiries, hospital/doctor discovery, quotations, documents, appointments, travel requests, notifications and AI assistance.

Hospital: assigned enquiries, quotation management, appointments, profile management and notifications.

Admin: users, providers, treatments, enquiries, quotations, appointments, travel, analytics and audit logs.

## 5. Screenshots

Screenshots are not committed in this workspace. Recommended capture points:

- Public hospital and doctor directories.
- Patient dashboard and enquiry form.
- Hospital assigned-enquiry workflow.
- Admin analytics and enquiry assignment.
- AI assistant and document review.

## 6. Architecture

```text
React/Vite frontend
        |
        | HTTP + HTTP-only cookie + CSRF
        v
Express REST API
        |
        +-- Middleware: auth, roles, validation, CSRF
        +-- Controllers: HTTP orchestration
        +-- Services: workflow and AI business logic
        +-- Mongoose: MongoDB persistence
        +-- Private storage: local development or S3
```

See [architecture](docs/ARCHITECTURE.md), [database schema](docs/DATABASE_SCHEMA.md) and [API documentation](docs/API_DOCUMENTATION.md).

## 7. Folder structure

```text
frontend/src/app
frontend/src/context
frontend/src/features
frontend/src/services
frontend/src/components
backend/src/config
backend/src/constants
backend/src/controllers
backend/src/middleware
backend/src/models
backend/src/routes
backend/src/services
backend/src/validators
backend/src/views
docs/
```

## 8. Tech stack

- Frontend: React 19, Vite, React Router, Axios, Zod, Tailwind-compatible CSS.
- Backend: Node.js, Express, Mongoose, JWT, bcryptjs, Zod.
- Database: MongoDB Atlas or local MongoDB.
- AI: Google Gemini and Groq.
- Documents: PDF parsing, Mammoth DOCX parsing and Tesseract OCR.
- Storage: controlled local storage or private S3-compatible storage.

## 9. Database design

The Mongoose models cover users, patient profiles, hospitals, doctors, treatments, enquiries, quotations, documents, appointments, travel requests, notifications and audit logs. See [database documentation](docs/DATABASE_SCHEMA.md).

## 10. API overview

Main route groups:

```text
/api/v1/auth
/api/v1/users
/api/v1/patients
/api/v1/hospitals
/api/v1/doctors
/api/v1/treatments
/api/v1/enquiries
/api/v1/quotations
/api/v1/documents
/api/v1/appointments
/api/v1/travel
/api/v1/notifications
/api/v1/admin
/api/v1/ai
/api/v1/health
```

## 11. AI architecture

AI providers are configured on the backend. The primary and fallback providers are selected through environment variables. Patient context is filtered to authorized records. Full details are in [AI architecture](docs/AI_ARCHITECTURE.md) and [AI safety](docs/AI_SAFETY.md).

## 12. Security

- bcrypt password hashing.
- HTTP-only JWT session cookies.
- CSRF tokens for authenticated mutations.
- Server-side role and ownership checks.
- Zod request validation.
- CORS allowlist and Helmet.
- Per-route and global rate limits.
- Private document metadata and storage keys.
- No provider keys in frontend code.

This repository is not a legal or regulatory compliance certification.

## 13. Local installation

Requirements: Node.js 20.19+ and npm 9+.

```bash
npm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm run dev:backend
npm run dev:frontend
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

## 14. Environment variables

Backend: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `FRONTEND_URL`, `STORAGE_DRIVER`, provider credentials/models and AI fallback settings.

Frontend: `VITE_API_URL`, for example `http://localhost:5000/api/v1`.

See [environment variables](docs/ENVIRONMENT_VARIABLES.md).

## 15. Demo account setup

```bash
npm run seed --workspace backend
```

The seed creates demo-only accounts and records. It is disabled by the seed script in production.

## 16. Development scripts

```bash
npm run dev:frontend
npm run dev:backend
npm run build
npm test
npm run check
npm run seed --workspace backend
```

## 17. Testing

Backend tests use Node's test runner and Supertest. Run `npm test`. Current tests cover health status, authentication, role input rejection, prompt injection, safety messaging and missing provider configuration.

See [testing documentation](docs/TESTING.md).

## 18. Deployment

The repository includes `render.yaml` for a Render API and static frontend. Deploy MongoDB Atlas, configure `FRONTEND_URL` and `VITE_API_URL`, and use private S3-compatible storage in production. See [deployment](docs/DEPLOYMENT.md).

## 19. Known limitations

- Live provider calls require valid Gemini and/or Groq credentials.
- Full database workflow acceptance depends on a running MongoDB instance.
- Real-world accreditation evidence is not verified without provider-controlled evidence.
- Render filesystem storage is unsuitable for permanent documents.
- This workspace does not claim external-provider, legal or clinical compliance certification.

## 20. Future enhancements

- Streaming AI responses.
- Production S3 document upload/download UI review flow.
- Full appointment state transitions across both roles.
- Notification deep links.
- Integration tests against MongoDB Memory Server.
- Observability, provider usage dashboards and external storage lifecycle policies.
