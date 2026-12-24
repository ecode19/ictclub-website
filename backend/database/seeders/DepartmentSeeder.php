<?php

namespace Database\Seeders;

use App\Models\department;
use Illuminate\Database\Seeder;

/**
 * Fills in the website details of the club departments: tagline, "what you'll learn" and the designed
 * default picture. It only fills EMPTY fields, so anything an admin has already written is kept.
 * The only exception: a description that is just the department's own name (a placeholder) is replaced.
 *
 *   php artisan db:seed --class=DepartmentSeeder
 *
 * See docs/changes/008-departments-from-database.md
 */
class DepartmentSeeder extends Seeder
{
    public function run(): void
    {
        $details = [
            'programming' => [
                'tagline' => 'Write code and build real software with modern languages and tools.',
                'description' => 'The Programming department teaches members how to write code and build computer programs using modern languages and tools. Depending on the focus of the term, sessions cover web development, game development and data analysis, and members put what they learn into real club projects.',
                'highlights' => "Programming fundamentals and problem solving\nWeb development with HTML, CSS, JavaScript and PHP (Laravel)\nWorking with databases\nTeamwork with Git on real club projects",
                'thumbnail' => 'defaults/programming.svg',
            ],
            'cyber security' => [
                'tagline' => 'Protect systems and data from digital threats.',
                'description' => 'The Cyber Security department explores how to keep information, devices and networks safe. Members learn how attacks work so they can defend against them, and practise good security habits that matter in every ICT career.',
                'highlights' => "Security basics: passwords, encryption and safe habits\nHow common attacks work, and how to stop them\nSecuring computers, accounts and networks\nEthical hacking and responsible disclosure",
                'thumbnail' => 'defaults/cyber-security.svg',
            ],
            'networking' => [
                'tagline' => 'Design, build and run the networks we depend on.',
                'description' => 'The Networking department gives members the knowledge and skills to design, set up and manage computer networks, from a small office to a campus. Networking is a core part of the modern digital world, at home and at work.',
                'highlights' => "How the internet and local networks work\nSetting up routers, switches and Wi-Fi\nIP addressing and troubleshooting\nComputer maintenance and keeping systems running",
                'thumbnail' => 'defaults/networking.svg',
            ],
            'graphics designing' => [
                'tagline' => 'Unleash your creativity in visual communication.',
                'description' => 'The Graphics Designing department teaches members to create and edit visual content with professional tools such as Adobe Photoshop, Illustrator and CorelDRAW, from posters and logos to social media designs.',
                'highlights' => "Design principles: colour, layout and typography\nPhotoshop, Illustrator and CorelDRAW\nLogos, posters and social media designs\nBuilding a design portfolio",
                'thumbnail' => 'defaults/graphics-designing.svg',
            ],
        ];

        foreach ($details as $name => $values) {
            $department = department::where('dept_name', $name)->first();
            if (!$department) {
                continue;
            }

            foreach (['tagline', 'highlights', 'thumbnail'] as $field) {
                if (empty($department->$field)) {
                    $department->$field = $values[$field];
                }
            }

            // Replace only placeholder descriptions (empty, or just the department name)
            $current = strtolower(trim((string) $department->dept_description));
            if ($current === '' || $current === strtolower($name)) {
                $department->dept_description = $values['description'];
            }

            $department->save(); // also creates the slug (see the department model)
        }
    }
}
