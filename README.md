# Sharma Auto Industries – B2B Catalog, RFQ, Dealer Portal & ERP-lite

Next.js (JavaScript, App Router) frontend + Laravel (PHP 8.2+) REST API + MySQL.

```
sharma-auto-industries/
├── frontend/   Next.js app (Tailwind, Framer Motion, Recharts, React Hook Form + Zod)
├── backend/    Laravel overlay: migrations, models, controllers, services, routes, seeder
└── docs/       API.md, DEPLOYMENT.md
```

Your supplied photos and video are already embedded: `frontend/public/images/*` and `frontend/public/video/*`
(hero, product cards, manufacturing page, landing-page video).

## 1. Backend (Laravel API)

Requirements: PHP 8.2+, Composer, MySQL 8 / MariaDB 10.6+.

The backend folder contains the application code that sits on top of a stock Laravel install
(so you always get the latest framework + security patches).

```bash
cd backend
./setup.sh ../api            # creates ../api (fresh Laravel + Sanctum) and copies our code into it
mysql -u root -e "CREATE DATABASE sharma_auto CHARACTER SET utf8mb4"
cd ../api
# edit .env → DB_USERNAME / DB_PASSWORD
php artisan migrate --seed
php artisan serve            # http://localhost:8000
```

## 2. Frontend

```bash
cd frontend
cp .env.example .env.local   # NEXT_PUBLIC_API_URL=http://localhost:8000/api
npm install
npm run dev                  # http://localhost:3000
```

## 3. Demo accounts (local only – password `Password@123`)

| Role | Email |
|---|---|
| ADMIN | admin@sharma.test |
| PRODUCTION | production@sharma.test |
| QC | qc@sharma.test |
| DEALER | dealer@demo.test |
| VIEWER | viewer@sharma.test |

All seeded companies, GSTINs, prices and stock are **demo data**.

## 4. What is implemented

* Public site: landing (hero, categories, live featured products, video, process, QA, inquiry form), catalog with server-side filters, product detail, manufacturing, about, contact.
* Dealer portal: dashboard, wholesale catalog + cart, checkout, orders (view, reorder, invoice), RFQ builder (5 steps, validated uploads), RFQ tracking + respond to quotations, invoices.
* Admin / staff ERP: overview + analytics (Recharts, date range), products (add/archive), dealers, RFQ management + quotations, orders (approve / partial dispatch), BOM with revisions & cost, production batches, inventory + ledger + reorder suggestions, QC inspections, audit log.
* Business rules enforced on the server: tier pricing, MOQ, stock, GST and shipping calculation; transactional + idempotent batch completion with BOM consumption and separate wastage ledger rows; every stock change creates a ledger row; dispatch limited to QC-approved quantity; RBAC middleware on every protected route.

## 5. Known scope notes (please read)

* **RBAC** uses a `role` column (ADMIN / PRODUCTION / QC / DEALER / VIEWER) enforced by `RoleMiddleware`, not separate `roles`/`permissions` tables.
* **Auth** is Laravel Sanctum bearer tokens (7-day expiry) kept in `localStorage`. For HttpOnly-cookie auth, switch to Sanctum SPA mode.
* **PDFs**: invoices/proformas are printable HTML (`GET /api/orders/{id}/invoice`) – use *Print → Save as PDF*. Add `barryvdh/laravel-dompdf` for server-rendered PDFs and datasheets.
* Not included: SMTP notification templates, Cloudinary storage (uploads go to private local disk), Redis queues, automated test suite. Hooks are straightforward to add.
* This code was written without being run against a live PHP/MySQL stack in the build environment; the frontend was build-checked. Expect to fix small issues on first run and report them.
