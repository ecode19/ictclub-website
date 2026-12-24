# 002: Hero image can be changed from the admin panel

**Date:** 2026-12-23
**Area:** both

## What changed

The big picture next to the homepage headline is no longer a photo of a class. By default it is now a
**designed illustration**: the club logo with the four departments around it on a ring, and the motto
underneath. It is built with HTML and Tailwind only, so it has no image file.

An admin can **upload their own image** from the admin panel to replace it, and switch back to the
illustration at any time.

## Why

A designed graphic looks more premium than a classroom photo. Letting admins change it means a new
poster or event banner can go on the homepage without a developer.

## How it works

```
Admin panel                          Database                       Homepage (React)
───────────                          ────────                       ────────────────
Website Settings page  ──upload──▶   site_settings table            Hero.jsx asks GET /api/site-settings
(choose image, save)                 key = "hero_image"             ├─ hero_image has a value → show that image
                                     value = "hero_123.png"         └─ hero_image is null     → show <HeroVisual />
"Use default illustration" ──────▶   value = null
```

1. **The setting is stored in the database** in a new `site_settings` table: one row per setting,
   with a `key` and a `value`. The hero image row is `key = hero_image`, `value = <file name>`. The table
   is generic so future "change X from the admin panel" features can reuse it without a new migration.
2. **The image file is saved** in `backend/public/images/site/` with a name we generate
   (`hero_<timestamp>.<ext>`). The uploaded file's own name is never used.
3. **When a new image is uploaded, the old file is deleted**, so the folder doesn't fill up.
4. **The public API** `GET /api/site-settings` returns `{ "hero_image": "/images/site/hero_123.png" }`,
   or `{ "hero_image": null }` when nothing is uploaded.
5. **The React hero** (`Hero.jsx`) calls that API once when the page loads:
   - while waiting, it shows an empty placeholder (so the illustration doesn't flash and then change)
   - if there is an image, it shows it
   - otherwise it shows `HeroVisual.jsx`, the designed illustration

## How to use or change it

- **Admins:** log in → admin dashboard → **Website Settings** (side menu) → choose an image →
  **Upload and use on homepage**. To go back, click **Use default illustration**.
  Allowed: JPG, PNG, WEBP up to 2MB; about 1200 × 1000 px looks best.
- **Developers, changing the illustration:** edit `frontend/src/components/HeroVisual.jsx`. The four
  items around the logo are in the `orbitItems` array at the top.
- **Developers, adding another setting:** use `SiteSetting::setValue('my_key', $value)` and
  `SiteSetting::getValue('my_key')`, then return it from `ApiController@siteSettings`.

## Files

| File | What it does |
|------|--------------|
| `backend/database/migrations/2026_12_23_000000_create_site_settings_table.php` | Creates `site_settings` |
| `backend/app/Models/SiteSetting.php` | `getValue()` / `setValue()` helpers |
| `backend/app/Http/Controllers/Admin/SiteSettingsController.php` | Admin page: show, upload, reset |
| `backend/resources/views/admin/site-settings.blade.php` | The admin page itself |
| `backend/resources/views/admin/adminNav.blade.php` | "Website Settings" button in the side menu |
| `backend/routes/web.php` | Admin routes (behind the `admin` middleware: root admins only) |
| `backend/routes/api.php`, `ApiController@siteSettings` | Public `GET /api/site-settings` |
| `frontend/src/components/Hero.jsx` | Fetches the setting and picks image or illustration |
| `frontend/src/components/HeroVisual.jsx` | The designed illustration |

## Watch out for

- **Run the migration** on every environment: `cd backend && php artisan migrate`.
- **SVG uploads are blocked on purpose:** SVG files can contain scripts.
- Uploaded hero images are **not stored in git** (`backend/.gitignore`). Back up
  `backend/public/images/site/` along with the database.
- The hero image only shows on large screens (`lg` and up), same as before. On phones the headline
  takes the full width.
