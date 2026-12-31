# Employee Portal

A full-stack Employee Portal for managing employee records, HR dashboards, search, and Excel/CSV imports and exports.

## Project Overview

The Employee Portal is a centralized web application that enables HR teams and employees to manage employee records, view dashboards and analytics, search across employee data, and import/export employee information via Excel/CSV files. It serves as the single source of truth for employee data within the organization.

## Business Problem

Organizations today rely on fragmented spreadsheets, paper files, and disconnected systems to track employee information. This leads to:

- Inconsistent and duplicated employee records across departments.
- No centralized search or filtering across employee data.
- Manual, error-prone Excel/CSV imports and exports.
- Limited visibility into HR metrics and workforce analytics.
- No role-based access control separating HR actions from employee self-service.

The Employee Portal addresses these problems by providing a unified, role-secured platform for employee record management, HR analytics, and secure data import/export.

## MVP Features

- Employee record management (create, read, update, delete), including employee seniority (Junior, Senior, Manager).
- HR dashboard with key metrics and visualizations.
- Employee search and filtering.
- Excel/CSV import and export of employee data.
- Single authenticated HR account with full access.

Employee login and multi-role role-based access control are outside the MVP scope.

## Proposed Technology Stack

- **Frontend:** React with TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js with Express, TypeScript
- **Database:** PostgreSQL
- **Authentication:** Single HR account session management
- **File handling:** Multer for Excel/CSV uploads, local or object storage
- **Testing:** Jest and React Testing Library
- **Linting/Formatting:** ESLint, Prettier

## Proposed Repository Structure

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
│   └── TEAM_ONBOARDING.md
├── .gitignore
├── .env.example
├── package.json            # Root workspace scripts (optional)
└── README.md
```

## Getting Started

See [Team Onboarding](docs/TEAM_ONBOARDING.md) for setup, Git workflow, and contribution guidelines.

Copy `.env.example` to `.env` and fill in local values before running the server.

## Documentation

- [Team Onboarding Guide](docs/TEAM_ONBOARDING.md)
- [Project Scope](docs/PROJECT_SCOPE.md)
- [Architecture](docs/ARCHITECTURE.md)

## License

MIT