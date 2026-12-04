# Reliance Digital Store Operations Portal

## Build and run

The repository has two independent applications.

Backend (Python 3.11+):

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
python -m pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

- API: http://127.0.0.1:8000
- Interactive API docs: http://127.0.0.1:8000/docs

Frontend:

```powershell
cd frontend
npm install
npm run dev
```

Vite normally serves the React app at http://localhost:5173.

## Tests and validation

Backend tests use pytest. Run them from the `backend` directory:

```powershell
cd backend
python -m pytest
```

Run one test module:

```powershell
python -m pytest tests/test_products.py
```

Run one test function:

```powershell
python -m pytest tests/test_products.py::test_search_products
```

Frontend validation commands:

```powershell
cd frontend
npm run build
npm run preview
```

There is currently no frontend test runner or configured lint script.

## Architecture

- `backend/app/main.py` defines the FastAPI application, CORS policy, routes, and HTTP status handling.
- `backend/app/models.py` contains Pydantic response/request models. `Product` is the shared product representation.
- `backend/app/services/product_service.py` owns the current in-memory product catalogue and search/filter operations. There is no database layer yet.
- `backend/tests/test_products.py` exercises the HTTP API through FastAPI's `TestClient`; route-level behavior is the primary test pattern.
- `frontend/src/main.jsx` mounts the React application in strict mode.
- `frontend/src/App.jsx` owns catalogue UI state, loading/error handling, search input, and the product table.
- `frontend/src/api.js` is the frontend HTTP adapter; it holds the backend base URL and constructs API calls.

The frontend calls the backend at `http://127.0.0.1:8000`. FastAPI allows the Vite development origin `http://localhost:5173` through CORS.

## Repository conventions

- Keep API routes under `/api` (for example, `/api/products`) and expose health at `/health`.
- Keep HTTP routing and response-model declarations in `app/main.py`; keep catalogue and filtering logic in `app/services/product_service.py`.
- New product fields should be added to `app/models.py` and reflected in the service data. Pydantic constraints are used for price and stock validation.
- Product searches are case-insensitive, trim surrounding whitespace, and apply to product names.
- Low-stock results include active products whose `stock_quantity` is less than or equal to a `threshold`; the route defaults to 5 and rejects negative thresholds.
- Preserve active-product filtering in public catalogue and low-stock operations. `get_product` may resolve a product by ID, while the list operations exclude inactive products.
- Frontend API functions live in `frontend/src/api.js`; components should consume these functions rather than calling `fetch` inline.
- Add or extend route-level pytest coverage when changing API behavior. Use `TestClient` and assert status codes and JSON payloads, as in `backend/tests/test_products.py`.
- No authentication, persistence, or database is implemented in the starter. Do not assume CRUD or mutation behavior that the current service does not provide.

## API and error-handling standards

- Use FastAPI route functions for transport concerns and Pydantic models for validated response shapes.
- Put reusable catalogue behavior behind service functions rather than implementing filtering or in-memory catalogue rules in route handlers.
- Keep static routes, such as `/api/products/low-stock`, before parameterized product routes when adding routes with similar prefixes.
- Use `HTTPException` for expected HTTP failures and return a clear, stable `detail` message. Missing products currently use status 404 with `{"detail": "Product not found"}`.
- Preserve and document non-2xx behavior in pytest coverage. Validate query constraints at the API boundary with FastAPI `Query` constraints rather than in ad hoc route branches.
- Never expose stack traces, internal paths, secret values, database errors, or raw exception text to API consumers.
- Search input must be sanitized or encoded at the boundary: the frontend uses `encodeURIComponent`, and backend search logic strips whitespace and performs case-insensitive matching.

## Security and customer-data boundaries

- This starter is an in-memory catalogue and has no authentication or customer-data storage. Treat authentication, authorization, personal data, payment data, and session handling as explicit feature requirements rather than implicit service behavior.
- Do not log request bodies, passwords, tokens, payment details, or personal customer information.
- Keep secrets in environment-specific configuration, never in source files or React bundles. Browser-visible configuration is not secret storage.
- Preserve CORS as an allowlist. Update `allow_origins` deliberately if a frontend origin changes; do not replace it with a blanket wildcard for a credentialed API.
- Validate all values crossing the API boundary. Pydantic field constraints must be used for typed data; also enforce business constraints in service logic where FastAPI cannot.
- Never weaken validation or error handling to make a test or UI pass.
- In future customer/order features, require server-side authorization for both ownership checks and protected operations. Do not rely on frontend state or hidden fields.

## Testing standards

- Backend tests belong under `backend/tests/` and use pytest plus FastAPI `TestClient`.
- Run the complete suite from `backend` with `python -m pytest`.
- Run one module with `python -m pytest tests/test_products.py`.
- Run one test with `python -m pytest tests/test_products.py::test_search_products`.
- Route tests should assert HTTP status and response JSON, and should cover success, validation errors, not-found cases, and relevant filtering behavior.
- When service behavior changes, add a focused pytest case that fails for the old behavior rather than changing only implementation data or expected counts.
- Frontend changes should at minimum pass `npm run build`. The project has no configured frontend test runner or lint script, so do not invent or document commands that do not exist.
- Run backend tests and the frontend build together when a change crosses the API/frontend boundary.

## Cross-layer change checklist

- Update `backend/app/models.py` when a product response shape or validation rule changes.
- Update `backend/app/services/product_service.py` for catalogue filtering and inventory behavior.
- Update `backend/app/main.py` for route, status, query-validation, CORS, or response-model changes.
- Update `frontend/src/api.js` for HTTP URLs, query encoding, and response/error handling.
- Update `frontend/src/App.jsx` for user-visible loading, empty, and error states.
- Keep the existing React 18 hooks pattern and `isMounted` guard when asynchronous requests can finish after a component unmounts.
- Format INR prices with `toLocaleString("en-IN")`; preserve the existing product-table semantics and accessible status/error elements.
