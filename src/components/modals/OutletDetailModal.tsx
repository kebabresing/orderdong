import React, { useState, useEffect } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { toast } from '@/components/liquid-glass/glass-toast';
import { Outlet } from '../../types';
import { copyToClipboard } from '../../utils/formatters';

interface OutletDetailModalProps {
  outlet: Outlet | null;
  userLat?: number | null;
  userLng?: number | null;
  isOpen: boolean;
  onClose: () => void;
  onSelect: (outlet: Outlet) => void;
}

export const OutletDetailModal: React.FC<OutletDetailModalProps> = ({
  outlet,
  userLat,
  userLng,
  isOpen,
  onClose,
  onSelect
}) => {
  const [copied, setCopied] = useState(false);
  const [detailData, setDetailData] = useState<any>(null);

  useEffect(() => {
    const isLocalDev =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    if (!isLocalDev) {
      setDetailData(null);
      return;
    }
    if (isOpen && outlet) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 7000);

      const params = new URLSearchParams();
      if (userLat && userLng) {
        params.set('lat', userLat.toString());
        params.set('lng', userLng.toString());
      }

      fetch(`/api/outlet-detail/${encodeURIComponent(outlet.id)}?${params.toString()}`, {
        signal: controller.signal
      })
        .then((res) => {
          const ct = res.headers.get('content-type') || '';
          return res.ok && ct.includes('application/json') ? res.json() : null;
        })
        .then((data) => {
          if (data && data.success && data.outlet) {
            setDetailData(data.outlet);
          } else {
            setDetailData(null);
          }
        })
        .catch(() => {
          setDetailData(null);
        })
        .finally(() => {
          clearTimeout(timeoutId);
        });

      return () => {
        clearTimeout(timeoutId);
        controller.abort();
      };
    }
  }, [isOpen, outlet, userLat, userLng]);

  if (!isOpen || !outlet) return null;

  const currentOutletData = detailData || outlet;

  const handleCopy = async () => {
    const success = await copyToClipboard(currentOutletData.address || outlet.address);
    if (success) {
      setCopied(true);
      toast.success('Alamat outlet tersalin!', {
        description: currentOutletData.name || outlet.name
      });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const hoursText =
    currentOutletData.open_time && currentOutletData.close_time
      ? `${currentOutletData.open_time} - ${currentOutletData.close_time} WIB`
      : currentOutletData.hours || outlet.hours || '07:00 - 23:00 WIB';

  const daysOfWeek = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].map(
    (name) => ({ name, hours: hoursText })
  );

  const todayDayName = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][
    new Date().getDay()
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/30 backdrop-blur-[5px] transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Liquid Glass Modal Card */}
      <div className="relative w-full max-w-[440px] rounded-t-[28px] sm:rounded-[28px] ios-glass-modal overflow-hidden flex flex-col z-10 max-h-[88vh] animate-orderdong-pop">
        {/* Mobile Handle */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-10 h-1.5 bg-black/15 rounded-full" />
        </div>

        {/* Header */}
        <div className="px-5 py-3.5 border-b border-black/[0.06] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full ios-glass-pill text-[#1659b7] flex items-center justify-center shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.1"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-[15px] text-[#1d1d1f] truncate">Detail Outlet</h3>
              <p className="text-[11px] font-semibold text-[#6e6e73] tracking-wide">
                {currentOutletData.code || outlet.code || `ORDERDONG-${outlet.id}`}
              </p>
            </div>
          </div>

          <GlassButton
            size="sm"
            material="tinted"
            onClick={onClose}
            aria-label="Tutup"
            className="w-8 !px-0 border border-black/10 bg-white text-[#555555]"
          >
            <X />
          </GlassButton>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 flex-1 text-left text-sm">
          {/* Main Info Card */}
          <div className="ios-glass-inner-card p-4 rounded-2xl flex items-start gap-3.5">
            <div className="w-16 h-16 rounded-xl bg-white/80 border border-white shrink-0 overflow-hidden flex items-center justify-center p-1.5 shadow-xs">
              <img
                src={currentOutletData.image_url || '/favicon.png'}
                alt={outlet.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap mb-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full bg-[#ecfdf5] text-[#059669]">
                  {currentOutletData.status_label || 'OPEN NOW'}
                </span>
                {(currentOutletData.distance_text || outlet.distance) && (
                  <span className="text-[10px] font-extrabold text-[#bf1926] bg-[#fef2f2] px-2 py-0.5 rounded-full">
                    {currentOutletData.distance_text || outlet.distance}
                  </span>
                )}
                {(currentOutletData.is_drive_thru || outlet.is_drive_thru) && (
                  <span className="text-[10px] font-extrabold text-[#c39155] bg-[#fdf8f2] px-2 py-0.5 rounded-full">
                    Drive Thru
                  </span>
                )}
              </div>
              <h4 className="font-extrabold text-[#1659b7] text-[14.5px] leading-snug">
                {currentOutletData.name || outlet.name}
              </h4>
              <p className="text-[11.5px] text-[#6e6e73] font-semibold mt-1">
                {hoursText}
              </p>
            </div>
          </div>

          {/* Address Card */}
          <div className="ios-glass-inner-card p-4 rounded-2xl space-y-3">
            <div>
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#8e8e93] mb-1">
                Alamat Lengkap
              </p>
              <p className="text-[12px] text-[#1d1d1f] leading-relaxed select-all">
                {currentOutletData.address || outlet.address}
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-black/[0.05]">
              <GlassButton
                size="md"
                material="tinted"
                onClick={handleCopy}
                icon={copied ? <Check /> : <Copy />}
                iconPosition="start"
                className="flex-1 border border-[#bcd3f0] bg-[#eff5fd] text-[12px] font-extrabold text-[#1659b7]"
              >
                {copied ? 'Tersalin' : 'Salin Alamat'}
              </GlassButton>

              <GlassButton
                asChild
                size="md"
                material="tinted"
                icon={<ExternalLink />}
                className="flex-1 border border-black/10 bg-white text-[12px] font-extrabold text-[#1d1d1f]"
              >
                <a
                  href={(() => {
                    const candidate = currentOutletData.maps_url || outlet.maps_url || '';
                    return typeof candidate === 'string' && candidate.startsWith('https://')
                      ? candidate
                      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(outlet.name)}`;
                  })()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka Maps
                </a>
              </GlassButton>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="ios-glass-inner-card p-4 rounded-2xl">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#8e8e93]">
                Jam Operasional
              </p>
              <span className="text-[10px] text-[#8e8e93] font-semibold">Waktu setempat</span>
            </div>
            <div className="divide-y divide-black/[0.05] text-[12px]">
              {daysOfWeek.map((day) => {
                const isToday = day.name === todayDayName;
                return (
                  <div
                    key={day.name}
                    className={`flex items-center justify-between py-1.5 ${
                      isToday ? 'font-extrabold text-[#1659b7]' : 'text-[#555555]'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      {day.name}
                      {isToday && (
                        <span className="text-[9.5px] bg-[#eff5fd] text-[#1659b7] font-extrabold px-2 py-0.5 rounded-full">
                          Hari ini
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-[11px]">{day.hours}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="p-4 border-t border-black/[0.06]">
          <GlassButton
            size="lg"
            material="tinted"
            onClick={() => {
              onSelect(currentOutletData || outlet);
              onClose();
            }}
            className="w-full bg-[#1659b7] text-white font-extrabold"
          >
            Pilih Outlet Ini
          </GlassButton>
        </div>
      </div>
    </div>
  );
};
