# Reliance Digital – Store Operations Portal

A small starter repository for the Reliance Digital case study. It provides a product catalogue and inventory view that can be extended by a development team using an AI coding assistant.

## Technology stack
- Backend: Python 3.11+, FastAPI
- Frontend: React 18, Vite, JavaScript
- Tests: pytest

## Repository layout
```text
reliance-digital-store-portal/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py
│   │   └── services/
│   │       └── product_service.py
│   ├── tests/
│   │   └── test_products.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

## Run the backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API: http://127.0.0.1:8000
API docs: http://127.0.0.1:8000/docs

## Run the frontend
In a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite (normally http://localhost:5173).

## Run backend tests
```bash
cd backend
python -m pytest
```

## Current functionality
- List products
- View a product by ID
- Search products by name
- View low-stock products
- Update an existing product's stock quantity from the employee-facing product list
- Use the standalone calculator for addition, subtraction, multiplication, and division

### Update product stock

The API accepts a non-negative integer stock quantity for an existing product:

```http
PATCH /api/products/{product_id}/stock
Content-Type: application/json

{"stock_quantity": 8}
```

The response is the updated `Product`. Invalid quantities return 422, and an unknown
product returns `404 {"detail": "Product not found"}`. Stock changes are held in the
in-memory catalogue and are not persisted across backend restarts.

## AI-assisted development workflow

Follow these steps for each change so implementation, validation, and review remain consistent:

For multi-layer or multi-role work, use the **Reliance Digital Coordinator**
(`.github/agents/reliance-digital-coordinator.agent.md`) as the primary agent.
Apply the [Reliance Digital Coordination skill](./.github/skills/reliance-digital-coordination/SKILL.md)
for its task assignment, tracking, defect escalation, and handoff workflow.
It assigns backend, frontend, testing, and read-only review lanes, tracks task
status and modified files, resolves integration issues, and owns corrections.
During coordinator-led work, agents report defects in their own work instead of
correcting them; the coordinator triages and fixes those issues.

1. **Understand the project.** Read [the repository instructions](./.github/instrutions/copilot-instructions.md) and [the coding-standard skill](./.github/skills/coding-standard/SKILL.md). Inspect the relevant implementation, tests, and callers before proposing a change. The backend is FastAPI/Pydantic; the frontend is React/Vite.
2. **Define the requirement.** Record the user workflow, expected behavior, acceptance criteria, and failure cases. Confirm whether the request is within the existing in-memory catalogue or introduces new persistence, authentication, customer data, or other business rules. Clarify material ambiguities before changing behavior.
3. **Implement in the right role and layer.** The coordinator assigns backend and frontend work to the appropriate available implementation agents. Keep routes and HTTP validation in `backend/app/main.py`, models in `backend/app/models.py`, reusable catalogue rules in `backend/app/services/product_service.py`, frontend requests in `frontend/src/api.js`, and UI state/rendering in `frontend/src/`.
4. **Test and document the change.** Add focused backend regression tests for changed behavior and edge cases. Run `python -m pytest` from `backend`; run `npm run build` from `frontend` for frontend changes. Update directly related documentation and report any check that could not be run.
5. **Review independently.** Use the **Regression Code Reviewer** after implementation to check the change against its acceptance criteria, surrounding behavior, and project standards. In coordinator-led work, review is read-only and findings go to the coordinator for resolution.
6. **Hand off clearly.** Summarize changed behavior, files or layers affected, tests/builds run and results, assumptions, and remaining work. Do not claim unrun checks passed.

The coordinator assigns testing and relevant documentation to avoid overlapping work. Keep implementation, testing, and review responsibilities distinct, and do not have agents modify the same files concurrently.

### Automated review on pushes to master

When this project is the repository root, the [push code review workflow](./.github/workflows/push-code-review.yml)
runs a read-only Copilot review for each push to `master`. In this standards
repository, nested workflow files are not activated; the active workflow is the
[repository-level push review](../../.github/workflows/push-code-review.yml),
which also runs on `main`. The review publishes findings to the Actions run
summary and does not change code or block pushes. The dedicated instructions are in
[the push reviewer profile](./.github/agents/push-code-reviewer.agent.md).
The workflow also supports a manual review of a commit range when given the full
base commit SHA.

To enable model access, add an authorized Copilot token as a repository Actions
secret named `COPILOT_PAT` (Settings → Secrets and variables → Actions). The
workflow passes it to the Copilot CLI at runtime; never commit or print the token.
If the secret is missing, the review job fails with a setup error.

### Current boundaries

The starter provides an in-memory product catalogue, product lookup, name search, a low-stock API endpoint, and stock quantity updates. It does not implement persistent inventory, low-stock notifications, authentication, order processing, customer complaints, sales tracking, or store performance reports. Treat these as separate requirements; do not imply that they already exist or introduce unrequested business rules.

## Case-study extension
The development team wants AI-assisted changes to follow consistent repository conventions, project-specific expectations, quality practices, and safe-change boundaries. Use this repository to inspect the existing application and establish a consistent approach before asking the coding assistant to implement a new feature.

Do not assume that every future project will use this technology stack. The practices you establish should be adaptable to other languages and frameworks.
