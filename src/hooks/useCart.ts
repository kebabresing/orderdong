import { useState, useEffect } from 'react';
import { CartItem } from '../types';

const CART_STORAGE_KEY = 'jasdor_cart';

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

export function calculateCartPricing(subtotal: number) {
  if (subtotal <= 0) {
    return {
      discount: 0,
      fee: 0,
      grandTotal: 0,
      activeTierLabel: 'Tanpa Minimal',
      maxDiscount: 35000,
      isDiscountCapped: false
    };
  }

  // Strict tier selection by subtotal threshold:
  // - >= 70.000 -> Min. Rp70.000 (Fee Rp3.000, maks. diskon Rp30.000)
  // - >= 50.000 -> Min. Rp50.000 (Fee Rp5.000, maks. diskon Rp30.000)
  // - <  50.000 -> Tanpa Minimal (Fee Rp6.000, maks. diskon Rp35.000)
  let tier: PricingTier;
  if (subtotal >= 70000) {
    tier = PRICING_TIERS[2];
  } else if (subtotal >= 50000) {
    tier = PRICING_TIERS[1];
  } else {
    tier = PRICING_TIERS[0];
  }

  const rawHalf = Math.floor(subtotal * 0.5);
  const discount = Math.min(rawHalf, tier.maxDiscount);
  const grandTotal = Math.max(0, subtotal - discount + tier.fee);

  return {
    discount,
    fee: tier.fee,
    grandTotal,
    activeTierLabel: tier.label,
    maxDiscount: tier.maxDiscount,
    isDiscountCapped: rawHalf > tier.maxDiscount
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
    .map((i) => ({
      ...i,
      selectedOptions: i.selectedOptions && typeof i.selectedOptions === 'object' ? i.selectedOptions : {},
      selectedAddons: Array.isArray(i.selectedAddons) ? i.selectedAddons : [],
      notes: typeof i.notes === 'string' ? i.notes : '',
      totalItemPrice: i.unitPrice * i.quantity
    }));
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
      const existingIndex = prev.findIndex(
        (i) =>
          i.productId === item.productId &&
          JSON.stringify(i.selectedOptions) === JSON.stringify(item.selectedOptions) &&
          JSON.stringify(i.selectedAddons) === JSON.stringify(item.selectedAddons) &&
          i.notes === item.notes
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        const existing = updated[existingIndex];
        const newQty = existing.quantity + item.quantity;
        updated[existingIndex] = {
          ...existing,
          quantity: newQty,
          totalItemPrice: existing.unitPrice * newQty
        };
        return updated;
      }
      return [...prev, item];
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
            const newQty = i.quantity + delta;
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

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.totalItemPrice, 0);
  const {
    discount,
    fee,
    grandTotal,
    activeTierLabel,
    maxDiscount,
    isDiscountCapped
  } = calculateCartPricing(subtotal);

  return {
    items,
    totalItems,
    subtotal,
    discount,
    fee,
    grandTotal,
    activeTierLabel,
    maxDiscount,
    isDiscountCapped,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  };
}
