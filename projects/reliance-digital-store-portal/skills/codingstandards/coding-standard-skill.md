# Reliance Digital Project Coding Standards

These standards capture conventions and architecture present in the current repository. Keep future changes aligned with these patterns; update the standards when the project adopts new tooling or architecture.

## Technology

- Backend: Python 3.11+, FastAPI, Pydantic, Uvicorn, and pytest.
- Frontend: JavaScript with React 18 and Vite.
- The product catalogue is currently in memory. There is no database, authentication, customer-data storage, or order-processing implementation.

## Architecture and ownership

- `backend/app/main.py` owns FastAPI setup, CORS, routes, query validation, response models, and HTTP-level error handling.
- `backend/app/models.py` owns Pydantic models and field constraints.
- `backend/app/services/product_service.py` owns reusable catalogue and inventory behavior.
- `backend/tests/` contains backend pytest tests. Use FastAPI `TestClient` to test observable route behavior.
- `frontend/src/main.jsx` mounts the React application.
- `frontend/src/App.jsx` owns catalogue UI state and rendering, including loading, error, and empty states.
- `frontend/src/api.js` owns frontend HTTP calls and API URL/query construction. Do not put fetch calls directly in React components.
- For cross-layer changes, trace and update all affected layers: model, service, route, frontend API adapter, component, and tests.

## Python and API conventions

- Use Python `snake_case` for functions and variables; use `PascalCase` for classes such as Pydantic models.
- Keep route handlers focused on HTTP concerns and delegate reusable business logic to service functions.
- Keep product endpoints under `/api/products`; the health endpoint is `/health`.
- Declare static routes such as `/api/products/low-stock` before parameterized routes such as `/api/products/{product_id}` when paths overlap.
- Declare response models on routes and use Pydantic field constraints for data validation. Product price must be greater than zero and stock quantity must be non-negative.
- Validate query constraints at the API boundary. The low-stock `threshold` is an integer, defaults to 5, and has a minimum of 0.
- Use `HTTPException` for expected HTTP failures with stable, clear details. Missing products return 404 with `{"detail": "Product not found"}`.
- Preserve current catalogue semantics: listing and low-stock results exclude inactive products; search trims whitespace and matches product names case-insensitively; low-stock includes stock quantities less than or equal to the threshold.
- Do not expose stack traces, raw exception text, secret values, internal paths, or database errors to clients.

## React and JavaScript conventions

- Use React function components and hooks, as in the current `App.jsx`.
- Use ES module imports/exports and JSX. Existing frontend source uses double-quoted strings and semicolons.
- Keep requests in the API adapter and represent loading, error, empty, and success states in the component.
- Encode query values with `encodeURIComponent`.
- Guard asynchronous state updates when a request can finish after component unmount, following the existing `isMounted` pattern.
- Expose user-facing errors accessibly (currently with `role="alert"`).
- Format product prices using `toLocaleString("en-IN")`.
- Keep API failure messages user-safe; do not display raw internal exception details.

## Security and customer information

- Do not put secrets in source code or browser bundles. Browser-visible configuration is not secret storage.
- Do not log request bodies, passwords, tokens, payment details, or customer personal information.
- Keep CORS origins explicitly allowlisted. Do not replace the current allowlist with a wildcard for a credentialed API.
- Validate all untrusted input at the API boundary and enforce business rules in service logic where appropriate.
- Treat authentication, authorization, personal data, payments, sessions, and orders as requirements to design explicitly when introduced.
- Protected customer or order operations must perform server-side authorization and ownership checks; frontend state is not an authorization control.

## Testing and build commands

Run backend tests from `backend`:

```powershell
python -m pytest
python -m pytest tests/test_products.py
python -m pytest tests/test_products.py::test_search_products
```

Backend route tests should assert status codes and JSON responses. Cover successful behavior, invalid inputs, not-found cases, and relevant filtering behavior. Add focused regression tests for changed behavior.

Run the frontend production build from `frontend`:

```powershell
npm run build
```

There is currently no frontend test runner or configured lint script. Run backend tests and the frontend build when a change spans the API and UI.
