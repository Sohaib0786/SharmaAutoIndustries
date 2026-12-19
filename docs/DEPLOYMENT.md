# Deployment notes

**Backend:** PHP 8.2+, `composer install --no-dev -o`, set `APP_ENV=production`, `APP_DEBUG=false`, strong `APP_KEY`, real DB credentials,
`FRONTEND_URL=https://your-frontend-domain`, HTTPS only. Run `php artisan migrate --force`, `config:cache`, `route:cache`.
**Do NOT run the demo seeder in production** – create your admin with `php artisan tinker` or the `/auth/register` endpoint, and delete demo users.
Point the web server docroot at `public/`. Make `storage/` and `bootstrap/cache/` writable. Back up MySQL daily.

**Frontend:** set `NEXT_PUBLIC_API_URL=https://api.your-domain/api`, `npm ci && npm run build && npm start` (or deploy to Vercel / Node host behind Nginx).

**Security checklist:** change all demo passwords, enable HTTPS, restrict CORS to your frontend origin (config/cors.php), set up scheduled DB backups and log rotation,
replace placeholder company contact details in `frontend/lib/siteConfig.js`, review GST rate/shipping rules in `PricingService` and `ProductController` seed data.
