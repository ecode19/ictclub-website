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
        'slug',
        'tagline',
        'highlights',
        'thumbnail',
    ];

    // Where department pictures are saved (inside backend/public)
    const IMAGE_FOLDER = 'images/departments';

    // Give every department a web address ("cyber security" → "cyber-security") when it is saved.
    // Covers departments added from the old admin form too. See docs/changes/008-departments-from-database.md
    protected static function booted()
    {
        static::saving(function ($department) {
            if (empty($department->slug)) {
                $department->slug = \Illuminate\Support\Str::slug($department->dept_name);
            }
        });
    }

    // "Line one\nLine two" → ['Line one', 'Line two']
    public function highlightList(): array
    {
        return array_values(array_filter(array_map('trim', preg_split('/\r?\n/', (string) $this->highlights))));
    }

    // Shown on the public website? ("root" is only for super admins)
    public function scopePublic($query)
    {
        return $query->where('dept_name', '!=', 'root');
    }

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
