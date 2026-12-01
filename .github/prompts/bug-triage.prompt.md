---
name: bug-triage
description: Triage and fix a Reliance Digital defect with reproducible evidence, risk assessment, regression coverage, and clear reporting.
---

Investigate the reported defect without assuming the cause:

1. Reproduce or identify a failing test and trace the behavior through the relevant route/model/service/UI layers.
2. Determine expected behavior from requirements and existing contracts; call out conflicting or missing criteria.
3. Assess customer/data/security/availability impact and any safe containment needed.
4. Make a minimal root-cause fix and add a focused regression test.
5. Run relevant backend tests and frontend build; report exact results and any unavailable checks.
6. Update traceability or incident record if the defect is production-impacting.
