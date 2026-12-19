'use client';
import { BarChart3, Boxes, ClipboardCheck, Factory, FileText, Layers, LayoutDashboard, Package, ScrollText, Store, Users, Warehouse } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';

const NAV = [
  { href: '/admin/dashboard', text: 'Overview', icon: LayoutDashboard },
  { href: '/admin/products', text: 'Products', icon: Store, roles: ['VIEWER'] },
  { href: '/admin/dealers', text: 'Dealers', icon: Users, roles: ['ADMIN'] },
  { href: '/admin/rfqs', text: 'RFQ Management', icon: FileText, roles: ['VIEWER'] },
  { href: '/admin/orders', text: 'Orders & Dispatch', icon: Package, roles: ['PRODUCTION', 'VIEWER'] },
  { href: '/admin/bom', text: 'Bill of Materials', icon: Layers, roles: ['PRODUCTION', 'VIEWER'] },
  { href: '/admin/production', text: 'Production', icon: Factory, roles: ['PRODUCTION', 'VIEWER'] },
  { href: '/admin/inventory', text: 'Inventory & Ledger', icon: Warehouse, roles: ['PRODUCTION', 'VIEWER'] },
  { href: '/admin/qc', text: 'Quality Control', icon: ClipboardCheck, roles: ['QC', 'PRODUCTION', 'VIEWER'] },
  { href: '/admin/reports', text: 'Reports', icon: BarChart3, roles: ['VIEWER'] },
  { href: '/admin/audit', text: 'Audit Logs', icon: ScrollText, roles: ['ADMIN'] },
];
const allow = (r) => r !== 'DEALER';
export default function AdminLayout({ children }) {
  return <PortalShell nav={NAV} allow={allow} title="Sharma ERP">{children}</PortalShell>;
}
