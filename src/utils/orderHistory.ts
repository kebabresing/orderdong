import { CartItem } from '../types';

export interface SavedOrder {
  id: string;
  customerName: string;
  outletName: string;
  checkoutTime: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  fee: number;
  grandTotal: number;
  waUrl: string;
  createdAt: number;
}

const HISTORY_KEY = 'orderdong_order_history';
const MAX_ORDERS = 20;

export function generateOrderId(now = new Date()): string {
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(100 + Math.random() * 900);
  return `OD-${yyyy}${mm}${dd}-${rand}`;
}

export function isSafeWhatsAppUrl(url: unknown): url is string {
  return typeof url === 'string' && /^https:\/\/wa\.me\/\d{8,16}\?text=/.test(url);
}

export function loadOrderHistory(): SavedOrder[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (o): o is SavedOrder =>
          typeof o === 'object' &&
          o !== null &&
          typeof o.id === 'string' &&
          typeof o.outletName === 'string' &&
          Array.isArray(o.items)
      )
      .map((o) => ({
        ...o,
        waUrl: isSafeWhatsAppUrl(o.waUrl) ? o.waUrl : ''
      }));
  } catch {
    return [];
  }
}

export function saveOrderToHistory(order: SavedOrder): void {
  try {
    const existing = loadOrderHistory();
    const next = [order, ...existing.filter((o) => o.id !== order.id)].slice(0, MAX_ORDERS);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch (e) {
    console.warn('[orderHistory] Failed to save order:', e);
  }
}

export function clearOrderHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // ignore
  }
}
