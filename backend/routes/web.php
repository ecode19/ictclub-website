<?php

use App\Models\event;
use App\Models\Team_member;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ApiController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ProgrammingController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\CyberSecurityController;
use App\Http\Controllers\GraphicsDesigningController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

//notificatiob routes
Route::post('/push/push-subscribe', [ApiController::class, 'subscription']);
Route::post('/notifications/send', [NotificationController::class, 'sendNotification']);

// Route::get('/', function () {
//     $teamMembers = team_member::all();
//     $news = event::all();
//     return view('index', compact('news', 'teamMembers'));
// });

Route::get('/service-worker', function () {

    return view('serviceWorker');
});

// //route to access notification folder for admin
Route::get('Notifications/client/admin.js', function () {
    $filePath = base_path('Notifications/client/admin.js');
    return response()->file($filePath);
})->name('admin');

// //route to access notification folder for admin
Route::get('Notifications/client/admin_post_event.js', function () {
    $filePath = base_path('Notifications/client/admin_post_event.js');
    return response()->file($filePath);
})->name('adminPostEvent');

//route to access notification folder for admin
Route::get('Notifications/client/user.js', function () {
    $filePath = base_path('Notifications/client/user.js');
    return response()->file($filePath);
})->name('user');

// //route to access notification folder for admin
// Route::get('Notifications/client/worker.js', function () {
//     $filePath = base_path('Notifications/client/worker.js');
//     return response()->file($filePath);
// })->name('worker');

Route::any('/api/v1/notifications/{any}', function ($any) {
    $url = 'http://localhost:3000/api/v1/notifications/' . $any;
    $response = Http::withHeaders([
        'Content-Type' => request()->header('Content-Type'),
        'Authorization' => request()->header('Authorization'),
    ])->send(
        request()->method(),
        $url,
        [
            'query' => request()->query(),
            'json' => request()->json()->all(),
        ]
    );

    return response($response->body(), $response->status())->withHeaders($response->headers());
})->where('any', '.*');


Auth::routes(['verify' => true]);


// Auth::routes();
Route::get('/', [App\Http\Controllers\HomeController::class, 'index']);
Route::get('/home', [App\Http\Controllers\HomeController::class, 'index'])->name('home');
Route::get('/about', [App\Http\Controllers\HomeController::class, 'about'])->name('about.page');
Route::get('/contact', [App\Http\Controllers\HomeController::class, 'contact'])->name('contact.page');
Route::post('/message', [App\Http\Controllers\HomeController::class, 'message'])->name('message');
Route::get('/divisions', [App\Http\Controllers\HomeController::class, 'departments'])->name('department.page');
Route::get('departments/programming', [App\Http\Controllers\HomeController::class, 'programmingDepartment'])->name('programming');
Route::get('departments/graphics-designing', [App\Http\Controllers\HomeController::class, 'graphicsDesigningDepartment'])->name('graphics.department');
Route::get('departments/computer-networking', [App\Http\Controllers\HomeController::class, 'networkingDepartment'])->name('networking.department');
Route::get('departments/cyber-security', [App\Http\Controllers\HomeController::class, 'cyberDepartment'])->name('cyber.department');
Route::get('departments/computer-maintenance', [App\Http\Controllers\HomeController::class, 'maintenanceDepartment'])->name('maintenance.department');
Route::get('departments/web-development', [App\Http\Controllers\HomeController::class, 'webDepartment'])->name('web.department');

Route::get('event-details/{id}', [App\Http\Controllers\HomeController::class, 'showEventDetails'])->name('event.details');

Route::get('/privacy-policy', [App\Http\Controllers\HomeController::class, 'privacyPolicy'])->name('privacy-policy.page');
Route::get('/licence and use', [App\Http\Controllers\HomeController::class, 'licenceAndUse'])->name('licence and use.page');
Route::get('/login', [App\Http\Controllers\Auth\LoginController::class, 'showLoginForm'])->name('login');

