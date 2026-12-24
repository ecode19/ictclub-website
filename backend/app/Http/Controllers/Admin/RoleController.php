<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Database\Seeders\RolesAndPermissionsSeeder;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use RealRashid\SweetAlert\Facades\Alert;

// Admin page "Roles": the Super Club Admin gives people a role.
// Department Admins are still chosen on the "Assign admin" page, because they also need a department.
// See docs/changes/013-roles-and-permissions.md
class RoleController extends Controller
{
    // Roles that can be picked on this page
    private const ROLES_ON_THIS_PAGE = ['member', 'treasurer', 'supervisor', 'super-admin'];

    public function index()
    {
        $users = User::with('roles', 'admin.department')->orderBy('fullname')->get();
        $roles = RolesAndPermissionsSeeder::ROLES;
        $choices = self::ROLES_ON_THIS_PAGE;

        return view('admin.roles', compact('users', 'roles', 'choices'));
    }

    public function update(Request $request, User $user)
    {
        $request->validate(['role' => ['required', Rule::in(self::ROLES_ON_THIS_PAGE)]]);

        // Nobody can change their own role, so the last super admin can't lock everyone out by mistake
        if ($user->id === $request->user()->id) {
            Alert::error('Not allowed', 'You cannot change your own role. Ask another Super Club Admin.');
            return redirect()->back();
        }

        // A Department Admin who gets another role stops being a department admin
        if ($user->admin) {
            $user->admin->delete();
        }

        $user->giveClubRole($request->role);

        Alert::success('Role saved', $user->fullname . ' is now ' . RolesAndPermissionsSeeder::ROLES[$request->role]['label'] . '.');
        return redirect()->route('admin.roles.index');
    }
}
