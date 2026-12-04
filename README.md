# EY-SDLC3-Standards

A reusable, project-tailored SDLC Level 3 framework for the Reliance Digital Store Operations Portal.

## What Level 3 means here

This framework uses “Level 3” to mean documented, repeatable lifecycle processes that are shared across the team and tailored through recorded decisions where a project needs a justified variation. It is an engineering operating framework, not a claim of CMMI appraisal, certification, or compliance with a particular regulatory standard.

The framework reflects the inspected application: Python 3.11+, FastAPI, Pydantic, pytest, React 18, JavaScript, and Vite. Its current backend is a read-only, in-memory product catalogue. Authentication, persistence, customer records, order processing, and deployment infrastructure are not present in the starter and are treated as future design requirements.

## Lifecycle

1. **Discover and plan** — record business outcomes, scope, risks, acceptance criteria, and traceability.
2. **Design** — review architecture, API contracts, data handling, threat model, and significant decisions.
3. **Implement** — follow repository boundaries, coding conventions, privacy requirements, and peer review.
4. **Verify** — run focused tests, API contract checks, frontend build, security checks, and regression coverage.
5. **Release** — build reproducibly, promote an immutable artifact, require environment approval, and maintain rollback readiness.
6. **Operate and improve** — monitor service health, respond to incidents, learn from defects, and revise standards.

Each lifecycle stage and its minimum evidence are detailed in [`docs/sdlc/`](docs/sdlc/). Templates are in [`templates/`](templates/).

## Repository map

- `.github/copilot-instructions.md` — repository-wide Copilot guidance.
- `.github/instructions/` — path-specific Python, React, and test guidance.
- `.github/agents/` — specialized role agents for requirements, architecture, implementation, testing, security, release readiness, and code review.
- `.github/skills/` — reusable on-demand workflows following the Agent Skills format.
- `.github/prompts/` — repeatable feature, defect, and release prompts.
- `.github/workflows/validate-framework.yml` — validates the presence of framework components.
- `.github/workflows/push-code-review.yml` — runs read-only Copilot review on pushes to `main` and `master`.
- `docs/sdlc/` — lifecycle policy, quality gates, testing, security, CI/CD, governance, and operations.
- `docs/engineering/` — coding conventions and API error contract.
- `templates/` — requirement, architecture, threat-model, test-plan, traceability, release, and incident records.
- `templates/github-actions/` — app-specific CI and CodeQL workflow templates; platform-neutral CD adoption guidance is in `docs/sdlc/07-release-and-delivery.md`.
- `projects/reliance-digital-store-portal/` — the portal project snapshot and its project-specific guidance.

## How to adopt

1. Review the framework with engineering, product, security, QA, and operations owners.
2. Copy or adapt the GitHub instructions, agents, skills, prompts, templates, and app CI workflow into the application repository.
3. Configure branch protection, required reviews, GitHub environments, secret scanning, dependency alerts, and deployment approvals in repository settings; files alone cannot enable those controls.
4. Decide and record deployment platform, support ownership, SLOs, data classification, retention, and recovery targets before enabling production delivery.
5. Tailor a policy only with an owner, rationale, risk, compensating control, and review date.
6. Review evidence and exceptions at least quarterly and after material incidents or architecture changes.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for framework changes and [`SECURITY.md`](SECURITY.md) for responsible disclosure and security expectations.

## Automated code review

The root-level [push code review workflow](.github/workflows/push-code-review.yml)
runs on pushes to `main` and `master`. It reviews the pushed diff against the
framework and portal guidance, then publishes findings to the Actions run summary.
The review is read-only and does not block pushes. The diff is sent to GitHub
Copilot for inference.
For a manual review of an earlier commit range, run the workflow with the full
base commit SHA; it reviews from that ancestor through the selected branch head.

To enable model access, add an authorized Copilot token as a repository Actions
secret named `COPILOT_PAT` (Settings → Secrets and variables → Actions). The
workflow passes it to the Copilot CLI at runtime; never commit or print the token.
If the secret is missing, the review job fails with a setup error.
