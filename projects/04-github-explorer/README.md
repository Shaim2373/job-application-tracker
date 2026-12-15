# GitHub Explorer

A responsive React + TypeScript app for discovering public GitHub repositories and developers using the GitHub REST API.

## Features
- Search public repositories and GitHub users.
- Sort repositories by best match, stars, forks, or recently updated.
- Paginated search results.
- Repository quick-view modal with stars, forks, language, and topics.
- Save and remove favorite repositories; favorites persist in local storage.
- Loading, empty, API rate-limit, and network error states.
- Responsive layout and accessible labels for key controls.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## API and limitations
Uses GitHub's public REST Search API without an access token. GitHub applies unauthenticated rate limits, so searches may temporarily fail when the limit is reached. Search results are live and are not stored by this app; only favorite repository IDs are stored in the browser.

## Stack
React 18, TypeScript, Vite, Lucide React, GitHub REST API.
