<?php

use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Database\Migrations\Migration;

/**
 * Creates the club roles and gives every existing user the role that matches what they could do before:
 *
 *   admin of the "root" department  -> super-admin
 *   admin of any other department   -> department-admin (their department stays in the admins table)
 *   usertype "root"                 -> super-admin
 *   usertype "user"                 -> member
 *
 * An "admin" with no department could not use any admin page before, so they get no role here.
 * Runs once, as part of "php artisan migrate". See docs/changes/013-roles-and-permissions.md
 */
return new class extends Migration
{
    public function up(): void
    {
        (new RolesAndPermissionsSeeder())->run();

        foreach (User::with('admin.department')->get() as $user) {
            if ($user->roles()->exists()) {
                continue; // already has a role: leave it alone
            }

            $department = $user->adminDepartmentName();

            if ($department === 'root' || $user->usertype === 'root') {
                $user->giveClubRole('super-admin');
            } elseif ($department) {
                $user->giveClubRole('department-admin');
            } elseif ($user->usertype === 'user') {
                $user->giveClubRole('member');
            }
        }
    }

    public function down(): void
    {
        // Nothing to undo here: rolling back the Spatie migration removes all roles.
    }
};
