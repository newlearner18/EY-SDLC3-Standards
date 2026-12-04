---
name: reliance-digital-coordination
description: Coordinate multi-role Reliance Digital Store Operations work across backend, frontend, testing, and review while protecting existing behavior.
---

# Reliance Digital Coordination

Use this workflow when a Reliance Digital Store Operations request needs coordination across multiple roles, layers, or agents. The **Reliance Digital Coordinator** is the primary owner of task assignment, integration, defect resolution, verification, and the final handoff.

## Before assigning work

1. Read the [project coding standard](../coding-standard/SKILL.md), [repository instructions](../../instrutions/copilot-instructions.md), and relevant sections of the README.
2. Inspect the requested feature's implementation, tests, callers, and current working-tree changes. Preserve unrelated user changes.
3. Write down the acceptance criteria, expected behavior, failure cases, affected layers, and existing features that must not regress.
4. Ask the user about any ambiguity that would materially change the API, business rules, security, or user-visible behavior.

## Assign bounded work

- Assign only the needed lanes: backend development, frontend development, testing, and independent code review.
- Prefer available project-specific specialist agents. Give each assignment an exact scope, exclusive files/ownership, dependencies, expected evidence, and a clear stop condition.
- Avoid concurrent edits to the same files. Keep integration and final delivery ownership with the coordinator.
- Implement within the existing architecture: FastAPI routes and HTTP errors in `backend/app/main.py`; Pydantic models in `backend/app/models.py`; reusable business rules in `backend/app/services/`; frontend requests in `frontend/src/api.js`; React rendering and state in `frontend/src/`.
- Keep test agents focused on test execution and reporting, not implementation edits. Have review happen after changes and checks are ready.

## Defect escalation

- In coordinator-led work, a delegated agent must not correct a defect in its own work. It stops changes in the affected scope and reports the file and location, reproduction or evidence, impact, and a possible correction to the coordinator.
- Testers and reviewers report defects to the coordinator without editing implementation files. Coordinator-led review is read-only.
- The coordinator triages reports, resolves confirmed issues with the smallest safe change, adds or requests focused regression coverage, and reruns the affected checks.
- Escalate unclear or conflicting behavior to the user rather than guessing.

## Track and reconcile progress

- Maintain a task ledger with the owner/lane, pending/active/blocked/done status, dependencies, files changed, check results, and next action. Use session todo tracking when available.
- Reconcile API contracts, validation constraints, error responses, and UI expectations before integrating dependent work.
- Ensure changes do not regress product listing, name search, low-stock filtering, or other relevant existing functionality.
- Keep a list of modified files and explicitly identify blocked or unfinished work.

## Validate and hand off

- Add focused tests for introduced behavior, invalid inputs, unavailable resources, and relevant failure paths.
- Run backend checks with `python -m pytest` from `backend`; run frontend checks with `npm run build` from `frontend`. For cross-layer changes, run both.
- Investigate failures, resolve confirmed defects as coordinator, and rerun affected checks. Report exact commands and results; do not claim unrun checks passed.
- Summarize delivered behavior, assignments and outcomes, modified files, validation results, assumptions, unresolved findings, and pending next steps. State whether work is complete.
