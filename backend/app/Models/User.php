<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;
use App\Models\admin;

class User extends Authenticatable implements MustVerifyEmail
{
    // HasRoles: roles and permissions from Spatie (docs/changes/013-roles-and-permissions.md)
    use HasApiTokens, HasFactory, HasRoles, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'registration_number',
        'fullname',
        'email',
        'course',
        'category',
        'usertype',
        'payment_status',
        'password',
        'profile_picture',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    //relation between user and admin
    public function admin()
    {
        return $this->hasOne(Admin::class);
    }

    //relations between user and payment model
    public function payments()
    {
        return $this->hasMany(Payment::class);
    }
    //relationship between user and resources table
    public function resource()
    {
        return $this->hasMany(resource::class);
    }

    // ----- Roles (docs/changes/013-roles-and-permissions.md) -----

    // Give the user exactly one club role, e.g. $user->giveClubRole('treasurer').
    // Also keeps the old `usertype` column right, because many pages still use it to tell staff from members.
    public function giveClubRole(string $role): void
    {
        $this->syncRoles([$role]);
        $this->usertype = $role === 'member' ? 'user' : 'admin';
        $this->save();
    }

    // The name of the user's department as an admin (for example 'programming'), or null
    public function adminDepartmentName(): ?string
    {
        return optional(optional($this->admin)->department)->dept_name;
    }

    // The user's dashboard on the React site (docs/changes/017 and 018-no-links-to-blade.md).
    // Admin roles: the React admin panel. Department admins and members: /dashboard, which is being rebuilt.
    // Null means the user has no role, so no dashboard.
    public function reactDashboardPath(): ?string
    {
        if ($this->hasRole('super-admin') || $this->hasRole('supervisor') || $this->hasRole('treasurer')) {
            return '/admin';
        }

        if ($this->hasRole('department-admin') || $this->hasRole('member')) {
            return '/dashboard';
        }

        return null;
    }

    // The full address of the user's dashboard, for example http://localhost:3000/admin, or null
    public function dashboardPath(): ?string
    {
        $path = $this->reactDashboardPath();

        return $path ? \App\Support\ReactSite::url($path) : null;
    }
}
