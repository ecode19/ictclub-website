# 015: Admin dashboard rebuilt in React

**Date:** 2026-12-24
**Area:** both

## What changed

The first admin page is rebuilt in React: the **Dashboard** at `/admin` (inside the sidebar from 014). It shows:

- a welcome banner with your name and how many members have paid their fee (a gold bar with a percentage);
- 4 number cards: Members, Active members, Inactive members, Departments (with the number of projects and events).
  Each card is a link to its page;
- **Members per department**, as bars;
- **Quick actions:** add a member, post an event, add a project, change the hero image;
- **Newest members:** the 5 latest, with an Active / Inactive badge;
- **Upcoming events:** the next 3 events from today.

The old dashboard's full member table with edit and delete is not here: it belongs on the Member list page,
which is rebuilt next.

## Why

Second step of rebuilding the admin panel in React (see 014). The old dashboard only showed four numbers and a
long table.

## How it works

1. `AdminDashboardPage.jsx` asks Laravel `GET /admin-api/dashboard`.
2. In development Vite passes `/admin-api` to Laravel (`frontend/vite.config.js`), the same way as `/auth` and `/api`.
3. The route in `backend/routes/web.php` uses `club:admin`, the same access as the old admin panel: Super Club Admin,
   and (only to look) Supervisor and Treasurer. Nobody logged in is sent to the login page.
4. `app/Http/Controllers/Admin/DashboardController.php` counts and collects everything and answers with JSON:
   `stats`, `departments`, `newest_members`, `upcoming_events`.
5. The page gets the logged-in user's name from `AdminLayout` with `useOutletContext()`.
6. `App.jsx` has a list `builtAdminPages`. `/admin` is in it, so that address shows the dashboard instead of
   "being rebuilt".

**Counting rules:**
- *Members* are users with `usertype` = `user`. Admins, treasurers and supervisors are not counted (the old dashboard
  counted everyone).
- *Members per department*: older members have only the department's name in `category`, and `department_id` is 0.
  A member counts for a department when either the id or the name matches.
- *Departments* leaves out "root" (the club leaders' group).

## How to use or change it

- **Admins:** open `/admin` on the React site (in development `http://localhost:3000/admin`).
- **Change the quick actions:** edit the `quickActions` list at the top of `AdminDashboardPage.jsx`.
- **Add a number:** add it to `$stats` in `DashboardController.php`, then add an `<AdminStatCard />` in the page.
- **Rebuild the next admin page:** make it in `frontend/src/pages/admin/` and add its address to `builtAdminPages`
  in `App.jsx`.

## Files

| File | What it does |
|------|--------------|
| `backend/app/Http/Controllers/Admin/DashboardController.php` | Counts and lists for the dashboard |
| `backend/routes/web.php` | `GET /admin-api/dashboard` |
| `frontend/vite.config.js` | Passes `/admin-api` to Laravel in development |
| `frontend/src/pages/admin/AdminDashboardPage.jsx` | The dashboard page |
| `frontend/src/components/admin/AdminStatCard.jsx` | One number card |
| `frontend/src/components/admin/AdminLayout.jsx` | Gives pages the logged-in user (`<Outlet context={user} />`) |
| `frontend/src/App.jsx` | `builtAdminPages`: which admin pages are rebuilt |

## Watch out for

- In production the web server must also send `/admin-api` to Laravel, like `/auth` and `/api`.
- A Department Admin who opens `/admin` is turned away by `club:admin`; the page then shows "We could not load the
  dashboard". They have their own department dashboards, which aren't rebuilt yet.
- After login, admins now go to this React dashboard (see 017).
- Older members should get a real `department_id` some day; until then the name in `category` is used.
