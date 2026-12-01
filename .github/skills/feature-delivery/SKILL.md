---
name: feature-delivery
description: Take a Reliance Digital feature from clarified requirements through architecture-aligned implementation, regression tests, review evidence, and release readiness.
---

# Feature delivery

1. Read the repo Copilot instructions and relevant backend/frontend code.
2. Identify the business outcome, acceptance criteria, affected layers, data classification, risks, and out-of-scope behavior. Ask only if ambiguity changes behavior or risk.
3. Follow the route → model → service and API adapter → component boundaries. Preserve current behavior unless acceptance criteria explicitly change it.
4. For significant architecture or sensitive-data changes, prepare/update an ADR and threat model before implementation.
5. Implement a focused change. Validate inputs and business constraints; use stable errors; do not expose secrets or raw internal errors.
6. Add regression tests linked to acceptance criteria. Use pytest/TestClient for backend; run the Vite build for UI or cross-layer changes.
7. Summarize changed behavior, tests run and results, residual risks, and release/rollback needs.

Current product data is in memory; no database, authentication, customer, order, or production deployment infrastructure exists. Do not assume these capabilities.
