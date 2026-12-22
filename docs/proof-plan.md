# Integration proof plan

No live systems or external recipients are used during these proofs. Each proof starts in a sandbox with synthetic or anonymized data and has a manual fallback.

| Area | Proof to perform | Needed input | Exit evidence |
| --- | --- | --- | --- |
| Tally | Determine exact version and supported local integration route; sync one sanitized document with an idempotency key; reconcile retry/reversal behavior | Tally version, sanitized company copy, chart of accounts, tax and voucher samples | Accounts verifies mapped fields and parallel totals; duplicate retry creates no duplicate voucher |
| CAD | Not a Phase 1 feature; record file/version needs for Phase 2 only | Representative anonymized DWG/DXF/SKP and signed Excel BOQ | Phase 2 proof plan only; no purchase/work order released from a draft takeoff |
| Factory | Identify machine/biometric interfaces and network limits; start with read-only telemetry proof | Vendor/model, interface docs, sample shift and machine records | Confirm read-only access and data quality; no public control port |
| Offline sync | Prototype one assigned task update in a local queue with UUID, timestamps, permission expiry, replay and conflict handling | Target devices, permitted offline roles/tasks/duration, loss-recovery policy | Duplicate replay prevented; stale revision/access conflict surfaced; financial and approval actions remain online-only |
| Backup/restore | Back up database plus files and restore into an isolated test environment | Approved retention/encryption target and test owner | Verified restore totals and documented recovery time |
