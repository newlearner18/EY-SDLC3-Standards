# 6. Continuous integration

## Pull request pipeline

Use independent jobs for backend tests and frontend build. Fail the check on test/build errors. Add dependency and static security checks, secret scanning, and code analysis as they are enabled for the project. CI credentials use least privilege and read-only permissions unless a specific job requires more.

The copy-ready app workflow is [`templates/github-actions/reliance-portal-ci.yml`](../../templates/github-actions/reliance-portal-ci.yml). It assumes the app's `backend/requirements.txt`, `backend/tests/`, `frontend/package.json`, and committed `frontend/package-lock.json`.

## Workflow security

- Set explicit workflow and job `permissions`; default to read-only.
- Pin third-party actions to reviewed immutable commit SHAs in production use, with version comments and a recurring update process.
- Do not run untrusted pull request code with write-capable secrets or privileged `pull_request_target` workflows.
- Protect secrets; prefer short-lived identity federation over static credentials.
- Treat workflow artifacts as immutable release inputs; do not rebuild separately for each environment.
- Restrict deployment jobs to protected GitHub environments with required reviewers and environment-scoped secrets.

## Framework repository checks

`/.github/workflows/validate-framework.yml` checks required documents exist. The app CI template is not activated here because this standards repository intentionally does not contain application source. Update the structure check when required framework components move or are renamed.
