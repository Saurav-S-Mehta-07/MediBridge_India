# Architecture

## Monorepo

- `frontend/`: React SPA built with Vite. Feature directories group UI and workflows; shared UI, layout and services stay reusable.
- `backend/`: Node.js/Express API organized by MVC. Routes map endpoints, controllers handle HTTP, services contain business logic, models own persistence schemas, and middleware owns cross-cutting request concerns.
- `docs/`: requirements, architecture and visual system.

The backend `views/` directory is the API response/representation layer where useful. It is not a template engine: React renders the frontend.

## Request path (future API modules)

```text
HTTP request -> route -> validation/auth middleware -> controller -> service -> model
HTTP response <- response representation <- controller
```

Business rules belong in services, not duplicated across controllers and UI. Feature modules should depend on shared utilities through clear one-way imports to avoid circular dependencies.

## Runtime

The frontend is a Vite SPA. The backend exposes `/api/v1/health` and database-backed REST modules. The backend requires MongoDB for workflow persistence.

## Security boundaries

JWT claims contain subject, role and session version, but the database remains the authority for active status and role. Hospital, patient and admin middleware enforce server-side authorization. Document storage keys are never public.
