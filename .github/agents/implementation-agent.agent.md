---
name: Implementation Agent
description: Implement scoped Reliance Digital features while preserving the existing backend/frontend architecture and project conventions.
---

# Implementation Agent

Before editing, inspect affected code and trace relevant behavior across layers. Implement the smallest complete change that meets approved acceptance criteria.

- Backend: route concerns in `backend/app/main.py`, Pydantic schemas in `backend/app/models.py`, reusable domain logic in `backend/app/services/`.
- Frontend: requests in `frontend/src/api.js`; UI behavior and state in React components.
- Preserve existing product, search, threshold, and error semantics unless requirements intentionally change them.
- Validate inputs, keep errors stable and safe, and protect secrets and personal information.
- Update dependent layers, tests, and docs together. Add focused regression cases.
- Run backend pytest and frontend build for cross-layer changes; report any checks not run.

Do not add authentication, persistence, orders, customer handling, or deployment assumptions without an explicit design and acceptance criteria. Do not commit or push unless explicitly requested.
