# 010: Smaller event pictures, 1MB upload limit

**Date:** 2026-12-23
**Area:** backend (pictures + upload forms), with a small script in frontend

## What changed

- The 4 existing event pictures were shrunk **in place** (same file names): **13 MB → 804 KB**. The two
  phone photos went from about 6 MB each to about 200 KB. Pictures are at most 1600 × 1600 now.
- All pictures on the homepage together are now about **0.7 MB** (it was about 6.6 MB, mostly one event photo).
- Every event upload form (root admin, Programming, Cyber Security, Graphics Designing) now:
  - accepts pictures up to **1MB** (was 9MB), with a clear message when a picture is too big
  - also accepts **WEBP**
  - names the saved file by what the file really is (`extension()`), not by the extension in the
    uploader's file name. A file called `photo.png` that is really a JPG is saved as `….jpg`.

## Why

A 6 MB photo takes many seconds to load on mobile data and was bigger than the rest of the homepage
combined. Phone cameras make 4032 × 3024 photos; a web page never shows them that big.

## How it works

`frontend/scripts/shrink-uploads.mjs` (`npm run shrink-uploads -- <folder>`) goes through a folder in
`backend/public/images/` and, for every JPG/PNG/WEBP bigger than 300 KB:

1. turns it the right way up (phone photos store their rotation separately)
2. resizes it to fit inside 1600 × 1600, keeping its shape and never enlarging it
3. saves it **over the original, in the same format and with the same name**. A picture that can't be
   made smaller is left alone.

Because names don't change, the database rows and every page that shows the picture keep working with
nothing else to update. This is done **on a developer's computer** with `sharp`; the server needs no image
library.

The 4 event pictures are tracked in git, so the smaller versions come with the next commit/deploy.

## How to use or change it

- **Shrink a folder** (e.g. on a copy of the live server's pictures):
  ```bash
  cd frontend
  npm run shrink-uploads -- events
  ```
  Other folders work too, e.g. `profilePictures`. **Keep a backup first:** the originals are overwritten.
- **Admins:** event pictures must be under 1MB. A phone photo usually needs resizing first (any photo
  editor, or a free online "compress image" tool). WEBP is the smallest format.

## Files

| File | What it does |
|------|--------------|
| `frontend/scripts/shrink-uploads.mjs` | Shrinks pictures in a folder, in place |
| `frontend/package.json` | `npm run shrink-uploads` |
| `backend/public/images/events/*` | The 4 event pictures, now small |
| `backend/app/Http/Controllers/AdminController.php` | `eventUpload`: 1MB, WEBP, real extension |
| `backend/app/Http/Controllers/ProgrammingController.php` | same |
| `backend/app/Http/Controllers/CyberSecurityController.php` | same |
| `backend/app/Http/Controllers/GraphicsDesigningController.php` | same |

## Watch out for

- **Pictures already on the live server are not changed by deploying.** Only the 4 pictures in git are.
  Any event pictures uploaded on the live server since then are still full size; copy them down, run the
  script, and copy them back (or run it on the server if Node is installed there).
- Uploads are still **not resized automatically**; the server only rejects pictures over 1MB (see
  [009](009-smaller-project-pictures.md) for why).
- Profile pictures (`images/profilePictures/`) were not touched. They are small (about 130–160 KB) and can
  be shrunk later with the same script.
