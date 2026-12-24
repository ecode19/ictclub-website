# 009: Smaller project pictures

**Date:** 2026-12-23
**Area:** backend (pictures + seeder), with a small script in frontend

## What changed

- The 5 starting project pictures are now small **WEBP** files, at most 1200 × 750: **1.95 MB → 167 KB**
  in total. The robotics photo alone went from 1.5 MB to 54 KB.
- `ProjectSeeder` uses these small pictures. Running it on a database that still has the old big seeded
  pictures **swaps them for the small ones** and deletes the old files.
- Project picture uploads in the admin panel are now limited to **1MB** (was 2MB), the same as
  department pictures.

## Why

Picture size is the main reason a page loads slowly, especially on phones and mobile data. The old seeded
pictures were full-size photos copied straight from `backend/public/img/`.

## How it works

1. `frontend/scripts/shrink-seed-images.mjs` (`npm run shrink-seed-images`) reads the original photos from
   `backend/public/img/`, resizes them to fit inside 1200 × 750 (keeping their shape, never enlarging) and
   saves them as WEBP (quality 78) in `backend/database/seeders/images/projects/`. It uses `sharp`, which is
   already a frontend dev tool (see [003](003-logo-redesign.md)).
   This happens **once, on a developer's computer**: the live server needs no image library (PHP's GD or
   Imagick are not required).
2. The small files are **kept in git**, so every environment seeds the same small pictures.
3. `ProjectSeeder`:
   - **new project** → copies its small picture into `backend/public/images/projects/` as `seed_<name>.webp`
   - **project already there with an old `seed_…` picture** → copies the small one, deletes the old file,
     updates the database
   - **project whose picture an admin uploaded** (any name not starting with `seed_`) → **never touched**
   - running it again changes nothing

## How to use or change it

- **Existing environments** (e.g. the live server) only need:
  ```bash
  cd backend
  php artisan db:seed --class=ProjectSeeder
  ```
- **Add another seed picture:** add it to the `pictures` list in `frontend/scripts/shrink-seed-images.mjs`,
  run `npm run shrink-seed-images`, then use the new file name in `ProjectSeeder.php`.
- **Admins:** upload pictures under 1MB. Saving them as WEBP (most image editors and free online tools can)
  makes them several times smaller than JPG or PNG.

## Files

| File | What it does |
|------|--------------|
| `frontend/scripts/shrink-seed-images.mjs` | Makes the small WEBP copies |
| `frontend/package.json` | `npm run shrink-seed-images` |
| `backend/database/seeders/images/projects/*.webp` | The small seed pictures (in git) |
| `backend/database/seeders/ProjectSeeder.php` | Uses them; upgrades old big seeded pictures |
| `backend/app/Http/Controllers/Admin/ProjectController.php` | Upload limit 1MB |
| `backend/resources/views/admin/projects/_form.blade.php` | Upload hint updated |

## Watch out for

- **Uploads are not resized automatically.** The server only rejects pictures over the limit; it doesn't
  shrink them. Doing that on the server would need PHP's GD or Imagick extension, which isn't installed
  on the development machine.
- **The biggest file on the homepage is now an event photo**, not a project: `images/events/1703806464.jpg`
  was **6.1 MB**. Fixed in [010](010-smaller-event-pictures.md).
- The original photos in `backend/public/img/` are kept, because the old Laravel pages still use some of them.
