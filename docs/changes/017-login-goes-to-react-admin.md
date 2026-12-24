# 017: Login goes to the React admin; old dashboard address removed

**Date:** 2026-12-24
**Area:** both

## What changed

- After logging in, the **Super Club Admin** and the **Supervisor** now land on the React dashboard (`/admin` on the
  React site). Before, they were sent to the old Laravel page `http://localhost:8000/admin/AdminDashboard`,
  even after the dashboard was rebuilt in React (015).
- The old addresses **only redirect now**:
  - `/admin/AdminDashboard` → React `/admin`
  - `/admin/member_list` → React `/admin/members`
- Every link to the old dashboard or old member list in the Blade pages now points straight to React: the logo in the
  old admin top bar, the "Member List" item in the old sidebar, and the back arrow on "Add member".
- The old dashboard and member list views and their controller methods are deleted.
- After adding a member, editing a member or posting an event in the old pages, you now stay on that page and see the
  success message. Before, you were sent to the old dashboard.

## Why

The old dashboard kept opening after login, so the new React pages looked like they "didn't work". Once a page is
rebuilt, no link or redirect should still lead to the old one.

## How it works

1. `app/Support/ReactSite.php`: `ReactSite::url('/admin')` gives the address of a React page. It uses `FRONTEND_URL`
   from `.env` (`http://localhost:3000` in development), or `APP_URL` if that is empty.
2. `User::reactDashboardPath()` says which roles already have a React dashboard: Super Club Admin and Supervisor →
   `/admin`. Everyone else → `null` (their dashboard is still in Laravel).
3. `User::dashboardPath()` uses it: a React dashboard is returned as a full address (`http://localhost:3000/admin`),
   the others as before (`user/Dashboard`). This is used by the old Blade login form and by `ClubAccess`, when it sends
   someone back to their own dashboard.
4. **React login:** `LoginController@loginFromReact` answers `{ "redirect": "/admin", "react": true }` for those roles.
   `LoginPage.jsx` then stays on the React site (`window.location.href = '/admin'`). Staying on the same address
   matters: the login cookie belongs to the address you logged in on.
5. `routes/web.php`: the routes named `AdminDashboard` and `member_list` keep their names but only redirect to React.

## How to use or change it

- **Admins:** log in on the React login page as always. Old bookmarks to `/admin/AdminDashboard` still work, and lead to
  the new dashboard.
- **When another dashboard is rebuilt in React** (for example the treasurer's), add its role to
  `User::reactDashboardPath()`. The login and every "back to your dashboard" redirect follow automatically.
- **When another admin page is rebuilt:** change its old route in `web.php` to
  `fn () => redirect(App\Support\ReactSite::url('/admin/...'))`, point Blade links at `ReactSite::url(...)`, and remove
  the link's `oldPath` in `frontend/src/data/adminMenu.js`.

## Files

| File | What it does |
|------|--------------|
| `backend/app/Support/ReactSite.php` | Address of a React page |
| `backend/app/Models/User.php` | `reactDashboardPath()`; `dashboardPath()` uses it |
| `backend/app/Http/Controllers/Auth/LoginController.php` | React login answers with the React address |
| `backend/routes/web.php` | `/admin/AdminDashboard` and `/admin/member_list` only redirect |
| `backend/app/Http/Controllers/AdminController.php` | `Dashboard()` and `memberList()` removed; save actions go back to their own page |
| `backend/resources/views/admin/AdminDashboard.blade.php`, `member_list.blade.php` | Deleted |
| `backend/resources/views/layouts/admin.blade.php`, `admin/adminNav.blade.php`, `admin/add_Member.blade.php` | Links point to React |
| `frontend/src/pages/LoginPage.jsx` | Follows a React redirect on the React site |
| `frontend/src/data/adminMenu.js` | Dashboard and Member list have no `oldPath` any more |

## Watch out for

- **Open the React site at the address in `FRONTEND_URL`.** If `FRONTEND_URL` says `localhost` but you browse
  `127.0.0.1`, the login cookie isn't sent and you see the login page again. Use the same name everywhere.
- **Restart `php artisan serve` after changing `.env`**, and run `php artisan route:clear` if routes were cached.
- Since 018 every role lands on a React page: Treasurers on `/admin`, Department Admins and Members on `/dashboard`.
