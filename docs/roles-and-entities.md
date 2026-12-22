# Roles and core entities

## Proposed role map from the blueprint

| Group | Main access in the pilot | Important boundary |
| --- | --- | --- |
| Directors (5) | Company performance, approvals, exceptions, controlled sensitive finance | Director approval for each material PO; named finance access |
| Sales/marketing (10) | Leads, visits, customer details, proposals, sales orders | Supplier costs hidden unless separately authorized |
| Architects/designers (10) | Drawings/revisions and technical review | No final purchase approval |
| Office/admin (10) | Assigned estimation, accounts, HR, purchasing, coordination, and store functions | Separate permissions by job responsibility |
| Factory (15) | Work orders, material issue, progress, machine/QC evidence as later slices arrive | No unapproved release or stock adjustment |
| Site/installers (150) | Assigned work, attendance evidence, photos, milestones, material receipt/return | Access scoped to assigned work |

The role mapping is proposed and does not imply new positions. Individual accounts and segregation are required even when an employee holds multiple roles.

## Candidate shared entities

- Identity: User, Employee, Role, Department.
- Commercial: Customer, Contact, Lead, Opportunity, Quotation, Sales Order.
- Delivery: Project, task/activity, attachment, approval event, audit event.
- Procurement/inventory slices: Item, UOM, Supplier, Warehouse, Material Request, Purchase Order, Purchase Receipt, stock reservation/movement.
- Accounting/HR slices: ledger/voucher references, Employee/attendance/payroll records, reconciliation event.

## Design rule

Use native ERPNext/Frappe DocTypes where they fit. Add ABC-specific fields and workflows through the custom app. Keep project/division/site tags consistent across documents. Never maintain a competing ABC stock or accounting balance.
