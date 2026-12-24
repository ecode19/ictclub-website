# 001: Homepage rebuilt in React + Tailwind

**Date:** 2026-12-23
**Area:** frontend (plus two small backend API endpoints)

## What changed

The homepage now exists as a React page in `frontend/`, styled with Tailwind CSS and using Lucide icons.
It keeps the club's navy and gold colours and the same content, plus some new sections (why join, how
to join, stats, footer contact details).

## Why

React makes the site easier to build on and keeps each section in its own small file. The code is
written to be **simple and easy to read** on purpose: plain function components, data in arrays,
`.map()` to show lists, and only `useState` / `useEffect`.

## How it works

1. `src/main.jsx` starts React and loads `src/index.css` (Tailwind + club colours).
2. `src/App.jsx` shows `src/pages/HomePage.jsx`.
3. `HomePage.jsx` is just the sections in order: Navbar, Hero, About, Departments, Projects,
   Membership, NewsAndVideo, Team, Partners, Footer. Each one is a file in `src/components/`.
4. **Fixed text** (departments, projects, membership…) comes from `src/data/homeContent.js`.
5. **Live data** comes from Laravel:
   - `NewsAndVideo.jsx` calls `GET /api/events`
   - `Team.jsx` calls `GET /api/team-members`

   Both use the helper `src/lib/api.js`. In development Vite forwards `/api` and `/images` to Laravel
   (`frontend/vite.config.js`), so the browser thinks it is all one site.
6. On the Laravel side, `ApiController@events` and `ApiController@teamMembers` return only the fields the
   page shows.

## How to use or change it

- **Change any homepage text:** edit `frontend/src/data/homeContent.js`. No component code needed.
- **Change colours:** `frontend/src/index.css`, the `@theme` block. Use them as `bg-navy-800`,
  `text-gold-400`, etc.
- **Add a section:** create `src/components/MySection.jsx`, then add `<MySection />` in `HomePage.jsx`.
- **Icons:** any icon from https://lucide.dev/icons, e.g. `import { Rocket } from 'lucide-react'`.

## Files

| File | What it does |
|------|--------------|
| `frontend/src/pages/HomePage.jsx` | Puts the sections in order |
| `frontend/src/components/*.jsx` | One file per section |
| `frontend/src/data/homeContent.js` | All the homepage text |
| `frontend/src/index.css` | Tailwind setup, club colours and fonts |
| `frontend/src/config.js` | `BACKEND_URL`, used for links to pages still on Laravel |
| `frontend/src/lib/api.js` | Small `fetch` helper for the Laravel API |
| `backend/routes/api.php` | Public routes `events`, `team-members` |
| `backend/app/Http/Controllers/ApiController.php` | Returns the events and team as JSON |

## Watch out for

- Login, Register, "Read more" on events and other pages still link to the **Laravel** pages
  (`BACKEND_URL`), because they are not rebuilt in React yet.
- Lucide has no brand logos, so X and Facebook icons are small SVGs in `components/BrandIcons.jsx`.
- Team members' emails are public in `/api/team-members`. They were already public on the old homepage.
