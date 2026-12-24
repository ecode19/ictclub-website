# Frontend

The React app for the ICT Club website, built with [Vite](https://vite.dev).

The current site is still served by the Laravel app in `../backend`. Pages will move here one at a time.

## Running it

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app runs at http://localhost:3000. Requests to `/api/...` are forwarded to the Laravel backend
(`VITE_BACKEND_URL`, default http://127.0.0.1:8000), so start the backend too:

```bash
cd backend
php artisan serve
```

Call the API from components with the helper in `src/lib/api.js`:

```js
import { api } from './lib/api'

const members = await api('/members')
```

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: build for production into `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: lint with oxlint
- `npm run department-thumbnails`: redraw the default department pictures (see `docs/changes/008-departments-from-database.md`)
- `npm run shrink-seed-images` / `npm run shrink-uploads -- events`: make pictures smaller (docs/changes 009 and 010)
- `npm run logos`: rebuild every logo file in `public/brand/` (see `docs/changes/003-logo-redesign.md`)

## Where things are

- `src/App.jsx`: which page shows for which address (React Router)
- `src/pages/`: `HomePage`, `DepartmentPage` (`/departments/:slug`), `NotFoundPage`
- `src/components/`: one file per section (Navbar, Hero, About, Departments, …)
- `src/data/homeContent.js`: **all the homepage text**. Edit this to change what the page says
- `src/index.css`: Tailwind setup and the club colours (`navy-*`, `gold-*`)
- `public/img/`: images used by the page
- `public/brand/`: logo files (generated: don't edit by hand)

Events and team members come from Laravel (`/api/events`, `/api/team-members`).
