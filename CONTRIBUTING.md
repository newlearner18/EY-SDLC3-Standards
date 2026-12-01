# Contributing

## Change process

1. Open an issue or feature brief that identifies the business outcome, scope, acceptance criteria, and affected lifecycle stages.
2. For architecture, data, API, security, or deployment changes, include the relevant ADR, contract, threat model, or rollout plan.
3. Create a focused branch and pull request. Link requirements, tests, and risks so reviewers can trace the change.
4. Request review from the code owner and relevant domain reviewer. Security-sensitive changes require security review.
5. Resolve review threads, pass required checks, and merge using the repository's protected-branch policy.

## Framework quality

- Keep policies specific to the Reliance Digital starter and distinguish current implementation from future requirements.
- Use normative language consistently: **MUST** for required controls, **SHOULD** for the default with documented exceptions, and **MAY** for optional practices.
- Do not claim a certification, compliance status, deployment capability, or control that has not been verified.
- Keep examples safe to copy: no real secrets, customer data, unpinned untrusted scripts, or assumed cloud provider.
- Verify relative links and workflow YAML after changing framework files.
- Add or update a template when a required lifecycle record has no usable format.

## Pull requests

Pull requests should state purpose, scope, risk, validation performed, and any unverified assumptions. Use the repository pull request template when available. Do not include generated dependencies, local environments, credentials, or build output.
