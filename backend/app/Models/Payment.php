<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

    // The member who paid (payments.user_id). It said hasMany before, which made the financial panel
    // crash with "Unknown column users.payment_id" (docs/changes/013-roles-and-permissions.md)
    public function user()
    {
        return $this->belongsTo(User::class);
    }

}
