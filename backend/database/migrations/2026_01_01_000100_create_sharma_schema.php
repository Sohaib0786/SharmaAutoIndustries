<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Sharma Auto Industries – core schema.
 * Runs after Laravel's default users migration and extends it.
 * All money = DECIMAL, all stock = DECIMAL(14,3). Stock only changes through inventory_ledger.
 */
return new class extends Migration {
    public function up(): void
    {
        Schema::create('dealers', function (Blueprint $t) {
            $t->id();
            $t->string('code', 20)->unique();
            $t->string('company_name');
            $t->string('contact_person');
            $t->string('email');
            $t->string('phone', 20)->nullable();
            $t->string('gstin', 15)->nullable();
            $t->decimal('credit_limit', 14, 2)->default(0);
            $t->string('payment_terms')->default('Net 30');
            $t->text('billing_address')->nullable();
            $t->text('shipping_address')->nullable();
            $t->enum('status', ['active', 'suspended'])->default('active');
            $t->timestamps();
            $t->softDeletes();
        });

        // Extend default users table: role-based access + dealer link.
        Schema::table('users', function (Blueprint $t) {
            $t->enum('role', ['ADMIN', 'PRODUCTION', 'QC', 'DEALER', 'VIEWER'])->default('VIEWER')->after('password')->index();
            $t->string('phone', 20)->nullable();
            $t->foreignId('dealer_id')->nullable()->constrained('dealers')->nullOnDelete();
            $t->boolean('is_active')->default(true);
        });

        Schema::create('categories', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('slug')->unique();
            $t->text('description')->nullable();
            $t->timestamps();
        });

        Schema::create('products', function (Blueprint $t) {
            $t->id();
            $t->foreignId('category_id')->constrained('categories');
            $t->string('sku', 40)->unique();
            $t->string('name');
            $t->text('description')->nullable();
            $t->json('specs')->nullable();          // pin_count, voltage, wire_gauge, colour, terminal...
            $t->string('image_url')->nullable();
            $t->json('gallery')->nullable();
            $t->string('datasheet_url')->nullable();
            $t->decimal('base_price', 12, 2)->default(0);
            $t->unsignedInteger('moq')->default(1);
            $t->decimal('gst_rate', 5, 2)->default(18);
            $t->boolean('made_to_order')->default(false);
            $t->enum('status', ['active', 'archived'])->default('active')->index();
            $t->timestamps();
            $t->softDeletes();
        });

        Schema::create('pricing_tiers', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->unsignedInteger('min_qty');
            $t->decimal('price', 12, 2);
            $t->unique(['product_id', 'min_qty']);
        });

        Schema::create('inventory_items', function (Blueprint $t) {
            $t->id();
            $t->string('sku', 40)->unique();
            $t->string('name');
            $t->enum('type', ['raw_material', 'finished_good', 'packaging'])->index();
            $t->string('item_group')->nullable();   // Copper Wire, Connectors, Terminals...
            $t->string('uom', 10)->default('pcs');
            $t->foreignId('product_id')->nullable()->constrained()->nullOnDelete();
            $t->decimal('on_hand', 14, 3)->default(0);
            $t->decimal('reserved', 14, 3)->default(0);
            $t->decimal('qc_approved', 14, 3)->default(0); // finished goods cleared for dispatch
            $t->decimal('unit_cost', 12, 4)->default(0);
            $t->decimal('reorder_level', 14, 3)->default(0);
            $t->decimal('reorder_qty', 14, 3)->default(0);
            $t->string('location')->default('Main Store');
            $t->timestamps();
        });

        Schema::create('inventory_ledger', function (Blueprint $t) {
            $t->id();
            $t->string('txn_id', 24)->unique();
            $t->foreignId('inventory_item_id')->constrained('inventory_items');
            $t->string('type', 40)->index();
            $t->decimal('qty_in', 14, 3)->default(0);
            $t->decimal('qty_out', 14, 3)->default(0);
            $t->decimal('balance_after', 14, 3);
            $t->string('reference_type', 40)->nullable();
            $t->string('reference_no', 40)->nullable();
            $t->foreignId('performed_by')->nullable()->constrained('users')->nullOnDelete();
            $t->text('notes')->nullable();
            $t->timestamp('created_at')->useCurrent()->index();
        });

        Schema::create('rfqs', function (Blueprint $t) {
            $t->id();
            $t->string('rfq_no', 24)->unique();
            $t->foreignId('dealer_id')->nullable()->constrained('dealers');
            $t->foreignId('user_id')->constrained('users');
            $t->string('project_name');
            $t->string('company_name');
            $t->string('contact_person');
            $t->string('email');
            $t->string('phone', 20)->nullable();
            $t->date('expected_delivery')->nullable();
            $t->json('configuration');              // harness spec (step 2)
            $t->json('commercial')->nullable();     // quantity & budget (step 3)
            $t->enum('status', ['submitted', 'under_technical_review', 'clarification_required', 'quotation_prepared',
                'quotation_sent', 'negotiation', 'approved', 'rejected', 'converted_to_order'])->default('submitted')->index();
            $t->foreignId('assigned_to')->nullable()->constrained('users')->nullOnDelete();
            $t->text('internal_notes')->nullable();
            $t->decimal('quoted_amount', 14, 2)->nullable();
            $t->unsignedSmallInteger('lead_time_days')->nullable();
            $t->timestamps();
        });

        Schema::create('rfq_attachments', function (Blueprint $t) {
            $t->id();
            $t->foreignId('rfq_id')->constrained()->cascadeOnDelete();
            $t->string('original_name');
            $t->string('path');
            $t->string('mime', 100)->nullable();
            $t->unsignedInteger('size');
            $t->timestamps();
        });

        Schema::create('quotations', function (Blueprint $t) {
            $t->id();
            $t->string('quote_no', 24)->unique();
            $t->foreignId('rfq_id')->constrained();
            $t->json('items');
            $t->decimal('subtotal', 14, 2);
            $t->decimal('gst_amount', 14, 2);
            $t->decimal('total', 14, 2);
            $t->unsignedSmallInteger('lead_time_days')->nullable();
            $t->text('terms')->nullable();
            $t->foreignId('created_by')->constrained('users');
            $t->timestamps();
        });

        Schema::create('orders', function (Blueprint $t) {
            $t->id();
            $t->string('order_no', 24)->unique();
            $t->foreignId('dealer_id')->constrained('dealers');
            $t->foreignId('user_id')->constrained('users');
            $t->enum('status', ['draft', 'pending_approval', 'confirmed', 'in_production', 'ready_for_dispatch',
                'partially_dispatched', 'dispatched', 'delivered', 'cancelled'])->default('pending_approval')->index();
            $t->decimal('subtotal', 14, 2);
            $t->decimal('gst_amount', 14, 2);
            $t->decimal('shipping_amount', 14, 2)->default(0);
            $t->decimal('total', 14, 2);
            $t->string('billing_name');
            $t->string('gstin', 15)->nullable();
            $t->text('billing_address')->nullable();
            $t->text('shipping_address');
            $t->string('po_number', 40)->nullable();
            $t->text('delivery_instructions')->nullable();
            $t->string('payment_terms')->nullable();
            $t->text('notes')->nullable();
            $t->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $t->timestamp('approved_at')->nullable();
            $t->timestamps();
        });

        Schema::create('order_items', function (Blueprint $t) {
            $t->id();
            $t->foreignId('order_id')->constrained()->cascadeOnDelete();
            $t->foreignId('product_id')->constrained();
            $t->string('sku', 40);
            $t->string('name');
            $t->unsignedInteger('quantity');
            $t->unsignedInteger('dispatched_qty')->default(0);
            $t->unsignedInteger('reserved_qty')->default(0);
            $t->decimal('unit_price', 12, 2);
            $t->decimal('gst_rate', 5, 2);
            $t->decimal('line_total', 14, 2);
        });

        Schema::create('shipments', function (Blueprint $t) {
            $t->id();
            $t->string('shipment_no', 24)->unique();
            $t->foreignId('order_id')->constrained();
            $t->string('carrier')->nullable();
            $t->string('tracking_ref')->nullable();
            $t->foreignId('created_by')->constrained('users');
            $t->timestamp('dispatched_at')->useCurrent();
        });

        Schema::create('shipment_items', function (Blueprint $t) {
            $t->id();
            $t->foreignId('shipment_id')->constrained()->cascadeOnDelete();
            $t->foreignId('order_item_id')->constrained('order_items');
            $t->unsignedInteger('quantity');
        });

        Schema::create('invoices', function (Blueprint $t) {
            $t->id();
            $t->string('invoice_no', 24)->unique();
            $t->foreignId('order_id')->constrained();
            $t->foreignId('shipment_id')->nullable()->constrained();
            $t->enum('type', ['proforma', 'gst'])->default('gst');
            $t->decimal('subtotal', 14, 2);
            $t->decimal('gst_amount', 14, 2);
            $t->decimal('total', 14, 2);
            $t->timestamp('issued_at')->useCurrent();
        });

        Schema::create('bom_headers', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained();
            $t->unsignedSmallInteger('version')->default(1);
            $t->enum('status', ['draft', 'approved', 'superseded'])->default('approved')->index();
            $t->date('effective_date')->nullable();
            $t->text('notes')->nullable();
            $t->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $t->timestamps();
            $t->unique(['product_id', 'version']);
        });

        Schema::create('bom_items', function (Blueprint $t) {
            $t->id();
            $t->foreignId('bom_id')->constrained('bom_headers')->cascadeOnDelete();
            $t->foreignId('component_item_id')->constrained('inventory_items');
            $t->decimal('quantity', 14, 4);               // per ONE finished unit
            $t->string('uom', 10)->default('pcs');
            $t->decimal('wastage_pct', 5, 2)->default(0);
        });

        Schema::create('production_orders', function (Blueprint $t) {
            $t->id();
            $t->string('po_no', 24)->unique();
            $t->foreignId('product_id')->constrained();
            $t->foreignId('bom_id')->constrained('bom_headers');
            $t->unsignedInteger('target_qty');
            $t->date('planned_start')->nullable();
            $t->date('expected_completion')->nullable();
            $t->string('operator')->nullable();
            $t->string('supervisor')->nullable();
            $t->enum('priority', ['low', 'normal', 'high', 'urgent'])->default('normal');
            $t->enum('status', ['planned', 'in_progress', 'completed', 'cancelled'])->default('planned');
            $t->timestamps();
        });

        Schema::create('production_batches', function (Blueprint $t) {
            $t->id();
            $t->string('batch_no', 24)->unique();
            $t->foreignId('production_order_id')->nullable()->constrained('production_orders')->nullOnDelete();
            $t->foreignId('product_id')->constrained();
            $t->foreignId('bom_id')->constrained('bom_headers');   // BOM version frozen at batch creation
            $t->unsignedInteger('target_qty');
            $t->unsignedInteger('produced_qty')->default(0);
            $t->unsignedInteger('accepted_qty')->default(0);
            $t->unsignedInteger('rejected_qty')->default(0);
            $t->unsignedInteger('scrap_qty')->default(0);
            $t->string('shift', 20)->nullable();
            $t->string('operator')->nullable();
            $t->string('workstation')->nullable();
            $t->enum('status', ['in_progress', 'completed', 'cancelled'])->default('in_progress')->index();
            $t->timestamp('started_at')->nullable();
            $t->timestamp('ended_at')->nullable();
            $t->text('notes')->nullable();
            $t->timestamps();
        });

        Schema::create('batch_material_consumption', function (Blueprint $t) {
            $t->id();
            $t->foreignId('batch_id')->constrained('production_batches')->cascadeOnDelete();
            $t->foreignId('inventory_item_id')->constrained('inventory_items');
            $t->decimal('consumed_qty', 14, 3);
            $t->decimal('wastage_qty', 14, 3)->default(0);
        });

        Schema::create('qc_inspections', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained();
            $t->foreignId('batch_id')->nullable()->constrained('production_batches')->nullOnDelete();
            $t->unsignedInteger('qty_inspected');
            $t->unsignedInteger('qty_passed')->default(0);
            $t->unsignedInteger('qty_failed')->default(0);
            $t->unsignedInteger('qty_rework')->default(0);
            $t->enum('result', ['passed', 'failed', 'rework_required']);
            $t->json('checklist')->nullable();
            $t->text('comments')->nullable();
            $t->foreignId('inspector_id')->constrained('users');
            $t->timestamp('approved_at')->nullable();
            $t->timestamps();
        });

        Schema::create('audit_logs', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $t->string('action', 60)->index();
            $t->string('entity', 60)->nullable();
            $t->string('entity_id', 40)->nullable();
            $t->json('meta')->nullable();
            $t->string('ip', 45)->nullable();
            $t->timestamp('created_at')->useCurrent();
        });

        Schema::create('inquiries', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('email');
            $t->string('phone', 20)->nullable();
            $t->string('company')->nullable();
            $t->text('message');
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['inquiries','audit_logs','qc_inspections','batch_material_consumption','production_batches','production_orders','bom_items','bom_headers','invoices','shipment_items','shipments','order_items','orders','quotations','rfq_attachments','rfqs','inventory_ledger','inventory_items','pricing_tiers','products','categories'] as $tbl) {
            Schema::dropIfExists($tbl);
        }
        Schema::table('users', fn (Blueprint $t) => $t->dropConstrainedForeignId('dealer_id'));
        Schema::dropIfExists('dealers');
    }
};
