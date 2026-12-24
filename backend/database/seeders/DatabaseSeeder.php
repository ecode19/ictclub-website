<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // The club's starting projects for "Our Projects" (docs/changes/006-admin-projects.md)
        $this->call(ProjectSeeder::class);
        // Website details + designed pictures for departments (docs/changes/008-departments-from-database.md)
        $this->call(DepartmentSeeder::class);
        // Roles and permissions: Super Club Admin, Department Admin, Treasurer, Supervisor, Club Member
        // (docs/changes/013-roles-and-permissions.md)
        $this->call(RolesAndPermissionsSeeder::class);

        // \App\Models\User::factory(10)->create();

        // \App\Models\User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);
    }
}
