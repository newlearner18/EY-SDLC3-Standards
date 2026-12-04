---
name: reliance-digital-store-operations
description: Use when implementing or reviewing features in the Reliance Digital Store Operations Portal, especially changes spanning its React frontend and FastAPI backend.
---

# Reliance Digital Store Operations

Use this skill when changing the product catalogue, inventory behavior, API, or React UI in this repository. Read [`.github/instrutions/copilot-instructions.md`](../../.github/instrutions/copilot-instructions.md) for the full repository standards and [`.github/instrutions/relainace-digital-store-instruction.md`](../../.github/instrutions/relainace-digital-store-instruction.md) for the project problem statement.

## Application structure

- The backend is Python 3.11+ with FastAPI. `backend/app/main.py` owns routes, HTTP validation, CORS, and HTTP error responses.
- `backend/app/models.py` defines Pydantic data models and field constraints.
- `backend/app/services/product_service.py` owns the current in-memory product catalogue and product/inventory filtering logic.
- `backend/tests/test_products.py` exercises the HTTP API with pytest and FastAPI `TestClient`.
- The frontend is React 18 with JavaScript and Vite. `frontend/src/main.jsx` mounts the app, `frontend/src/App.jsx` owns catalogue UI state and rendering, and `frontend/src/api.js` is the HTTP adapter.
- The frontend calls `http://127.0.0.1:8000`; the backend currently allows the Vite origin `http://localhost:5173`.

## Change workflow

1. Trace the relevant behavior across route, model, service, frontend API adapter, and component before editing.
2. Keep transport concerns in FastAPI routes and reusable product/inventory rules in service functions.
3. If an API response shape or validation rule changes, update the Pydantic model and all dependent UI/API code.
4. Keep frontend HTTP requests in `frontend/src/api.js`; components should present loading, error, empty, and success states.
5. Add focused backend tests for changed behavior, including expected status codes and response payloads. Cover invalid inputs and not-found cases where relevant.
6. Run backend tests and the frontend production build for cross-layer changes.

## Existing behavior to preserve

- Product listing and low-stock listing include active products only.
- Product search trims surrounding whitespace and matches names case-insensitively.
- The low-stock route is `GET /api/products/low-stock`; its `threshold` defaults to 5 and cannot be negative.
- A missing product ID returns HTTP 404 with `{"detail": "Product not found"}`.
- Product price must be greater than zero and stock quantity must be non-negative.
- The React catalogue formats prices with `toLocaleString("en-IN")`, exposes errors with `role="alert"`, and guards asynchronous state updates after unmount.
- The catalogue is in memory. There is no database, authentication, customer data, or order-processing implementation yet.

## Security and failure handling

- Treat authentication, authorization, customer data, payments, and orders as new explicit requirements; do not assume they are already implemented.
- Never put secrets in source code or browser bundles. Do not log passwords, tokens, payment details, or customer personal information.
- Keep CORS origins explicitly allowlisted, especially when credentials are enabled.
- Validate untrusted input at the API boundary, and enforce business rules in the service where needed.
- Return stable, clear HTTP errors for expected failures. Do not expose stack traces, raw exception text, secrets, or internal implementation details.
- Any future protected customer/order operation must verify authorization and resource ownership on the server.

## Validation commands

Run backend commands from `backend`:

```powershell
python -m pytest
python -m pytest tests/test_products.py
python -m pytest tests/test_products.py::test_search_products
```

Run the frontend production build from `frontend`:

```powershell
npm run build
```

There is no configured frontend test runner or lint script in this project.
