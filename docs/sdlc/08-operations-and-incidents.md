# 8. Operations and incident response

## Operational readiness

Before production, define service owner, on-call/escalation path, health and readiness signals, SLOs, alert thresholds, log/metric access, data retention, backup/recovery, dependency contacts, and support communications.

Current starter health route: `GET /health`. It reports process-level application health only; do not treat it as proof of database, dependency, or end-to-end availability if those are added.

## Incident handling

1. Declare severity and incident lead; prioritize customer safety, privacy, and service restoration.
2. Contain the impact without destroying evidence. Revoke exposed credentials and isolate affected systems when needed.
3. Assess affected data, users, time window, integrity, and downstream systems; escalate to privacy/legal/security owners as required.
4. Communicate through approved channels; follow contractual and legal notification timelines.
5. Restore safely, validate critical journeys, and monitor for recurrence.
6. Record timeline, impact, root/contributing causes, response effectiveness, and owned corrective actions in `templates/operations/incident-review.md`.

## Continuous improvement

Review incidents, escaped defects, test gaps, release failures, exceptions, and SLO trends. Convert findings into prioritized actions with accountable owners and due dates; update policy and automation to address systemic causes.
