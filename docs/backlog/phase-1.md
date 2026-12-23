# Phase 1 backlog baseline

Priority is for sequencing the first usable release, not a reduction of the full Phase 1 scope in the master blueprint.

| Priority | Slice | Outcome | Acceptance evidence |
| --- | --- | --- | --- |
| P0 | Environment and fit-gap | Versioned sandbox, role/entity map, sample workflow, decisions log | Reproducible install notes; named owners; open questions recorded |
| P1 | Enquiry to project | Shared lead/quote/project records and revision history | Representative anonymized case completed without retyping customer/project data |
| P1 | Approval and access | Role checks and approval trail for quote/advance and project release | Unauthorized action denied server-side; approver/reason/time recorded |
| P2 | Purchase and stock | Net request, Director PO approval, receipt/QC, stock ledger and count variance | Partial receipt, rejection, over-budget exception, and no duplicate reservation demonstrated |
| P3 | HR/payroll | Attendance and one approved payroll scenario | HR/account owner verifies sample calculations and role-limited payslip access |
| P3 | Tally bridge | Idempotent integration and parallel close | Sanitized voucher sync, retry/reversal, reconciliation signed by accounts |
| P4 | Reports/communication/offline | Dashboard, Telegram reporting, narrow offline tasks, backup/restore | Role-filtered report, duplicate-delivery handling, sync conflict and restore evidence |
| P2 | ABC 360 assistant | Per-user API key, in-app chat, live ERP search, draft purchase and delivery documents | Each user connects their own key; tool actions use the current ERP session and leave documents in draft |

## Cross-cutting acceptance

Every slice needs requirement traceability, server-side authorization, audit history, safe revision behavior, migration/rollback notes, synthetic or anonymized data, owner sign-off, and explicit unverified items. AI may draft or recommend but cannot approve POs, payments, payroll, inventory adjustments, or production release.
