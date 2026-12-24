<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ApiController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
//All members API (requires a Sanctum token: it returns members' personal details)
Route::middleware('auth:sanctum')->controller(ApiController::class)->group(function () {
    Route::get('club-members', 'clubMembers');
});

// Public homepage data (read-only)
Route::controller(ApiController::class)->group(function () {
    Route::get('events', 'events');
    Route::get('team-members', 'teamMembers');
    Route::get('site-settings', 'siteSettings');
    Route::get('projects', 'projects');
    Route::get('departments', 'departments');
    Route::get('departments/{slug}', 'departmentDetails');
});
