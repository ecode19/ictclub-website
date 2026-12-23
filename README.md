# ICT Club Website

The project is split into two folders:

```
ictclub-website/
├── backend/    Laravel app (API, admin, current Blade pages, Notifications service)
└── frontend/   React app (not set up yet)
```

## Backend

```bash
cd backend
composer install
npm install
cp .env.example .env   # then fill in your values
php artisan key:generate
php artisan storage:link
php artisan serve
npm run dev            # in another terminal
```

## Frontend

See [frontend/README.md](frontend/README.md).
