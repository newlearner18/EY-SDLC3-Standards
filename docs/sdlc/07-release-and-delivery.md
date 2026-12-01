# 7. Release and continuous delivery

## Release controls

1. Confirm acceptance criteria, required reviews, CI, security findings, migrations, and operational readiness.
2. Build one immutable artifact from a reviewed commit; record commit SHA, dependency lockfiles, build provenance, and test results.
3. Promote the same artifact through non-production and production environments; do not rebuild from mutable branch state.
4. Require authorized approval for production and separate deployment credentials from CI validation credentials.
5. Use backward-compatible changes, staged rollout, and feature flags where appropriate. Define rollback and data recovery before deployment.
6. Verify health, key business journeys, logs, and alerts after rollout; stop or roll back when agreed health criteria fail.
7. Record release version, owner, changes, known risks, approvals, and outcome.

## Deployment platform

The inspected project has no deployment target, cloud provider, container setup, production environment, or deployment credentials. This framework therefore defines platform-neutral gates rather than inventing a deployable workflow. Select a platform and document environment protection, identity, network, secrets, artifact storage, migrations, monitoring, recovery, and support ownership before enabling continuous deployment.

## Release gate

No production release proceeds with unresolved critical/high security findings, failing required checks, missing approval, unreviewed data migration, or no tested recovery path. Any exception must be risk-accepted by the designated owner with expiry and compensating controls.
