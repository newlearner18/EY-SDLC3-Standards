# 9. Governance and Level 3 maturity

## Definition

Level 3 in this framework means lifecycle processes are documented, consistently used across the team, measured for execution, and tailored only through governed exceptions. It does not assert an external maturity rating or certification.

## Governance

- Engineering owns architecture and implementation standards.
- Product owns business outcomes and acceptance.
- Security/privacy owners review relevant data and trust-boundary risks.
- QA/engineering owns test strategy and evidence.
- Operations owns readiness, monitoring, recovery, and support handoff.
- Repository owners maintain branch protection, access, Actions permissions, secret scanning, dependency alerts, environments, and required reviews.

## Minimum records

For each material change, preserve requirement/acceptance evidence, design decision where needed, review approvals, test results, security/risk disposition, release evidence, and operational handoff.

## Measures

Review a balanced set of measures quarterly, using trends rather than targets that encourage gaming:

- Requirement-to-test traceability and escaped defect trends.
- CI pass rate, time to feedback, and change failure/recovery trends.
- Open security findings by severity, age, and exception expiry.
- Release readiness evidence and rollback/recovery exercise completion.
- Incident corrective action age and recurrence.

Metrics must be used to improve systems, not to rank individuals. Record definitions, data sources, owners, and limitations before comparing periods.

## Tailoring and exceptions

An exception records the standard, affected scope, rationale, risk, compensating control, approver, owner, expiry/review date, and closure evidence. Expired exceptions are treated as non-compliance until renewed or resolved.

## Review cadence

Review this framework quarterly and after significant architecture, security, regulatory, incident, or delivery-process changes. Keep the standards repository's CI green and publish changes through reviewed pull requests.
