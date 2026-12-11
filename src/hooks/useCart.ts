import { useState, useEffect, useCallback } from 'react';
import { CartItem, Outlet } from '../types';
import { PRODUCTS_DATA } from '../data/products';
import {
  isProductAvailableAtOutlet,
  isRestAreaOutlet,
  REST_AREA_SURCHARGE
} from '../utils/outletPricing';

const CART_STORAGE_KEY = 'jasdor_cart';
export const MAX_CART_ITEM_QTY = 50;
export const MAX_CART_DISTINCT_ITEMS = 30;
export const MAX_ITEM_NOTES_LEN = 160;

interface PricingTier {
  label: string;
  minSubtotal: number;
  maxDiscount: number;
  fee: number;
}

// Single Source of Truth — matches FeeModal & user's fee rules:
// - Tanpa Minimal: Diskon 50% maks. Rp35.000, Fee Rp6.000
// - Min. Rp50.000: Diskon 50% maks. Rp30.000, Fee Rp5.000
// - Min. Rp70.000: Diskon 50% maks. Rp30.000, Fee Rp3.000
const PRICING_TIERS: PricingTier[] = [
  { label: 'Tanpa Minimal', minSubtotal: 0, maxDiscount: 35000, fee: 6000 },
  { label: 'Min. Rp50.000', minSubtotal: 50000, maxDiscount: 30000, fee: 5000 },
  { label: 'Min. Rp70.000', minSubtotal: 70000, maxDiscount: 30000, fee: 3000 }
];

export function getItemAddonsUnitPrice(item: Pick<CartItem, 'selectedAddons'>): number {
  if (!Array.isArray(item.selectedAddons)) return 0;
  return item.selectedAddons.reduce((sum, addon) => {
    const price = Number(addon?.price);
    return sum + (Number.isFinite(price) && price > 0 ? price : 0);
  }, 0);
}

export function getItemDiscountedTotal(
  item: Pick<CartItem, 'unitPrice' | 'quantity' | 'selectedAddons'>
): number {
  const addonsUnit = getItemAddonsUnitPrice(item);
  const discountableUnit = Math.max(0, item.unitPrice - addonsUnit);
  return Math.floor(discountableUnit * item.quantity * 0.5) + addonsUnit * item.quantity;
}

export function calculateCartPricing(discountableSubtotal: number, addonsSubtotal = 0) {
  const safeDiscountable = Math.max(0, discountableSubtotal);
  const safeAddons = Math.max(0, addonsSubtotal);
  const totalBeforeDiscount = safeDiscountable + safeAddons;

  if (totalBeforeDiscount <= 0) {
    return {
      discount: 0,
      fee: 0,
      grandTotal: 0,
      activeTierLabel: 'Tanpa Minimal',
      maxDiscount: 35000,
      isDiscountCapped: false,
      discountableSubtotal: 0,
      addonsSubtotal: 0
    };
  }

  // Strict tier selection by voucher-eligible subtotal (Topping/Syrup add-ons are excluded from 50% voucher):
  // - >= 70.000 -> Min. Rp70.000 (Fee Rp3.000, maks. diskon Rp30.000)
  // - >= 50.000 -> Min. Rp50.000 (Fee Rp5.000, maks. diskon Rp30.000)
  // - <  50.000 -> Tanpa Minimal (Fee Rp6.000, maks. diskon Rp35.000)
  let tier: PricingTier;
  if (safeDiscountable >= 70000) {
    tier = PRICING_TIERS[2];
  } else if (safeDiscountable >= 50000) {
    tier = PRICING_TIERS[1];
  } else {
    tier = PRICING_TIERS[0];
  }

  const rawHalf = Math.floor(safeDiscountable * 0.5);
  const discount = Math.min(rawHalf, tier.maxDiscount);
  const grandTotal = Math.max(0, safeDiscountable - discount + safeAddons + tier.fee);

  return {
    discount,
    fee: tier.fee,
    grandTotal,
    activeTierLabel: tier.label,
    maxDiscount: tier.maxDiscount,
    isDiscountCapped: rawHalf > tier.maxDiscount,
    discountableSubtotal: safeDiscountable,
    addonsSubtotal: safeAddons
  };
}

