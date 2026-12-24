# 013: Roles and permissions (Spatie), connected login and register

**Date:** 2026-12-24
**Area:** both (mostly backend)

## What changed

- The site now uses **roles** from the package [spatie/laravel-permission](https://spatie.be/docs/laravel-permission/v6)
  to decide who may open what. Before, every area had its own hand-written check on `usertype` and the
  admin's department.
- There are 5 roles:

  | Role | Name on screen | Who | Can do |
  |------|----------------|-----|--------|
  | `super-admin` | Super Club Admin | Club leaders (was: admin of the "root" department) | Everything |
  | `department-admin` | Department Admin | Leader of one department | Their own department's admin pages |
  | `treasurer` | Treasurer | Whoever collects membership fees | Record payments; view all admin pages |
  | `supervisor` | Supervisor (teacher) | Supervising teacher / patron | View all admin pages, change nothing |
  | `member` | Club Member | Every student who registers | The member area |

- And 5 permissions, which the roles are built from: `manage club`, `manage payments`,
  `manage department`, `view reports`, `use member area`.
- **Existing users got their role automatically** when `php artisan migrate` ran: the root admin became
  Super Club Admin, the programming admin became Department Admin, all 11 members became Club Members.
- **The React register page now creates accounts.** Every new account is a Club Member in the department it
  chose.
- New admin page **Roles** (`/admin/roles`, in the menu next to "Add department admin"): the Super Club
  Admin makes someone Treasurer, Supervisor, Super Club Admin or back to Member.
- "Add department admin" now gives the Department Admin role (or Super Club Admin for "root"), and removing
  an admin makes them a Club Member again.

### Security holes closed

- **The Graphics Designing admin pages only checked that someone was logged in.** Any member could open them,
  add or delete graphics members, post events, upload resources and add registration numbers. They now need
  the Graphics Department Admin (or the Super Club Admin).
- Three addresses were written in all three department groups: deleting a resource, searching by
  registration number, and storing registration numbers. Only the last copy (Graphics, login-only) was ever
  used, so those were open to any member too. Now there is one copy, for any Department Admin.

### Bug fixed on the way

- The financial panel (`/admin/financial-panel`) crashed for everyone with *Unknown column
  'users.payment_id'*. The link from a payment to its member in `Payment.php` said `hasMany` instead of
  `belongsTo`. This page is the Treasurer's dashboard, so it had to work.

## Why

The club has more kinds of people than "admin" and "user": a supervising teacher who should see
everything but not change it, a treasurer who handles fees, department leaders and club leaders. Roles
make that one clear list instead of checks spread over 5 middleware files, and they closed real holes.

## How it works

**The roles** are created by `database/seeders/RolesAndPermissionsSeeder.php`. The list of roles and
their permissions is at the top of that file. The migration
`2026_12_24_150500_give_existing_users_club_roles.php` runs it and gives existing users their role.

**The Super Club Admin passes every check** by one rule in `app/Providers/AuthServiceProvider.php`
(`Gate::before`).

**Every protected route uses one middleware**, `app/Http/Middleware/ClubAccess.php`, called `club` in
`routes/web.php`:

| In routes/web.php | Who may use it | Who may only look (GET) |
|-------------------|----------------|-------------------------|
| `club:admin` (main admin panel, site settings, projects, roles) | Super Club Admin | Supervisor, Treasurer |
| `club:payments` (financial panel) | Treasurer, Super Club Admin | Supervisor |
| `club:department,programming` (and the others) | That department's admin, Super Club Admin | Supervisor, Treasurer |
| `club:department,any` (pages all departments share) | Any Department Admin, Super Club Admin | Supervisor, Treasurer |
| `club:member` (member area) | Club Members, Super Club Admin | nobody |

"Only look" means: they can open the page, but a form that changes something (save, delete, upload) is
stopped with the message *"Your role can view this page, but not make changes."* Someone without access
is sent to their own dashboard with *"Your role doesn't have access to that page."*

**A department admin's department** is still stored in the `admins` table, the same as before. The
role says "is a department admin", the table says "of which department".

**Login** (`LoginController`) sends each role to its own page, decided by `User::dashboardPath()`:
Super Club Admin and Supervisor go to `admin/AdminDashboard`, Treasurer to `admin/financial-panel`,
Department Admin to their department's dashboard, and Members to `user/Dashboard`.

**Register** from React:

1. `RegisterPage.jsx` gets a security token from `GET /auth/csrf-token`, then sends the form to
   `POST /auth/register`.
2. `RegisterController@registerFromReact` checks it with the same rules as before. It now also checks
   that the course is one of the 5 courses, and that the department exists and isn't "root".
3. `create()` saves the user, fills `department_id` from the chosen department, and calls
   `giveClubRole('member')`.
4. Laravel sends the "verify your email" email, logs the new member in, and React moves them to the member
   area. That area first asks them to verify their email.
5. Wrong fields come back as error 422 with a message per field. React shows each one in red under its
   field.

**`usertype` is kept in step with roles** by `User::giveClubRole()`: `member` → `user`, every other
role → `admin`. About 20 places still use `usertype != 'admin'` to list members, and they keep working.
Access itself no longer looks at `usertype`.

## How to use or change it

- **Make someone Treasurer or Supervisor:** log in as Super Club Admin → Members menu → **Roles** → pick the
  role → Save. You can't change your own role, so the last Super Club Admin can't lock everyone out.
- **Make someone a Department Admin:** Members menu → **Add department admin** (as before).
- **Fresh database:** `php artisan migrate` then `php artisan db:seed` (the seeder now calls
  `RolesAndPermissionsSeeder`).
- **Add a role or permission:** add it to `PERMISSIONS` / `ROLES` in `RolesAndPermissionsSeeder.php`,
  run `php artisan db:seed --class=RolesAndPermissionsSeeder`, then use it in `ClubAccess.php` or with
  `$user->can('permission name')`. If it needs its own dashboard, add it to `User::dashboardPath()`.
- **In Blade views:** `@role('treasurer') ... @endrole` and `@can('manage club') ... @endcan` work.

## Files

| File | What it does |
|------|--------------|
| `backend/composer.json`, `composer.lock` | Adds `spatie/laravel-permission` 6.25 |
| `backend/config/permission.php` | Spatie's settings (unchanged defaults) |
| `backend/database/migrations/2026_12_24_150409_create_permission_tables.php` | Spatie's tables |
| `backend/database/migrations/2026_12_24_150500_give_existing_users_club_roles.php` | Gives existing users a role |
| `backend/database/seeders/RolesAndPermissionsSeeder.php` | The roles and permissions |
| `backend/database/seeders/DatabaseSeeder.php` | Calls the seeder above |
| `backend/app/Models/User.php` | `HasRoles`, `giveClubRole()`, `dashboardPath()`, `adminDepartmentName()` |
| `backend/app/Providers/AuthServiceProvider.php` | Super Club Admin passes every check |
| `backend/app/Http/Middleware/ClubAccess.php` | The one access check (`club:...`) |
| `backend/app/Http/Kernel.php` | Registers `club`; removes the old `admin`, `user`, `programming`, `cyber-security` |
| `backend/app/Http/Middleware/` | Removed `AdminMiddleware`, `UserMiddleware`, `ProgrammingMiddleware`, `CyberSecurityMiddleware`, `chechAdmin` |
| `backend/routes/web.php` | Uses `club:...`; payments in their own group; shared department routes once; roles page; `/auth/register` |
| `backend/app/Http/Controllers/Auth/LoginController.php` | Login goes to each role's dashboard |
| `backend/app/Http/Controllers/Auth/RegisterController.php` | New members get the Member role; `registerFromReact` |
| `backend/app/Http/Controllers/AdminController.php` | Assign/remove department admin also sets the role |
| `backend/app/Http/Controllers/Admin/RoleController.php`, `resources/views/admin/roles.blade.php` | The Roles page |
| `backend/resources/views/layouts/admin.blade.php`, `admin/adminNav.blade.php` | Link to the Roles page |
| `backend/app/Models/Payment.php` | Fix: a payment belongs to one user |
| `frontend/src/pages/RegisterPage.jsx` | Sends the form; shows errors per field; loading button |

## Watch out for

- **Email:** `MAIL_MAILER=sendmail` doesn't work on this computer, so the verification email fails. The
  account is still created, the error is written to `storage/logs/laravel.log`, and the member can ask for
  a new email on the verify page. Set up real mail settings in `.env` before going live.
- **Read-only is by request type.** Supervisors can open every admin *page*, including forms, but saving
  is refused. If a page ever changes data on a plain visit (a GET link that deletes), a supervisor could
  trigger it. None do today.
- **Deleting resources** (`/admin/departments/delete/resource/{id}`) is shared. Any Department Admin can
  delete any department's resource by its number, as before. Limiting it to their own department needs a
  change in `GraphicsDesigningController@destroy`.
- **Networking** has no admin pages yet, so a Networking Department Admin can log in but has no dashboard
  (they see "This account has no dashboard yet").
- **Installing on this computer:** `composer require` needed `--ignore-platform-req=php
  --ignore-platform-req=ext-gd`, because an existing package (`openspout`, for datatables export) only lists
  PHP up to 8.3 and this computer's PHP 8.4 has no `gd` extension. Both problems were already there; Spatie
  itself is fine. On a server with PHP 8.1 to 8.3 and `gd`, a plain `composer install` works.
- `usertype` and `payment_status` are still "fillable" in `User.php`. No form sends them today, but don't
  pass `$request->all()` straight into `User::create()` or `update()`.
