<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use RealRashid\SweetAlert\Facades\Alert;
use Symfony\Component\HttpFoundation\Response;

/**
 * Who may open which part of the site, using the roles and permissions from Spatie.
 * Used in routes/web.php like this:
 *
 *   ->middleware('club:admin')                    the main admin panel
 *   ->middleware('club:payments')                 the financial panel
 *   ->middleware('club:department,programming')  one department's admin pages
 *   ->middleware('club:department,any')           pages every department admin shares
 *   ->middleware('club:member')                   the member area
 *
 * Supervisors and treasurers have "view reports": they may open admin pages to look (GET),
 * but not send forms that change something. Full explanation: docs/changes/013-roles-and-permissions.md
 */
class ClubAccess
{
    public function handle(Request $request, Closure $next, string $area, ?string $department = null): Response
    {
        $user = $request->user();

        if (! $user) {
            // React pages ask for data (JSON): answer, don't send them to a Laravel page (docs/changes/018)
            if ($request->expectsJson()) {
                return response()->json(['message' => 'Please log in to continue.'], 401);
            }

            Alert::error('Access Denied', 'Please log in to continue.');
            return redirect()->route('login');
        }

        // 1. Allowed to use this part fully
        if ($this->mayUse($user, $area, $department)) {
            return $next($request);
        }

        // 2. Allowed to look at admin pages, but not to change anything
        if ($area !== 'member' && $user->can('view reports')) {
            if ($request->isMethod('GET') || $request->isMethod('HEAD')) {
                return $next($request);
            }

            if ($request->expectsJson()) {
                return response()->json(['message' => 'Your role can view this page, but not make changes.'], 403);
            }

            Alert::warning('View only', 'Your role can view this page, but not make changes.')->autoClose('6000');
            return redirect()->back();
        }

        // 3. Not allowed: send them to their own dashboard
        if ($request->expectsJson()) {
            return response()->json(['message' => "Your role doesn't have access to that page."], 403);
        }

        $dashboard = $user->dashboardPath();

        if ($area !== 'member' || ! $dashboard) {
            Alert::error('Access Denied', "Your role doesn't have access to that page.")->autoClose('6000');
        }

        return redirect($dashboard ?? '/');
    }

    private function mayUse($user, string $area, ?string $department): bool
    {
        if ($area === 'admin') {
            return $user->can('manage club');
        }

        if ($area === 'payments') {
            return $user->can('manage payments');
        }

        if ($area === 'member') {
            return $user->can('use member area');
        }

        if ($area === 'department') {
            if ($user->can('manage club')) {
                return true;
            }

            if (! $user->can('manage department')) {
                return false;
            }

            return $department === 'any' || $user->adminDepartmentName() === $department;
        }

        return false;
    }
}
