# 3. Implementation and review

## Implementation rules

- Keep API transport, model validation, service logic, and UI/API concerns within the existing boundaries.
- Validate untrusted data at system boundaries and enforce domain invariants in service logic.
- Keep secrets out of source, browser bundles, logs, prompts, test fixtures, and artifacts. Use approved secret stores and environment-specific configuration.
- Use explicit allowlists for CORS, authorization, and accepted inputs. Never trust a client-supplied identity or ownership claim.
- Keep changes small enough to review and avoid unrelated refactors.
- Update docs, API contracts, tests, and operational notes when behavior changes.

## Pull request review

Every change requires at least one reviewer other than the author, subject to team branch-protection policy. Require domain review for API/data changes and security review for authentication, authorization, customer/payment data, cryptography, external integrations, or trust-boundary changes.

Reviewers verify:

1. Requirement and acceptance criteria are met without unintended scope.
2. Architecture boundaries and compatibility are preserved.
3. Validation, error behavior, privacy, and authorization are correct.
4. Tests exercise behavior and important edge cases.
5. Observability, rollout, rollback, and documentation are adequate.

## Exit gate

Required reviews are approved, conversations are resolved, CI is green, and traceability is updated before merge. Exceptions need an owner, rationale, compensating control, expiry, and approval.
