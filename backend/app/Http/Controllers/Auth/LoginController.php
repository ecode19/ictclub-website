<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Providers\RouteServiceProvider;
use Illuminate\Foundation\Auth\AuthenticatesUsers;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use RealRashid\SweetAlert\Facades\Alert;

// use Auth;

class LoginController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | Login Controller
    |--------------------------------------------------------------------------
    |
    | This controller handles authenticating users for the application and
    | redirecting them to your home screen. The controller uses a trait
    | to conveniently provide its functionality to your applications.
    |
    */

    use AuthenticatesUsers;

    /**
     * Where to redirect users after login.
     *
     * @var string
     */
    protected $redirectTo = RouteServiceProvider::HOME;

    /**
     * Create a new controller instance.
     *
     * @return void
     */
    public function __construct()
    {
        // The React login can also be used to switch accounts, so it is not "guests only"
        $this->middleware('guest')->except(['logout', 'loginFromReact', 'me', 'logoutFromReact']);
    }

    // GET /login: send people to the React login page when the React site is set up (FRONTEND_URL)
    public function showLoginForm()
    {
        if (config('app.frontend_url')) {
            return redirect(rtrim(config('app.frontend_url'), '/') . '/login');
        }

        return view('auth.login');
    }

    // Where each user goes after logging in, and the message shown there.
    // Returns null when the user has no dashboard (for example no role, or a department without admin pages).
    // The address for each role is in User::dashboardPath() (docs/changes/013-roles-and-permissions.md)
    private function dashboardFor($user)
    {
        $path = $user->dashboardPath();

        if (! $path) {
            return null;
        }

        $messages = [
            'super-admin' => 'Successfully logged in',
            'department-admin' => 'Welcome to the ' . ucwords((string) $user->adminDepartmentName()) . ' department',
            'treasurer' => 'Welcome to the financial panel',
            'supervisor' => 'Welcome. You can view every admin page; changes are made by the club admins.',
            'member' => null,
        ];

        return ['path' => $path, 'message' => $messages[$user->getRoleNames()->first()] ?? null];
    }

    // Checks the registration number and password. Returns the dashboard, or an error message.
    private function attemptLogin(Request $request)
    {
        $credentials = $request->validate([
            'registration_number' => 'required',
            'password' => 'required',
        ], [
            'registration_number.required' => 'The registration number field is required',
            'password.required' => 'The password field is required'
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            return ['error' => 'Incorrect registration number or password'];
        }

        $dashboard = $this->dashboardFor(Auth::user());

        if (! $dashboard) {
            Auth::logout();
            return ['error' => 'This account has no dashboard yet. Please contact the club admin.'];
        }

        // New session id after login, so an old one can't be reused
        $request->session()->regenerate();

        if ($dashboard['message']) {
            toast($dashboard['message'], 'success')->position('top')->autoClose('6000');
        }

        return $dashboard;
    }

    // POST /login: the old Blade form
    function login(Request $request)
    {
        $result = $this->attemptLogin($request);

        if (isset($result['error'])) {
            toast($result['error'], 'error')->autoClose('6000');
            return redirect('/login');
        }

        return redirect($result['path']);
    }

    // POST /auth/login: the React login page. Answers with JSON instead of redirecting.
    public function loginFromReact(Request $request)
    {
        $result = $this->attemptLogin($request);

        if (isset($result['error'])) {
            return response()->json(['message' => $result['error']], 422);
        }

        // A path on the React site, for example /admin. React moves there itself, on its own address,
        // so the login cookie is kept (docs/changes/018-no-links-to-blade.md)
        return response()->json(['redirect' => Auth::user()->reactDashboardPath()]);
    }

    // GET /auth/me: who is logged in, for the React admin sidebar (docs/changes/014-react-admin-sidebar.md).
    // Answers 401 when nobody is logged in.
    public function me(Request $request)
    {
        $user = $request->user();

        if (! $user) {
            return response()->json(['message' => 'Not logged in'], 401);
        }

        $role = $user->getRoleNames()->first();
        $roles = \Database\Seeders\RolesAndPermissionsSeeder::ROLES;

        return response()->json([
            'id' => $user->id,
            'fullname' => $user->fullname,
            'registration_number' => $user->registration_number,
            'role' => $role,
            'role_label' => $roles[$role]['label'] ?? 'No role',
            'department' => $user->adminDepartmentName(),
        ]);
    }

    // POST /auth/logout: the logout button in the React admin sidebar
    public function logoutFromReact(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['redirect' => '/login']);
    }


    // function login(Request $request)
    // {
    //     $data = $request->validate([
    //         'registration_number' => 'required',
    //         'password' => 'required',
    //     ], [
    //         'registration_number' => 'The registration number field is required',
    //         'password' => 'The password field is required'
    //     ]);

    //     if (Auth::attempt($data)) {
    //         $user = Auth::user(); // Get the authenticated user

    //         if ($user->usertype == 'admin') {
    //             $admin = $user->admin; // Get the admin associated with the user

    //             if ($admin) {
    //                 if ($admin->department && $admin->department->dept_name == 'programming') {
    //                     Alert::success('Ujumbe', ' Karibu katika kitivo cha programming');
    //                     return redirect('admin/departments/programing');
    //                 }

    //                 if ($admin->department && $admin->department->dept_name == 'cyber security') {
    //                     toast('Successfully logged in', 'success')->position('top')->autoClose('6000');
    //                     return redirect('admin/departments/programming');
    //                 }
    //             }
    //         }
    //         if ($user->usertype == 'user') {
    //             return redirect('user/Dashboard');
    //         } else {
    //             return redirect('/login')->with('fail', 'Something went wrong');
    //         }
    //     } else {
    //         toast('Incorrect registration number or password', 'error')->autoClose('6000');
    //         return redirect('/login');
    //     }
    // }
}
