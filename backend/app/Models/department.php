<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\admin;

class department extends Model
{
    use HasFactory;

    protected $fillable = [

        'dept_name',
        'dept_description',
    ];

    public function admins()
    {
        return $this->hasMany(Admin::class);
    }
    // department team member relation
    public function teamMembers()
    {
        return $this->hasMany(Team_member::class);
    }
    // department project relatioship
    public function projects()
    {
        return $this->hasMany(Project::class, 'department_id');
    }
}
