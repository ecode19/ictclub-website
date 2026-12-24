<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up()
    {
        // Some databases (e.g. ones imported from an SQL dump) already have this column, but Laravel's
        // "migrations" table doesn't know it, so "php artisan migrate" used to stop here with
        // "Duplicate column name 'department_id'". If the column is already there, skip: the database
        // already has what this migration adds. We also don't add the foreign key in that case, because
        // its onDelete('cascade') would start deleting users whenever a department is deleted, which
        // those databases don't do today. See docs/changes/007-fix-migrate-department-id.md
        if (Schema::hasColumn('users', 'department_id')) {
            return;
        }

        Schema::table('users', function (Blueprint $table) {
            $table->unsignedBigInteger('department_id')->after('id');
            $table->foreign('department_id')->references('id')->on('departments')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            //
        });
    }
};
