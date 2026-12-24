# 003: Logo redesigned, in sizes for every use

**Date:** 2026-12-23
**Area:** both

## What changed

The club logo was redrawn as clean vector art in the website's navy and gold, and now comes as a **set**
of files, each made for one job (navbar, favicon, phone icon, link previews, print…).

All of them are generated from **one script**, so they always match.

## Why

The old `logo.png` was 1619 × 1860 pixels: not square, with empty space above the badge. Every round
frame on the site (navbar, hero, login page) cropped it off-centre, so it never sat right in its circle.
Its fine ring text also became unreadable at small sizes like the navbar or browser tab.

## The logo family: which one to use where

| Version | Looks like | Use it for | Files |
|---------|-----------|------------|-------|
| **Badge** | Full logo: gold ring, "MWECAU" / "ICT CLUB" around it, EST 2023, icon in the middle | Big uses (≥ 96px): hero, login page, about page, documents, posters, PDF watermarks | `logo-badge.svg`, `logo-badge-256/512/1024.png` |
| **Mark** | Just the icon (cloud + circuit + bulb) in a navy circle with a gold ring | Small uses: navbar, footer, avatars, notifications | `logo-mark.svg`, `logo-mark-64/128/256/512.png` |
| **Favicon** | Only the gold light bulb on navy, drawn thick | Browser tab (16-48px, where the full icon turns to mush) | `favicon.svg`, `favicon-16/32/48.png` |
| **App icon** | The icon on a full navy square | Phone home screens, installed web app | `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png` |
| **Social image** | Badge + "MWECAU ICT CLUB" + motto on navy, 1200 × 630 | The preview picture when a link is shared on WhatsApp, Facebook, X | `og-image.png` |

All files are in `frontend/public/brand/` and, copied, in `backend/public/brand/`.

**Rule of thumb:** if the logo is smaller than about 96px, use the **mark**. If it's bigger, use the **badge**.
Every version is perfectly square and centred, so any round frame (`rounded-full`, `rounded-circle`)
fits it exactly.

## How it works

1. `frontend/scripts/build-logos.mjs` describes each design as SVG (vector) code: circles, lines and
   text, with the colours at the top of the file.
2. Text ("MWECAU", "ICT CLUB", "EST 2023") is turned into shapes using the **Montserrat ExtraBold**
   font (`@fontsource/montserrat`, read with `opentype.js`). That is why the SVG files look the same on
   every computer, even one without that font.
3. `sharp` turns the SVGs into PNGs of every size.
4. The script copies everything to `backend/public/brand/` and **replaces `backend/public/img/logo.png` and
   `logo.jpg`** with the new badge. More than 30 Laravel pages and PDF exports already point at those two
   files, so they all switched to the new logo without editing any template.

## How to use or change it

- **Make all the files again** (after changing the design):

  ```bash
  cd frontend
  npm run logos
  ```

- **Change colours:** edit the `colors` list at the top of `scripts/build-logos.mjs`.
- **Change the drawing:** the icon is in the `icon()` function; the badge, mark, favicon, app icon and
  social image each have their own function (`badgeSvg()`, `markSvg()`, …).
- **In React:** `<img src="/brand/logo-mark.svg" />` (small) or `<img src="/brand/logo-badge.svg" />` (big).
- **In Laravel Blade:** `{{ asset('brand/logo-mark.svg') }}` or `{{ asset('brand/logo-badge.svg') }}`.
  The old `img/logo.png` / `img/logo.jpg` also work and are now the badge.

## Files

| File | What it does |
|------|--------------|
| `frontend/scripts/build-logos.mjs` | Draws every logo version and writes the files |
| `frontend/package.json` | `npm run logos` command; dev tools `sharp`, `opentype.js`, `@fontsource/montserrat` |
| `frontend/public/brand/*` | The generated logo files used by React |
| `backend/public/brand/*` | Same files, for Laravel |
| `backend/public/img/logo.png`, `logo.jpg` | Replaced with the new badge (1024 × 1024) |
| `frontend/index.html` | Favicons, phone icon, theme colour and link-preview (`og:image`) tags |
| `frontend/src/components/Navbar.jsx`, `Footer.jsx`, `Team.jsx` | Use the mark |
| `frontend/src/components/HeroVisual.jsx` | Uses the badge in the centre of the illustration |

## Watch out for

- **The design changed from the original orange / light blue to the site's navy and gold**, so the
  logo matches the website. The structure stayed the same: ring text, EST 2023, and the cloud + circuit +
  bulb icon. To go back to orange, change the gold values in `colors`.
- The original logo files are still in git history (`git log -- backend/public/img/logo.png`).
- Don't edit the PNGs by hand: they are overwritten every time `npm run logos` runs.
- The `og:image` link in `frontend/index.html` points at the live domain, so link previews only work once
  the React site is deployed there.
