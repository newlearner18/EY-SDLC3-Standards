# 5. Security and privacy

## Secure-by-design requirements

- Identify assets, actors, trust boundaries, abuse cases, and mitigations before implementing sensitive features. Use `templates/security/threat-model.md`.
- Collect only data necessary for a documented purpose. Define lawful basis/consent where applicable, retention, access, export, correction, and deletion with privacy owners.
- Authenticate users and authorize every protected action server-side. Enforce object-level ownership on reads and writes; deny by default.
- Validate and constrain input; encode output; use parameterized database operations; protect state-changing requests against replay/CSRF as applicable.
- Use TLS in transit and approved encryption/key management at rest. Do not create custom cryptography.
- Store secrets only in an approved secret manager or protected environment configuration; rotate and scope credentials.
- Keep logs free of credentials, tokens, payment details, and unnecessary personal data. Apply access control and retention to logs.
- Keep CORS, HTTP methods, headers, and origins to the minimum required. CORS is not authentication.
- Review dependencies, container/build artifacts, and workflow permissions. Fix critical/high findings before release or obtain a documented time-bounded exception.
- Apply rate limits, abuse protection, and safe error messages to externally reachable endpoints according to threat and traffic analysis.

## Security review triggers

Require security review for new identity/session flows, role/ownership logic, customer data, payment/order workflows, database access, file uploads, external service integrations, cryptographic changes, secrets, and deployment trust boundaries.

## Existing starter

The current app has a single explicit CORS origin and no authentication or customer data. It uses read-only API routes and static in-memory records. Future expansion must add security controls as part of design, not as a post-release patch.
