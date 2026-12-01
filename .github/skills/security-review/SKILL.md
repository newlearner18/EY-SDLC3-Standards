---
name: security-review
description: Review a Reliance Digital application change for security and privacy issues, especially API validation, authorization, customer data, secrets, and error handling.
---

# Security review

1. Read the diff and trace affected inputs, data, trust boundaries, and external dependencies.
2. Check validation, authorization and resource ownership, CORS, secret handling, logs, output/error leakage, dependency/workflow risk, and privacy.
3. Treat customer, payment, order, authentication, persistence, and deployment controls as required only when those features are in scope; identify absent controls as design requirements for future work.
4. Report concrete findings with severity, path/line, impact, preconditions, and remediation. Avoid speculative findings and do not include sensitive values.
5. State review scope, checks performed, and residual risk. If no actionable finding exists, say so plainly.

This is defensive review guidance; it does not replace dedicated security testing, threat modeling, or human approval.
