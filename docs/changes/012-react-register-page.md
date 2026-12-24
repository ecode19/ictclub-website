# 012: New register page design in React, with a campus photo

**Date:** 2026-12-23
**Area:** frontend (plus one small redirect in Laravel)

## What changed

- New React page at **`/register`** in `frontend/`. It looks like the login page (011): a photo of a
  teaching building on the Mwenge Catholic University campus on the left, the form on the right. On a phone the photo
  becomes a banner above the form.
- The left side also shows the 3 steps to join, the same ones as on the homepage (`joinSteps`).
- The form has the same fields as the old Laravel form: registration number, full name, email, course,
  department, password and confirm password.
  - **Course** is picked from cards instead of a plain dropdown: each course has its own icon, and the
    chosen one turns navy with a gold tick. 2 per row on bigger screens, 1 per row on phones.
  - **Department** is picked with three cards with icons instead of a dropdown.
  - **Password rules** (8+ characters, upper and lower case, a number, a symbol) tick green while you type.
    They are the same rules Laravel checks.
  - The confirm box turns red and says so when the two passwords don't match.
- At first this was the design only: pressing "Create account" sent nothing. It is connected now (013).
- All "Join the Club", "Join Our Community" and "Become a member" buttons (navbar, hero, membership,
  call to action, login page) now open this React page. At first they still pointed to the old Laravel
  page, so clicking through the site showed the old design and looked like the new one "wasn't working".
- Laravel's old **`/register`** address now sends people to the React page too, the same way `/login`
  does (when `FRONTEND_URL` is set in `backend/.env`). So every way in leads to the new design.
- The photo side of login and register is now one shared component, `CampusPhotoPanel.jsx`, so the two
  pages always look the same. The login page looks exactly as before.

## Why

The old register page was a plain Bootstrap form. The new one matches the new login page and the
homepage. Sending the form will come next, together with the move to Spatie roles and permissions, so
login and register are rebuilt on the same base.

## How it works

1. `src/App.jsx` shows `src/pages/RegisterPage.jsx` for `/register`.
2. Everything the user types is kept in one `form` object. Its names (`registration_number`, `fullname`,
   `email`, `course`, `category`, `password`, `password_confirmation`) are exactly the names Laravel's
   `RegisterController` expects, so connecting it later means sending `form` as it is.
3. `updateField()` is used by every box. It reads the box's `name` to know which part of `form` to change.
4. The password ticks come from `passwordRules` in `src/data/registerContent.js`. Each rule has a small
   `test` function that answers true or false for the password typed so far.

## How to use or change it

- **Open it:** `http://localhost:3000/register` while `npm run dev` runs.
- **Change texts, the photo, courses or departments:** `frontend/src/data/registerContent.js`.
  To add a course, add `{ value: 'Name', icon: SomeIcon }` to `courses` (icons: https://lucide.dev/icons).
  The `value` must be exactly what Laravel should save as the user's course.
  A department's `value` must match what Laravel saves as the user's `category`.
- **Change the photo side of both pages:** `frontend/src/components/CampusPhotoPanel.jsx`.

## Files

| File | What it does |
|------|--------------|
| `frontend/src/pages/RegisterPage.jsx` | The register page |
| `frontend/src/data/registerContent.js` | Photo text, courses, departments, password rules |
| `frontend/src/components/CampusPhotoPanel.jsx` | Photo side shared by login and register |
| `frontend/src/pages/LoginPage.jsx` | Now uses `CampusPhotoPanel` (no visible change) |
| `frontend/public/img/campus-building.webp` | The campus photo (254 KB, 1280 px wide) |
| `frontend/src/App.jsx` | Adds the `/register` route |
| `backend/app/Http/Controllers/Auth/RegisterController.php` | `/register` sends people to the React page |
| `Navbar.jsx`, `Hero.jsx`, `Membership.jsx`, `CallToAction.jsx`, `LoginPage.jsx` | Join buttons open `/register` |

## Watch out for

- **Update 2026-12-24:** the form is now connected and creates accounts with the Club Member role. See
  [013-roles-and-permissions.md](013-roles-and-permissions.md). (When this file was written, it was the
  design only and nobody could sign up for a short time.)

- Courses and departments are typed into `registerContent.js`, copied from the old form. When this is
  connected, they could come from the database instead (departments already do on the homepage).
- Laravel also checks that the registration number is in its list of allowed numbers, and that the
  password is not a common one. The page can't check these by itself; the errors will come back from Laravel
  once the form is connected.
