---
name: Python backend conventions
description: Apply the Reliance Digital FastAPI backend architecture, validation, error handling, and testing patterns.
applyTo: "backend/**/*.py"
---

- Keep HTTP routes and transport-level validation in `backend/app/main.py`; keep Pydantic schemas in `backend/app/models.py`; put reusable business rules in `backend/app/services/`.
- Use `snake_case` for functions and variables and `PascalCase` for classes. Follow existing import grouping and type annotation patterns.
- Define response models on API routes. Validate request/query data at the boundary with Pydantic and FastAPI constraints; enforce business invariants in service logic too.
- Preserve product rules unless requirements explicitly change: active-only public lists, trimmed case-insensitive name search, low-stock `<= threshold`, default threshold 5, threshold minimum 0, positive price, non-negative quantity.
- Keep static routes before similar parameterized routes.
- Raise `HTTPException` for expected HTTP failures with stable, safe detail text. Do not return stack traces or raw internal exception messages.
- Add route-level pytest coverage through `TestClient` for success, validation, not-found, and relevant boundary behavior.
- Do not add persistence, authentication, or customer/order behavior implicitly. Design those separately with security and ownership checks.
