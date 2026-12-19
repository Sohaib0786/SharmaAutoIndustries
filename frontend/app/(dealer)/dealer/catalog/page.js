import { ProductBrowser } from '@/components/catalog/ProductBrowser';
import { PageHeader } from '@/components/ui';

export default function DealerCatalog() {
  return (<><PageHeader title="Wholesale Catalog" subtitle="Dealer pricing shown. Tiered rates apply automatically at checkout." /><ProductBrowser base="/products" /></>);
}
