import React, { useEffect, useState } from 'react';
import { Outlet } from '../../types';

interface LocationSuccessModalProps {
  outlet: Outlet | null;
  isOpen: boolean;
  onFinishRedirect: () => void;
}

export const LocationSuccessModal: React.FC<LocationSuccessModalProps> = ({
  outlet,
  isOpen,
  onFinishRedirect
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isOpen && outlet) {
      setProgress(0);
      const startTime = Date.now();
      const duration = 1150;

      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const currentProgress = Math.min(100, (elapsed / duration) * 100);
        setProgress(currentProgress);

        if (elapsed >= duration) {
          clearInterval(interval);
          setTimeout(() => {
            onFinishRedirect();
          }, 120);
        }
      }, 24);

      return () => clearInterval(interval);
    }
  }, [isOpen, outlet, onFinishRedirect]);

  if (!isOpen || !outlet) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
      {/* Frosted Ambient Backdrop */}
      <div className="fixed inset-0 bg-slate-900/28 backdrop-blur-[6px] transition-opacity duration-300" />

      {/* Orderdong Liquid Glass Card */}
      <div className="relative z-10 w-full max-w-[356px] rounded-[30px] ios-glass-modal p-6 text-center overflow-hidden animate-orderdong-pop">
        {/* Soft Ambient Light Refraction Orbs inside Glass */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 w-48 h-32 rounded-full bg-gradient-to-b from-[#38bdf8]/25 to-[#1659b7]/10 blur-2xl"
        />

        {/* Animated Orderdong Liquid Glass Icon Squircle */}
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center mb-4 mt-1">
          {/* Concentric Liquid Glass Ripples */}
          <span className="absolute inset-0 rounded-[24px] border border-[#1659b7]/30 bg-[#1659b7]/10 animate-orderdong-ripple" />
          <span className="absolute inset-0 rounded-[24px] border border-[#38bdf8]/30 bg-[#38bdf8]/10 animate-orderdong-ripple-delayed" />

          {/* Main Blue Liquid Glass Squircle */}
          <div className="relative z-10 w-16 h-16 rounded-[22px] ios-glass-blue flex items-center justify-center text-white animate-orderdong-pin">
            <svg className="w-7 h-7 drop-shadow-xs" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>

            {/* Mini Checkmark Glass Badge */}
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white text-[#059669] shadow-[0_3px_10px_rgba(0,0,0,0.14)] border border-white flex items-center justify-center">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </span>
          </div>
        </div>

        {/* Orderdong Signature Capsule Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full ios-glass-pill text-[10px] font-extrabold uppercase tracking-[0.06em] text-[#1659b7]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1659b7] animate-pulse" />
          <span>Orderdong · Outlet Aktif</span>
        </div>

        <h3 className="font-extrabold text-[18px] text-[#1d1d1f] tracking-[-0.02em] mt-2.5">
          Siap Order di Sini!
        </h3>

        {/* Inner Frosted Glass Selected Outlet Card */}
        <div className="ios-glass-inner-card rounded-2xl p-3.5 text-left my-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-extrabold text-[13.5px] text-[#1659b7] truncate">
              {outlet.name}
            </span>
            {outlet.distance && (
              <span className="text-[10.5px] font-extrabold text-[#1659b7] bg-[#eff5fd]/90 px-2.5 py-0.5 rounded-full shrink-0 border border-[#bcd3f0]/80">
                {outlet.distance}
              </span>
            )}
          </div>
          <p className="text-[11.5px] text-[#6e6e73] line-clamp-2 leading-relaxed mt-1">
            {outlet.address}
          </p>
        </div>

        {/* Luminous Liquid Glass Progress Bar */}
        <div className="pt-0.5">
          <div className="w-full h-1.5 rounded-full ios-glass-track overflow-hidden mb-2">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1659b7] via-[#2575e8] to-[#38bdf8] transition-all duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11px] text-[#6e6e73] font-semibold tracking-[-0.01em]">
            Menyiapkan menu outlet...
          </p>
        </div>
      </div>
    </div>
  );
};
