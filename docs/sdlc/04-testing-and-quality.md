# 4. Testing and quality

## Test strategy

- **Unit/service tests:** verify business rules, constraints, and boundary values in isolation.
- **API tests:** exercise FastAPI routes with `TestClient`; assert status codes, schemas, and stable error details.
- **Frontend tests:** add component/accessibility tests when a test runner is adopted; currently the starter has no frontend test runner.
- **Integration tests:** verify real boundaries such as database, identity provider, or payment sandbox when those systems are introduced.
- **End-to-end tests:** cover critical customer journeys in a controlled environment before production rollout.
- **Non-functional tests:** plan performance, accessibility, resilience, and recovery validation based on feature risk.

## Reliance starter commands

From `backend`:

```powershell
python -m pytest
python -m pytest tests/test_products.py::test_search_products
```

From `frontend`:

```powershell
npm run build
```

## Required coverage

For each changed behavior, test the acceptance criteria and relevant error paths. Product/inventory tests should consider active/inactive behavior, empty and whitespace search, case-insensitive matching, no matches, threshold default/zero/boundary/invalid values, missing IDs, and field validation. Do not test only current fixture counts.

## Quality gates

- Run focused tests during development and the complete relevant suite before merge.
- Cross-layer changes require backend tests and frontend build.
- Use deterministic fixtures and synthetic data; never use real customer records or secrets.
- Record unrun tests and known gaps honestly. Do not convert a failing test into a pass by weakening the assertion without a requirement-backed reason.
- Add lint, type-check, accessibility, and frontend test tooling when adopted; do not claim tools are configured before they exist.
