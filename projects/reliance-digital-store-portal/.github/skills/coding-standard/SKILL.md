---
name: coding-standard
description: Apply the Reliance Digital Store Operations Portal's established architecture, coding conventions, security requirements, error handling, and validation commands when implementing or modifying code.
---

# Coding Standard

Use this skill before writing or modifying code in this repository. Apply the project conventions below and consult [`../../instrutions/copilot-instructions.md`](../../instrutions/copilot-instructions.md) for the detailed repository guidance.

## Understand the change

1. Inspect the relevant existing implementation and trace cross-layer behavior before editing.
2. Keep the change within the existing application architecture. For product and inventory changes, check the API route, Pydantic model, service logic, frontend API adapter, React UI, and related tests as applicable.
3. If the requested behavior is ambiguous, ask for clarification before making assumptions that alter the API or user-visible behavior.

## Architecture and conventions

- Backend uses Python 3.11+, FastAPI, and Pydantic. Keep HTTP setup, routes, query validation, response models, and HTTP errors in `backend/app/main.py`; keep data models and constraints in `backend/app/models.py`; put reusable catalogue/inventory rules in `backend/app/services/`.
- Use `snake_case` for Python functions and variables and `PascalCase` for classes.
- Frontend uses JavaScript, React 18, and Vite. Keep HTTP requests in `frontend/src/api.js`; components should render and manage UI state rather than make direct fetch calls.
- Follow the React function-component and hooks patterns in `frontend/src/App.jsx`. Preserve loading, error, empty, and success states, and guard asynchronous state updates after unmount.
- Use ES modules, JSX, double-quoted strings, and semicolons as in the existing frontend source.
- Keep API paths under `/api`; use Pydantic response models and validate inputs at the API boundary.
- Preserve existing product behavior: active products only in list/low-stock results; case-insensitive, trimmed product-name search; low-stock threshold defaults to 5 and cannot be negative; missing products return 404 with `{"detail": "Product not found"}`.
- Product prices must be greater than zero and stock quantities non-negative. Display INR values using `toLocaleString("en-IN")`.
- Keep static routes before similar parameterized routes.

## Security and error handling

- Do not place secrets in source code or browser bundles. Do not log passwords, tokens, payment data, or personal customer information.
- Keep CORS origins allowlisted, especially when credentials are enabled.
- Validate untrusted input at the API boundary and enforce business rules in service logic where appropriate.
- Return stable, clear HTTP errors for expected failures. Never expose stack traces, raw exception text, secrets, or internal implementation details to clients.
- Authentication, authorization, customer data, payments, and orders are not implemented in the current starter. Treat them as explicit requirements when introduced; protected operations require server-side authorization and ownership checks.

## Tests and build

- Add focused pytest regression coverage for backend behavior changes. Use FastAPI `TestClient` and assert status codes and response JSON, including relevant invalid-input and not-found cases.
- From `backend`, run `python -m pytest`. A single test can be run with `python -m pytest tests/test_products.py::test_search_products`.
- From `frontend`, run `npm run build`. There is no configured frontend test runner or lint script.
- For changes spanning the API and UI, run both backend tests and the frontend build. Report checks that could not be run.
