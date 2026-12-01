# Coding standards

These conventions reflect the current Reliance Digital starter. Proposed standards for future capabilities are marked as required controls; they do not imply those capabilities already exist.

## Backend: Python, FastAPI, Pydantic

- Use `snake_case` for functions/variables and `PascalCase` for classes.
- Keep FastAPI setup, route functions, HTTP validation, response models, and HTTP failures in `backend/app/main.py`.
- Keep API data shapes and Pydantic validation in `backend/app/models.py`.
- Keep reusable product and inventory business rules in `backend/app/services/`; do not duplicate them in routes.
- Declare response models and use explicit validation constraints at request boundaries. Enforce domain rules in services where required.
- Preserve stable status codes and safe `detail` messages; do not expose stack traces or raw internal exception details.
- Use typed function signatures where they clarify contracts and keep service return types aligned with route responses.

## Frontend: JavaScript, React, Vite

- Use React function components and hooks, ES modules, JSX, double-quoted strings, and semicolons to match current files.
- Keep HTTP and query construction in `frontend/src/api.js`; components manage user interaction and UI state.
- Render loading, error, empty, and success states distinctly. Do not map failed requests to successful empty data.
- Encode query values with `encodeURIComponent`; guard asynchronous updates after unmount or cancel obsolete requests.
- Expose errors accessibly. Keep client messages safe and do not render raw server internals.
- Format INR using `toLocaleString("en-IN")`.
- Do not put secrets in frontend source or browser-visible configuration.

## Cross-layer contracts

- API route → model → service defines backend responsibilities.
- Frontend API adapter → component defines frontend responsibilities.
- Update affected layers and tests together when changing a contract or behavior.
- Keep static routes before similar parameterized routes.
- Current product behavior: active-only public lists; trimmed, case-insensitive name search; low-stock includes `stock_quantity <= threshold`; threshold defaults to 5 and has minimum 0; price is positive and quantity non-negative.
- Current missing-product behavior: HTTP 404 with `{"detail": "Product not found"}`.

## Future data and identity

Before adding customer, payment, order, or persistent inventory features, define data classification, minimization, retention, authorization, ownership, audit, deletion, concurrency, idempotency, and recovery requirements. Every protected operation must authorize server-side; never trust a client-supplied owner or role.
