# Employee Portal — Project Scope

## 1. Business Problem

Employee records are scattered across Excel and CSV files, making it difficult for HR to maintain a single source of truth. HR needs a centralized place to manage employee records, search across employee data, and import/export employee information via Excel/CSV files without relying on fragmented spreadsheets.

## 2. Project Objectives

- Centralize employee records in a single, secure application.
- Provide an interactive and responsive HR dashboard with employee counts and department charts.
- Simplify employee management for HR through search, filtering, and CSV/XLSX import/export.

## 3. MVP Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-01 | Single HR account login and logout |
| FR-02 | HR dashboard with employee counts and department charts |
| FR-03 | Employee directory with pagination |
| FR-04 | Search by employee ID, first name, last name, phone, personal email, and work email |
| FR-05 | Department and status filters on the employee directory |
| FR-06 | View, add, and edit employee records |
| FR-07 | CSV and XLSX import with validation and preview |
| FR-08 | CSV and XLSX export with selectable fields |

## 4. Employee Fields

### 4.1 Personal and Contact Details

| Field | Required | Notes |
|-------|----------|-------|
| Employee ID | Yes | System-generated: format EMP000001; database-backed sequence to avoid concurrent collisions; IDs supplied in CSV/XLSX imports are preserved |
| First name | Yes | Proposed decision |
| Last name | Yes | Proposed decision |
| Country code | No | Proposed decision: store phone dialing code as a string (e.g. +91); required when a phone number is provided; included in import/export fields |
| Phone | Optional | Proposed decision |
| Personal email | Optional | Proposed decision |
| Work email | Yes | Proposed decision: must be unique |

### 4.2 Organizational Details

| Field | Required | Notes |
|-------|----------|-------|
| Department name | Yes | Proposed decision |
| Seniority | Yes | Proposed decision: Junior, Senior, Manager; kept separate from designation |
| Designation | No | Proposed decision: examples include FDE, Full Stack Developer, Cloud Engineer; separate field from seniority |
| Reporting manager | Optional | Proposed decision |
| Current project | Optional | Proposed decision |

### 4.3 HR and Employment Details

| Field | Required | Notes |
|-------|----------|-------|
| Employee status | Yes | Proposed decision: one status per employee |
| Start date | Yes | Proposed decision |
| End date | Optional | Proposed decision |

**Proposed decisions requiring team review:** Required vs. optional designation for each field, whether seniority values are fixed or configurable, whether designation values are fixed or configurable, and country code handling rules.

## 5. Employee Statuses

Valid statuses for the MVP:

- Active
- On leave
- Sabbatical
- Maternity leave
- Notice period
- Probation
- Terminated

**Rules:**

- One current status per employee for the MVP.
- In real HR systems, some statuses can overlap (for example, an employee on maternity leave may also be on notice period). Overlapping statuses are explicitly out of scope for the MVP.

## 6. Employee Management Business Rules

- Employee ID must be unique.
- Employee IDs are system-generated (format EMP000001) using a database-backed sequence to avoid concurrent collisions.
- Work email must be unique.
- End date cannot precede start date.
- An employee cannot report to themselves.
- No indirect reporting cycles are allowed.
- Terminated records remain in the system.
- One current project per employee for the MVP.
- Country code is stored as a string (e.g. +91) and is required when a phone number is provided.

## 7. Import Rules

- Accept CSV and XLSX file formats.
- Validate all rows before import.
- Show row-level errors for invalid rows.
- Provide a preview before confirmation.
- Reject the entire batch if any row is invalid.
- Do not overwrite existing employees.
- Preserve employee IDs supplied in CSV/XLSX imports.
- Reject duplicate imported employee IDs and work emails.
- Reject the entire import batch if any row is invalid.
- Import fields include country code when a phone number is provided.
- Proposed file size and row limits pending team review (for example, maximum 10 MB file size and 5,000 rows per import).

## 8. Export Rules

- Support CSV and XLSX export formats.
- Allow selection of fields to include in the export.
- Allow filtering by department and status before export.
- Protect spreadsheet exports from formula injection (for example, by sanitizing or escaping cells that begin with formula characters such as `=`, `+`, `-`, `@`, using an escaping method appropriate to each export format).

## 9. Security Scope

- One authenticated HR account with full access.
- Protected employee APIs (authentication required for all employee data endpoints).
- Secure session handling.
- No employee login in the MVP.
- No multi-role RBAC in the MVP.
- No real employee data committed to Git; use synthetic data for samples and tests.

## 10. Out of Scope

- Payroll processing
- Attendance tracking
- Leave approval workflows
- Employee self-service portal
- Multiple user roles
- Multi-tenancy

## 11. Assumptions and Open Decisions

The following are proposed decisions requiring team approval:

- Required vs. optional designation for each employee field.
- Maximum file size and row limits for CSV/XLSX import.
- Whether seniority values (Junior, Senior, Manager) are fixed or configurable.
- Whether designation values (e.g. FDE, Full Stack Developer, Cloud Engineer) are fixed or configurable.
- Session timeout duration for the single HR account.

## 12. Acceptance Criteria

- [ ] HR can log in and log out with a single account.
- [ ] Dashboard displays employee counts and department charts.
- [ ] Employee directory lists employees with pagination.
- [ ] Search works by employee ID, first name, last name, phone, personal email, and work email.
- [ ] Directory can be filtered by department and status.
- [ ] HR can view, add, and edit employee records.
- [ ] Employee IDs are system-generated (format EMP000001) using a database-backed sequence.
- [ ] CSV/XLSX imports preserve supplied employee IDs.
- [ ] Duplicate imported employee IDs and work emails are rejected.
- [ ] The entire import batch is rejected if any row is invalid.
- [ ] CSV and XLSX import validates all rows, shows row-level errors, previews before confirmation, and rejects invalid batches.
- [ ] CSV and XLSX export supports field selection and department/status filtering.
- [ ] Employee ID and work email are unique.
- [ ] End date cannot precede start date.
- [ ] Employees cannot report to themselves; no indirect reporting cycles.
- [ ] Country code is stored as a string (e.g. +91) and is required when a phone number is provided.
- [ ] Country code is included in CSV/XLSX import and export fields.
- [ ] Designation is a separate field from seniority (examples: FDE, Full Stack Developer, Cloud Engineer).
- [ ] Terminated records remain in the system.
- [ ] No employee login or multi-role RBAC is implemented.
- [ ] No real employee data is committed to Git.
