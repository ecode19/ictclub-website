<?php

namespace App\Http\Controllers\Auth;
use App\Models\User;
use App\Rules\NoCommonPasswords;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Hash;
use App\Rules\ValidRegistrationNumber;
use App\Providers\RouteServiceProvider;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rules\Password;
use Illuminate\Foundation\Auth\RegistersUsers;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use App\Models\department;

class RegisterController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | Register Controller
    |--------------------------------------------------------------------------
    |
    | This controller handles the registration of new users as well as their
    | validation and creation. By default this controller uses a trait to
    | provide this functionality without requiring any additional code.
    |
    */

    use RegistersUsers;

    /**
     * Where to redirect users after registration.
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
        // The React form can also be used while logged in (it then logs in as the new member)
        $this->middleware('guest')->except('registerFromReact');
    }

    // The courses a member can choose. The same list is in frontend/src/data/registerContent.js
    public const COURSES = ['BScCS', 'BAGEN', 'Biology ICT', 'Chemistry ICT', 'Statistics ICT'];

    // GET /register: send people to the React register page when the React site is set up (FRONTEND_URL).
    // Without FRONTEND_URL the old Blade form is shown. See docs/changes/012-react-register-page.md
    public function showRegistrationForm()
    {
        if (config('app.frontend_url')) {
            return redirect(rtrim(config('app.frontend_url'), '/') . '/register');
        }

        return view('auth.register');
    }

    /**
     * Get a validator for an incoming registration request.
     *
     * @param  array  $data
     * @return \Illuminate\Contracts\Validation\Validator
     */
    protected function validator(array $data)
    {
        return Validator::make($data, [
            'registration_number' => ['required', 'unique:users', new ValidRegistrationNumber],
            'fullname' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'course' => ['required', Rule::in(self::COURSES)],
            // any department except "root", which is only used for the super admin
            'category' => ['required', Rule::exists('departments', 'dept_name')->whereNot('dept_name', 'root')],
            'password' => ['required','confirmed', Password::min(8)->mixedCase()->numbers()->symbols(), new NoCommonPasswords],
        ], [
            'registration_number.required' => 'registration number field is required',
            'registration_number.unique' => 'Member with this registration number already exist.',
            'email.required' => 'email field is required',
            'email.unique' => 'This email has already been taken',
            'password.min' => 'password should have more that 8 characters',
            'password.required' => 'Password is required',

        ]);
    }

    /**
     * Create a new user instance after a valid registration.
     *
     * @param  array  $data
     * @return \App\Models\User
     */
    protected function create(array $data)
    {
        $user = new User([
            'registration_number' => $data['registration_number'],
            'fullname' => $data['fullname'],
            'email' => $data['email'],
            'course' => $data['course'],
            'category' => $data['category'],
            'password' => Hash::make($data['password']),
        ]);
        // The department they chose (category is its name)
        $user->department_id = department::where('dept_name', $data['category'])->value('id') ?? 0;
        $user->save();

        // Every new account starts as a Club Member (docs/changes/013-roles-and-permissions.md)
        $user->giveClubRole('member');

        return $user;
    }

    // POST /auth/register: the React register page. Answers with JSON instead of redirecting.
    // Wrong fields come back as error code 422 with a message per field (Laravel does this by itself).
    public function registerFromReact(Request $request)
    {
        $data = $this->validator($request->all())->validate();
        $user = $this->create($data);

        // Sends the "verify your email" email. If email isn't set up, the account is still created:
        // the member can ask for a new email on the verify page.
        try {
            event(new Registered($user));
        } catch (\Throwable $error) {
            report($error);
        }

        Auth::login($user);
        $request->session()->regenerate();

        // A path on the React site (docs/changes/018-no-links-to-blade.md)
        return response()->json(['redirect' => $user->reactDashboardPath()]);
    }
}
