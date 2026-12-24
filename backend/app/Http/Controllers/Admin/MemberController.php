<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Http\Request;

// The React member list (frontend/src/pages/admin/AdminMembersPage.jsx).
// Explained in docs/changes/016-react-member-list.md
class MemberController extends Controller
{
    // GET /admin-api/members: everyone with an account, newest first
    public function index()
    {
        $roles = RolesAndPermissionsSeeder::ROLES;

        $members = User::with('roles')
            ->latest()
            ->get()
            ->map(function ($user) use ($roles) {
                $role = $user->getRoleNames()->first();

                return [
                    'id' => $user->id,
                    'fullname' => $user->fullname,
                    'registration_number' => $user->registration_number,
                    'email' => $user->email,
                    'course' => $user->course,
                    // "category" holds the department's name, for old and new members.
                    // "root" is the club leaders' group.
                    'department' => $user->category === 'root' ? 'Club leaders' : ucwords((string) $user->category),
                    'payment_status' => $user->payment_status,
                    'role' => $role,
                    'role_label' => $roles[$role]['label'] ?? 'No role',
                    'joined' => optional($user->created_at)->toDateString(),
                ];
            });

        return response()->json($members);
    }

    // DELETE /admin-api/members/{user}: delete one account
    public function destroy(Request $request, User $user)
    {
        // So the last Super Club Admin can't delete themself by accident
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => "You can't delete your own account."], 422);
        }

        $user->delete();

        return response()->json(['message' => "{$user->fullname} was deleted."]);
    }
}
