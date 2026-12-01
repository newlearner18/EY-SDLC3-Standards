# Repository guidance

This repository is the shared SDLC framework for the Reliance Digital Store Operations Portal. Use it as the source of development process guidance; do not treat it as application source code.

## Project architecture to preserve

- Backend: Python 3.11+, FastAPI, Pydantic. `backend/app/main.py` owns HTTP routes and request/response concerns; `backend/app/models.py` owns models and validation; `backend/app/services/` owns reusable business behavior.
- Frontend: React 18, JavaScript, Vite. Keep HTTP calls in `frontend/src/api.js`; components own presentation and UI state.
- Backend tests use pytest and FastAPI `TestClient`. The current frontend has a production build but no configured test runner or lint script.
- The starter's catalogue is in memory and read-only. Do not imply that persistence, customer records, authentication, order processing, or production deployment already exist.

## Change expectations

- Follow the lifecycle and quality gates in `docs/sdlc/`.
- Keep changes surgical and aligned with existing route/model/service/component boundaries.
- Update API model, service, route, frontend adapter/component, and tests together when a change crosses those boundaries.
- For significant changes, link the requirement to design decisions, risks, tests, and release evidence.
- Return stable, clear API errors. Never expose stack traces, raw exceptions, secrets, or customer data.
- Keep CORS explicitly allowlisted. Store secrets outside source and browser bundles.
- Treat authentication, authorization, personal data, payments, orders, persistence, and deployment as explicit design work. Require server-side authorization and ownership checks for protected resources.
- Add focused backend regression tests. Run `python -m pytest` from `backend`; run `npm run build` from `frontend`. Do not claim frontend tests or linting are configured unless they are added.
- Do not add a deployment workflow for an unspecified platform. Use the platform-neutral release controls in `docs/sdlc/07-release-and-delivery.md`.

## Specialized resources

Use the relevant agents in `.github/agents/`, skills in `.github/skills/`, prompts in `.github/prompts/`, and lifecycle templates in `templates/`. Agents and skills support developer judgment; they do not replace human review, required approvals, or repository controls.
