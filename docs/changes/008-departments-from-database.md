# 008: Departments from the database, with their own pages

**Date:** 2026-12-23
**Area:** both

## What changed

- **Homepage "Our Departments"** is redesigned and now comes from the **database**: one card per
  department, with a picture, icon, name, one-line tagline and **Explore department →**. The whole card
  can be clicked.
- **Each department has its own page** at `/departments/<slug>` (e.g. `/departments/programming`) with a
  header, **About the department**, **What you'll learn**, the department's **projects** (with their
  Ongoing/Completed badges), and the join banner.
- **Designed default pictures** replace the old photos: small SVG illustrations (2–6 KB each) in the club
  colours, one motif per department. The old department/project photos were removed from the React app:
  `frontend/public/img` went from **13 MB to 208 KB** (`mar.jpg` alone was 4.7 MB).
- **Admins** can edit each department's website text and picture: **Admin → Departments →
  ✏️ Website**.
- An unknown address (e.g. `/departments/xyz` or `/abc`) shows a friendly **404 page**.

## Why

The department section was hard-coded and linked to heavy photos that made the site slow to load. Now
the content lives in one place (the database), admins can keep it up to date, and visitors can open a
department to learn more.

## How it works

```
Admin → Departments → Website        departments table                 React
─────────────────────────────        ─────────────────                 ─────
tagline, about, "what you'll  ───▶   dept_name (unchanged)             GET /api/departments        → homepage cards
learn", picture                      dept_description = "About"        GET /api/departments/{slug} → department page
                                     slug, tagline, highlights,        (with its projects)
                                     thumbnail (new)
```

1. **Database.** A migration adds `slug`, `tagline`, `highlights` (one per line) and `thumbnail` to
   `departments`. `dept_name` is **not** changed, because login and permission code check it by name
   (e.g. `root`, `cyber security`).
2. **Slugs are automatic.** The `department` model creates the slug from the name when it is saved
   (`cyber security` → `cyber-security`), including departments added from the old "Add Department"
   form.
3. **Pictures.** The designed defaults live in `backend/public/images/departments/defaults/` (kept in
   git). Admin uploads go to `backend/public/images/departments/` (not in git) with a generated name.
   Uploading a new picture deletes the previous upload; **the defaults are never deleted**. "Use the
   default picture" puts the default back.
4. **Seeder.** `DepartmentSeeder` fills in the tagline, highlights and default picture for the four
   departments. It **only fills empty fields**, so anything an admin wrote is kept. The only exception is
   a description that is just the department's name (a placeholder), which it replaces with a proper
   one. `root` is never shown on the website.
5. **React pages.** The app now uses **React Router** (`react-router`):
   - `src/App.jsx` maps addresses to pages: `/` → `HomePage`, `/departments/:slug` → `DepartmentPage`,
     anything else → `NotFoundPage`.
   - The navbar links became `/#about`, `/#departments`… so they work from any page. On the homepage
     they just scroll.
   - `HomePage` scrolls to the `#section` in the address when you arrive from another page, and puts the
     page title back.
6. **Shared pieces** used by both the homepage and department pages: `ProjectCard.jsx`,
   `StatusBadge.jsx`, `DepartmentIcon.jsx` (+ `data/departmentIcons.js`, which says which icon goes with
   which department).

## How to use or change it

- **Admins:** Admin side menu → **Departments** → **✏️ Website** next to a department. Edit the tagline
  (homepage card), About, "What members will learn" (one per line) and the picture (JPG/PNG/WEBP, up to
  **1MB**, about 1200 × 750).
- **Developers, first-time setup** (new computer or the live server):
  ```bash
  cd backend
  php artisan migrate
  php artisan db:seed --class=DepartmentSeeder
  ```
- **Change the default pictures:** edit `frontend/scripts/build-department-thumbnails.mjs` and run
  `cd frontend && npm run department-thumbnails`.
- **A new department** gets a plain navy card with a folder icon until an admin uploads a picture. To
  give it its own icon, add it to `frontend/src/data/departmentIcons.js`.

## Files

| File | What it does |
|------|--------------|
| `backend/database/migrations/2026_12_23_000002_add_website_fields_to_departments_table.php` | New columns |
| `backend/app/Models/department.php` | Auto slug, `highlightList()`, `public()` (hides `root`), `IMAGE_FOLDER` |
| `backend/database/seeders/DepartmentSeeder.php` | Taglines, highlights, default pictures (also called from `DatabaseSeeder`) |
| `backend/app/Http/Controllers/Admin/DepartmentWebsiteController.php` | Admin: edit text, upload/reset picture |
| `backend/resources/views/admin/departments/website.blade.php` | The admin edit page |
| `backend/resources/views/admin/departments.blade.php` | The ✏️ Website button (replaced an eye button that did nothing) |
| `backend/routes/web.php` | `/admin/departments/{department}/website` routes (behind `admin`) |
| `backend/routes/api.php`, `ApiController@departments`, `@departmentDetails` | Public API |
| `backend/public/images/departments/defaults/*.svg` | The designed default pictures |
| `frontend/scripts/build-department-thumbnails.mjs` | Draws those pictures (`npm run department-thumbnails`) |
| `frontend/src/App.jsx`, `src/main.jsx` | Pages and React Router |
| `frontend/src/components/Departments.jsx` | Homepage cards |
| `frontend/src/pages/DepartmentPage.jsx` | Department page |
| `frontend/src/pages/NotFoundPage.jsx` | 404 page |
| `frontend/src/components/ProjectCard.jsx`, `StatusBadge.jsx`, `DepartmentIcon.jsx` | Shared pieces |
| `frontend/src/components/HeroVisual.jsx` | Orbit labels now match the real departments |

## Watch out for

- **Live hosting must send every address to `index.html`.** With page addresses like
  `/departments/programming`, the web server has to answer *any* path with the React app's `index.html`
  (often called "SPA fallback" or a rewrite rule). The dev server already does this; the production server
  needs it set up, or refreshing a department page gives the server's own 404.
- The **Programming** and **Graphics Designing** descriptions are the ones an admin wrote earlier (the
  seeder kept them). They are quite short, so it's worth improving them from the admin page.
- The hero illustration lists the four departments by name in code (`HeroVisual.jsx`). Update it if
  departments are renamed or added.
- Project pictures (seeded from the old photos in [006](006-admin-projects.md)) were full-size. Fixed in
  [009](009-smaller-project-pictures.md).
