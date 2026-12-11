import React, { useState } from 'react';
import { Clock, ExternalLink, RotateCcw, ShoppingBag, Trash2 } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { toast } from '@/components/liquid-glass/glass-toast';
import { CartItem } from '../types';
import { formatRupiah } from '../utils/formatters';
import { clearOrderHistory, loadOrderHistory, SavedOrder } from '../utils/orderHistory';

interface OrderPageProps {
  onReorder?: (items: CartItem[]) => void;
  onGoHome?: () => void;
}

function formatOrderDate(ts: number): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(ts));
  } catch {
    return '';
  }
}

export const OrderPage: React.FC<OrderPageProps> = ({ onReorder, onGoHome }) => {
  const [orders, setOrders] = useState<SavedOrder[]>(() => loadOrderHistory());

  const handleReorder = (order: SavedOrder) => {
    if (!onReorder || order.items.length === 0) return;
    const freshItems = order.items.map((item) => ({
      ...item,
      cartItemId: `${item.productId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    }));
    onReorder(freshItems);
    toast.success('Menu dimasukkan ke keranjang', {
      description: `${order.items.reduce((s, i) => s + i.quantity, 0)} item dari pesanan ${order.id}`
    });
  };

  const handleClearHistory = () => {
    clearOrderHistory();
    setOrders([]);
    toast.info('Riwayat pesanan dibersihkan');
  };

  return (
    <main className="px-4 py-5 pb-24 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-[17px] font-extrabold text-[#1f1f1f]">Riwayat Pesanan Kamu</h2>
          <p className="text-[12px] text-[#867e80] mt-0.5">
            Tersimpan otomatis di perangkat ini setiap kali checkout ke WA.
          </p>
        </div>
        {orders.length > 0 && (
          <button
            type="button"
            onClick={handleClearHistory}
            className="h-8 px-3 rounded-full border border-[#fecaca] bg-[#fef2f2] hover:bg-[#fee2e2] text-[#bf1926] text-[11.5px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Hapus</span>
          </button>
        )}
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-[#ececec] bg-white px-5 py-12 text-center shadow-xs">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#eff5fd] text-[#1659b7] flex items-center justify-center mb-3.5">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <p className="text-[15px] font-extrabold text-[#1f1f1f]">Belum ada riwayat pesanan</p>
          <p className="text-[12.5px] text-[#867e80] mt-1 mb-5 leading-relaxed">
            Pesanan yang kamu kirim ke WhatsApp Admin Orderdong akan otomatis tercatat di sini supaya gampang dipesan ulang.
          </p>
          {onGoHome && (
            <GlassButton
              size="lg"
              material="tinted"
              onClick={onGoHome}
              className="bg-[#1659b7] text-white font-extrabold"
            >
              Mulai Pilih Menu
            </GlassButton>
          )}
        </div>
      ) : (
        <div className="space-y-3.5">
          {orders.map((order) => {
            const totalQty = order.items.reduce((sum, i) => sum + i.quantity, 0);
            return (
              <article
                key={order.id}
                className="rounded-2xl border border-[#ececec] bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.06)] space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[11px] font-extrabold text-[#1659b7] bg-[#eff5fd] px-2 py-0.5 rounded">
                        {order.id}
                      </span>
                      <span className="text-[10.5px] font-semibold text-[#867e80]">
                        {formatOrderDate(order.createdAt)}
                      </span>
                    </div>
                    <h3 className="text-[14px] font-extrabold text-[#1f1f1f] mt-1.5 leading-snug">
                      {order.outletName}
                    </h3>
                    <p className="text-[11.5px] text-[#6e6e73] flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-[#1659b7]" />
                      <span>
                        {order.customerName} · {order.checkoutTime}
                      </span>
                    </p>
                  </div>
                  <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-[#ecfdf5] text-[#059669] shrink-0">
                    Terkirim WA
                  </span>
                </div>

                {/* Ordered items summary */}
                <div className="rounded-xl bg-[#f8fafc] border border-[#eef2f6] p-3 space-y-1.5 text-[12px]">
                  {order.items.map((item, idx) => (
                    <div key={`${order.id}-${idx}`} className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-[#1f1f1f] leading-snug">
                        {item.quantity}x {item.name}
                      </span>
                      <span className="font-bold text-[#555555] shrink-0">
                        {formatRupiah(item.totalItemPrice)}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 mt-1.5 border-t border-dashed border-[#dce4ee] flex items-center justify-between">
                    <span className="text-[11.5px] font-bold text-[#6e6e73]">
                      Total ({totalQty} item · termasuk fee)
                    </span>
                    <span className="text-[14px] font-extrabold text-[#1659b7]">
                      {formatRupiah(order.grandTotal)}
                    </span>
                  </div>
                </div>

                {/* Actions: Reorder 1-click + Open WA */}
                <div className="flex items-center gap-2">
                  {onReorder && (
                    <button
                      type="button"
                      onClick={() => handleReorder(order)}
                      className="flex-1 h-10 px-4 rounded-full bg-[#1659b7] hover:bg-[#124a9a] text-white text-[12.5px] font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Pesan Lagi</span>
                    </button>
                  )}
                  {order.waUrl && (
                    <a
                      href={order.waUrl}
                      rel="noopener noreferrer"
                      className="h-10 px-4 rounded-full border border-[#bcd3f0] bg-[#eff5fd] hover:bg-[#e1edfc] text-[#1659b7] text-[12.5px] font-extrabold inline-flex items-center justify-center gap-1.5 active:scale-95 transition"
                    >
                      <span>Chat WA</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
};
