# 016: Member list rebuilt in React

**Date:** 2026-12-24
**Area:** both

## What changed

The **Member list** at `/admin/members` is now a React page inside the admin sidebar. It shows:

- every account (members, admins and staff), newest first, with initials, name, email, registration number, course,
  department, role, payment status and the date they joined;
- tabs **All / Active / Inactive**, each with its count;
- a **department** filter and a **search** box (name, registration number or email). Results change while you type;
- **Delete** with an "Are you sure?" box, then a green message. The member disappears from the list at once;
- **Edit** opens the old Laravel edit form for now (it is rebuilt later);
- **Add member** goes to `/admin/members/new`.

Supervisors and Treasurers see the list but no Add, Edit or Delete buttons. Nobody sees a Delete button on
their own row.

## Why

Third step of rebuilding the admin panel in React (014: sidebar, 015: dashboard). The old page was a long table
with no search, and it showed the raw `usertype` instead of the role.

## How it works

1. `AdminMembersPage.jsx` loads `GET /admin-api/members` once.
2. `app/Http/Controllers/Admin/MemberController.php` `index()` answers with a list of accounts. The department is
   the name in `category` (both old and new members have it). `role_label` comes from `RolesAndPermissionsSeeder::ROLES`.
3. **Search and filters run in the browser:** the page keeps all members, and `.filter()` picks the ones that match
   the search, the tab and the department. The club has hundreds of members, not thousands, so this is fast.
4. **Delete:**
   1. the bin button stores the member in `memberToDelete`, which opens `ConfirmDialog`;
   2. "Delete member" gets a security token from `/auth/csrf-token` and sends `DELETE /admin-api/members/{id}`;
   3. `MemberController@destroy` deletes the account. It refuses to delete your own account (error 422);
   4. the page removes the member from its list and shows the message.
5. Both routes are in the `admin-api` group in `routes/web.php` with `club:admin`. That middleware lets Supervisors
   and Treasurers only *look* (GET). A delete from them is stopped by Laravel even if someone calls the address by hand.
6. `/auth/me` now also returns the user's `id`, so the page knows which row is your own.

## How to use or change it

- **Admins:** sidebar → Member list. Click a tab, pick a department or type in the search box. Bin button → confirm.
- **Add a column:** add the field in `MemberController@index`, then a `<th>` and a `<td>` in `AdminMembersPage.jsx`.
- **The "Are you sure?" box** (`components/admin/ConfirmDialog.jsx`) can be used on any admin page:
  `{isOpen && <ConfirmDialog title="..." message="..." confirmLabel="Delete" onConfirm={...} onCancel={...} />}`.

## Files

| File | What it does |
|------|--------------|
| `backend/app/Http/Controllers/Admin/MemberController.php` | The list, and deleting a member |
| `backend/routes/web.php` | `GET /admin-api/members`, `DELETE /admin-api/members/{user}` |
| `backend/app/Http/Controllers/Auth/LoginController.php` | `/auth/me` also gives `id` |
| `frontend/src/pages/admin/AdminMembersPage.jsx` | The member list page |
| `frontend/src/components/admin/ConfirmDialog.jsx` | The "Are you sure?" box |
| `frontend/src/App.jsx` | `/admin/members` added to `builtAdminPages` |

## Watch out for

- **Deleting is permanent.** It works the same as the old delete button: the account and what depends on it in the
  database are removed.
- **The old edit form is not safe yet.** `AdminController@edit` saves every field the form sends
  (`$member->update($request->input())`), so a changed request could set fields the form doesn't show. Fix it when
  the edit page is rebuilt in React: accept only the fields the form has.
- The old print buttons (all / active / inactive members) are not on this page yet; they come with "Print documents".
