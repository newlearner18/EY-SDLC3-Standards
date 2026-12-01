---
name: release-readiness
description: Evaluate a Reliance Digital change for release readiness and prepare evidence-based go/no-go, rollout, monitoring, and rollback guidance.
---

# Release readiness

1. Confirm release commit/artifact, requirement traceability, approvals, CI, test results, and security/dependency findings.
2. Review compatibility and migration safety, data/privacy controls, release notes, support owner, and communications.
3. Define rollout sequence, smoke tests, health/alert signals, stop thresholds, rollback/recovery steps, and responsible owners.
4. Require protected environment approval and least-privilege deployment credentials.
5. Use `templates/release/go-no-go.md` to record the decision and unresolved risks.

No deployment platform is configured in the inspected starter. Do not invent deployment commands, environments, URLs, or secrets. State what platform decisions and setup remain before enabling automated CD.
