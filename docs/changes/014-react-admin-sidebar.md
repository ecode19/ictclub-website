# 014: New admin sidebar in React

**Date:** 2026-12-24
**Area:** both (mostly frontend)

## What changed

- The admin area now has a start in React: a new **sidebar** (the menu on the left) and a frame around every
  admin page, at addresses that start with `/admin` on the React site.
- The sidebar is dark navy with gold. It has 4 groups (Overview, Members, Club, Website), an icon per link,
  a gold highlight on the page you are on, and at the bottom a card with your name, your role and a logout
  button.
- On phones the sidebar is hidden. The menu button in the top bar slides it in; tapping outside closes it.
- **Every sidebar link points to a React page.** None of these pages is rebuilt yet, so each one shows
  "This page is being rebuilt" with a button **Open the current page** that goes to the old Laravel page.
  Admins can keep working while the pages are rebuilt one by one.
- Two new backend addresses for React: `GET /auth/me` (who is logged in) and `POST /auth/logout`.

## Why

The old admin menu was Bootstrap buttons with dropdowns, in a green and blue style that didn't match the new
website. The admin pages will be rebuilt in React, and the sidebar comes first because every page sits inside it.

## How it works

1. `frontend/src/data/adminMenu.js` is the list of menu groups and links. Each link has a `label`, a React
   `path`, an `icon` (from lucide-react) and an `oldPath` (the Laravel page it replaces).
2. `frontend/src/App.jsx` makes a route for every link in that list, all inside `AdminLayout`.
3. `frontend/src/components/admin/AdminLayout.jsx` opens first. It asks Laravel `GET /auth/me` who is logged in:
   - nobody (401) → it moves to `/login`;
   - a Club Member → it shows "This area is for club admins";
   - anyone else → it shows the sidebar, a top bar with the page name, and the page.
4. `frontend/src/components/admin/AdminSidebar.jsx` draws the menu from `adminMenu.js` with `.map()`.
   `NavLink` from react-router knows which link is the current page and gives it the gold style.
5. `frontend/src/pages/admin/AdminComingSoonPage.jsx` is the "being rebuilt" page for each link.
6. **Logout:** the sidebar button gets a security token from `/auth/csrf-token`, sends `POST /auth/logout`,
   and moves to `/login`. In `LoginController.php`, `logoutFromReact()` logs out and ends the session.
7. `/auth/me` answers with `fullname`, `registration_number`, `role` (for example `super-admin`),
   `role_label` (for example "Super Club Admin", from `RolesAndPermissionsSeeder::ROLES`) and `department`.

## How to use or change it

- **Admins:** for now, log in as before; to see the new sidebar open `/admin` on the React site
  (in development `http://localhost:3000/admin`). Since 017, logging in takes you there.
- **Add or move a menu link:** edit `frontend/src/data/adminMenu.js`. The route is made for you.
- **Rebuild a page:** make it in `frontend/src/pages/admin/`, then add its address to `builtAdminPages` in
  `App.jsx`, for example `'/admin/members': <AdminMembersPage />`. (Added in 015, with the dashboard.)

## Files

| File | What it does |
|------|--------------|
| `frontend/src/data/adminMenu.js` | The menu: groups, links, icons, old Laravel addresses |
| `frontend/src/components/admin/AdminSidebar.jsx` | The sidebar |
| `frontend/src/components/admin/AdminLayout.jsx` | Frame of every admin page; checks who is logged in; logout |
| `frontend/src/pages/admin/AdminComingSoonPage.jsx` | "Being rebuilt" page with a link to the old page |
| `frontend/src/App.jsx` | Admin routes |
| `frontend/src/index.css` | Thin dark scrollbar for the sidebar |
| `backend/app/Http/Controllers/Auth/LoginController.php` | `me()` and `logoutFromReact()` |
| `backend/routes/web.php` | `GET /auth/me`, `POST /auth/logout` |

## Watch out for

- **The React admin pages show no data yet.** Real protection is still on the Laravel side: each Laravel page
  and API checks the role (see 013). The check in `AdminLayout` only decides what to show.
- The sidebar shows every link to every admin role. A Supervisor or Treasurer who clicks a page they can't use
  is stopped by Laravel when the real page opens. Hiding links per role can come with the page rebuilds.
- "Print documents" points to the old "all registered members" print page; the other print lists will get their
  own React page later.
- The old Blade sidebar (`resources/views/layouts/admin.blade.php`) is unchanged and still used by the Laravel pages.
