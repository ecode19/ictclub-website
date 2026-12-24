# 018: No React link leads to a Blade page any more

**Date:** 2026-12-24
**Area:** both

## What changed

**Rule from now on:** every link, button and redirect on the React site goes to a React page. A page that is not
rebuilt yet shows "being rebuilt" and never sends you to the old Laravel (Blade) page.

These all went to Blade before, and now go to React:

| Where | Before (Laravel, port 8000) | Now (React) |
|-------|-----------------------------|-------------|
| Login, Super Club Admin / Supervisor | `/admin/AdminDashboard` (fixed in 017) | `/admin` |
| Login, Treasurer | `/admin/financial-panel` | `/admin` (view only) |
| Login and register, Department Admin and Member | `/admin/departments/.../dashboard`, `/user/Dashboard` | `/dashboard` (being rebuilt) |
| Login page "Forgot password?" | `/password/reset` | `/forgot-password` (being rebuilt) |
| Homepage "Talk to Us", footer "Contact us" | `/contact` | `/contact` (being rebuilt) |
| Footer and register page "Privacy policy" | `/privacy-policy` | `/privacy-policy` (being rebuilt) |
| News "Read more" | `/event-details/{id}` | `/events/{id}` (being rebuilt) |
| Admin "being rebuilt" pages | button "Open the current page" | button removed |
| Member list, pencil (edit) | `/admin/update/{id}` | button removed until the edit page is rebuilt |
| Admin data when not allowed | sent to Laravel's `/login` | answer 401/403, the page shows an error |

`frontend/src/config.js` (the Laravel address) is deleted: no React file needs it now.

## Why

Links to the old pages kept taking people back to the old design, so the new React pages looked like they "didn't
work". One rule — React links only lead to React — makes this impossible.

## How it works

1. **Website pages not rebuilt yet** are listed in `frontend/src/data/comingSoonPages.js` (address, title, text).
   `App.jsx` makes a route for each one with `ComingSoonPage.jsx`: the normal navbar and footer, a "being rebuilt"
   text and "Back to the homepage".
2. **Admin pages not rebuilt yet** show `AdminComingSoonPage.jsx` inside the sidebar, now without a link to Laravel.
3. **After login and register**, Laravel answers with a React path (`{ "redirect": "/admin" }`), from
   `User::reactDashboardPath()`:
   - Super Club Admin, Supervisor, Treasurer → `/admin`
   - Department Admin, Club Member → `/dashboard`

   `LoginPage.jsx` and `RegisterPage.jsx` simply go there. `User::dashboardPath()` is the same address in full
   (`http://localhost:3000/admin`) for the old Blade login form and for `ClubAccess`.
4. **The admin frame** (`AdminLayout.jsx`) lets in only Super Club Admin, Supervisor and Treasurer. Anyone else sees
   "This area is for club admins" with a button to `/dashboard`.
5. **`ClubAccess`** (Laravel) answers React's data requests with JSON — 401 "Please log in", 403 "not allowed" —
   instead of redirecting to a Laravel page. The React admin pages show that as an error message.

## How to use or change it

- **Rebuild a website page:** remove it from `comingSoonPages.js` and add its own `<Route>` in `App.jsx`.
- **Rebuild an admin page:** add it to `builtAdminPages` in `App.jsx` (see 014).
- **Rebuild the department admin or member dashboard:** give it a React page, then change its path in
  `User::reactDashboardPath()` if it isn't `/dashboard`.
- **Never** add a link to `http://localhost:8000/...` or to a Blade page in React. If the page isn't ready, link to
  the React address anyway and add it to `comingSoonPages.js` or the admin menu.

## Files

| File | What it does |
|------|--------------|
| `frontend/src/data/comingSoonPages.js` | Website pages that are being rebuilt |
| `frontend/src/pages/ComingSoonPage.jsx` | The "being rebuilt" page for the website |
| `frontend/src/App.jsx` | Routes for those pages |
| `frontend/src/pages/LoginPage.jsx`, `RegisterPage.jsx` | Follow the React path; "Forgot password?" and "Privacy policy" go to React |
| `frontend/src/components/Footer.jsx`, `CallToAction.jsx`, `NewsAndVideo.jsx` | Links go to React |
| `frontend/src/data/adminMenu.js` | No `oldPath` any more |
| `frontend/src/pages/admin/AdminComingSoonPage.jsx` | No button to the old page |
| `frontend/src/pages/admin/AdminMembersPage.jsx` | Edit button removed; shows an error when data is refused |
| `frontend/src/pages/admin/AdminDashboardPage.jsx` | Shows an error when data is refused |
| `frontend/src/components/admin/AdminLayout.jsx` | Only admin roles get the admin panel |
| `frontend/src/config.js` | Deleted |
| `backend/app/Models/User.php` | `reactDashboardPath()` for every role; `DEPARTMENT_DASHBOARDS` removed |
| `backend/app/Http/Controllers/Auth/LoginController.php`, `RegisterController.php` | Answer with the React path |
| `backend/app/Http/Middleware/ClubAccess.php` | JSON answers for React instead of redirects |

## Watch out for

- **Department Admins and Members can no longer reach their old Laravel dashboards from the site.** They land on
  `/dashboard`, which says it is being rebuilt. Rebuild those dashboards next if they need them now.
- **Forgot password** has no working page until it is rebuilt; members must ask a club admin.
- **New members** used to see the Laravel "verify your email" page right after registering. They now land on
  `/dashboard`. The verification email is still sent.
- The Laravel pages still exist and work if someone types their address; only the links to them are gone.
