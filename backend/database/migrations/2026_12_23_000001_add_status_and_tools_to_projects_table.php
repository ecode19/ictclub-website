<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Projects can now be "ongoing" or "completed", and list the tools used.
 * See docs/changes/006-admin-projects.md
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->string('status', 20)->default('ongoing')->after('description'); // 'ongoing' or 'completed'
            $table->string('tools')->nullable()->after('status'); // comma separated, e.g. "Laravel, MySQL"
        });
    }

    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn(['status', 'tools']);
        });
    }
};
