<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Auth;

class chechAdmin
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (Auth::check()) {
            //get authenticated user
            $user = Auth::user();
            //check the authenticated user usertypes
            if (in_array($user->usertype, ['admin', 'poster'])) {
                //if allowed continue with the request
                return $next($request);
            }
        }
        Auth::logout();

        return redirect()->route('login')->with('fail', 'Unauthorized access. If you believe this is a mistake, please contact the administrator.');
    }
}
