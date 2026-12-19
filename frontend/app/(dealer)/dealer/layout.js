'use client';
import { FileText, LayoutDashboard, Package, ReceiptText, ShoppingCart, Store } from 'lucide-react';
import { PortalShell } from '@/components/layout/PortalShell';

const NAV = [
  { href: '/dealer/dashboard', text: 'Dashboard', icon: LayoutDashboard },
  { href: '/dealer/catalog', text: 'Catalog', icon: Store },
  { href: '/dealer/cart', text: 'Cart & Checkout', icon: ShoppingCart },
  { href: '/dealer/rfqs', text: 'RFQs', icon: FileText },
  { href: '/dealer/orders', text: 'Orders', icon: Package },
  { href: '/dealer/invoices', text: 'Invoices', icon: ReceiptText },
];
const allow = (r) => r === 'DEALER';
export default function DealerLayout({ children }) {
  return <PortalShell nav={NAV} allow={allow} title="Dealer Portal">{children}</PortalShell>;
}
