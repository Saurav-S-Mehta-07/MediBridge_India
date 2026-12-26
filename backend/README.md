# Backend

Express/Mongoose backend for MediBridge India.

Copy `.env.example` to `.env`, set MongoDB and JWT values, then run:

```bash
npm run dev
npm run seed
npm test
```

The demo seed is disabled in production and all seeded providers, clinicians, accounts and quotations are demonstration records.

Express MVC API foundation. Start from the repository root with `npm run dev:backend`. `GET /api/v1/health` is available without MongoDB. Database models, authentication and patient workflows are intentionally deferred to later phases.

Copy `.env.example` to `.env` for local configuration. Do not commit credentials or use real patient information in this demonstration.
