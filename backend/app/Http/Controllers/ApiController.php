<?php

namespace App\Http\Controllers;

use App\Models\Subscription;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\event;
use App\Models\Team_member;
use App\Models\SiteSetting;
use App\Models\Project;
use App\Models\department;
use Illuminate\Support\Facades\Auth;

class ApiController extends Controller
{
    public function subscription(Request $request)
    {
        $user = Auth::user();
        $subscription = new Subscription;
        $subscription->user_id = $user->id;
        $subscription->data = $request->getContent(); // Store the subscription details as received
        $subscription->save();

        return response()->json(['success' => true]);
    }
    public function clubMembers()
    {

        $memmbers = User::where('usertype', '!=', 'admin')->get();
        $programmingMembers = User::where('category', 'programming')->get();
        return [$memmbers, $programmingMembers];
    }

    // Public: events shown in the homepage "News and Feeds" section
    public function events()
    {
        return event::orderByDesc('event_date')
            ->get(['id', 'event_name', 'event_date', 'event_description', 'image'])
            ->map(fn ($event) => [
                'id' => $event->id,
                'name' => $event->event_name,
                'date' => $event->event_date,
                'description' => $event->event_description,
                'image' => $event->image ? '/images/events/' . $event->image : null,
            ]);
    }

    // Public: the club leadership team shown on the homepage
    public function teamMembers()
    {
        return Team_member::all()->map(fn ($member) => [
            'id' => $member->id,
            'name' => $member->name,
            'title' => $member->title,
            'professionalism' => $member->professionalism,
            'email' => $member->email,
            'x' => $member->x,
            'whatsapp' => $member->whatsApp,
            'facebook' => $member->facebook,
            'image' => $member->profile_image ? '/images/profilePictures/' . $member->profile_image : null,
        ]);
    }

    // Public: settings the admin controls that change the homepage.
    // hero_image is null when the admin hasn't uploaded one: the frontend then shows its built-in illustration.
    public function siteSettings()
    {
        $heroImage = SiteSetting::getValue('hero_image');

        return [
            'hero_image' => $heroImage ? '/images/site/' . $heroImage : null,
        ];
    }

    // Public: projects for "Our Projects" on the homepage (ongoing first, then newest).
    // Managed by admins at /admin/projects. See docs/changes/006-admin-projects.md
    public function projects()
    {
        return Project::with('department')
            ->orderByRaw("status = 'completed'")
            ->latest()
            ->get()
            ->map(fn ($project) => [
                'id' => $project->id,
                'title' => $project->name,
                'text' => $project->description,
                'status' => $project->status,
                'department' => $project->department ? ucwords($project->department->dept_name) : 'General',
                'tools' => $project->toolList(),
                'image' => '/' . Project::IMAGE_FOLDER . '/' . $project->thumbnail,
            ]);
    }

    // Public: the departments for the homepage cards. See docs/changes/008-departments-from-database.md
    public function departments()
    {
        return department::public()->orderBy('dept_name')->get()->map(fn ($department) => $this->departmentCard($department));
    }

    // Public: one department's details page, with its projects
    public function departmentDetails(string $slug)
    {
        $department = department::public()->where('slug', $slug)->with('projects')->firstOrFail();

        return $this->departmentCard($department) + [
            'description' => $department->dept_description,
            'highlights' => $department->highlightList(),
            'projects' => $department->projects->sortBy(fn ($project) => $project->status === 'completed')->values()->map(fn ($project) => [
                'id' => $project->id,
                'title' => $project->name,
                'text' => $project->description,
                'status' => $project->status,
                'tools' => $project->toolList(),
                'image' => '/' . Project::IMAGE_FOLDER . '/' . $project->thumbnail,
            ]),
        ];
    }

    // The short version of a department, used by both endpoints above
    private function departmentCard(department $department): array
    {
        return [
            'id' => $department->id,
            'name' => ucwords($department->dept_name),
            'slug' => $department->slug,
            'tagline' => $department->tagline,
            'image' => $department->thumbnail ? '/' . department::IMAGE_FOLDER . '/' . $department->thumbnail : null,
        ];
    }
}
