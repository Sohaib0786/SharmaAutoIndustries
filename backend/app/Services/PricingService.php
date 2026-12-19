<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

/** Server-side pricing. Totals sent by the browser are never trusted. */
class PricingService
{
    public const FREE_SHIPPING_ABOVE = 50000;
    public const FLAT_SHIPPING = 500;

    public static function unitPrice(int $productId, float $basePrice, int $qty): float
    {
        $tier = DB::table('pricing_tiers')->where('product_id', $productId)->where('min_qty', '<=', $qty)
            ->orderByDesc('min_qty')->first();
        return (float) ($tier->price ?? $basePrice);
    }

    public static function shipping(float $subtotal): float
    {
        return $subtotal >= self::FREE_SHIPPING_ABOVE ? 0.0 : self::FLAT_SHIPPING;
    }
}
