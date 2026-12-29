# Testing

## Automated backend tests

```bash
npm test --workspace backend
```

The suite currently covers:

- Public health response.
- Missing authentication.
- Frontend role-field rejection.
- Prompt-injection detection.
- AI safety notices.
- Missing Gemini/Groq key/model behavior.

Database-backed integration tests require MongoDB Atlas or MongoDB Memory Server.

## Frontend verification

```bash
npm run build
```

Check public routes, protected portals, form validation, loading states and API failures in the browser.

## Manual acceptance workflow

1. Start MongoDB and seed demo accounts.
2. Register a patient or sign in with the demo patient.
3. Search the hospital directory and submit an enquiry.
4. Sign in as demo admin and assign an approved hospital.
5. Sign in as demo hospital and submit a quotation.
6. Sign in as patient and view the quotation.
7. Create a travel request and verify notification persistence.
8. Upload only synthetic documents and exercise processing/review.
9. Test patient isolation and role restrictions with separate accounts.
