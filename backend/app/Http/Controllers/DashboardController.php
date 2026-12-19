<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function overview(Request $r)
    {
        $u = $r->user();
        if ($u->role === 'DEALER') {
            $did = $u->dealer_id;
            $o = DB::table('orders')->where('dealer_id', $did);
            return $this->ok([
                'total_orders' => (clone $o)->count(),
                'pending_orders' => (clone $o)->whereIn('status', ['pending_approval', 'confirmed', 'in_production', 'ready_for_dispatch', 'partially_dispatched'])->count(),
                'completed_orders' => (clone $o)->whereIn('status', ['dispatched', 'delivered'])->count(),
                'active_rfqs' => DB::table('rfqs')->where('dealer_id', $did)->whereNotIn('status', ['rejected', 'converted_to_order'])->count(),
                'outstanding_amount' => (float) (clone $o)->whereNotIn('status', ['cancelled', 'draft'])->sum('total'),
                'recent_orders' => (clone $o)->orderByDesc('id')->limit(5)->get(['id', 'order_no', 'status', 'total', 'created_at']),
            ]);
        }
        return $this->ok([
            'total_skus' => DB::table('products')->whereNull('deleted_at')->where('status', 'active')->count(),
            'active_dealers' => DB::table('dealers')->where('status', 'active')->whereNull('deleted_at')->count(),
            'pending_rfqs' => DB::table('rfqs')->whereIn('status', ['submitted', 'under_technical_review', 'clarification_required'])->count(),
            'open_orders' => DB::table('orders')->whereNotIn('status', ['dispatched', 'delivered', 'cancelled'])->count(),
            'batches_in_progress' => DB::table('production_batches')->where('status', 'in_progress')->count(),
            'low_stock_components' => DB::table('inventory_items')->where('type', '!=', 'finished_good')->whereRaw('(on_hand - reserved) <= reorder_level')->count(),
            'todays_production' => (int) DB::table('production_batches')->where('status', 'completed')->whereDate('ended_at', today())->sum('accepted_qty'),
            'monthly_revenue' => (float) DB::table('orders')->whereNotIn('status', ['cancelled', 'draft'])->whereYear('created_at', now()->year)->whereMonth('created_at', now()->month)->sum('total'),
        ]);
    }

    public function analytics(Request $r)
    {
        $from = $r->query('from', now()->subMonths(6)->startOfMonth()->toDateString());
        $to = $r->query('to', now()->toDateString());
        $range = [$from.' 00:00:00', $to.' 23:59:59'];
        $rfq = DB::table('rfqs')->whereBetween('created_at', $range);
        $total = (clone $rfq)->count();
        return $this->ok([
            'monthly_sales' => DB::table('orders')->whereBetween('created_at', $range)->whereNotIn('status', ['cancelled', 'draft'])
                ->selectRaw("DATE_FORMAT(created_at,'%Y-%m') as month, SUM(total) as revenue, COUNT(*) as orders")->groupBy('month')->orderBy('month')->get(),
            'category_performance' => DB::table('order_items as oi')->join('orders as o', 'o.id', '=', 'oi.order_id')->join('products as p', 'p.id', '=', 'oi.product_id')
                ->join('categories as c', 'c.id', '=', 'p.category_id')->whereBetween('o.created_at', $range)->whereNotIn('o.status', ['cancelled', 'draft'])
                ->selectRaw('c.name as category, SUM(oi.line_total) as revenue')->groupBy('c.name')->orderByDesc('revenue')->get(),
            'production_trend' => DB::table('production_batches')->where('status', 'completed')->whereBetween('ended_at', $range)
                ->selectRaw('DATE(ended_at) as day, SUM(accepted_qty) as accepted, SUM(rejected_qty) as rejected')->groupBy('day')->orderBy('day')->get(),
            'inventory_consumption' => DB::table('inventory_ledger')->where('type', 'PRODUCTION_CONSUMPTION')->whereBetween('created_at', $range)
                ->selectRaw("DATE_FORMAT(created_at,'%Y-%m') as month, SUM(qty_out) as qty")->groupBy('month')->orderBy('month')->get(),
            'order_status' => DB::table('orders')->whereBetween('created_at', $range)->selectRaw('status, COUNT(*) as count')->groupBy('status')->get(),
            'rfq_conversion' => ['total' => $total, 'converted' => (clone $rfq)->whereIn('status', ['approved', 'converted_to_order'])->count(),
                'rate_pct' => $total ? round((clone $rfq)->whereIn('status', ['approved', 'converted_to_order'])->count() / $total * 100, 1) : 0],
        ]);
    }

    public function audit()
    {
        return $this->paginated(DB::table('audit_logs as a')->leftJoin('users as u', 'u.id', '=', 'a.user_id')
            ->select('a.*', 'u.name as user_name')->orderByDesc('a.id')->paginate(50));
    }
}
