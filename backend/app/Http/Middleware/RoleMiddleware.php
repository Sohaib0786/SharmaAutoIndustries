<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

/** Usage: ->middleware('role:ADMIN,PRODUCTION'). ADMIN always passes. Enforced server-side on every route. */
class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string ...$roles)
    {
        $user = $request->user();
        if (!$user || !$user->is_active) {
            return response()->json(['success' => false, 'message' => 'Unauthenticated'], 401);
        }
        if ($user->role !== 'ADMIN' && !in_array($user->role, $roles, true)) {
            return response()->json(['success' => false, 'message' => 'You do not have permission for this action'], 403);
        }
        return $next($request);
    }
}
