<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * A key/value setting the admin can change (e.g. the homepage hero image).
 *
 * Usage:
 *   SiteSetting::getValue('hero_image');            // "hero_123.png" or null
 *   SiteSetting::setValue('hero_image', 'x.png');   // creates or updates the row
 */
class SiteSetting extends Model
{
    protected $fillable = ['key', 'value'];

    public static function getValue(string $key, $default = null)
    {
        return static::where('key', $key)->value('value') ?? $default;
    }

    public static function setValue(string $key, $value): void
    {
        static::updateOrCreate(['key' => $key], ['value' => $value]);
    }
}
