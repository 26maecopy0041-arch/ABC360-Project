# ABC 360

ABC 360 is ABC Interiors' planned operations system. This repository contains the ABC-owned Frappe app and implementation notes. ERPNext is the reusable business platform; ABC-specific workflow and policy belongs in the `abc360` app.

## First MVP slice

The first demonstrable workflow is:

1. Record an enquiry and assign an owner.
2. Prepare and revise a quotation with a visible approval trail.
3. Convert the accepted quotation into an order/project without re-entering the customer information.
4. Show the current stage, next action, owner, and pending approvals.

The initial fit-gap will check whether ERPNext's native Lead, Opportunity, Quotation, Sales Order, and Project records can provide this flow before adding ABC-specific DocTypes. The intended design is to extend native records and preserve ERPNext's accounting and stock ledgers.

## Repository layout

- `abc360/`: ABC custom Frappe app.
- `docs/`: decisions, fit-gap, roles/data map, backlog, and integration proof plan.
- `erpnext-version-15/` and the ZIP files: local upstream reference snapshots, excluded from Git.

## Development status

- Base target: ERPNext/Frappe v15, pinned to the commits recorded in `docs/sandbox-setup.md`.
- A local Bench is initialized under ignored `.sandbox/bench/` with pinned Frappe/ERPNext v15 source and the ABC app.
- `abc360-dev.local` and `abc360-staging.local` are local sites with ERPNext, the ABC app, and India Compliance installed. Redis, MariaDB, and Bench processes are running for local development.
- Local credentials are stored with owner-only permissions under ignored `.sandbox/secrets/`; Bench logs and backups remain under ignored `.sandbox/`.
- No live business data or staff data is loaded into the sandbox yet. When a user connects an API key and asks the assistant to search records, the prompt and selected record results are sent to OpenAI under that user's API account.

## Next implementation steps

1. Confirm process owners and the enquiry, quotation, advance, and project approval rules.
2. Build the first enquiry-to-project slice using anonymized examples.
3. Validate roles, approvals, revisions, and audit history with ABC process owners.
4. Keep Bench runtime and credentials out of the repository; record ABC-owned changes in Git.

See `docs/` for the working fit-gap and the decisions that remain open.

The initial assistant implementation is described in [docs/assistant-mvp.md](docs/assistant-mvp.md).
