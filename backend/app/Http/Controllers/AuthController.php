<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Services\Audit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AuthController extends Controller
{
    public function login(Request $r)
    {
        $d = $r->validate(['email' => 'required|email', 'password' => 'required|string']);
        $user = User::where('email', $d['email'])->first();
        if (!$user || !$user->is_active || !Hash::check($d['password'], $user->password)) {
            return response()->json(['success' => false, 'message' => 'Invalid credentials'], 401);
        }
        $token = $user->createToken('web', ['*'], now()->addDays(7))->plainTextToken;
        Audit::log('auth.login', 'user', $user->id);
        return $this->ok(['token' => $token, 'user' => $this->shape($user)], 'Logged in');
    }

    public function logout(Request $r)
    {
        $r->user()->currentAccessToken()->delete();
        return $this->ok(null, 'Logged out');
    }

    public function me(Request $r)
    {
        return $this->ok($this->shape($r->user()));
    }

    /** Admin-controlled registration (creates staff or dealer logins). */
    public function register(Request $r)
    {
        $d = $r->validate([
            'name' => 'required|string|max:120', 'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8', 'role' => ['required', Rule::in(['ADMIN', 'PRODUCTION', 'QC', 'DEALER', 'VIEWER'])],
            'dealer_id' => 'nullable|exists:dealers,id', 'phone' => 'nullable|string|max:20',
        ]);
        if ($d['role'] === 'DEALER' && empty($d['dealer_id'])) {
            throw new \DomainException('dealer_id is required for DEALER users');
        }
        $u = User::create($d);
        Audit::log('user.create', 'user', $u->id, ['role' => $u->role]);
        return $this->ok($this->shape($u), 'User created', 201);
    }

    public function users()
    {
        return $this->ok(User::orderBy('name')->get()->map(fn ($u) => $this->shape($u)));
    }

    public function dealers()
    {
        return $this->ok(DB::table('dealers')->whereNull('deleted_at')->orderBy('company_name')->get());
    }

    private function shape(User $u): array
    {
        return ['id' => $u->id, 'name' => $u->name, 'email' => $u->email, 'role' => $u->role, 'dealer_id' => $u->dealer_id];
    }
}
