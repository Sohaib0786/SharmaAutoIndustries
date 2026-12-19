<?php

namespace App\Http\Controllers;

abstract class Controller
{
    protected function ok($data = null, string $message = 'OK', int $code = 200)
    {
        return response()->json(['success' => true, 'message' => $message, 'data' => $data], $code);
    }

    protected function paginated($paginator, ?callable $map = null)
    {
        $items = collect($paginator->items());
        return response()->json([
            'success' => true,
            'data' => $map ? $items->map($map)->values() : $items,
            'meta' => ['page' => $paginator->currentPage(), 'per_page' => $paginator->perPage(),
                'total' => $paginator->total(), 'last_page' => $paginator->lastPage()],
        ]);
    }

    protected function isStaff($user): bool
    {
        return $user && in_array($user->role, ['ADMIN', 'PRODUCTION', 'QC', 'VIEWER'], true);
    }
}
