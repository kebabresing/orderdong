import React from 'react';
import { MapPin, Menu } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { Outlet } from '../../types';

interface NavbarProps {
  onOpenMenu: () => void;
  selectedOutlet?: Outlet | null;
  onSwitchOutlet?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenMenu,
  selectedOutlet,
  onSwitchOutlet
}) => {
  return (
    <header className="sticky top-0 z-40 shop-header bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#EADFC8]/60 transition-colors">
      <div className="shop-shell mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = '#home'; }} className="flex items-center gap-2.5 min-w-0">
            <img
              src="/logo.svg"
              alt="Orderdong"
              className="w-9 h-9 rounded-[10px] object-contain shrink-0 shadow-xs"
            />
            <span className="font-extrabold text-[19px] tracking-[-0.02em] text-[#1659b7] leading-none">
              orderdong
            </span>
          </a>

          <div className="flex items-center gap-2 shrink-0">
            {selectedOutlet && (
              <GlassButton
                size="md"
                material="tinted"
                onClick={onSwitchOutlet}
                icon={<MapPin />}
                iconPosition="start"
                className="hidden sm:inline-flex max-w-[210px] border border-black/10 bg-white text-[#1d1d1f]"
                title="Ganti Outlet"
              >
                <span className="truncate font-semibold">{selectedOutlet.name}</span>
              </GlassButton>
            )}

            <GlassButton
              size="md"
              material="tinted"
              aria-label="Buka Menu Utama"
              title="Menu Utama"
              onClick={onOpenMenu}
              className="w-10 !px-0 border border-black/10 bg-white text-[#1d1d1f]"
            >
              <Menu />
            </GlassButton>
          </div>
        </div>
      </div>
    </header>
  );
};

