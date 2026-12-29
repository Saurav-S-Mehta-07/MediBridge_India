# Requirements

## Product scope

The presentation describes a coordinated journey from initial enquiry through provider discovery, estimates, travel support, treatment coordination and follow-up. Phase 1 establishes the public product experience and technical foundations.

## Public pages

Home; About; Hospitals and hospital details; Doctors and doctor details; Treatments; How it works; Travel assistance; AI assistance; Contact; FAQ; Login; Registration; Privacy; Terms.

## Initial portal foundations

Patient, hospital and admin route/layout placeholders. All sample entities and dashboard activity are demonstration content; no workflow is connected to persistence in Phase 1.

## Non-functional requirements

- Responsive and keyboard-accessible navigation and controls.
- Clear loading/error/fallback handling for external imagery.
- Feature-oriented frontend and MVC backend boundaries.
- No claims of verified credentials, partnership, availability, pricing, clinical suitability or outcomes without approved evidence.
- Health information is sensitive; future implementation requires consent, minimization, access controls and an appropriate privacy/security review.

## Deferred phases

Authentication, MongoDB models, patient/hospital workflows, quotation persistence, private document storage, AI integrations, analytics and deployment are intentionally deferred. See the supplied `prompt.txt` for subsequent phase requirements.
