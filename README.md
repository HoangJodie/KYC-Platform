# Project setup and run guide

## Prerequisites
- Node.js 18+ and npm.
- If missing, create a `.env` file with:
```
VITE_API_BASE_URL=http://localhost:4000
```

## Install
1) Install dependencies: `npm install`.
2) Open two terminals to run frontend and mock API in parallel.

## Run API (json-server + auth)
- Command: `npm run dev:api`.
- Uses `server.cjs` with data from `db.json`; serves on port 4000 (`http://localhost:4000`).
- Nodemon auto-reloads on server or data changes.

## Run frontend (Vite + React + TS)
- Command: `npm run dev`.
- Vite defaults to port 5173 (`http://localhost:5173`).
- Frontend calls the API using `VITE_API_BASE_URL`.

## Other commands
- Build for production: `npm run build`.
- Preview the built app: `npm run preview`.
- Lint checks: `npm run lint`.
