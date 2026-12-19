<?php

namespace Database\Seeders;

use App\Services\InventoryService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

/** DEMO DATA ONLY – clearly fictional. Never use these credentials in production. */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $now = now();
        $pw = Hash::make('Password@123');

        // ---- Dealers (demo) ----
        $dealers = [
            ['DLR-001', 'Demo Auto Spares Pvt Ltd', 'Rohit Verma', 'dealer@demo.test', '07AAAAA0000A1Z5', 'Delhi'],
            ['DLR-002', 'Demo Motor Traders', 'Anita Singh', 'anita@demo-traders.test', '09BBBBB0000B1Z6', 'Lucknow'],
            ['DLR-003', 'Demo Vehicle Electricals', 'Imran Khan', 'imran@demo-electricals.test', '27CCCCC0000C1Z7', 'Mumbai'],
        ];
        foreach ($dealers as [$code, $co, $contact, $email, $gstin, $city]) {
            DB::table('dealers')->insert(['code' => $code, 'company_name' => $co, 'contact_person' => $contact, 'email' => $email, 'phone' => '9000000000',
                'gstin' => $gstin, 'credit_limit' => 500000, 'billing_address' => "Demo address, $city", 'shipping_address' => "Demo warehouse, $city",
                'created_at' => $now, 'updated_at' => $now]);
        }

        // ---- Users: one per role ----
        $users = [['Admin User', 'admin@sharma.test', 'ADMIN', null], ['Production Lead', 'production@sharma.test', 'PRODUCTION', null],
            ['QC Inspector', 'qc@sharma.test', 'QC', null], ['Viewer User', 'viewer@sharma.test', 'VIEWER', null],
            ['Rohit Verma', 'dealer@demo.test', 'DEALER', 1], ['Anita Singh', 'anita@demo-traders.test', 'DEALER', 2]];
        foreach ($users as [$n, $e, $role, $did]) {
            DB::table('users')->insert(['name' => $n, 'email' => $e, 'password' => $pw, 'role' => $role, 'dealer_id' => $did, 'is_active' => 1, 'created_at' => $now, 'updated_at' => $now]);
        }

        // ---- Categories ----
        $cats = ['Wire Harnesses', 'Lamp Socket Plates', 'Round LED Signal Lamps', 'Horns & Buzzers', 'Fuse Blocks', 'Multi-Pin Connectors',
            'Crimped Wire Assemblies', 'Insulated Cable Assemblies', 'Custom Sleeving Solutions'];
        foreach ($cats as $c) {
            DB::table('categories')->insert(['name' => $c, 'slug' => \Illuminate\Support\Str::slug($c), 'created_at' => $now, 'updated_at' => $now]);
        }
        $cid = fn ($name) => DB::table('categories')->where('name', $name)->value('id');

        // ---- Products: [sku, name, category, image, price, moq, specs, made_to_order, tiers] ----
        $P = [
            ['SA-HRN-001', 'Automotive Electric Horn (Twin Disc)', 'Horns & Buzzers', 'horn-set.jpg', 420, 10, ['voltage' => '12V', 'terminal_type' => 'Spade', 'pin_count' => '2'], 0, [[50, 395], [200, 370]]],
            ['SA-BUZ-002', 'Automotive Buzzer / Alarm Siren', 'Horns & Buzzers', 'buzzer.jpg', 260, 20, ['voltage' => '12V', 'terminal_type' => 'Bullet', 'wire_color' => 'Multi'], 0, [[100, 240]]],
            ['SA-FUS-003', 'Horn Fuse Block with Wiring', 'Fuse Blocks', 'horn-set.jpg', 180, 25, ['voltage' => '12V', 'wire_gauge' => '1.0 sq mm'], 0, [[100, 165]]],
            ['SA-LSP-004', 'Lamp Socket Plate (Multi-Bulb)', 'Lamp Socket Plates', 'lamp-socket-harness.jpg', 150, 50, ['voltage' => '12V', 'terminal_type' => 'Bullet', 'wire_gauge' => '0.75 sq mm'], 0, [[200, 138]]],
            ['SA-LED-005', 'Round Amber LED Signal Lamp', 'Round LED Signal Lamps', 'lamp-socket-harness.jpg', 95, 50, ['voltage' => '12V', 'lamp_color' => 'Amber'], 0, [[500, 85]]],
            ['SA-LED-006', 'Round Red LED Tail Lamp', 'Round LED Signal Lamps', 'lamp-socket-harness.jpg', 98, 50, ['voltage' => '12V', 'lamp_color' => 'Red'], 0, [[500, 88]]],
            ['SA-CON-007', '6-Pin Automotive Connector', 'Multi-Pin Connectors', 'connector-harness.jpg', 55, 100, ['pin_count' => '6', 'connector_type' => 'Housing + Terminals', 'terminal_type' => 'Spade'], 0, [[1000, 48]]],
            ['SA-CON-008', '9-Pin Automotive Connector', 'Multi-Pin Connectors', 'connector-harness.jpg', 78, 100, ['pin_count' => '9', 'connector_type' => 'Housing + Terminals', 'terminal_type' => 'Spade'], 0, [[1000, 68]]],
            ['SA-WHR-009', 'Custom Automotive Wire Harness', 'Wire Harnesses', 'connector-harness.jpg', 640, 25, ['pin_count' => '10', 'voltage' => '12V', 'wire_gauge' => '0.75 sq mm', 'wire_color' => 'Multi'], 1, [[100, 590], [500, 540]]],
            ['SA-CBL-010', 'Insulated Cable Assembly (Yellow/White)', 'Insulated Cable Assemblies', 'cable-assembly.jpg', 210, 25, ['wire_gauge' => '1.0 sq mm', 'wire_color' => 'Yellow/White', 'terminal_type' => 'Female spade'], 0, [[100, 190]]],
            ['SA-CRM-011', 'Crimped Wire Assembly – Spade Terminals', 'Crimped Wire Assemblies', 'cable-assembly.jpg', 42, 200, ['terminal_type' => 'Female spade', 'wire_gauge' => '1.0 sq mm'], 0, [[1000, 36]]],
            ['SA-SLV-012', 'Protective Sleeving Kit', 'Custom Sleeving Solutions', 'connector-harness.jpg', 120, 50, ['wire_color' => 'Black'], 0, []],
        ];
        $fgStock = ['SA-HRN-001' => 400, 'SA-BUZ-002' => 300, 'SA-FUS-003' => 250, 'SA-LSP-004' => 500, 'SA-LED-005' => 800, 'SA-LED-006' => 800,
            'SA-CON-007' => 2000, 'SA-CON-008' => 1500, 'SA-WHR-009' => 40, 'SA-CBL-010' => 300, 'SA-CRM-011' => 3000, 'SA-SLV-012' => 200];
        foreach ($P as [$sku, $name, $cat, $img, $price, $moq, $specs, $mto, $tiers]) {
            $id = DB::table('products')->insertGetId(['category_id' => $cid($cat), 'sku' => $sku, 'name' => $name, 'description' => "Demo listing: $name. Specifications are sample values – confirm with the sales team.",
                'specs' => json_encode($specs), 'image_url' => "/images/$img", 'base_price' => $price, 'moq' => $moq, 'made_to_order' => $mto, 'created_at' => $now, 'updated_at' => $now]);
            foreach ($tiers as [$q, $p]) DB::table('pricing_tiers')->insert(['product_id' => $id, 'min_qty' => $q, 'price' => $p]);
            DB::table('inventory_items')->insert(['sku' => $sku, 'name' => $name, 'type' => 'finished_good', 'item_group' => 'Finished Goods', 'product_id' => $id,
                'unit_cost' => round($price * 0.62, 4), 'created_at' => $now, 'updated_at' => $now]);
        }

        // ---- Raw materials: [sku, name, group, uom, cost, reorder_level, reorder_qty, opening] ----
        $RM = [
            ['RM-CU-001', 'Copper Wire 0.75 sq mm (PVC, Yellow)', 'Copper Wire', 'm', 9.5, 2000, 10000, 12000],
            ['RM-CU-002', 'Copper Wire 1.0 sq mm (PVC, White)', 'Copper Wire', 'm', 11.2, 2000, 10000, 9000],
            ['RM-CON-003', '10-Pin Connector Housing', 'Connectors', 'pcs', 6.0, 500, 3000, 4000],
            ['RM-TRM-004', 'Female Spade Terminal (Insulated, Blue)', 'Terminals', 'pcs', 1.8, 2000, 10000, 15000],
            ['RM-SLV-005', 'PVC Protective Sleeve 8 mm', 'PVC Sleeves', 'm', 4.5, 500, 2000, 1800],
            ['RM-HST-006', 'Heat Shrink Tube 6 mm', 'PVC Sleeves', 'm', 3.2, 300, 1500, 900],
            ['RM-TIE-007', 'Cable Tie 100 mm', 'Packaging Materials', 'pcs', 0.4, 1000, 5000, 400],
        ];
        $uid = 2;
        foreach ($RM as [$sku, $name, $grp, $uom, $cost, $lvl, $rq, $open]) {
            $iid = DB::table('inventory_items')->insertGetId(['sku' => $sku, 'name' => $name, 'type' => $sku === 'RM-TIE-007' ? 'packaging' : 'raw_material', 'item_group' => $grp,
                'uom' => $uom, 'unit_cost' => $cost, 'reorder_level' => $lvl, 'reorder_qty' => $rq, 'created_at' => $now, 'updated_at' => $now]);
            InventoryService::move($iid, 'GOODS_RECEIVED', $open, 0, 'seed', 'OPENING', 'Opening stock (demo)', $uid);
        }
        // finished-goods opening stock + QC approval
        foreach ($fgStock as $sku => $q) {
            $iid = DB::table('inventory_items')->where('sku', $sku)->value('id');
            InventoryService::move($iid, 'ADJUSTMENT_IN', $q, 0, 'seed', 'OPENING', 'Opening finished goods (demo)', $uid);
            DB::table('inventory_items')->where('id', $iid)->update(['qc_approved' => (int) ($q * 0.8)]);
        }

        // ---- BOMs ----
        $item = fn ($sku) => DB::table('inventory_items')->where('sku', $sku)->value('id');
        $boms = [
            'SA-WHR-009' => [['RM-CU-001', 6, 'm', 5], ['RM-CON-003', 1, 'pcs', 1], ['RM-TRM-004', 10, 'pcs', 3], ['RM-SLV-005', 1.2, 'm', 4], ['RM-HST-006', 0.2, 'm', 2], ['RM-TIE-007', 4, 'pcs', 0]],
            'SA-CBL-010' => [['RM-CU-002', 3, 'm', 4], ['RM-TRM-004', 4, 'pcs', 3], ['RM-TIE-007', 2, 'pcs', 0]],
            'SA-CRM-011' => [['RM-CU-002', 0.5, 'm', 3], ['RM-TRM-004', 2, 'pcs', 3]],
        ];
        foreach ($boms as $sku => $lines) {
            $pid = DB::table('products')->where('sku', $sku)->value('id');
            $bid = DB::table('bom_headers')->insertGetId(['product_id' => $pid, 'version' => 1, 'status' => 'approved', 'effective_date' => $now->toDateString(), 'notes' => 'Initial demo BOM', 'created_by' => 1, 'created_at' => $now, 'updated_at' => $now]);
            foreach ($lines as [$c, $q, $u, $w]) DB::table('bom_items')->insert(['bom_id' => $bid, 'component_item_id' => $item($c), 'quantity' => $q, 'uom' => $u, 'wastage_pct' => $w]);
        }

        // ---- Production batches (1 completed through the same stock logic, 1 in progress) ----
        $pid = DB::table('products')->where('sku', 'SA-WHR-009')->value('id');
        $bom = DB::table('bom_headers')->where('product_id', $pid)->value('id');
        $b1 = DB::table('production_batches')->insertGetId(['batch_no' => 'BATCH-DEMO-0001', 'product_id' => $pid, 'bom_id' => $bom, 'target_qty' => 100, 'produced_qty' => 100,
            'accepted_qty' => 96, 'rejected_qty' => 4, 'status' => 'completed', 'shift' => 'A', 'operator' => 'Demo Operator', 'workstation' => 'Crimp-01',
            'started_at' => $now->copy()->subDays(2), 'ended_at' => $now->copy()->subDay(), 'created_at' => $now, 'updated_at' => $now]);
        foreach (DB::table('bom_items')->where('bom_id', $bom)->get() as $c) {
            $used = $c->quantity * 100; $waste = round($used * $c->wastage_pct / 100, 3);
            InventoryService::move($c->component_item_id, 'PRODUCTION_CONSUMPTION', 0, $used, 'batch', 'BATCH-DEMO-0001', null, 2);
            if ($waste > 0) InventoryService::move($c->component_item_id, 'PRODUCTION_WASTAGE', 0, $waste, 'batch', 'BATCH-DEMO-0001', 'BOM wastage allowance', 2);
            DB::table('batch_material_consumption')->insert(['batch_id' => $b1, 'inventory_item_id' => $c->component_item_id, 'consumed_qty' => $used, 'wastage_qty' => $waste]);
        }
        InventoryService::move($item('SA-WHR-009'), 'PRODUCTION_OUTPUT', 96, 0, 'batch', 'BATCH-DEMO-0001', null, 2);
        $pid2 = DB::table('products')->where('sku', 'SA-CBL-010')->value('id');
        DB::table('production_batches')->insert(['batch_no' => 'BATCH-DEMO-0002', 'product_id' => $pid2, 'bom_id' => DB::table('bom_headers')->where('product_id', $pid2)->value('id'),
            'target_qty' => 200, 'status' => 'in_progress', 'shift' => 'B', 'operator' => 'Demo Operator', 'workstation' => 'Crimp-02', 'started_at' => $now, 'created_at' => $now, 'updated_at' => $now]);
        DB::table('qc_inspections')->insert(['product_id' => $pid, 'batch_id' => $b1, 'qty_inspected' => 96, 'qty_passed' => 96, 'qty_failed' => 0, 'qty_rework' => 0, 'result' => 'passed',
            'checklist' => json_encode(array_fill_keys(['Continuity test', 'Correct pin mapping', 'Connector locking verification', 'Wire colour verification', 'Insulation inspection', 'Length measurement', 'Visual inspection'], true)),
            'comments' => 'Demo inspection', 'inspector_id' => 3, 'approved_at' => $now, 'created_at' => $now, 'updated_at' => $now]);

        // ---- RFQs ----
        $statuses = ['submitted', 'quotation_sent', 'under_technical_review', 'approved', 'clarification_required'];
        foreach ($statuses as $i => $st) {
            $id = DB::table('rfqs')->insertGetId(['rfq_no' => 'T'.$i, 'dealer_id' => $i % 2 ? 2 : 1, 'user_id' => $i % 2 ? 6 : 5, 'project_name' => "Demo harness project ".($i + 1),
                'company_name' => $i % 2 ? 'Demo Motor Traders' : 'Demo Auto Spares Pvt Ltd', 'contact_person' => 'Demo Contact', 'email' => 'dealer@demo.test', 'phone' => '9000000000',
                'configuration' => json_encode(['harness_type' => 'Lighting harness', 'number_of_wires' => 8 + $i, 'cable_length_mm' => 1500, 'wire_gauge' => '0.75 sq mm', 'connector_type' => '10-pin housing']),
                'commercial' => json_encode(['target_quantity' => 500 * ($i + 1), 'annual_requirement' => 6000]), 'status' => $st, 'quoted_amount' => in_array($st, ['quotation_sent', 'approved']) ? 285000 : null,
                'lead_time_days' => in_array($st, ['quotation_sent', 'approved']) ? 21 : null, 'created_at' => $now->copy()->subDays($i * 3), 'updated_at' => $now]);
            DB::table('rfqs')->where('id', $id)->update(['rfq_no' => sprintf('RFQ-%s-%04d', $now->format('Y'), $id)]);
        }

        // ---- Orders (historic demo orders, direct insert) ----
        $orders = [[1, 5, 'delivered', 'SA-CON-007', 500], [1, 5, 'confirmed', 'SA-HRN-001', 60], [2, 6, 'pending_approval', 'SA-LED-005', 200], [2, 6, 'dispatched', 'SA-CBL-010', 100], [1, 5, 'in_production', 'SA-WHR-009', 120]];
        foreach ($orders as $k => [$did, $uidd, $st, $sku, $qty]) {
            $p = DB::table('products')->where('sku', $sku)->first();
            $price = \App\Services\PricingService::unitPrice($p->id, (float) $p->base_price, $qty);
            $sub = round($price * $qty, 2); $gst = round($sub * 0.18, 2); $ship = \App\Services\PricingService::shipping($sub);
            $oid = DB::table('orders')->insertGetId(['order_no' => 'T'.$k, 'dealer_id' => $did, 'user_id' => $uidd, 'status' => $st, 'subtotal' => $sub, 'gst_amount' => $gst, 'shipping_amount' => $ship,
                'total' => $sub + $gst + $ship, 'billing_name' => 'Demo Dealer', 'shipping_address' => 'Demo warehouse', 'po_number' => 'PO-DEMO-'.($k + 1), 'payment_terms' => 'Net 30',
                'created_at' => $now->copy()->subDays(10 - $k * 2), 'updated_at' => $now]);
            DB::table('orders')->where('id', $oid)->update(['order_no' => sprintf('SA-ORD-%s-%04d', $now->format('Y'), $oid)]);
            DB::table('order_items')->insert(['order_id' => $oid, 'product_id' => $p->id, 'sku' => $sku, 'name' => $p->name, 'quantity' => $qty,
                'dispatched_qty' => in_array($st, ['delivered', 'dispatched']) ? $qty : 0, 'unit_price' => $price, 'gst_rate' => $p->gst_rate, 'line_total' => $sub]);
        }
    }
}
