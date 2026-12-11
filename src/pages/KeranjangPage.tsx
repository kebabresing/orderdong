import React, { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Minus, Plus, Trash2, User } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle
} from '@/components/liquid-glass/glass-dialog';
import { GlassInput } from '@/components/liquid-glass/glass-input';
import { GlassTabs } from '@/components/liquid-glass/glass-tabs';
import { toast } from '@/components/liquid-glass/glass-toast';
import { Outlet, CartItem } from '../types';
import { formatRupiah } from '../utils/formatters';
import { generateOrderId, saveOrderToHistory } from '../utils/orderHistory';
import { APP_CONFIG } from '../data/config';

const MIN_LEAD_MS = 15 * 60 * 1000; // Minimal 15 menit dari waktu sekarang

interface TimeSlotOption {
  value: string;
  label: string;
  timestamp: number;
  isTomorrow: boolean;
  isTooClose: boolean;
}

function generateQuarterHourSlots(nowMs: number, count = 25): TimeSlotOption[] {
  const now = new Date(nowMs);
  const start = new Date(nowMs);
  // Mulai dari kelipatan 15 menit berikutnya yang belum lewat (> sekarang)
  const nextQuarter = (Math.floor(start.getMinutes() / 15) + 1) * 15;
  start.setMinutes(nextQuarter, 0, 0);

  const todayDate = now.getDate();
  const slots: TimeSlotOption[] = [];

  for (let i = 0; i < count; i++) {
    const slotDate = new Date(start.getTime() + i * 15 * 60 * 1000);
    const ts = slotDate.getTime();
    const hh = String(slotDate.getHours()).padStart(2, '0');
    const mm = String(slotDate.getMinutes()).padStart(2, '0');
    const isTomorrow = slotDate.getDate() !== todayDate;
    const isTooClose = ts - nowMs < MIN_LEAD_MS;
    const timeStr = `${hh}:${mm}`;
    slots.push({
      value: isTomorrow ? `${timeStr} WIB (Besok)` : `${timeStr} WIB`,
      label: timeStr,
      timestamp: ts,
      isTomorrow,
      isTooClose
    });
  }
  return slots;
}

interface KeranjangPageProps {
  items: CartItem[];
  subtotal: number;
  discount: number;
  fee: number;
  grandTotal: number;
  activeTierLabel: string;
  maxDiscount: number;
  isDiscountCapped: boolean;
  currentOutlet: Outlet | null;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  onContinueShopping: () => void;
  onSwitchOutlet: () => void;
  onOpenFeeInfo: () => void;
}