// Used by the React login and register pages (frontend/src/pages/). See docs/changes/011 and 013
Route::get('/auth/csrf-token', fn () => ['token' => csrf_token()]);
Route::post('/auth/login', [App\Http\Controllers\Auth\LoginController::class, 'loginFromReact'])->middleware('throttle:10,1');
Route::post('/auth/register', [App\Http\Controllers\Auth\RegisterController::class, 'registerFromReact'])->middleware('throttle:10,1');
// Used by the React admin sidebar (docs/changes/014-react-admin-sidebar.md)
Route::get('/auth/me', [App\Http\Controllers\Auth\LoginController::class, 'me']);
Route::post('/auth/logout', [App\Http\Controllers\Auth\LoginController::class, 'logoutFromReact']);

// Data for the React admin pages. Same access as the old admin panel (docs/changes/015-react-admin-dashboard.md)
Route::prefix('admin-api')->middleware('club:admin')->group(function () {
    Route::get('/dashboard', [App\Http\Controllers\Admin\DashboardController::class, 'index']);
    // docs/changes/016-react-member-list.md
    Route::get('/members', [App\Http\Controllers\Admin\MemberController::class, 'index']);
    Route::delete('/members/{user}', [App\Http\Controllers\Admin\MemberController::class, 'destroy']);
});

// Defining super Admin Routes
// Main admin panel: Super Club Admin. Supervisors and treasurers may view (docs/changes/013-roles-and-permissions.md)
Route::controller(AdminController::class)->prefix('admin')->middleware('club:admin')->group(function () {
    Route::get('/assign-admin', 'showAssignForm')->name('showAssignForm');
    Route::post('/assign-admin', 'assignAdmin')->name('assignAdmin');
    Route::delete('/delete-admin/{id}', 'deleteAdmin')->name('delete.admin');
    // The admin dashboard is now in React. The old address only sends people there (docs/changes/017)
    Route::get('AdminDashboard', fn () => redirect(App\Support\ReactSite::url('/admin')))->name('AdminDashboard');
    //registraion number related routes
    Route::get('/registration-numbers', 'registerNumbers')->name('admin.register.number');
    Route::post('/store', 'store')->name('store'); ///storing registration numbers
    //website
    //contact page
    Route::get('comments', 'comments')->name('admin.comments');
    Route::delete('/comment-destroty{id}', 'commentDestroy')->name('admin.destroy.comment');
    //about page routes
    Route::get('/manage-team-members', 'teamMember')->name('manage.team.members');
    Route::post('/add-team-member', 'addTeamMember')->name('add.team.member');
    Route::get('/edit-team-member/{id}', 'editTeamMember')->name('edit.team.member');
    Route::put('/update-team-member/{id}', 'updateTeamMember')->name('update.team.member');
    Route::get('post_page', 'post')->name('post_event');
    Route::post('eventUpload', 'eventUpload')->name('eventUpload');

    Route::get('add_Member', 'addMember')->name('admin.register.member');
    Route::delete('/delete/member/{id}', 'memberDestroy')->name('destroy.member');
    Route::get('resource_repository', 'Repository')->name('resource_repository');
    //super admin resource routes
    Route::post('storeResource', 'storeResource')->name('storeResource');
    Route::post('uploadResource', 'uploadResource')->name('admin.upload.resources');
    Route::get('preview/{file}', 'documentPreview')->name('admin.document.preview');
    route::delete('/delete/resource/{id}', 'destroy')->name('resource.destroy');
    // The member list is now in React (docs/changes/016 and 017)
    Route::get('member_list', fn () => redirect(App\Support\ReactSite::url('/admin/members')))->name('member_list');
    Route::get('/active-memmber-list', 'activeMemberList')->name('active.member.list');
    Route::get('/inactive-memmber-list', 'inactiveMemberList')->name('inactive.member.list');
    //super admin department routes
    Route::get('departments', 'departments')->name('departments');
    Route::get('add_department', 'addDepartment')->name('add_department');
    route::delete('/admin/delete-department/{id}', 'departmentDestroy')->name('admin.department.destroy');

    Route::get('update/{id}', 'update')->name('update');
    Route::put('edit/{id}', 'edit')->name('edit');
    Route::get('events', 'events')->name('events');
    Route::post('newDepartment', 'newDepartment')->name('newDepartment');
    Route::post('newMember', 'newMember')->name('newMember');
    //financial related routes
    //pdfs related routes
    Route::get('/all-members', 'allRegisteredMembersPDF')->name('all.registered.members');
    Route::get('/verified-members', 'verifiedNumbers')->name('verified.numbers');
    Route::get('/active-members', 'activeMembers')->name('active-members');
    Route::get('/inactive-members', 'inactiveMembers')->name('inactive-members');
    Route::get('/club-departments', 'departmentList')->name('club.departments');
    Route::get('/cyber-members', 'cyberMembers')->name('club.cyber.members');
    Route::get('/programming-members', 'programmingMembers')->name('club.programming.members');
    Route::get('/graphics-members', 'graphicsMembers')->name('club.graphics.members');
});

