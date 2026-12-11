import { Outlet, Product } from '../types';
import { formatRupiah } from './formatters';

export const REST_AREA_SURCHARGE = 3000;

export function isRestAreaOutlet(
  outlet: Pick<Outlet, 'name' | 'address'> | null | undefined
): boolean {
  if (!outlet) return false;
  const text = `${outlet.name || ''} ${outlet.address || ''}`;
  return /\brest\s*area\b/i.test(text);
}

export function applyOutletPricingToProducts(
  products: Product[],
  outlet: Pick<Outlet, 'name' | 'address'> | null | undefined
): Product[] {
  const isRestArea = isRestAreaOutlet(outlet);
  return products
    .filter((p) => isRestArea || !p.rest_area_only)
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
