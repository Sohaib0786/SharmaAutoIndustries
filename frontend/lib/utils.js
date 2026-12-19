export const cn = (...c) => c.filter(Boolean).join(' ');
export const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
export const num = (n, d = 0) => Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: d });
export const label = (s) => String(s || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
export const date = (d) => (d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—');
export const tone = (s) => {
  if (['delivered', 'dispatched', 'approved', 'completed', 'passed', 'ok', 'confirmed', 'converted_to_order', 'active'].includes(s)) return 'green';
  if (['rejected', 'cancelled', 'failed', 'out_of_stock', 'low'].includes(s)) return 'red';
  if (['pending_approval', 'submitted', 'clarification_required', 'rework_required', 'in_progress', 'in_production', 'negotiation'].includes(s)) return 'amber';
  return 'blue';
};