function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (i): i is CartItem =>
        typeof i === 'object' &&
        i !== null &&
        typeof i.cartItemId === 'string' &&
        typeof i.name === 'string' &&
        typeof i.unitPrice === 'number' &&
        Number.isFinite(i.unitPrice) &&
        i.unitPrice > 0 &&
        typeof i.quantity === 'number' &&
        Number.isFinite(i.quantity) &&
        i.quantity > 0
    )
    .slice(0, MAX_CART_DISTINCT_ITEMS)
    .map((i) => {
      const safeQty = Math.min(MAX_CART_ITEM_QTY, Math.max(1, Math.floor(i.quantity)));
      const safeAddons = Array.isArray(i.selectedAddons)
        ? i.selectedAddons
            .filter(
              (a) =>
                a &&
                typeof a.value === 'string' &&
                typeof a.name === 'string' &&
                typeof a.price === 'number' &&
                Number.isFinite(a.price) &&
                a.price >= 0
            )
            .slice(0, 15)
        : [];
      const safeNotes = typeof i.notes === 'string' ? i.notes.slice(0, MAX_ITEM_NOTES_LEN) : '';
      return {
        ...i,
        quantity: safeQty,
        selectedOptions: i.selectedOptions && typeof i.selectedOptions === 'object' ? i.selectedOptions : {},
        selectedAddons: safeAddons,
        notes: safeNotes,
        totalItemPrice: i.unitPrice * safeQty
      };
    });
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        return sanitizeStoredCart(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('[useCart] Corrupted cart storage, resetting:', e);
      try {
        localStorage.removeItem(CART_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Error saving cart:', e);
    }
  }, [items]);

  const addToCart = (item: CartItem) => {
    setItems((prev) => {
      const safeItemQty = Math.min(MAX_CART_ITEM_QTY, Math.max(1, Math.floor(item.quantity)));
      const safeNotes = (item.notes || '').slice(0, MAX_ITEM_NOTES_LEN);
      const existingIndex = prev.findIndex(
        (i) =>
          i.productId === item.productId &&
          JSON.stringify(i.selectedOptions) === JSON.stringify(item.selectedOptions) &&
          JSON.stringify(i.selectedAddons) === JSON.stringify(item.selectedAddons) &&
          i.notes === safeNotes
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        const existing = updated[existingIndex];
        const newQty = Math.min(MAX_CART_ITEM_QTY, existing.quantity + safeItemQty);
        updated[existingIndex] = {
          ...existing,
          quantity: newQty,
          totalItemPrice: existing.unitPrice * newQty
        };
        return updated;
      }
      if (prev.length >= MAX_CART_DISTINCT_ITEMS) {
        return prev;
      }
      return [
        ...prev,
        {
          ...item,
          quantity: safeItemQty,
          notes: safeNotes,
          totalItemPrice: item.unitPrice * safeItemQty
        }
      ];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.cartItemId === cartItemId) {
            const newQty = Math.min(MAX_CART_ITEM_QTY, i.quantity + delta);
            if (newQty <= 0) return null;
            return {
              ...i,
              quantity: newQty,
              totalItemPrice: i.unitPrice * newQty
            };
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const syncCartForOutlet = useCallback((outlet: Outlet | null) => {
    const isRestArea = isRestAreaOutlet(outlet);
    setItems((prev) => {
      if (prev.length === 0) return prev;
      let changed = false;
      const next: CartItem[] = [];
      for (const item of prev) {
        const catalogProduct = PRODUCTS_DATA.find((p) => p.id === item.productId);
        if (!catalogProduct) {
          next.push(item);
          continue;
        }
        if (!isProductAvailableAtOutlet(catalogProduct, outlet)) {
          changed = true;
          continue;
        }
        const expectedBase = catalogProduct.price + (isRestArea ? REST_AREA_SURCHARGE : 0);
        if (item.basePrice !== expectedBase) {
          const optionsDelta = Object.values(item.selectedOptions || {}).reduce(
            (s, o) => s + (Number(o?.price) || 0),
            0
          );
          const addonsDelta = getItemAddonsUnitPrice(item);
          const newUnitPrice = expectedBase + optionsDelta + addonsDelta;
          changed = true;
          next.push({
            ...item,
            basePrice: expectedBase,
            unitPrice: newUnitPrice,
            totalItemPrice: newUnitPrice * item.quantity
          });
        } else {
          next.push(item);
        }
      }
      return changed ? next : prev;
    });
  }, []);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.totalItemPrice, 0);
  const addonsSubtotal = items.reduce(
    (sum, i) => sum + getItemAddonsUnitPrice(i) * i.quantity,
    0
  );
  const discountableSubtotal = Math.max(0, subtotal - addonsSubtotal);
  const {
    discount,
    fee,
    grandTotal,
    activeTierLabel,
    maxDiscount,
    isDiscountCapped
  } = calculateCartPricing(discountableSubtotal, addonsSubtotal);

  return {
    items,
    totalItems,
    subtotal,
    discountableSubtotal,
    addonsSubtotal,
    discount,
    fee,
    grandTotal,
    activeTierLabel,
    maxDiscount,
    isDiscountCapped,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    syncCartForOutlet
  };
}
