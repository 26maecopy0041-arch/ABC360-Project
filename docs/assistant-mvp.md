# ABC 360 Assistant MVP

## User flow

- A signed-in ABC 360 user opens `/app/abc360-assistant`.
- Each user saves their own OpenAI API key once. The key is stored in Frappe's encrypted Password field on a user-linked credential record and is never returned to the browser. The app verifies the key on the first chat request using the Responses API; it does not require separate model-list permissions.
- The assistant calls the GPT-5.3-Codex model through the Responses API using that user's key.
- The assistant can discover, describe, search, and read business DocTypes the current ERP user may access. It can create business records and edit permitted records through Frappe document validation; submittable documents must remain drafts. It cannot submit, approve, cancel, delete, pay, reconcile payments, or change workflow/status fields. System, identity, and payment transaction DocTypes are blocked.

## Current boundaries

- Chat history lives in local storage for each browser and is not shared between ERP users.
- All reads and writes are limited by the signed-in ERP user's doctype, record, and field permissions. Draft creation and edits still depend on complete company/item setup and standard ERPNext validation.
- The assistant page has a floating chat launcher on Desk pages.
- API calls are billed by the user's OpenAI API account. A ChatGPT Go subscription does not include API billing.
- Prompts and records returned by the assistant's search tools are sent to OpenAI using the connected user's key.
- The server rejects saving a key from another computer over plain HTTP. Enable HTTPS on the shared site before either Windows user connects a key.
- Installed on the dev and staging sites. Staging route requires a staging login to view.
