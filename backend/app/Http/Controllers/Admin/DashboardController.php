<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\department;
use App\Models\event;
use App\Models\Project;
use App\Models\User;

// The numbers and lists on the React admin dashboard (frontend/src/pages/admin/AdminDashboardPage.jsx).
// Explained in docs/changes/015-react-admin-dashboard.md
class DashboardController extends Controller
{
    // GET /admin-api/dashboard
    public function index()
    {
        // Members are users with usertype "user". Admins, treasurers and supervisors are not counted.
        $members = User::where('usertype', 'user');

        $stats = [
            'members' => (clone $members)->count(),
            'active' => (clone $members)->where('payment_status', 'active')->count(),
            'inactive' => (clone $members)->where('payment_status', 'inactive')->count(),
            'departments' => department::public()->count(),
            'projects' => Project::count(),
            'events' => event::count(),
        ];

        // How many members each department has.
        // Older members only have the department's name in "category" (their department_id is 0), so check both.
        $departments = department::public()
            ->orderBy('dept_name')
            ->get()
            ->map(fn ($department) => [
                'name' => ucwords($department->dept_name),
                'members' => User::where('usertype', 'user')
                    ->where(fn ($query) => $query
                        ->where('department_id', $department->id)
                        ->orWhere('category', $department->dept_name))
                    ->count(),
            ]);

        // The 5 newest members
        $newestMembers = (clone $members)
            ->latest()
            ->take(5)
            ->get()
            ->map(fn ($user) => [
                'id' => $user->id,
                'fullname' => $user->fullname,
                'registration_number' => $user->registration_number,
                'course' => $user->course,
                'payment_status' => $user->payment_status,
                'joined' => optional($user->created_at)->toDateString(),
            ]);

        // The next 3 events from today
        $upcomingEvents = event::where('event_date', '>=', now()->toDateString())
            ->orderBy('event_date')
            ->take(3)
            ->get()
            ->map(fn ($event) => [
                'id' => $event->id,
                'name' => $event->event_name,
                'date' => $event->event_date,
            ]);

        return response()->json([
            'stats' => $stats,
            'departments' => $departments,
            'newest_members' => $newestMembers,
            'upcoming_events' => $upcomingEvents,
        ]);
    }
}
