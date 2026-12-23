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
    ];

    // project department relation
    public function department()
    {
        return $this->belongsTo(department::class);
    }
}
