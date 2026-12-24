# 007: `php artisan migrate` no longer stops on `department_id`

**Date:** 2026-12-23
**Area:** backend

## What changed

The old migration `2024_11_30_205841_add_department_id_to_users_table` now checks whether
`users.department_id` already exists. If it does, it does nothing and is marked as done.

## Why

Running `php artisan migrate` failed with:

```
SQLSTATE[42S21]: Column already exists: 1060 Duplicate column name 'department_id'
```

The database already had the `department_id` column, most likely because it was imported from an SQL
dump, but Laravel's `migrations` table had no record of that migration. So Laravel tried to add the
column again, failed, and **stopped**. Every migration after it (including new ones, such as
[006](006-admin-projects.md)) never ran either.

## How it works

```php
if (Schema::hasColumn('users', 'department_id')) {
    return;   // the database already has it: nothing to do
}
// otherwise (a brand-new database) add the column + foreign key, as before
```

Laravel records the migration as done either way, so it won't try again.

**The foreign key is deliberately not added to existing databases.** The original migration also creates
a foreign key with `onDelete('cascade')`: deleting a department would **delete every user in it**. The
existing database has the column but not that key, so today deleting a department does not delete
users. Adding the key silently would change that, so the migration leaves existing databases as they
are. Brand-new databases still get exactly what the migration always created.

## How to use or change it

Nothing special: run `php artisan migrate` as usual, on every environment (local, live server).

## Files

| File | What it does |
|------|--------------|
| `backend/database/migrations/2024_11_30_205841_add_department_id_to_users_table.php` | Skips if the column already exists |

## Watch out for

- **New and existing databases now differ:** on a **fresh** database, deleting a department deletes its
  users (cascade); on an **existing** one it doesn't. If the club wants one behaviour everywhere, decide
  which and add a new migration for it. Deleting users along with a department is risky; `nullOnDelete()`
  (keep the user, clear their department) is usually safer.
- The same mismatch can affect other old migrations on a database imported from a dump. If `migrate`
  stops on another "already exists" error, fix it the same way.
