<?php

namespace App\Support;

// Addresses on the React site (the frontend/ folder).
// For example ReactSite::url('/admin') gives http://localhost:3000/admin in development.
// Uses FRONTEND_URL from .env; without it, the same address as Laravel (APP_URL).
// See docs/changes/017-login-goes-to-react-admin.md
class ReactSite
{
    public static function url(string $path): string
    {
        $base = config('app.frontend_url') ?: config('app.url');

        return rtrim($base, '/') . $path;
    }
}
