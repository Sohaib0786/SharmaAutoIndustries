<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

/**
 * The ONLY place stock quantities change. Every call writes a ledger row.
 * Always call inside DB::transaction() so stock + business document commit together.
 */
class InventoryService
{
    public static function move(int $itemId, string $type, float $in, float $out, ?string $refType = null,
                                ?string $refNo = null, ?string $notes = null, ?int $userId = null): object
    {
        $item = DB::table('inventory_items')->where('id', $itemId)->lockForUpdate()->first();
        if (!$item) {
            throw new \DomainException("Inventory item $itemId not found");
        }
        $balance = round($item->on_hand + $in - $out, 3);
        if ($balance < 0) {
            throw new \DomainException("Insufficient stock for {$item->sku}: have {$item->on_hand}, need {$out}");
        }
        DB::table('inventory_items')->where('id', $itemId)->update(['on_hand' => $balance, 'updated_at' => now()]);
        DB::table('inventory_ledger')->insert([
            'txn_id' => 'TXN-'.strtoupper(Str::random(10)),
            'inventory_item_id' => $itemId, 'type' => $type, 'qty_in' => $in, 'qty_out' => $out,
            'balance_after' => $balance, 'reference_type' => $refType, 'reference_no' => $refNo,
            'performed_by' => $userId, 'notes' => $notes, 'created_at' => now(),
        ]);
        $item->on_hand = $balance;
        return $item;
    }

    public static function available(object $item): float
    {
        return (float) $item->on_hand - (float) $item->reserved;
    }
}
