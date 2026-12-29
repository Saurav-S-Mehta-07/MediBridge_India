# Deployment

## Render backend

Create a Render Web Service from `render.yaml` or manually:

- Root: `backend`
- Build: `npm install`
- Start: `npm start`
- Health check: `/api/v1/health`
- Port: Render supplies `PORT`; the application listens on `env.PORT`

Required production variables:

- `NODE_ENV=production`
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `FRONTEND_URL=https://<frontend>.onrender.com`
- `STORAGE_DRIVER=s3`
- `AWS_S3_BUCKET`
- `AWS_REGION`
- Optional `AWS_S3_ENDPOINT`
- Gemini/Groq keys and models
- `AI_PRIMARY_PROVIDER`
- `AI_FALLBACK_PROVIDER`

## Render frontend

Create a Static Site:

- Root: `frontend`
- Build: `npm install && npm run build`
- Publish: `dist`
- `VITE_API_URL=https://<backend>.onrender.com/api/v1`

Add the rewrite from `/*` to `/index.html` for React Router.

## MongoDB Atlas

Create a dedicated database user and restrict network access. Set `MONGODB_URI` to the TLS Atlas connection string. Do not seed demo accounts in production.

## Document storage

Render's filesystem is ephemeral. Production uses private S3-compatible storage:

- Block all public access.
- Use server-side encryption.
- Use lifecycle rules and retention review.
- Never expose signed public download URLs or storage keys.
- Grant the application only Put/Get/List permissions required for its purpose.
