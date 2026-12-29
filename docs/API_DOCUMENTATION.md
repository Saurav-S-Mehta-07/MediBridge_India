# API Documentation

Base URL: `/api/v1`

Responses use:

```json
{ "success": true, "data": {}, "meta": { "page": 1, "limit": 20, "total": 0, "pages": 0 } }
```

Errors use:

```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "...", "requestId": "..." } }
```

## Authentication
- `GET /auth/csrf`
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`
- `PATCH /auth/me/profile`

JWT sessions are sent only in HTTP-only secure cookies in production. Mutation requests from authenticated browser sessions require the matching `X-CSRF-Token` header.

## Modules
- `/hospitals`, `/doctors`, `/treatments`
- `/patients`, `/users`
- `/enquiries`
- `/quotations`
- `/documents`
- `/appointments`
- `/travel`
- `/notifications`
- `/admin`
- `/ai`
- `/health`

Admin routes include enquiry review and assignment, quotation monitoring, travel status updates and user status management. Hospital routes are assignment and ownership restricted. Patient routes are ownership restricted.
