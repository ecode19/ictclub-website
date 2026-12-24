# Change log: why things are the way they are

Every time the project changes in a meaningful way (a new feature, a new structure, a new way of doing
something), we add a numbered file here. Each file explains, in plain words:

- **What changed**: in one or two sentences
- **Why**: the problem it solves
- **How it works**: the flow, step by step, with the files involved
- **How to use / change it**: for admins and developers
- **Things to watch out for**

The files are meant for anyone joining the project later, even if they weren't around when the change was made.
Read them in order to understand how the project grew.

| # | Change | Date |
|---|--------|------|
| 000 | [Split the project into `backend/` and `frontend/`](000-project-restructure.md) | 2026-12-23 |
| 001 | [Homepage rebuilt in React + Tailwind](001-react-homepage.md) | 2026-12-23 |
| 002 | [Hero image can be changed from the admin panel](002-admin-hero-image.md) | 2026-12-23 |
| 003 | [Logo redesigned, in sizes for every use](003-logo-redesign.md) | 2026-12-23 |
| 004 | [Call-to-action banner on the homepage](004-homepage-cta.md) | 2026-12-23 |
| 005 | ["Our Projects" with Ongoing / Completed indicators](005-projects-status.md) | 2026-12-23 |
| 006 | [Projects managed from the admin panel](006-admin-projects.md) | 2026-12-23 |
| 007 | [`php artisan migrate` no longer stops on `department_id`](007-fix-migrate-department-id.md) | 2026-12-23 |
| 008 | [Departments from the database, with their own pages](008-departments-from-database.md) | 2026-12-23 |
| 009 | [Smaller project pictures](009-smaller-project-pictures.md) | 2026-12-23 |
| 010 | [Smaller event pictures, 1MB upload limit](010-smaller-event-pictures.md) | 2026-12-23 |
| 011 | [New login page in React, with a campus photo](011-react-login-page.md) | 2026-12-23 |
| 012 | [New register page design in React, with a campus photo](012-react-register-page.md) | 2026-12-23 |
| 013 | [Roles and permissions (Spatie), connected login and register](013-roles-and-permissions.md) | 2026-12-24 |
| 014 | [New admin sidebar in React](014-react-admin-sidebar.md) | 2026-12-24 |
| 015 | [Admin dashboard rebuilt in React](015-react-admin-dashboard.md) | 2026-12-24 |
| 016 | [Member list rebuilt in React](016-react-member-list.md) | 2026-12-24 |
| 017 | [Login goes to the React admin; old dashboard address removed](017-login-goes-to-react-admin.md) | 2026-12-24 |
| 018 | [No React link leads to a Blade page any more](018-no-links-to-blade.md) | 2026-12-24 |

## Adding a new one

Copy [`_template.md`](_template.md), give it the next number (`003-short-name.md`), fill it in, and add a row
to the table above. Do it in the same commit or pull request as the change itself.
