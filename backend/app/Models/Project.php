<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $table = "projects";

    use HasFactory;

    protected $fillable = [
        'department_id',
        'name',
        'description',
        'thumbnail',
        'status',
        'tools',
    ];

    // The two allowed values for "status"
    const STATUSES = ['ongoing', 'completed'];

    // Where uploaded project pictures are saved (inside backend/public)
    const IMAGE_FOLDER = 'images/projects';

    // "Laravel, MySQL" → ['Laravel', 'MySQL']
    public function toolList(): array
    {
        return array_values(array_filter(array_map('trim', explode(',', (string) $this->tools))));
    }

    // project department relation
    public function department()
    {
        return $this->belongsTo(department::class);
    }
}