export const KeranjangPage: React.FC<KeranjangPageProps> = ({
  items,
  subtotal,
  discount,
  fee,
  grandTotal,
  activeTierLabel,
  maxDiscount,
  isDiscountCapped,
  currentOutlet,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onContinueShopping,
  onSwitchOutlet,
  onOpenFeeInfo
}) => {
  const [customerName, setCustomerName] = useState('');
  const [nameError, setNameError] = useState(false);
  const [outletError, setOutletError] = useState(false);

  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);

  const timeSlots = useMemo(() => generateQuarterHourSlots(nowMs, 25), [nowMs]);
  const [checkoutTimeMode, setCheckoutTimeMode] = useState<'now' | 'scheduled' | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [timeError, setTimeError] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showClearDialog, setShowClearDialog] = useState(false);

  // Auto-clear selected slot if time passes and it becomes < 15 minutes away
  useEffect(() => {
    if (checkoutTimeMode === 'scheduled' && selectedTimeSlot) {
      const found = timeSlots.find((s) => s.value === selectedTimeSlot);
      if (!found || found.isTooClose) {
        setSelectedTimeSlot('');
      }
    }
  }, [timeSlots, checkoutTimeMode, selectedTimeSlot]);

  const feeLabel = activeTierLabel;
  const checkoutTimeText =
    checkoutTimeMode === 'now'
      ? 'Sekarang (Secepatnya)'
      : checkoutTimeMode === 'scheduled' && selectedTimeSlot
      ? `Jam ${selectedTimeSlot}`
      : '';

  const generateWhatsAppOrderUrl = () => {
    let text = `Halo Admin, saya ingin memesan Kopi Kenangan:\n\n`;
    text += `👤 *Nama Pemesan:* ${customerName.trim()}\n`;
    text += `📍 *Outlet:* ${currentOutlet?.name || 'Default Outlet'}\n`;
    text += `⏰ *Waktu Checkout:* ${checkoutTimeText}\n`;
    text += `\n*Daftar Pesanan:*\n`;

    items.forEach((item, index) => {
      text += `${index + 1}. *${item.name}* (x${item.quantity}) - ${formatRupiah(item.totalItemPrice)}\n`;
      const optionsArr = Object.values(item.selectedOptions).map((o) => o.label);
      if (optionsArr.length > 0) {
        text += `   - Opsi: ${optionsArr.join(', ')}\n`;
      }
      if (item.selectedAddons.length > 0) {
        text += `   - Addon: ${item.selectedAddons.map((a) => a.name).join(', ')}\n`;
      }
      if (item.notes) {
        text += `   - Catatan: ${item.notes}\n`;
      }
    });

    text += `\n*Ringkasan Biaya:*\n`;
    text += `• Subtotal: ${formatRupiah(subtotal)}\n`;
    text += `• Diskon 50%: -${formatRupiah(discount)}\n`;
    text += `• Fee Orderdong (${feeLabel}): ${formatRupiah(fee)}\n`;
    text += `• *TOTAL BAYAR: ${formatRupiah(grandTotal)}*\n\n`;
    text += `Mohon diproses pesanannya ya kak. Terima kasih! 🙏`;

    return `https://wa.me/${APP_CONFIG.adminWhatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const validateBeforeCheckout = (): boolean => {
    if (!currentOutlet) {
      setOutletError(true);
      onSwitchOutlet();
      return false;
    }
    setOutletError(false);

    if (!customerName.trim()) {
      setNameError(true);
      const inputEl = document.getElementById('input-nama-pemesan');
      inputEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      inputEl?.focus();
      return false;
    }
    setNameError(false);

    if (!checkoutTimeMode) {
      setTimeError('Pilih waktu checkout terlebih dahulu sebelum menekan tombol Pesan.');
      const timeCardEl = document.getElementById('waktu-checkout-card');
      timeCardEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }

    if (checkoutTimeMode === 'scheduled') {
      const freshSlots = generateQuarterHourSlots(Date.now(), 25);
      const chosen = freshSlots.find((s) => s.value === selectedTimeSlot);
      if (!selectedTimeSlot || !chosen) {
        setTimeError('Silakan pilih salah satu jam checkout terlebih dahulu.');
        const timeCardEl = document.getElementById('waktu-checkout-card');
        timeCardEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return false;
      }
      if (chosen.isTooClose) {
        setSelectedTimeSlot('');
        setNowMs(Date.now());
        setTimeError('Jam tersebut sudah terlalu mepet (< 15 menit). Pilih jam berikutnya atau pilih Sekarang.');
        const timeCardEl = document.getElementById('waktu-checkout-card');
        timeCardEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return false;
      }
    }
    setTimeError(null);
    return true;
  };

  const handleOrder = () => {
    if (!validateBeforeCheckout()) return;
    setShowConfirmModal(true);
  };

  const handleConfirmClearCart = () => {
    onClearCart();
    setShowClearDialog(false);
    toast.info('Keranjang dikosongkan');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Sticky Top Header (lightweight buttons so scroll stays 60fps) */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#ececec] px-4 h-14 flex items-center justify-between">
        <button
          type="button"
          onClick={onContinueShopping}
          className="w-10 h-10 rounded-full border border-black/10 bg-white hover:bg-[#f6f6f6] text-[#1f1f1f] flex items-center justify-center active:scale-95 transition cursor-pointer"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <h1 className="text-[16px] font-extrabold text-[#1f1f1f]">Keranjang</h1>

        {items.length > 0 ? (
          <button
            type="button"
            onClick={() => setShowClearDialog(true)}
            className="w-10 h-10 rounded-full border border-[#fecaca] bg-[#fef2f2] hover:bg-[#fee2e2] text-[#bf1926] flex items-center justify-center active:scale-95 transition cursor-pointer"
            title="Kosongkan Keranjang"
            aria-label="Kosongkan Keranjang"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        ) : (
          <div className="w-10" />
        )}
      </header>

      {items.length === 0 ? (
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="w-16 h-16 rounded-full bg-[#eff5fd] text-[#1659b7] flex items-center justify-center mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <p className="text-[16px] font-extrabold text-[#1f1f1f]">Keranjang masih kosong</p>
          <p className="text-[13px] text-[#867e80] mt-1 mb-6">
            Yuk pilih menu Kopi Kenangan favoritmu dulu.
          </p>
          <GlassButton
            size="lg"
            material="tinted"
            onClick={onContinueShopping}
            className="bg-[#1659b7] text-white font-extrabold"
          >
            Lihat Menu
          </GlassButton>
        </main>
      ) : (
        <>
          <main className="flex-1 px-4 sm:px-6 pt-4 pb-32 lg:pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-5 lg:gap-6 items-start">
              {/* Left Column: Outlet & Cart Items */}
              <div className="space-y-5 min-w-0">
            {/* Outlet Summary Card */}
            {currentOutlet ? (
              <div className="rounded-[10px] border border-[#ececec] bg-white px-4 py-3.5 shadow-[0_4px_16px_rgba(15,23,42,0.08)] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-extrabold text-[#1f1f1f] truncate">
                    Outlet: {currentOutlet.name}
                  </p>
                  <p className="text-[11px] text-[#867e80] truncate mt-0.5">
                    {currentOutlet.address}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onSwitchOutlet}
                  className="h-8 px-3.5 rounded-full border border-[#bcd3f0] bg-[#eff5fd] hover:bg-[#e1edfc] text-[12px] font-extrabold text-[#1659b7] shrink-0 active:scale-95 transition cursor-pointer"
                >
                  Ubah
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onSwitchOutlet}
                className={`w-full rounded-[10px] border px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer transition ${
                  outletError
                    ? 'border-[#bf1926] bg-[#fef2f2] text-[#bf1926]'
                    : 'border-[#bcd3f0] bg-[#eff5fd] text-[#1659b7]'
                }`}
              >
                <div>
                  <p className="text-[13px] font-extrabold">Pilih Outlet Terlebih Dahulu</p>
                  <p className="text-[11px] opacity-80 mt-0.5">Wajib pilih outlet pickup sebelum memesan</p>
                </div>
                <span className="text-[12px] font-extrabold shrink-0">Pilih →</span>
              </button>
            )}

            {/* Order Items Section Header */}
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[16px] font-extrabold text-[#1f1f1f]">Pesan</h2>
              <button
                type="button"
                onClick={onContinueShopping}
                className="h-8 px-3.5 rounded-full border border-[#bcd3f0] bg-[#eff5fd] hover:bg-[#e1edfc] text-[12px] font-extrabold text-[#1659b7] inline-flex items-center gap-1 active:scale-95 transition cursor-pointer"
              >
                <span>Tambah Pesanan</span>
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Cart Items Cards */}
            <div className="space-y-3.5">
              {items.map((item) => {
                return (
                  <div
                    key={item.cartItemId}
                    className="rounded-[10px] border border-[#ececec] bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[14px] font-extrabold text-[#1f1f1f] leading-snug">
                          {item.name}
                        </h3>

                        {Object.values(item.selectedOptions).length > 0 && (
                          <p className="text-[11.5px] text-[#867e80] mt-1 leading-snug">
                            {Object.values(item.selectedOptions)
                              .map((o) => o.label)
                              .join(' · ')}
                          </p>
                        )}

                        {item.selectedAddons.length > 0 && (
                          <p className="text-[11px] text-[#c39155] font-semibold mt-0.5">
                            + {item.selectedAddons.map((a) => a.name).join(', ')}
                          </p>
                        )}

                        {item.notes && (
                          <p className="text-[11px] text-[#867e80] italic mt-0.5">
                            &ldquo;{item.notes}&rdquo;
                          </p>
                        )}

                        <div className="flex items-baseline gap-2 mt-2.5">
                          <span className="text-[14px] font-extrabold text-[#1f1f1f]">
                            {formatRupiah(item.totalItemPrice)}
                          </span>
                          {item.quantity > 1 && (
                            <span className="text-[11px] font-semibold text-[#867e80]">
                              ({formatRupiah(item.unitPrice)} × {item.quantity})
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="w-16 h-16 rounded-lg bg-[#f9f9f9] border border-[#f0f0f0] shrink-0 overflow-hidden flex items-center justify-center p-1">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.dataset.fallbackApplied) {
                              target.dataset.fallbackApplied = '1';
                              target.src = '/products/bluebericano.png';
                            }
                          }}
                        />
                      </div>
                    </div>

                    {/* Bottom Control Row: Lightweight Pill Quantity Stepper */}
                    <div className="mt-3 pt-3 border-t border-[#f2f2f2] flex items-center justify-end">
                      <div className="inline-flex items-center rounded-full border border-black/10 bg-white h-8 px-1 gap-1 shadow-2xs">
                        <button
                          type="button"
                          onClick={() =>
                            item.quantity <= 1
                              ? onRemoveItem(item.cartItemId)
                              : onUpdateQuantity(item.cartItemId, -1)
                          }
                          aria-label={item.quantity <= 1 ? 'Hapus item' : 'Kurangi jumlah'}
                          className="w-6 h-6 rounded-full hover:bg-[#fef2f2] text-[#bf1926] flex items-center justify-center transition cursor-pointer"
                        >
                          {item.quantity <= 1 ? (
                            <Trash2 className="w-3.5 h-3.5" />
                          ) : (
                            <Minus className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <span className="min-w-[20px] text-center text-[12.5px] font-extrabold text-[#1f1f1f]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                          aria-label="Tambah jumlah"
                          className="w-6 h-6 rounded-full hover:bg-[#eff5fd] text-[#1659b7] flex items-center justify-center transition cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
              </div>

              {/* Right Column (Sticky on Desktop): Name, Checkout Time, Price Summary & Desktop CTA */}
              <div className="space-y-5 lg:sticky lg:top-20 min-w-0">
                {/* Required Customer Name Card */}
            <div
              className={`rounded-[10px] border bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.08)] transition ${
                nameError ? 'border-[#bf1926] ring-2 ring-[#bf1926]/15' : 'border-[#ececec]'
              }`}
            >
              <label htmlFor="input-nama-pemesan" className="flex items-center gap-1.5 mb-2">
                <svg className="w-4 h-4 text-[#1659b7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span className="text-[13px] font-extrabold text-[#1f1f1f]">
                  Nama Pemesan <span className="text-[#bf1926]">*</span>
                </span>
              </label>
              <GlassInput
                id="input-nama-pemesan"
                size="md"
                material="tinted"
                type="text"
                value={customerName}
                onValueChange={(val) => {
                  setCustomerName(val);
                  if (val.trim()) setNameError(false);
                }}
                aria-invalid={nameError || undefined}
                shake
                clearLabel="Hapus nama"
                start={<User />}
                placeholder="Masukkan nama pemesan (wajib)"
                autoComplete="name"
                className={`w-full border ${
                  nameError
                    ? 'border-[#bf1926] bg-[#fef2f2] text-[#1f1f1f]'
                    : 'border-black/10 bg-[#fafafa] text-[#1f1f1f]'
                }`}
              />
              {nameError && (
                <p className="mt-1.5 text-[11.5px] font-bold text-[#bf1926]">
                  Nama pemesan wajib diisi sebelum menekan tombol Pesan.
                </p>
              )}
            </div>

            {/* Checkout Time Selector Card (Wajib Pilih: Sekarang / Kelipatan 15 Menit) */}
            <div
              id="waktu-checkout-card"
              className={`rounded-[10px] border bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.08)] transition ${
                timeError ? 'border-[#bf1926] ring-2 ring-[#bf1926]/15' : 'border-[#ececec]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-[#1659b7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="text-[13px] font-extrabold text-[#1f1f1f]">
                    Waktu Checkout <span className="text-[#bf1926]">*</span>
                  </span>
                </div>
                <span
                  className={`text-[11px] font-bold ${
                    checkoutTimeMode === 'now' || (checkoutTimeMode === 'scheduled' && selectedTimeSlot)
                      ? 'text-[#1659b7]'
                      : 'text-[#9a9a9a]'
                  }`}
                >
                  {checkoutTimeMode === 'now'
                    ? 'Sekarang'
                    : checkoutTimeMode === 'scheduled' && selectedTimeSlot
                    ? selectedTimeSlot
                    : 'Belum dipilih'}
                </span>
              </div>

              {/* Mode Toggle: Liquid Glass Tabs (both unselected by default until chosen) */}
              <GlassTabs<'now' | 'scheduled'>
                aria-label="Mode Waktu Checkout"
                size="md"
                value={checkoutTimeMode}
                onValueChange={(mode) => {
                  if (mode === 'scheduled') {
                    setNowMs(Date.now());
                  }
                  setCheckoutTimeMode(mode);
                  setTimeError(null);
                }}
                options={[
                  { value: 'now', label: 'Sekarang' },
                  { value: 'scheduled', label: 'Pilih Jam (15 mnt)' }
                ]}
                className="w-full [&>[role=radio]]:flex-1"
              />

              {timeError && (
                <p className="mt-2 text-[11.5px] font-bold text-[#bf1926]">
                  {timeError}
                </p>
              )}

              {/* 15-Minute Slots Grid */}
              {checkoutTimeMode === 'scheduled' && (
                <div className="mt-3 pt-3 border-t border-[#f2f2f2]">
                  <p className="text-[11px] text-[#867e80] mb-2">
                    Pilih jam checkout (minimal 15 menit dari sekarang):
                  </p>
                  <div className="grid grid-cols-4 gap-1.5 max-h-40 overflow-y-auto pr-0.5">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedTimeSlot === slot.value && !slot.isTooClose;
                      return (
                        <button
                          key={slot.value}
                          type="button"
                          disabled={slot.isTooClose}
                          onClick={() => {
                            if (slot.isTooClose) return;
                            setSelectedTimeSlot(slot.value);
                            setTimeError(null);
                          }}
                          className={`py-2 px-1.5 rounded-lg text-center border transition focus:outline-none ${
                            slot.isTooClose
                              ? 'bg-[#f5f5f5] border-[#eeeeee] text-[#bdbdbd] cursor-not-allowed'
                              : isSelected
                              ? 'bg-[#eff5fd] border-[#1659b7] text-[#1659b7] font-extrabold cursor-pointer'
                              : 'bg-white border-[#ececec] text-[#1f1f1f] font-semibold hover:border-[#bcd3f0] cursor-pointer'
                          }`}
                        >
                          <span className={`block text-[12px] leading-none ${slot.isTooClose ? 'line-through' : ''}`}>
                            {slot.label}
                          </span>
                          {slot.isTooClose ? (
                            <span className="block text-[9px] text-[#bdbdbd] mt-0.5 leading-none">
                              Mepet
                            </span>
                          ) : (
                            slot.isTomorrow && (
                              <span className="block text-[9px] text-[#867e80] mt-0.5 leading-none">
                                Besok
                              </span>
                            )
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Rincian Biaya & Fee Card */}
            <div className="rounded-[10px] border border-[#ececec] bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.08)] space-y-2 text-[12.5px]">
              <div className="flex items-center justify-between text-[#555555]">
                <span>Subtotal</span>
                <span className="font-bold text-[#1f1f1f]">{formatRupiah(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-[#047857]">
                <span className="font-bold">
                  Diskon 50%{' '}
                  {isDiscountCapped && (
                    <span className="text-[10.5px] font-semibold text-[#047857]/80">
                      (Maks. {formatRupiah(maxDiscount)})
                    </span>
                  )}
                </span>
                <span className="font-extrabold">−{formatRupiah(discount)}</span>
              </div>
              <div className="flex items-center justify-between text-[#555555]">
                <button
                  type="button"
                  onClick={onOpenFeeInfo}
                  className="inline-flex items-center gap-1 font-bold text-[#1659b7] hover:underline cursor-pointer"
                >
                  <span>Biaya Jasa ({feeLabel})</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
                <span className="font-bold text-[#1f1f1f]">{formatRupiah(fee)}</span>
              </div>

              {/* Desktop Checkout Summary & CTA inside sticky right column */}
              <div className="hidden lg:block pt-3 mt-2 border-t border-dashed border-[#e5e5e5] space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="block text-[12px] font-bold text-[#555555]">Total Bayar</span>
                    {discount - fee > 0 && (
                      <span className="block text-[11px] font-extrabold text-[#047857] mt-0.5">
                        Hemat {formatRupiah(discount - fee)}
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="block text-[19px] font-extrabold text-[#1659b7] leading-none">
                      {formatRupiah(grandTotal)}
                    </span>
                    <span className="block text-[11.5px] font-bold text-[#9b9b9b] line-through mt-1">
                      {formatRupiah(subtotal)}
                    </span>
                  </div>
                </div>
                <GlassButton
                  size="lg"
                  material="tinted"
                  onClick={handleOrder}
                  icon={<ArrowRight />}
                  className="w-full bg-[#1659b7] text-white font-extrabold"
                >
                  Pesan Sekarang
                </GlassButton>
              </div>
            </div>
              </div>
            </div>
          </main>

          {/* Sticky Checkout Footer (Mobile & Tablet only; hidden on lg where right sidebar has CTA) */}
          <div
            className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full sm:max-w-[680px] md:max-w-[920px] bg-white border-t border-[#ececec] px-4 sm:px-6 pt-3 flex items-center justify-between gap-3 z-40 shadow-[0_-4px_14px_rgba(0,0,0,0.05)]"
            style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
          >
            <div className="min-w-0">
              <span className="block text-[11px] font-semibold text-[#867e80] leading-tight">
                Total
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-[17px] font-extrabold text-[#1f1f1f] leading-none">
                  {formatRupiah(grandTotal)}
                </span>
                <span className="text-[12px] font-bold text-[#9b9b9b] line-through leading-none">
                  {formatRupiah(subtotal)}
                </span>
              </div>
              {discount - fee > 0 && (
                <span className="block text-[11px] font-extrabold text-[#047857] mt-1 leading-none">
                  Hemat {formatRupiah(discount - fee)}
                </span>
              )}
            </div>

            <GlassButton
              size="lg"
              material="tinted"
              onClick={handleOrder}
              icon={<ArrowRight />}
              className="bg-[#1659b7] text-white font-extrabold"
            >
              Pesan
            </GlassButton>
          </div>

          {/* Apple Alert Liquid Glass Dialog: Kosongkan Keranjang? */}
          <GlassDialog alert open={showClearDialog} onOpenChange={setShowClearDialog}>
            <GlassDialogContent>
              <GlassDialogTitle>Kosongkan keranjang?</GlassDialogTitle>
              <GlassDialogDescription>
                Semua menu yang sudah kamu pilih akan dihapus dari keranjang.
              </GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose>Batal</GlassDialogClose>
                <GlassDialogClose variant="solid" onClick={handleConfirmClearCart}>
                  Kosongkan
                </GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>

          {/* Liquid Glass Checkout Confirmation Dialog + Slide to Confirm WhatsApp */}
          <GlassDialog open={showConfirmModal} onOpenChange={setShowConfirmModal}>
            <GlassDialogContent>
              <GlassDialogTitle>Konfirmasi Pesanan</GlassDialogTitle>
              <GlassDialogDescription>
                Pastikan outlet pickup, waktu checkout, dan pesanan sudah sesuai sebelum dikirim ke Admin WhatsApp.
              </GlassDialogDescription>

              {/* Scrollable Summary Child (min-h-0 overflow-y-auto, pane itself never scrolls) */}
              <div className="min-h-0 max-h-[42vh] overflow-y-auto space-y-2.5 text-[12.5px] pr-0.5">
                {/* Customer, Outlet & Time Summary */}
                <div className="rounded-2xl bg-white/75 border border-black/[0.06] p-3 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[#6e6e73] shrink-0">Nama Pemesan</span>
                    <span className="font-extrabold text-[#1f1f1f] text-right">
                      {customerName.trim()}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3 border-t border-black/[0.06] pt-2">
                    <span className="text-[#6e6e73] shrink-0">Outlet Pickup</span>
                    <div className="text-right min-w-0">
                      <span className="font-extrabold text-[#1659b7] block">
                        {currentOutlet?.name}
                      </span>
                      {currentOutlet?.address && (
                        <span className="text-[10.5px] text-[#6e6e73] line-clamp-1 block mt-0.5">
                          {currentOutlet.address}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-3 border-t border-black/[0.06] pt-2">
                    <span className="text-[#6e6e73] shrink-0">Waktu Checkout</span>
                    <span className="font-extrabold text-[#1f1f1f] text-right">
                      {checkoutTimeText}
                    </span>
                  </div>
                </div>

                {/* Ordered Items List */}
                <div className="rounded-2xl bg-white/75 border border-black/[0.06] p-3 space-y-1.5">
                  <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#6e6e73]">
                    Daftar Menu ({items.reduce((acc, i) => acc + i.quantity, 0)} item)
                  </p>
                  <div className="divide-y divide-black/[0.05]">
                    {items.map((item) => {
                      const opts = Object.values(item.selectedOptions).map((o) => o.label);
                      const addons = item.selectedAddons.map((a) => a.name);
                      return (
                        <div key={item.cartItemId} className="py-1.5 first:pt-0.5 last:pb-0 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-extrabold text-[#1f1f1f] leading-snug">
                              {item.quantity}x {item.name}
                            </p>
                            {opts.length > 0 && (
                              <p className="text-[11px] text-[#6e6e73] leading-snug">
                                {opts.join(' · ')}
                              </p>
                            )}
                            {addons.length > 0 && (
                              <p className="text-[11px] text-[#c39155] font-semibold">
                                + {addons.join(', ')}
                              </p>
                            )}
                            {item.notes && (
                              <p className="text-[10.5px] text-[#6e6e73] italic">
                                &ldquo;{item.notes}&rdquo;
                              </p>
                            )}
                          </div>
                          <span className="font-bold text-[#1f1f1f] shrink-0">
                            {formatRupiah(item.totalItemPrice)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Final Price Summary */}
                <div className="rounded-2xl bg-white/75 border border-black/[0.06] p-3 space-y-1.5">
                  <div className="flex justify-between text-[#555555]">
                    <span>Subtotal</span>
                    <span className="font-bold text-[#1f1f1f]">{formatRupiah(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#047857]">
                    <span className="font-bold">Diskon 50%</span>
                    <span className="font-extrabold">−{formatRupiah(discount)}</span>
                  </div>
                  <div className="flex justify-between text-[#555555]">
                    <span>Biaya Jasa ({feeLabel})</span>
                    <span className="font-bold text-[#1f1f1f]">{formatRupiah(fee)}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 mt-1 border-t border-dashed border-black/[0.1]">
                    <span className="text-[13px] font-extrabold text-[#1f1f1f]">Total Bayar</span>
                    <span className="text-[16px] font-extrabold text-[#1659b7]">
                      {formatRupiah(grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Native <a href="https://wa.me/..."> wrapped in Liquid Glass Button — 100% immune to mobile pop-up blockers */}
              <GlassButton
                asChild
                size="lg"
                material="tinted"
                icon={<ArrowRight />}
                className="w-full bg-[#1659b7] text-white font-extrabold"
              >
                <a
                  href={generateWhatsAppOrderUrl()}
                  onClick={(e) => {
                    if (!validateBeforeCheckout()) {
                      e.preventDefault();
                      setShowConfirmModal(false);
                      return;
                    }
                    const waUrl = generateWhatsAppOrderUrl();
                    saveOrderToHistory({
                      id: generateOrderId(),
                      customerName: customerName.trim(),
                      outletName: currentOutlet?.name || 'Outlet Pilihan',
                      checkoutTime: checkoutTimeText || 'Sekarang',
                      items: items.map((i) => ({ ...i })),
                      subtotal,
                      discount,
                      fee,
                      grandTotal,
                      waUrl,
                      createdAt: Date.now()
                    });
                    toast.success('Membuka WhatsApp...', {
                      description: `${currentOutlet?.name || 'Outlet'} · ${formatRupiah(grandTotal)}`
                    });
                    setTimeout(() => setShowConfirmModal(false), 300);
                  }}
                >
                  Kirim Pesanan ke WA
                </a>
              </GlassButton>

              <GlassDialogFooter>
                <GlassDialogClose>Cek Lagi</GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
        </>
      )}
    </div>
  );
};