// Website settings (homepage hero image). See docs/changes/002-admin-hero-image.md
// Financial panel: Treasurer and Super Club Admin. Supervisors may view.
Route::controller(AdminController::class)->prefix('admin')->middleware('club:payments')->group(function () {
    Route::get('/financial-panel', 'financialPanel')->name('admin.financial.panel');
    Route::post('/new-payment.record', 'addMemberPaymentDetails')->name('add.member.payment.details');
    Route::get('/payment-info/{id}', 'changePaymentInfoView')->name('update.payment.info');
    Route::put('update-expiration-date/{id}', 'changePaymentExpirationDate')->name('update.expiration.date');
});

Route::controller(App\Http\Controllers\Admin\SiteSettingsController::class)->prefix('admin')->middleware('club:admin')->group(function () {
    Route::get('/site-settings', 'edit')->name('admin.site.settings');
    Route::post('/site-settings/hero-image', 'updateHeroImage')->name('admin.site.hero.update');
    Route::delete('/site-settings/hero-image', 'resetHeroImage')->name('admin.site.hero.reset');
});

// Projects shown in "Our Projects" on the homepage. See docs/changes/006-admin-projects.md
// Roles page: Super Club Admin (docs/changes/013-roles-and-permissions.md)
Route::controller(App\Http\Controllers\Admin\RoleController::class)->prefix('admin/roles')->middleware('club:admin')->group(function () {
    Route::get('/', 'index')->name('admin.roles.index');
    Route::put('/{user}', 'update')->name('admin.roles.update');
});

Route::controller(App\Http\Controllers\Admin\ProjectController::class)->prefix('admin/projects')->middleware('club:admin')->group(function () {
    Route::get('/', 'index')->name('admin.projects.index');
    Route::post('/', 'store')->name('admin.projects.store');
    Route::get('/{project}/edit', 'edit')->name('admin.projects.edit');
    Route::put('/{project}', 'update')->name('admin.projects.update');
    Route::patch('/{project}/status', 'toggleStatus')->name('admin.projects.toggle');
    Route::delete('/{project}', 'destroy')->name('admin.projects.destroy');
});

// How each department looks on the public website. See docs/changes/008-departments-from-database.md
Route::controller(App\Http\Controllers\Admin\DepartmentWebsiteController::class)->prefix('admin/departments/{department}/website')->middleware('club:admin')->group(function () {
    Route::get('/', 'edit')->name('admin.departments.website.edit');
    Route::put('/', 'update')->name('admin.departments.website.update');
    Route::delete('/thumbnail', 'resetThumbnail')->name('admin.departments.website.reset');
});

