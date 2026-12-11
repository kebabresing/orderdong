import { Outlet, Product } from '../types';
import { formatRupiah } from './formatters';

export const REST_AREA_SURCHARGE = 3000;

// Outlet-specific unavailable menu IDs (based on live Kopi Kenangan app menu per outlet)
const OUTLET_EXCLUDED_PRODUCT_IDS: Record<string, Set<string>> = {
  // Ruko S. Parman Malang (id: 1164): Cheesycake slices not available
  '1164': new Set(['food-strawberry-cheesycake', 'food-cookies-n-cream-cheesycake'])
};

export function isRestAreaOutlet(
  outlet: Pick<Outlet, 'name' | 'address'> | null | undefined
): boolean {
  if (!outlet) return false;
  const text = `${outlet.name || ''} ${outlet.address || ''}`;
  return /\brest\s*area\b/i.test(text);
}

export function isProductAvailableAtOutlet(
  product: Pick<Product, 'id' | 'rest_area_only'>,
  outlet: Partial<Pick<Outlet, 'id' | 'name' | 'address'>> | null | undefined
): boolean {
  const isRestArea = isRestAreaOutlet(outlet as Pick<Outlet, 'name' | 'address'> | null | undefined);
  if (!isRestArea && product.rest_area_only) return false;
  if (outlet?.id && OUTLET_EXCLUDED_PRODUCT_IDS[outlet.id]?.has(product.id)) {
    return false;
  }
  return true;
}

export function applyOutletPricingToProducts(
  products: Product[],
  outlet: Partial<Pick<Outlet, 'id' | 'name' | 'address'>> | null | undefined
): Product[] {
  const isRestArea = isRestAreaOutlet(outlet as Pick<Outlet, 'name' | 'address'> | null | undefined);
  return products
    .filter((p) => isProductAvailableAtOutlet(p, outlet))
    .map((p) => {
      if (!isRestArea) return p;
      const adjustedPrice = p.price + REST_AREA_SURCHARGE;
      return {
        ...p,
        price: adjustedPrice,
        price_display: formatRupiah(adjustedPrice)
      };
    });
}
