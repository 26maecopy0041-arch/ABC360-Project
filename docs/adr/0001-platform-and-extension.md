# ADR 0001: Platform and extension boundary

- Status: Proposed baseline for Phase 1 sandbox
- Date: 2026-12-22

## Decision

Use ERPNext/Frappe v15 as the starting platform and build ABC-specific behavior in the private `abc360` Frappe app. Target the `version-15` release branch and record the exact upstream commit used by each sandbox build. Do not edit or copy ERPNext core code into the ABC app.

Use native ERPNext records and ledgers where they fit: Lead/Opportunity, Quotation, Sales Order, Project, Purchase Order, Purchase Receipt, Employee, and stock/accounting documents. Add ABC fields, validation, workflow, roles, and reports through supported Frappe extension points.

## Why

- ABC needs one shared operations database rather than several competing spreadsheets.
- ERPNext already provides standard sales, projects, purchasing, stock, and accounting records.
- A separate custom app keeps ABC changes reviewable and reduces conflicts with upstream updates.
- The first pilot can test one end-to-end business flow before broader Phase 1 scope is committed.

## Consequences

- The ABC app must declare and verify its supported Frappe version.
- Any feature using native DocTypes must be checked against a representative ABC process before it is considered a fit.
- The current upstream ZIP is a source snapshot, not a Git checkout; local upstream files are excluded from the ABC repository.
- ERPNext/Frappe v15 dependency, licensing, compatibility, and exact commit remain to be confirmed in the fit-gap and architecture review.

## Not decided here

Cloud provider/region, production hosting, backup target, official WhatsApp use, Tally connector method, legal payroll settings, custom app license, and production cutover policy.
