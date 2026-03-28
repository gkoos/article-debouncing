# Debouncing Demo

A minimal app to demonstrate the problems with vanilla debounce + fetch.

## Setup

```bash
npm install
npm start
```

Open http://localhost:3000

## How it works

- Type in the input field
- Each keystroke triggers a debounced request to `/api/echo?q=<input>`
- The backend echoes back the query + timestamp
- Frontend appends each response to a list as `<query>@<timestamp>`
- The frontend also shows toast notifications for success/failure of each request

## Branches

- **`main`** — clean baseline, no delays, no errors
- **`01-stale-requests`** — random delays added to the server
- **`02-failures`** — random delays + random errors added to the server
- **`03-fixed`** — clean server, frontend with all fixes applied