// Defining programming admin Routes
// Each department's pages: its Department Admin and the Super Club Admin. Supervisors and treasurers may view.
Route::controller(ProgrammingController::class)->prefix('admin/departments')->middleware('club:department,programming')->group(function () {
    Route::get('programming/dashboard', 'programmingDepartment')->name('programming.dashboard');
    //programming member
    Route::get('/programming/programming-member', 'register')->name('programming.register.member');
    Route::post('/register-programming-member', 'newProgrammingMember')->name('new.programming.member');
    Route::get('/programming/programming-members', 'programmingMembers')->name('programming.members');

    Route::get('/programming/update/{id}', 'memberUpdateView')->name('programming.member.update');
    Route::put('/programming/edit/{id}', 'edit')->name('programming.member.edit');

    Route::delete('/programming-member/delete/{id}', 'memberDestroy')->name('programming.member.delete');
    //programming routes related to event
    Route::get('/programming/create-event', 'createEvent')->name('programming.create.event');
    Route::post('/programming/post-event', 'eventUpload')->name('programming.postEvent');
    Route::get('/programming/event-details/{id}', 'programmingEventDetails')->name('programming.event.details');
    Route::delete('/programming/event/{id}', 'eventDestroy')->name(('programming.destroy.event'));
    //programming routes related to resources
    Route::get('/programming/post-resources', 'resources')->name('programming.post-resources');
    Route::post('/programming-upload-resource', 'uploadResource')->name('programming.upload.resource');
    Route::get('/programming/preview/{file}', 'documentPreview')->name('programming.resource.preview');
    Route::get('/programming/update-resource/{id}', 'resourceUpdateView')->name('programming.resource.update.view');
    Route::get('/programming/programming-resources', 'programmingResources')->name('programming.resource.view');
    //programming routes related to finance
    route::get('/programming/department-financial-panel', 'programmingFinancial')->name('programming.financial.panel');
    //programming routes related to messages from website users
    Route::get('/programming-messages', 'programmingMessages')->name('programming.messages');
    Route::delete('/programming/message-destroty{id}', 'messageDestroy')->name('programming.message.destroy');

    // Route::get('/name/search', 'searchByRegNumber')->name('names.search');
    // Route::get('/cyber-security/registration-numbers', 'registerNumbers')->middleware('cyber-security')->name('cyber-security.register.number');
});

//cyber security department routes
Route::controller(CyberSecurityController::class)->prefix('admin/departments')->middleware('club:department,cyber security')->group(function () {
    Route::get('/cyber-security/dashboard', 'cyberSecurityDepartment')->name('cyberSecurity.department');
    //cyber security routes related to cyber member
    Route::get('/cyber-security/register-member', 'register')->name('cyber-security.register.member');
    route::post('/cyber-security/register-member', 'newCyberMember')->name('cyber-security.new.member');
    Route::get('/cyber-security/cyber-security-members', 'cyberMembers')->name('cyber-security.members');

    Route::get('/cyber-security/update/{id}', 'update')->name('cyber-security.member.update');
    Route::put('cyber-security/edit/{id}', 'edit')->name('cyber-security.member.edit');

    Route::get('/cyber-security/registration-numbers', 'registerNumbers')->name('cyber-security.register.number');
    Route::delete('/delete/member/{id}', 'memberDestroy')->name('cyber-security.member.destroy');
    //cyber security related to cyber event
    Route::get('/cyber-security/create-event', 'createEvent')->name('cyber-security.create.event');
    Route::post('/cyber-security/post-event', 'eventUpload')->name('cyber-security.postCyberEvent');
    Route::get('/cyber-security/event-details/{id}', 'cyberEventDetails')->name('cyber-security.event.details');
    Route::delete('/cyber-security/event/{id}', 'eventDestroy')->name(('cyber-security.destroy.event'));

    //cyber security routes related to cyber resources
    Route::get('/cyber-security/post-resources', 'resources')->name('cyber-security.post-resources');
    Route::post('/uploading-cyber-resource', 'uploadResource')->name('cyber-security.upload.resource');
    Route::get('/cyber-security/preview/{file}', 'documentPreview')->name('cyber-security.resource.preview');
    Route::get('/cyber-security/update-resource/{id}', 'resourceUpdateView')->name('cyber-security.resource.update.view');
    Route::get('/cyber-security/cyber-resources', 'cyberResources')->name('cyber-security.resource.view');
    //programming routes related to finance
    route::get('/cyber-security/department-financial-panel', 'cyberFinancial')->name('cyber-security.financial.panel');
    //cyber security routes related to messages from website users
    Route::get('/cyberSecurity-messages', 'cyberMessages')->name('cyber-security.messages');
    Route::delete('/cyber-security/message-destroty{id}', 'messageDestroy')->name('cyber-security.message.destroy');
});

