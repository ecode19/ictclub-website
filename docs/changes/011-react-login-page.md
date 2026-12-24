# 011: New login page in React, with a campus photo

**Date:** 2026-12-23
**Area:** both (new React page, small Laravel login changes)

## What changed

- The login page is now a React page at **`/login`** in `frontend/`. On a computer, the left half shows a
  photo of a tree-lined walkway on the Mwenge Catholic University campus with the university logo and a welcome text.
  The right half has the form. On a phone the photo becomes a banner above the form.
- The form has: registration number, password (with a show/hide eye button), "Remember me", "Forgot
  password?", a loading spinner while logging in, and a clear red message when something is wrong.
- The navbar's **Login** buttons now open this page.
- Laravel's old `/login` address now **sends people to the React page** when `FRONTEND_URL` is set. This
  also covers the automatic redirect when someone opens a dashboard without being logged in.
- "Remember me" now really works. Before, the old form showed the checkbox but ignored it.

## Why

The old login page was a Bootstrap page with fake "Sign in with Facebook/Google/Instagram" buttons that
didn't work. The new page matches the React homepage (navy and gold, same fonts), shows the university,
and works the same on phones.

## How it works

Logging in still happens in **Laravel**, because all the dashboards are still Laravel pages and they need
Laravel's login cookie. React only shows the form and talks to Laravel:

1. The user fills in the form on `frontend/src/pages/LoginPage.jsx` and presses **Log in**.
2. React calls `GET /auth/csrf-token`. Laravel answers with a security token (it refuses any form that
   doesn't send one back, so other websites can't log people in or out behind their back).
3. React sends `POST /auth/login` with the registration number, password, "remember me" and the token.
4. `LoginController@loginFromReact` checks the password (`attemptLogin`) and answers with JSON:
   - correct → `{ "redirect": "/user/Dashboard" }` (or the admin's department dashboard)
   - wrong → error code 422 and `{ "message": "Incorrect registration number or password" }`
   - more than 10 tries in a minute → error code 429 (the route has `throttle:10,1`)
5. React shows the message, or moves the browser to `BACKEND_URL` + the dashboard address.

In development the browser never talks to Laravel directly for steps 2 and 3. Vite forwards `/auth` to
Laravel (`frontend/vite.config.js`), the same way it already forwards `/api` and `/images`.

Which dashboard each user goes to lives in one place, `dashboardFor()` in `LoginController.php`. The old
Blade form (`POST /login`) uses the same code, so both forms behave the same.

## How to use or change it

- **Developers, running it:** start Laravel on port 8000 and the frontend on port 3000 as usual, then open
  `http://localhost:3000/login`. Set `FRONTEND_URL=http://localhost:3000` in `backend/.env` (it is now in
  `.env.example`) so Laravel's `/login` points there.
- **Change the text on the photo:** `frontend/src/data/loginContent.js`.
- **Change the photo:** put a new picture in `frontend/public/img/` and change `campus.photo` in
  `loginContent.js`. Keep it small, around 250 KB. This one was resized to 1280 px wide WebP with `sharp`.
- **Send a kind of user to a different dashboard:** edit `dashboardFor()` in
  `backend/app/Http/Controllers/Auth/LoginController.php`.

## Files

| File | What it does |
|------|--------------|
| `frontend/src/pages/LoginPage.jsx` | The login page |
| `frontend/src/data/loginContent.js` | Text and photo for the left side |
| `frontend/public/img/campus-walkway.webp` | The campus photo (242 KB) |
| `frontend/src/App.jsx` | Adds the `/login` route |
| `frontend/src/components/Navbar.jsx` | Login buttons open the React page |
| `frontend/src/config.js` | `BACKEND_URL` now defaults to the same computer name as the page, port 8000 |
| `frontend/vite.config.js` | Forwards `/auth` to Laravel |
| `backend/routes/web.php` | New routes `GET /auth/csrf-token`, `POST /auth/login` |
| `backend/app/Http/Controllers/Auth/LoginController.php` | `loginFromReact`, shared `attemptLogin` and `dashboardFor`; `/login` redirects to React |
| `backend/config/app.php`, `backend/.env.example` | New `FRONTEND_URL` setting |

## Watch out for

- **Use the same computer name for both sites.** The browser keeps the login cookie per name, so
  `localhost:3000` goes with `localhost:8000`, and `127.0.0.1:3000` goes with `127.0.0.1:8000`. That's why
  `BACKEND_URL` now copies the page's own name. If you set `VITE_BACKEND_URL` yourself, use the same name you
  open the frontend with.
- **Going live:** `/auth/...` must reach Laravel on the **same domain** as the React site, like `/api` does.
  If React and Laravel ever live on different domains, Laravel will need CORS with credentials and a
  shared `SESSION_DOMAIN` first.
- Accounts with no dashboard (an admin without a department, or another user type) now get a clear
  message and are logged out again. Before, they stayed logged in but saw "Incorrect registration number
  or password".
- After login a new session id is created (`session()->regenerate()`). This is a standard safety step the
  old code was missing.
- **Page looks half-styled (plain inputs, no layout)?** Restart `npm run dev`. On 2026-12-23 a dev server
  that had been running since before `LoginPage.jsx` existed kept serving old CSS: 58 of the page's 152
  Tailwind classes were missing, and touching `index.css` did not help. A fresh server had all of them. This
  is a stuck dev server, not a code problem; `npm run build` is not affected.
- Register and Forgot password are still Laravel pages.
- When `FRONTEND_URL` is empty, `/login` shows the old Blade page as before.
