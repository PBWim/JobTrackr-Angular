# JobTrackr Angular 🎯

Frontend for JobTrackr — a job application tracker built with **Angular 21** and **Angular Material**.

## Tech Stack
- Angular 21 (Standalone Components)
- Angular Material UI
- RxJS
- TypeScript
- SCSS

## Features
- Login / Register with JWT auth
- Dashboard with stats (total applications, response rate, interviews, offers)
- Applications list with status colour coding
- Add / Edit / Delete applications
- Follow-up date tracking with overdue highlight
- Breakdown by status and country

## Getting Started

### Prerequisites
- Node.js 18+
- Angular CLI: `npm install -g @angular/cli`

### Install & Run
```bash
npm install
ng serve
```

Open `http://localhost:4200`

Make sure the **JobTrackr-API** backend is running on `https://localhost:5001`

## Project Structure
```
src/app/
├── core/
│   ├── services/       → AuthService, JobApplicationService
│   ├── interceptors/   → JWT auth interceptor
│   ├── guards/         → Auth route guard
│   └── models/         → TypeScript interfaces
├── features/
│   ├── auth/           → Login, Register
│   ├── dashboard/      → Stats dashboard
│   └── applications/   → List, Form (create/edit)
└── shared/
    └── components/     → Navbar
```
