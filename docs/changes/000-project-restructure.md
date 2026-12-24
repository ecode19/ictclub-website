# 000: Split the project into `backend/` and `frontend/`

**Date:** 2026-12-23
**Area:** both

## What changed

The whole Laravel app moved from the root of the repository into `backend/`, and a new React app was
created in `frontend/`.

```
ictclub-website/
├── backend/     Laravel: API, admin panel, Blade pages not yet moved to React, Notifications service
├── frontend/    React (Vite): the new public website
└── docs/        These explanations
```

## Why

We are moving the public website to React, page by page. Keeping the two apps in separate folders makes
it clear which code belongs to which app, and lets each have its own dependencies (`composer` /
`npm` for the backend, `npm` for the frontend).

## How it works

- **Laravel lives in `backend/`.** It works exactly as before, as long as you run its commands from
  inside `backend/`.
- **React lives in `frontend/`.** It is a separate app. In development it runs on port 3000 and asks
  Laravel for data through `/api/...` (see [001](001-react-homepage.md)).
- **Notifications service:** `backend/Notifications/` stayed inside Laravel because Laravel serves its
  JavaScript files (`routes/web.php`, `base_path('Notifications/...')`).
- **Storage link:** the `backend/public/storage` link is now relative (`../storage/app/public`), so it
  works wherever the project folder is. The old one pointed at an absolute path on one developer's
  computer.

## How to use or change it

```bash
cd backend && php artisan serve       # Laravel on http://127.0.0.1:8000
cd frontend && npm run dev            # React on http://localhost:3000
```

## Files

| File | What it does |
|------|--------------|
| `README.md` | Explains the layout and how to start each app |
| `.gitignore` | Root ignores: editor folders, frontend build output |
| `backend/.gitignore` | Laravel's own ignores (unchanged, just moved) |

## Watch out for

- **Deployment:** on the live server, Laravel's public folder is now `backend/public`. The web server
  (or hosting control panel) must point there.
- Git history is kept: the files were moved with `git mv`, so `git log --follow backend/<file>` shows
  their full history.
