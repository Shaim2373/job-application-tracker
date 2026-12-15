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