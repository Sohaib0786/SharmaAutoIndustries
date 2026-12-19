import { ProductBrowser } from '@/components/catalog/ProductBrowser';

export const metadata = { title: 'Products – Sharma Auto Industries' };
export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-navy">Product Catalog</h1>
      <p className="mb-8 mt-1 text-muted">Wire harnesses, connectors, lamps, horns and more. Dealer pricing is visible after login.</p>
      <ProductBrowser />
    </div>
  );
}
