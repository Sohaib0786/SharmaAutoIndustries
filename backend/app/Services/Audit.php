<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

class Audit
{
    public static function log(string $action, ?string $entity = null, $entityId = null, array $meta = []): void
    {
        DB::table('audit_logs')->insert([
            'user_id' => auth()->id(), 'action' => $action, 'entity' => $entity,
            'entity_id' => $entityId !== null ? (string) $entityId : null,
            'meta' => json_encode($meta), 'ip' => request()->ip(), 'created_at' => now(),
        ]);
    }
}
