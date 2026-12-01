# 2. Architecture and design

## Objective

Make cross-layer responsibilities, data contracts, security boundaries, failure behavior, and operational consequences explicit before implementation.

## Current architecture

- FastAPI route layer: `backend/app/main.py` owns HTTP routes, CORS, query constraints, response models, and HTTP failures.
- Pydantic models: `backend/app/models.py` defines product fields and validation.
- Service layer: `backend/app/services/product_service.py` owns in-memory catalogue and filtering behavior.
- React UI: `frontend/src/App.jsx` owns catalogue UI state and rendering.
- API adapter: `frontend/src/api.js` owns HTTP URLs and query encoding.
- Tests: `backend/tests/` verifies route behavior with `TestClient`.

## Design review requirements

- Draw or describe affected components and data flows; preserve route/model/service/API-adapter/component ownership.
- Define request/response schemas, validation limits, status codes, stable error details, and compatibility expectations.
- Record significant or irreversible decisions using `templates/architecture/adr.md`.
- Define how data is classified, minimized, retained, authorized, audited, and deleted if customer or payment information is introduced.
- For persistent or distributed workflows, define consistency, idempotency, concurrency, retries, and recovery behavior.
- Define observability, health checks, alerts, operational ownership, and rollout/rollback strategy.

## Exit gate

Reviewers can trace the design to requirements, identify trust boundaries and failure modes, and understand migration and rollback before code is merged.
