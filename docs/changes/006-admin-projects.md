# 006: Projects managed from the admin panel

**Date:** 2026-12-23
**Area:** both

## What changed

The projects in **Our Projects** on the homepage now come from the **database**, and root admins manage
them from a new **Projects** page in the admin panel. They can:

- **add** a project (name, description, status, department, tools, picture)
- **edit** it (the picture is kept unless a new one is chosen)
- **switch** it between **Ongoing** and **Completed** with one click
- **delete** it (its picture file is deleted too)

The homepage badges, filters and counts ([005](005-projects-status.md)) update by themselves.

## Why

Before, adding a project or marking one as done meant editing code. Now whoever runs the club's projects
can keep the homepage up to date themselves.

## How it works

```
Admin panel  /admin/projects            Database: projects table              Homepage (React)
────────────────────────────            ────────────────────────              ────────────────
Add / Edit form  ───────────────▶       name, description, thumbnail,         Projects.jsx calls
"Mark as completed" button ─────▶       status ('ongoing' | 'completed'),     GET /api/projects
Delete button ──────────────────▶       tools ("Laravel, MySQL"),             and shows a card per
                                        department_id                         project, with its badge
```

1. **Database.** The `projects` table already existed but was unused. A migration added two columns:
   `status` (`ongoing` by default, or `completed`) and `tools` (a comma-separated list such as
   `Laravel, MySQL`).
2. **Pictures** are saved in `backend/public/images/projects/` under a name the server generates
   (`project_<time>_<id>.jpg`). The uploaded file's own name is never used.
3. **Admin page** (`Admin\ProjectController`): it sits behind the same `admin` middleware as the rest of
   the admin panel (root admins only), and every form has Laravel's CSRF protection.
4. **Public API.** `GET /api/projects` returns the projects, ongoing first and then newest:
   ```json
   { "id": 1, "title": "Robotics Project", "text": "…", "status": "ongoing",
     "department": "Programming", "tools": ["Arduino", "C/C++"], "image": "/images/projects/…" }
   ```
5. **React.** `Projects.jsx` loads that list once. The icon next to each title comes from the
   project's department (Programming → code icon, Cyber Security → shield, Networking → network,
   Graphics Designing → palette, none → folder), so admins never have to pick an icon.
6. **Starting data.** `ProjectSeeder` puts in the 5 projects the homepage used to have in code. It
   skips any project whose name already exists, so it is safe to run more than once.

## How to use or change it

- **Admins:** log in → admin side menu → **Projects**.
  - Fill in the form at the top and click **Add project**.
  - In the list, use **Mark as completed / Mark as ongoing**, the ✏️ (edit) or 🗑 (delete) buttons.
  - Pictures: JPG, PNG or WEBP, up to 2MB, landscape (about 800 × 500) works best.
- **Developers, first-time setup** (new computer or the live server):
  ```bash
  cd backend
  php artisan migrate
  php artisan db:seed --class=ProjectSeeder
  ```
- **Add a department icon:** add a line to `departmentIcons` at the top of
  `frontend/src/components/Projects.jsx`, using the department name exactly as the API returns it.

## Files

| File | What it does |
|------|--------------|
| `backend/database/migrations/2026_12_23_000001_add_status_and_tools_to_projects_table.php` | Adds `status` and `tools` |
| `backend/app/Models/Project.php` | `STATUSES`, `IMAGE_FOLDER`, `toolList()` helper |
| `backend/database/seeders/ProjectSeeder.php` | The 5 starting projects (also called from `DatabaseSeeder`) |
| `backend/app/Http/Controllers/Admin/ProjectController.php` | Admin: list, add, edit, switch status, delete |
| `backend/resources/views/admin/projects/index.blade.php` | List + "add project" form |
| `backend/resources/views/admin/projects/edit.blade.php` | Edit page |
| `backend/resources/views/admin/projects/_form.blade.php` | The form fields shared by both pages |
| `backend/resources/views/admin/adminNav.blade.php` | "Projects" button in the admin side menu |
| `backend/routes/web.php` | `/admin/projects` routes (behind `admin` middleware) |
| `backend/routes/api.php`, `ApiController@projects` | Public `GET /api/projects` |
| `frontend/src/components/Projects.jsx` | Loads projects from the API; department → icon |
| `frontend/src/data/homeContent.js` | Projects removed from here; hero stat changed to "2023 Founded" |

## Watch out for

- **Run the migration and the seeder** on every environment, or the homepage shows "No projects here yet".
- **Deleting a department deletes its projects.** The `projects` table was created with
  `onDelete('cascade')` on `department_id`, before this change.
- The hero stats used to say "5 Club projects". That number would go out of date as admins add projects,
  so it now shows **2023 · Founded** (from the logo) instead.
- Uploaded project pictures are **not in git** (`backend/.gitignore`). Back up
  `backend/public/images/projects/` along with the database. The seeder recreates the 5 starting
  pictures from `backend/public/img/`.
