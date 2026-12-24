<?php

namespace Database\Seeders;

use App\Models\department;
use App\Models\Project;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

/**
 * Puts the club's current projects into the database (the ones the homepage used to have in code).
 * Safe to run more than once: a project that already exists (same name) is skipped, except that an old
 * big seeded picture is swapped for the small one (docs/changes/009-smaller-project-pictures.md).
 *
 *   php artisan db:seed --class=ProjectSeeder
 *
 * See docs/changes/006-admin-projects.md
 */
class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            ['Web Development Project', 'programming', 'ongoing', 'web-development.webp', 'Bootstrap, HTML, JavaScript, Laravel',
                'Members build websites for different purposes, such as e-commerce, personal blogs and informational sites.'],
            ['Robotics Project', 'programming', 'ongoing', 'robotics.webp', 'Arduino, C/C++, Sensors',
                'Members build robots and write the programs that control them.'],
            ['Home Appliance Project', 'networking', 'ongoing', 'home-appliance.webp', 'IoT, Networking, Security',
                'Members learn about smart home devices and how to protect connected systems from security threats.'],
            ['ICT Club Website', 'programming', 'completed', 'club-website.webp', 'Laravel, Bootstrap, MySQL',
                'The club website you are on: public pages, events, news and team, built and run by members.'],
            ['Member & Payments Portal', 'programming', 'completed', 'member-portal.webp', 'Laravel, DataTables, PDF export',
                'An admin panel to register members, verify registration numbers, track payments and export member lists.'],
        ];

        File::ensureDirectoryExists(public_path(Project::IMAGE_FOLDER));

        foreach ($projects as [$name, $departmentName, $status, $image, $tools, $description]) {
            $thumbnail = 'seed_' . $image;
            $existing = Project::where('name', $name)->first();

            if ($existing) {
                // Already there. If it still uses an old, big seeded picture, swap in the small one.
                // Pictures an admin uploaded (not starting with "seed_") are never touched.
                if (str_starts_with($existing->thumbnail, 'seed_') && $existing->thumbnail !== $thumbnail) {
                    $this->copySmallPicture($image, $thumbnail);
                    File::delete(public_path(Project::IMAGE_FOLDER . '/' . basename($existing->thumbnail)));
                    $existing->update(['thumbnail' => $thumbnail]);
                }
                continue;
            }

            $this->copySmallPicture($image, $thumbnail);

            Project::create([
                'name' => $name,
                'description' => $description,
                'status' => $status,
                'tools' => $tools,
                'thumbnail' => $thumbnail,
                'department_id' => department::where('dept_name', $departmentName)->value('id'),
            ]);
        }
    }

    // The small seed pictures live in database/seeders/images/projects/ (made by
    // "npm run shrink-seed-images" in frontend/). See docs/changes/009-smaller-project-pictures.md
    private function copySmallPicture(string $image, string $thumbnail): void
    {
        File::copy(
            database_path('seeders/images/projects/' . $image),
            public_path(Project::IMAGE_FOLDER . '/' . $thumbnail)
        );
    }
}
