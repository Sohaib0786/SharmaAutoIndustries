<?php

use App\Http\Controllers\{AuthController, BatchController, BomController, DashboardController, InventoryController, OrderController, ProductController, QcController, RfqController};
use Illuminate\Support\Facades\Route;

// ---------- Public (no internal data exposed; prices hidden unless a valid token is sent) ----------
Route::post('/auth/login', [AuthController::class, 'login'])->middleware('throttle:5,1');
Route::get('/categories', [ProductController::class, 'categories']);
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);
Route::post('/inquiries', [ProductController::class, 'inquiry'])->middleware('throttle:10,1');

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::get('/dashboard/overview', [DashboardController::class, 'overview']);

    // ---------- Admin ----------
    Route::middleware('role:ADMIN')->group(function () {
        Route::post('/auth/register', [AuthController::class, 'register']);
        Route::get('/users', [AuthController::class, 'users']);
        Route::get('/dealers', [AuthController::class, 'dealers']);
        Route::post('/products', [ProductController::class, 'store']);
        Route::put('/products/{id}', [ProductController::class, 'update']);
        Route::delete('/products/{id}', [ProductController::class, 'destroy']);
        Route::post('/orders/{id}/approve', [OrderController::class, 'approve']);
        Route::post('/orders/{id}/status', [OrderController::class, 'setStatus']);
        Route::post('/rfqs/{id}/quotation', [RfqController::class, 'quotation']);
        Route::get('/audit-logs', [DashboardController::class, 'audit']);
    });
    Route::middleware('role:ADMIN,VIEWER')->get('/dashboard/analytics', [DashboardController::class, 'analytics']);

    // ---------- Dealer + staff ----------
    Route::get('/rfqs', [RfqController::class, 'index']);
    Route::get('/rfqs/{id}', [RfqController::class, 'show']);
    Route::get('/rfqs/{id}/attachments/{att}', [RfqController::class, 'download']);
    Route::middleware('role:DEALER')->group(function () {
        Route::post('/rfqs', [RfqController::class, 'store']);
        Route::post('/rfqs/{id}/attachments', [RfqController::class, 'attach']);
        Route::post('/orders', [OrderController::class, 'store']);
        Route::post('/orders/{id}/reorder', [OrderController::class, 'reorder']);
    });
    Route::put('/rfqs/{id}', [RfqController::class, 'update']);
    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/orders/{id}', [OrderController::class, 'show']);
    Route::get('/orders/{id}/invoice', [OrderController::class, 'invoice']);

    // ---------- Manufacturing ----------
    Route::middleware('role:PRODUCTION,VIEWER')->group(function () {
        Route::get('/bom', [BomController::class, 'index']);
        Route::get('/bom/{id}', [BomController::class, 'show']);
        Route::get('/batches', [BatchController::class, 'index']);
        Route::get('/production-orders', [BatchController::class, 'orders']);
        Route::get('/inventory', [InventoryController::class, 'index']);
        Route::get('/inventory/ledger', [InventoryController::class, 'ledger']);
        Route::get('/inventory/low-stock', [InventoryController::class, 'lowStock']);
    });
    Route::middleware('role:PRODUCTION')->group(function () {
        Route::post('/bom', [BomController::class, 'store']);
        Route::put('/bom/{id}', [BomController::class, 'update']);
        Route::post('/batches', [BatchController::class, 'store']);
        Route::post('/batches/{id}/complete', [BatchController::class, 'complete']);
        Route::post('/production-orders', [BatchController::class, 'storeOrder']);
        Route::post('/inventory/adjustments', [InventoryController::class, 'adjust']);
        Route::post('/orders/{id}/dispatch', [OrderController::class, 'dispatch']);
    });
    Route::middleware('role:QC,PRODUCTION,VIEWER')->group(function () {
        Route::get('/qc', [QcController::class, 'index']);
        Route::get('/qc/checklists', [QcController::class, 'checklists']);
    });
    Route::middleware('role:QC')->group(function () {
        Route::post('/qc/inspections', [QcController::class, 'store']);
        Route::post('/qc/inspections/{id}/approve', [QcController::class, 'approve']);
    });
});