// Defining Graphics and Designing admin Routes
Route::controller(GraphicsDesigningController::class)->prefix('admin/departments')->middleware('club:department,graphics designing')->group(function () {
    Route::get('graphics-designing/dashboard', 'graphicsDepartment')->name('graphics.dashboard');
    //Graphics and Designing member routes
    Route::get('/graphics/register-member', 'register')->name('graphics.register.member');
    Route::post('/register-graphics-member', 'newGraphicsgMember')->name('new.graphics.member');
    Route::get('/graphics/graphics-members', 'graphicsMembers')->name('graphics.members');
    Route::get('/graphics/registration-numbers', 'registerNumbers')->name('graphics.register.number');
    Route::get('/graphics/update-member-details/{id}', 'memberUpdateView')->name('graphics.update.member.view');
    Route::put('/edit/informations/{id}', 'edit')->name('graphics.update.member.info');
    Route::delete('/graphics-member/delete/{id}', 'memberDestroy')->name('graphics.member.delete');

    //Graphics and designing routes related to event
    Route::get('/graphics/create-event', 'createEvent')->name('graphics.create.event');
    Route::post('/graphics/post-event', 'eventUpload')->name('graphics.postEvent');
    Route::get('/graphics/event-details/{id}', 'graphicsEventDetails')->name('graphics.event.details');
    Route::delete('/graphics/event/{id}', 'eventDestroy')->name(('graphics.destroy.event'));
    //Graphics and Designing routes related to resources
    Route::get('/graphics/post-resources', 'resources')->name('graphics.post-resources');
    Route::post('/graphics-upload-resource', 'uploadResource')->name('graphics.upload.resource');
    Route::get('/graphics/update-resource/{id}', 'resourceUpdateView')->name('graphics.resource.update.view');
    Route::get('/graphics/graphics-resources', 'graphicsResources')->name('graphics.resource.view');
    Route::put('/update-resource/{id}', 'updateResourceInfo')->name('graphics.update.resource');
    //Graphics and Designing routes related to finance
    route::get('/department-financial-panel', 'graphicsFinancial')->name('graphics.financial.panel');
    //Graphics and Designing routes related to messages from website users
    Route::get('/graphics-messages', 'graphicsMessages')->name('graphics.messages');
    Route::delete('/graphics/message-destroty{id}', 'messageDestroy')->name('graphics.message.destroy');
    //document preview
    Route::get('preview/{file}', 'documentPreview')->name('graphics.resource.preview');

    // Route::get('/name/search', 'searchByRegNumber')->name('names.search');
    // Route::get('/cyber-security/registration-numbers', 'registerNumbers')->middleware('cyber-security')->name('cyber-security.register.number');

});

// Defining user Routes
// Pages all departments share. They used to be written in all three groups above, and only the last copy
// (which only checked that someone was logged in) was used. Now: any Department Admin or the Super Club Admin.
Route::controller(GraphicsDesigningController::class)->prefix('admin/departments')->middleware('club:department,any')->group(function () {
    Route::delete('/delete/resource/{id}', 'destroy')->name('resource.destroy');
    Route::get('/name/search', 'searchByRegNumber')->name('names.search');
    Route::post('/store', 'store')->name('store'); // storing registration numbers
});

// Member area: Club Members (and the Super Club Admin)
Route::controller(UserController::class)->prefix('user')->middleware(['auth', 'club:member'])->group(function () {
    Route::get('Dashboard', 'Dashboard')->name('member.dashboard');
    Route::get('announcement', 'announcement')->name('announcement')->middleware('payment');
    Route::get('resources', 'resources')->name('resources.page')->middleware('payment');
    Route::get('accessDenied', 'accessDenied')->name('accessDenied');

    Route::get('profile-update/{id}', 'profileUpdate')->name('member.profile.update.form');
    Route::put('updateProfile', 'updateProfile')->name('member.profile.update');

    Route::get('EventDetails/{id}', 'showEventDetails')->name('EventDetails');
    Route::get('discusion-forum', 'discusionForum')->name('discusion-forum.page')->middleware('payment');

    //document related routes
    Route::get('preview/{file}', 'documentPreview')->name('resource.preview');
    Route::get('/membership-card/print', 'generateMembershipCard')->name('membership.card.print');
});

// Defining user Routes
Route::controller(UserController::class)->prefix('user')->group(function () {
    Route::get('accessDenied', 'accessDenied')->name('accessDenied');
});
