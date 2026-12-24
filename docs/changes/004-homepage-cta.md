# 004: Call-to-action banner on the homepage

**Date:** 2026-12-23
**Area:** frontend

## What changed

A large banner near the bottom of the homepage, between **Our partners** and the footer, invites visitors
to join the club. It has a headline, a short paragraph, three reassuring points and two buttons:

- **Become a Member** (gold, main action) → registration page
- **Talk to Us** (outline, second option) → contact page

## Why

By the time visitors reach the bottom of the page they have seen everything the club offers. The banner
gives them a clear next step right there, instead of making them scroll back to the top. Visitors who
aren't ready to join get a softer option (Talk to Us).

## How it works

1. The text is in `frontend/src/data/homeContent.js`, in `callToAction` (`label`, `title`, `text`, `points`).
2. `frontend/src/components/CallToAction.jsx` displays it: a rounded navy card with a gold glow and the
   logo mark faded in the corner (desktop only).
3. `frontend/src/pages/HomePage.jsx` places `<CallToAction />` after `<Partners />`.
4. Both buttons link to Laravel pages (`BACKEND_URL + /register` and `/contact`), because those pages are
   not rebuilt in React yet.

## How to use or change it

- **Change the words or the points:** edit `callToAction` in `homeContent.js`. Add or remove points
  freely; the list adjusts itself.
- **Change where the buttons go:** the two `href` values in `CallToAction.jsx`.
- **Move the banner:** move `<CallToAction />` to another place in `HomePage.jsx`.

## Files

| File | What it does |
|------|--------------|
| `frontend/src/components/CallToAction.jsx` | The banner |
| `frontend/src/data/homeContent.js` | Its text (`callToAction`) |
| `frontend/src/pages/HomePage.jsx` | Puts it on the page |

## Watch out for

- When Register and Contact are rebuilt in React, update the two `href` values.
