# Phase 1 fit-gap: Core ERP and administration

## Goal

Prove that a representative ABC order can be recorded, approved, and followed through shared ERPNext records, then identify the changes required before expanding into purchasing, stock, HR/payroll, accounting, reporting, and offline work.

This is a planning baseline, not a claim that any workflow is deployed or production-ready.

## First pilot flow

| Step | Candidate ERPNext record | Evidence to verify |
| --- | --- | --- |
| Enquiry | Lead and/or Opportunity | Lead source, division, site, contact, owner, visit/follow-up history |
| Estimate and quotation | Quotation | Versioned quote, items/rates/tax/terms, expected margin visibility, approval record |
| Customer acceptance | Quotation and Sales Order | Accepted revision, customer approval, advance verification, exception trail |
| Project handoff | Project | Project code, accountable lead, stage, dates, next action, linked sales records |
| Daily review | List/report/dashboard | Due work, owner, blocker, missing input, next action |

The exact record mapping is pending a fit-gap demonstration with real, anonymized ABC examples. Do not create parallel ABC records if native documents can safely hold the needed process.

## Questions to resolve with process owners

- Which record is the source of truth for an enquiry before a customer is confirmed?
- What quotation approval and revision steps occur today, and who can approve each step?
- Is the 50% advance a firm release rule for every project or a configurable target with logged exceptions?
- Which drawing approval evidence is required in Phase 1 while CAD takeoff automation remains Phase 2?
- What project stages, status names, escalation deadlines, and owners are used in practice?
- Which division, showroom/district, site, customer, and fixture values are valid masters?
- Which staff need visibility of supplier cost, project margin, payroll, and other sensitive data?
- Which business records must be imported, and which will be created fresh in the pilot?

## Phase 1 scope, sequenced

1. Company setup, roles, shared masters, and audit/backup baseline.
2. CRM, quotation, customer approval, and project handoff vertical slice.
3. Purchase requests, Director approval for every PO, receipt/QC, and stock ledger pilot.
4. HR/attendance/payroll sample with restricted access and accountant/HR sign-off.
5. Tally bridge and parallel reconciliation using sanitized data.
6. Telegram reporting, dashboards, limited offline pilot, and restore/security evidence.

The full Phase 1 acceptance gate remains broader than the first MVP slice. Each later slice needs its own owner, representative data, acceptance evidence, and fallback procedure.

## Out of Phase 1

Automated CAD/SKP takeoff, manufacturing cut lists, machine control, broad WhatsApp rollout, customer/supplier portals, full accounting cutover, and autonomous AI approvals.

## Readiness gate

Before a pilot with operational data: named product/process owners; verified master data; role map; sample cases; approved security/privacy/backup policy; compatible versioned environment; tested restore; and signed end-to-end acceptance evidence.
