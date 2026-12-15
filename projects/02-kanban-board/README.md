# Flowboard — Kanban Task Manager

A standalone, responsive Kanban board built with React, TypeScript, Vite, and Lucide icons.

## Features
- Three workflow columns: To do, In progress, and Done
- Create, edit, and delete tasks
- Move tasks between workflow stages
- Low, Medium, and High priority labels
- Optional due dates and descriptions
- Search tasks by title or description
- Filter tasks by priority
- Completion summary and progress indicator
- Automatic browser localStorage persistence
- Responsive layout for desktop and mobile

## Run locally
Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Storage
Tasks are saved locally in this browser under `flowboard.tasks.v1`. There is no server sync or account system in this version.

## Stack
React 18 · TypeScript 5 · Vite 5 · Lucide React

## License
MIT