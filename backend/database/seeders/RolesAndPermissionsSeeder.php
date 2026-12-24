<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

/**
 * Creates the club's roles and permissions (Spatie laravel-permission).
 * Safe to run again: it only adds what is missing.
 *
 *   php artisan db:seed --class=RolesAndPermissionsSeeder
 *
 * Full explanation: docs/changes/013-roles-and-permissions.md
 */
class RolesAndPermissionsSeeder extends Seeder
{
    // What someone is allowed to do
    public const PERMISSIONS = [
        'manage club',        // everything in the main admin panel: members, events, departments, site, roles
        'manage payments',    // the financial panel: record payments and change expiry dates
        'manage department',  // the admin pages of their own department (see the admins table)
        'view reports',       // open admin pages to look, without changing anything
        'use member area',    // the member dashboard, resources, forum and membership card
    ];

    // Each role, its name on screen, and its permissions.
    // The super admin also passes every check automatically (see AuthServiceProvider).
    public const ROLES = [
        'super-admin' => ['label' => 'Super Club Admin', 'permissions' => ['manage club', 'manage payments', 'view reports']],
        'department-admin' => ['label' => 'Department Admin', 'permissions' => ['manage department']],
        'treasurer' => ['label' => 'Treasurer', 'permissions' => ['manage payments', 'view reports']],
        'supervisor' => ['label' => 'Supervisor (teacher)', 'permissions' => ['view reports']],
        'member' => ['label' => 'Club Member', 'permissions' => ['use member area']],
    ];

    public function run(): void
    {
        // Spatie keeps roles in a cache; clear it so the new ones are seen straight away
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        foreach (self::PERMISSIONS as $permission) {
            Permission::firstOrCreate(['name' => $permission, 'guard_name' => 'web']);
        }

        foreach (self::ROLES as $name => $role) {
            Role::firstOrCreate(['name' => $name, 'guard_name' => 'web'])
                ->syncPermissions($role['permissions']);
        }
    }
}
