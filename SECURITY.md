# Security Policy

## Scope and current application context

This framework applies to the Reliance Digital Store Operations application and its development lifecycle. The inspected starter currently has a product catalogue API and does not implement authentication, customer data, payments, orders, persistence, or production hosting. Treat those capabilities as security-sensitive future work and design controls before implementation.

## Reporting a vulnerability

Do not disclose suspected vulnerabilities publicly or include secrets or personal data in an issue. Report through the repository's private vulnerability reporting channel when enabled, or contact the repository maintainers through an approved private channel. Include affected component, impact, safe reproduction details, and mitigations if known.

## Required security controls

- Keep credentials, tokens, private keys, and customer data out of source, logs, artifacts, and prompts.
- Use least privilege for application identities, GitHub Actions permissions, repository collaborators, and deployment environments.
- Validate all untrusted input at the API boundary and enforce authorization and resource ownership on the server.
- Keep CORS origins explicitly allowlisted; do not enable wildcard origins with credentials.
- Use TLS for service communication and approved encryption for sensitive persisted data.
- Review dependencies and generated artifacts; remediate known vulnerabilities or document an approved, time-bounded exception with compensating controls.
- Require security review and a threat model for authentication, authorization, customer data, payments, order lifecycle, or material trust-boundary changes.
- Do not expose stack traces, secrets, internal paths, or raw infrastructure errors to clients.

## Response

Follow [`docs/sdlc/08-operations-and-incidents.md`](docs/sdlc/08-operations-and-incidents.md): contain, preserve evidence, assess impact, notify appropriate owners, remediate, verify, and record lessons learned. Follow legal, contractual, and organizational notification requirements; this document does not replace them.
