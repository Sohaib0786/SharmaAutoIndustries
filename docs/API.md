# API reference (base URL `/api`)

Response envelope: `{ "success": true, "message": "...", "data": ..., "meta": {page, per_page, total, last_page} }`.
Errors: `{ "success": false, "message": "..." }` (422 validation/business rule, 401, 403, 404). Auth: `Authorization: Bearer <token>`.

| Method & path | Roles | Notes |
|---|---|---|
| POST /auth/login | public (5/min) | returns `{token,user}` |
| POST /auth/logout, GET /auth/me | any | |
| POST /auth/register | ADMIN | create staff/dealer user |
| GET /categories, GET /products, GET /products/{id} | public | filters: search, category, pin_count, voltage, wire_gauge, wire_color, lamp_color, connector_type, terminal_type, availability=in_stock, min_price, max_price, sort, dir, page, per_page. Prices only with token |
| POST/PUT/DELETE /products | ADMIN | DELETE archives |
| POST /inquiries | public (10/min) | contact form |
| GET /rfqs, GET /rfqs/{id} | auth (dealers see own) | |
| POST /rfqs, POST /rfqs/{id}/attachments | DEALER | pdf,jpg,png,dwg,dxf,step,zip ≤10 MB |
| PUT /rfqs/{id} | ADMIN (status, assignment, notes) / DEALER (negotiation, approved, rejected) | |
| POST /rfqs/{id}/quotation | ADMIN | server computes GST |
| GET /orders, GET /orders/{id}, GET /orders/{id}/invoice | auth (dealers see own) | |
| POST /orders, POST /orders/{id}/reorder | DEALER | prices, MOQ, stock, GST, shipping computed server-side |
| POST /orders/{id}/approve, POST /orders/{id}/status | ADMIN | |
| POST /orders/{id}/dispatch | ADMIN, PRODUCTION | partial dispatch; limited to QC-approved qty; creates shipment + GST invoice |
| GET/POST/PUT /bom | read: PRODUCTION, VIEWER · write: PRODUCTION | PUT creates new revision |
| GET/POST /batches, POST /batches/{id}/complete | PRODUCTION | completion is atomic & idempotent |
| GET/POST /production-orders | PRODUCTION | |
| GET /inventory, /inventory/ledger, /inventory/low-stock | PRODUCTION, VIEWER | |
| POST /inventory/adjustments | PRODUCTION | always writes ledger |
| GET /qc, /qc/checklists | QC, PRODUCTION, VIEWER | |
| POST /qc/inspections, POST /qc/inspections/{id}/approve | QC | |
| GET /dashboard/overview | any authenticated | dealer vs staff payload |
| GET /dashboard/analytics?from=&to= | ADMIN, VIEWER | |
| GET /audit-logs, /users, /dealers | ADMIN | |

ADMIN passes every `role:` check.
