# 005: "Our Projects" with Ongoing / Completed indicators

**Date:** 2026-12-23
**Area:** frontend

## What changed

The homepage section **Ongoing Projects** is now **Our Projects**. It shows both running and finished
projects, and every card has a small status badge:

- **Ongoing**: white badge with a **pulsing green dot**
- **Completed**: **gold badge with a tick**

Above the cards, three filter buttons (**All · Ongoing · Completed**) show how many projects each has.
Clicking one shows only those projects.

The cards were also redesigned: the badge and department sit on top of the picture, there is an icon
next to the title, and the tools used are listed at the bottom.

Two completed projects were added from work the club has really delivered (both are in this codebase):
the **ICT Club Website** and the **Member & Payments Portal** (the admin panel for members, registration
numbers, payments and PDF exports). The hero stats now say **5 Club projects** instead of "3 Ongoing
projects".

## Why

Showing finished work, not just plans, proves the club delivers. The badges let visitors see at a glance
what is active (and where they could join in) and what is done.

## How it works

1. Each project in `frontend/src/data/homeContent.js` (`projects`) has a `status`: `'ongoing'` or
   `'completed'`, plus `department`, `image`, `text` and `tools`.
2. `frontend/src/components/Projects.jsx`:
   - keeps the selected filter in `useState('all')`
   - `visibleProjects` = all projects, or only the ones whose `status` matches the filter
   - `counts` counts the projects per status for the numbers on the buttons
   - `StatusBadge` draws the right badge from the `status`

## How to use or change it

- **Add a project:** copy one block in `projects` (`homeContent.js`), change the text and set
  `status: 'ongoing'` or `status: 'completed'`. The counts and filters update themselves.
- **Mark a project as done:** change its `status` from `'ongoing'` to `'completed'`.
- **Icons:** pick any icon at https://lucide.dev/icons and add it to the `import` at the top of
  `homeContent.js`.
- Remember to update the "Club projects" number in `stats` (same file) if the total changes.

## Files

| File | What it does |
|------|--------------|
| `frontend/src/components/Projects.jsx` | Filter buttons, status badges, project cards |
| `frontend/src/data/homeContent.js` | The project list (`projects`) with their status, and the hero `stats` |

> **Update:** since [006](006-admin-projects.md) the projects come from the database and are managed from
> the admin panel. The design and badges described here are unchanged; the "How to use" steps below are
> replaced by the admin page.

## Watch out for

- (Before 006) The projects were written in `homeContent.js`, **not in the database**. The database already has an
  unused `projects` table (name, description, thumbnail, department). A next step could add a `status`
  column to it and an admin page, so admins can add projects and mark them done without editing code
  (the same idea as the hero image in [002](002-admin-hero-image.md)).
