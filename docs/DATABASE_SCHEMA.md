# Database Schema

MongoDB collections use Mongoose models and timestamps. ObjectId references establish the principal relationships.

- `users`: account identity, immutable role, status, password hash, session token version and optional hospital link.
- `patientprofiles`: patient-only preferences and optional phone/timezone fields.
- `hospitals`: demo or provider directory profile, specialties, city, owner, publication state and accreditation evidence.
- `doctors`: hospital-linked clinician profiles with review and publication state.
- `treatments`: active treatment catalog entries.
- `treatmentenquiries`: patient requirements, consent choices, status and hospital assignments.
- `quotations`: hospital-issued or indicative quotation versions and itemized estimates.
- `medicaldocuments`: private metadata, checksums, consented hospitals and local/object-storage key.
- `appointments`: patient requests and hospital proposals for assigned enquiries.
- `travelrequests`: non-clinical travel coordination requests.
- `notifications`: persistent recipient notifications.
- `auditlogs`: security-sensitive event metadata; IP addresses are hashed and content/tokens are not logged.

Accreditations are public only for `APPROVED` entries and never expose evidence storage keys. Quotations and medical documents must remain consent-controlled. Production documents require private S3-compatible storage with encryption and no public bucket access.
