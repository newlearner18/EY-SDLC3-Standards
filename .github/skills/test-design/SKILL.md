---
name: test-design
description: Create risk-based acceptance and regression tests for FastAPI product/inventory APIs and the React/Vite client.
---

# Test design

1. Translate each acceptance criterion into an observable result and link it to a test ID.
2. Identify success, error, boundary, and regression cases based on changed behavior.
3. For product/inventory behavior, consider active products, whitespace/case-insensitive search, no match, threshold default/zero/boundary/negative, missing ID, and price/stock validation as applicable.
4. Use synthetic isolated data. Do not use production customer records or secrets.
5. Backend: pytest and FastAPI `TestClient`; assert response status, payload, and stable errors.
6. Frontend: run configured tooling only. The current starter has no frontend test runner; its available check is `npm run build`.
7. Run focused tests, then the relevant suite. Report pass/fail, skipped checks, and uncovered risk honestly.

Do not alter expectations merely to make a failing test pass; confirm the requirement and fix the root behavior.
