# Trackly — Job Application Tracker

A responsive single-user job-search dashboard built with React 18, TypeScript, Vite, and Lucide icons.

## Features
- Create, edit, and delete job applications
- Track Applied, Interview, Offer, and Rejected stages
- Search by company, role, or location; filter by status
- Dashboard totals for applications, interviews, offers, and positive responses
- Export all records to CSV
- Automatically save data in browser localStorage
- Responsive desktop and mobile interface
- Required-field and URL validation

## Run locally
Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Data and privacy
Records stay in the current browser's localStorage. They are not sent to a server. Clearing browser storage or switching devices will not transfer records; use CSV export for backups.

## Stack
React 18 · TypeScript 5 · Vite 5 · Lucide React · Browser Storage APIs

## Scope
Version 1.0 implements the complete local-first application. Authentication, cloud sync, notifications, and collaboration are not included in this release.

## License
MIT

## Portfolio projects 01–06

This repository contains six separate portfolio applications. The root app is project 01; projects 02–06 are standalone Vite applications in `projects/`.

| # | Project | Directory | Main focus |
|---|---|---|---|
| 01 | Trackly — Job Application Tracker | repository root | Job pipeline, dashboard, search, CSV export |
| 02 | Flowboard — Kanban Task Manager | `projects/02-kanban-board` | Task boards, workflow columns, priorities |
| 03 | Pennywise — Expense Tracker | `projects/03-expense-tracker` | Income/expense tracking, monthly summaries, CSV |
| 04 | GitHub Explorer | `projects/04-github-explorer` | GitHub public API search, sorting, favorites |
| 05 | Atmos — Weather Dashboard | `projects/05-weather-dashboard` | Geocoding, current weather, seven-day forecast |
| 06 | Daymark — Habit Tracker | `projects/06-habit-tracker` | Daily check-ins, streaks, weekly progress |

### Run a standalone project

Change into the selected project directory, then run:

```bash
npm install
npm run dev
```

For a production build, run `npm run build` in that same directory. GitHub Actions builds the root app and each standalone project (02–06) independently.

### Shared limitations

Projects 01, 02, 03 and 06 store user data in browser localStorage and do not provide account-based cloud sync. Project 04 uses GitHub's public API and is subject to its unauthenticated rate limits. Project 05 depends on the Open-Meteo online APIs. These are portfolio applications, not hosted multi-user SaaS products.
