<?php

namespace App\Http\Controllers;

use App\Models\Subscription;
use Illuminate\Http\Request;
use App\Models\User;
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
}
