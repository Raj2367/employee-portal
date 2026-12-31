# Employee Portal — Architecture

## 1. Architecture Overview

The Employee Portal is a full-stack, three-tier web application:

- **Frontend:** React with TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js with Express, TypeScript
- **Database:** PostgreSQL
- **Authentication:** Single HR account session management

The frontend and backend are separate applications that communicate over HTTP/JSON. The backend connects to PostgreSQL for persistent storage of employee records. Uploaded CSV/XLSX files are stored on the local filesystem or object storage, with metadata stored in the database.

## 2. System Architecture Diagram

```mermaid
flowchart TD
    subgraph Client [Client Browser]
        UI[React + TypeScript + Vite]
        UI -->|HTTP/JSON| API
    end

    subgraph Server [Backend Server]
        API[Express + TypeScript]
        Auth[Auth Middleware]
        SVC[Employee Services]
        IMP[Import Service]
        EXP[Export Service]
        API --> Auth
        Auth --> SVC
        SVC --> DB[(PostgreSQL)]
        API --> IMP
        IMP --> FS[(Local / Object Storage)]
        API --> EXP
        EXP --> DB
        EXP --> FS
    end

    subgraph Storage [Storage Layer]
        DB
        FS
    end

    User((HR User)) --> UI
```

## 3. Responsibilities

### Frontend (React + TypeScript + Vite)

- Renders the HR dashboard, employee directory, forms, and import/export UI.
- Handles client-side routing and state management.
- Calls backend REST APIs over HTTP/JSON.
- Performs basic client-side validation before submitting data.
- Displays pagination, search results, filters, and charts.

### Backend (Node.js + Express + TypeScript)

- Exposes REST APIs for employee CRUD, search, filtering, import, and export.
- Authenticates the single HR account via session middleware.
- Validates incoming requests and enforces business rules.
- Connects to PostgreSQL for data persistence.
- Handles CSV/XLSX file uploads, parsing, validation, preview, and export generation.
- Stores uploaded files in local or object storage.

### Database (PostgreSQL)

- Stores employee records as the single source of truth.
- Stores audit metadata such as created/updated timestamps.
- Enforces uniqueness constraints on employee ID and work email.

## 4. Proposed Repository Folder Structure

```
employee-portal/
├── client/                 # React frontend (Vite + TypeScript)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── types/
│   │   └── assets/
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── tailwind.config.js
├── server/                 # Node.js + Express backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── config/
│   │   └── app-constants/
│   ├── uploads/            # Uploaded employee files (gitignored)
│   ├── package.json
│   └── tsconfig.json
├── docs/
│   ├── TEAM_ONBOARDING.md
│   ├── PROJECT_SCOPE.md
│   └── ARCHITECTURE.md
├── .gitignore
├── .env.example
├── package.json            # Root workspace scripts (optional)
└── README.md
```

## 5. Request Flow (React to Express to PostgreSQL)

1. HR user interacts with the React frontend (for example, opens the employee directory).
2. The frontend sends an HTTP request (GET, POST, PUT, DELETE) to the Express backend.
3. Express receives the request and routes it to the appropriate controller.
4. Auth middleware validates the HR session before allowing access to employee APIs.
5. The controller calls the relevant service, which enforces business rules and queries PostgreSQL.
6. PostgreSQL returns results to the service.
7. The service returns data to the controller, which sends an HTTP response back to the frontend.
8. The frontend updates the UI with the response data.

## 6. Authentication and Session Flow

**Proposed (dependent on scope approval):**

1. HR user submits username and password on the login page.
2. The backend validates credentials against the configured single HR account.
3. On success, the backend creates a server-side session and issues a session cookie.
4. Subsequent API requests include the session cookie.
5. Auth middleware validates the session on each request.
6. Logout invalidates the session and clears the cookie.

**Scope dependency:** Single HR account authentication is part of the MVP. Employee login and multi-role RBAC are out of scope.

## 7. Employee Management Flow

1. HR navigates to the employee directory in the frontend.
2. The frontend requests the employee list with pagination, search, and filter parameters.
3. The backend queries PostgreSQL and returns a paginated result set.
4. To add or edit an employee, the frontend submits employee data via POST/PUT.
5. The backend validates uniqueness of employee ID and work email, enforces date rules, and checks reporting relationships (no self-reporting, no indirect cycles).
6. On success, PostgreSQL is updated and the frontend reflects the change.
7. Terminated employees remain in the system (retained, not hard-deleted).

## 8. CSV/XLSX Import and Export Flows

### Import Flow

1. HR uploads a CSV or XLSX file through the frontend.
2. The backend receives the file via Multer and stores it temporarily in `uploads/`.
3. The import service parses the file and validates all rows against business rules.
4. Row-level errors are collected and returned to the frontend for preview.
5. HR reviews the preview and confirms or rejects the import.
6. If confirmed and all rows are valid, employees are inserted into PostgreSQL.
7. If any row is invalid, the entire batch is rejected (no partial import).
8. Existing employees are never overwritten by import.

**Proposed limits pending scope approval:** maximum 10 MB file size and 5,000 rows per import.

### Export Flow

1. HR selects fields to export and optional department/status filters.
2. The frontend requests an export from the backend.
3. The backend queries PostgreSQL for matching employees.
4. Results are formatted into CSV or XLSX.
5. Exported cells beginning with formula characters (`=`, `+`, `-`, `@`) are sanitized or escaped using a method appropriate to the export format to prevent formula injection.
6. The file is returned to the frontend for download.

## 9. Security Considerations

- `.env` files are gitignored; only `.env.example` is committed.
- Real credentials are never stored in Git.
- Employee APIs require a valid HR session.
- Uploaded files are stored outside the web root or served with safe headers.
- CSV/XLSX exports are protected against formula injection.
- No real employee data is committed to Git; synthetic data is used for samples and tests.
- Employee login and multi-role RBAC are out of scope for the MVP.

## 10. Local Development and Deployment Assumptions

- Local development uses Node.js with npm and PostgreSQL installed locally.
- `.env.example` is copied to `.env` with local values for PORT, DATABASE_URL, HR credentials, and session secret.
- Frontend and backend run on separate ports during development.
- Production deployment assumes a PostgreSQL instance and environment variables for all secrets.
- No containerization, CI/CD, or multi-region deployment is assumed for the MVP.
- File storage is local filesystem by default; object storage is a proposed future option.
