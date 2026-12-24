<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Fields the public website needs to show a department card and its details page.
 * See docs/changes/008-departments-from-database.md
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('departments', function (Blueprint $table) {
            $table->string('slug')->nullable()->unique()->after('dept_name');  // web address, e.g. "cyber-security"
            $table->string('tagline')->nullable()->after('dept_description');   // one line for the homepage card
            $table->text('highlights')->nullable()->after('tagline');           // "what you'll learn", one per line
            $table->string('thumbnail')->nullable()->after('highlights');       // picture file name
        });
    }

    public function down(): void
    {
        Schema::table('departments', function (Blueprint $table) {
            $table->dropUnique(['slug']);
            $table->dropColumn(['slug', 'tagline', 'highlights', 'thumbnail']);
        });
    }
};
