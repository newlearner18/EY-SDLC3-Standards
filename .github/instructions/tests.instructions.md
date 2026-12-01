---
name: Testing conventions
description: Guide additions and changes to tests for this repository's backend API and frontend.
applyTo: "**/tests/**/*"
---

- Place backend tests under `backend/tests/` and use pytest with FastAPI `TestClient`.
- Assert observable status codes and response payloads, not just internal implementation details.
- Cover relevant success paths, query/model validation, not-found responses, boundary values, and regressions.
- For inventory or product changes, test active filtering, threshold boundaries, search normalization, and response fields as applicable.
- Keep tests isolated and deterministic; do not depend on production data, external services, or real customer information.
- Run `python -m pytest` from `backend`. Frontend test tooling is not configured in the starter; do not claim UI tests ran unless such tooling is added.
