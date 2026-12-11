import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, LocateFixed, RotateCcw, Search } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { GlassTabs } from '@/components/liquid-glass/glass-tabs';
import { Outlet } from '../types';
import { OUTLETS_DATA } from '../data/outlets';
import { useLocation } from '../hooks/useLocation';
import { calculateDistanceKm, formatDistance } from '../utils/geo';
import { OutletDetailModal } from '../components/modals/OutletDetailModal';
import { LocationSuccessModal } from '../components/modals/LocationSuccessModal';

interface PilihOutletPageProps {
  currentOutlet: Outlet | null;
  onSelectOutlet: (outlet: Outlet) => void;
  onBackToHome: () => void;
}

const POPULAR_CITIES = [
  { name: 'Jaksel', fullName: 'Jakarta Selatan', lat: -6.2615, lng: 106.8106 },
  { name: 'Jakpus', fullName: 'Jakarta Pusat', lat: -6.1754, lng: 106.8272 },
  { name: 'Jakbar', fullName: 'Jakarta Barat', lat: -6.1674, lng: 106.7637 },
  { name: 'Jakut', fullName: 'Jakarta Utara', lat: -6.1384, lng: 106.8640 },
  { name: 'Jaktim', fullName: 'Jakarta Timur', lat: -6.2250, lng: 106.9004 },
  { name: 'Tangerang', fullName: 'Kota Tangerang', lat: -6.1783, lng: 106.6319 },
  { name: 'Tangsel / BSD', fullName: 'Tangerang Selatan', lat: -6.3016, lng: 106.6528 },
  { name: 'Bekasi', fullName: 'Bekasi', lat: -6.2383, lng: 106.9756 },
  { name: 'Depok', fullName: 'Depok', lat: -6.4025, lng: 106.7942 },
  { name: 'Bogor', fullName: 'Bogor', lat: -6.5971, lng: 106.8060 },
  { name: 'Bandung', fullName: 'Bandung', lat: -6.9175, lng: 107.6191 },
  { name: 'Surabaya', fullName: 'Surabaya', lat: -7.2575, lng: 112.7521 },
  { name: 'Semarang', fullName: 'Semarang', lat: -6.9667, lng: 110.4167 },
  { name: 'Yogyakarta', fullName: 'Yogyakarta', lat: -7.7956, lng: 110.3695 },
  { name: 'Medan', fullName: 'Medan', lat: 3.5952, lng: 98.6722 },
  { name: 'Bali', fullName: 'Denpasar / Bali', lat: -8.6705, lng: 115.2126 },
  { name: 'Makassar', fullName: 'Makassar', lat: -5.1477, lng: 119.4327 }
];

export const PilihOutletPage: React.FC<PilihOutletPageProps> = ({
  currentOutlet,
  onSelectOutlet,
  onBackToHome
}) => {
  const { location, requestLocation, clearLocation, setManualCoordinates } = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCityName, setSelectedCityName] = useState<string | null>(null);
  const [showTroubleshootGuide, setShowTroubleshootGuide] = useState(false);
  const [activeTab, setActiveTab] = useState<'ios' | 'android'>(() =>
    location.deviceOs === 'ios' ? 'ios' : 'android'
  );

  const [detailModalOutlet, setDetailModalOutlet] = useState<Outlet | null>(null);
  const [selectedSuccessOutlet, setSelectedSuccessOutlet] = useState<Outlet | null>(null);
  const [liveOutlets, setLiveOutlets] = useState<Outlet[] | null>(null);
  const [isLoadingLive, setIsLoadingLive] = useState(false);

  useEffect(() => {
    if (location.deviceOs === 'ios') setActiveTab('ios');
    else if (location.deviceOs === 'android') setActiveTab('android');
  }, [location.deviceOs]);

  // Fetch real-time outlets when GPS coordinates or search query changes
  useEffect(() => {
    let active = true;
    let controller: AbortController | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    async function loadLiveOutlets() {
      if ((location.lat && location.lng) || searchQuery.trim().length > 1) {
        setIsLoadingLive(true);
        controller = new AbortController();
        timeoutId = setTimeout(() => controller?.abort(), 8000);
        try {
          const params = new URLSearchParams();
          if (location.lat && location.lng) {
            params.set('lat', location.lat.toString());
            params.set('lng', location.lng.toString());
          }
          if (searchQuery.trim()) {
            params.set('q', searchQuery.trim());
          }

          const res = await fetch(`/api/outlets?${params.toString()}`, {
            signal: controller.signal
          });
          const contentType = res.headers.get('content-type') || '';
          if (res.ok && contentType.includes('application/json')) {
            const data = await res.json();
            if (active && data.success && Array.isArray(data.outlets) && data.outlets.length > 0) {
              setLiveOutlets(data.outlets);
              setIsLoadingLive(false);
              return;
            }
          }
        } catch (err: any) {
          if (err?.name !== 'AbortError') {
            console.warn('[PilihOutlet] Live fetch fallback to local data:', err);
          }
        } finally {
          if (timeoutId) clearTimeout(timeoutId);
        }
        if (active) {
          setIsLoadingLive(false);
        }
      } else {
        setLiveOutlets(null);
      }
    }

    const debounceTimer = setTimeout(() => {
      loadLiveOutlets();
    }, 250);

    return () => {
      active = false;
      clearTimeout(debounceTimer);
      if (timeoutId) clearTimeout(timeoutId);
      controller?.abort();
    };
  }, [location.lat, location.lng, searchQuery]);

  // Display list (live GPS-sorted or offline Haversine with 727 real coordinates)
  const displayOutlets = useMemo(() => {
    if (liveOutlets && liveOutlets.length > 0) {
      return liveOutlets;
    }

    let list = [...OUTLETS_DATA];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (o) =>
          o.name.toLowerCase().includes(q) ||
          o.address.toLowerCase().includes(q) ||
          (o.city_hint && o.city_hint.toLowerCase().includes(q))
      );
    }

    if (location.lat && location.lng) {
      const userLat = location.lat;
      const userLng = location.lng;

      const withDist = list.map((o) => {
        if (o.lat_hint && o.lng_hint) {
          const distKm = calculateDistanceKm(userLat, userLng, o.lat_hint, o.lng_hint);
          return {
            ...o,
            calculatedDistKm: distKm,
            distance: formatDistance(distKm)
          };
        }
        return {
          ...o,
          calculatedDistKm: 999999
        };
      });

      withDist.sort((a, b) => (a.calculatedDistKm || 0) - (b.calculatedDistKm || 0));
      return withDist.slice(0, 40);
    }

    return list.slice(0, 40);
  }, [liveOutlets, searchQuery, location.lat, location.lng]);

  const handleSelectOutlet = (outlet: Outlet) => {
    setSelectedSuccessOutlet(outlet);
  };

  const handleSuccessRedirectFinish = () => {
    if (selectedSuccessOutlet) {
      onSelectOutlet(selectedSuccessOutlet);
      setSelectedSuccessOutlet(null);
      onBackToHome();
    }
  };

  const handleSelectCityPreset = (city: typeof POPULAR_CITIES[0]) => {
    setSelectedCityName(city.name);
    setManualCoordinates(city.lat, city.lng, city.fullName);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Sticky Top Header (40px Liquid Glass Back Button) */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#ececec] px-4 h-14 flex items-center justify-between">
        <GlassButton
          size="md"
          material="tinted"
          onClick={onBackToHome}
          aria-label="Kembali"
          className="w-10 !px-0 border border-black/10 bg-white text-[#1f1f1f]"
        >
          <ArrowLeft />
        </GlassButton>
        <h1 className="text-[16px] font-extrabold text-[#1f1f1f]">Pilih Outlet</h1>
        <div className="w-10" />
      </header>

      {/* Search + Geolocation Controls */}
      <div className="px-4 pt-4 pb-3 border-b border-[#f0f0f0] bg-white space-y-3">
        {/* Pill Search Bar with Right Liquid Glass Royal Blue Search Button */}
        <div className="relative flex items-center">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama atau alamat outlet"
            className="w-full h-11 pl-4 pr-12 rounded-full bg-[#f3f3f3] border border-[#e8e8e8] text-[13px] font-semibold text-[#1f1f1f] placeholder-[#9a9a9a] focus:outline-none focus:border-[#1659b7] focus:bg-white transition"
          />
          <GlassButton
            size="sm"
            material="tinted"
            aria-label="Cari outlet"
            className="!absolute right-1.5 w-8 !px-0 bg-[#1659b7] text-white"
          >
            <Search />
          </GlassButton>
        </div>

        {/* Liquid Glass Pill: Gunakan lokasi saya */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <GlassButton
            size="md"
            material="tinted"
            disabled={location.status === 'requesting'}
            onClick={() => {
              setSelectedCityName(null);
              requestLocation(true);
            }}
            icon={
              <LocateFixed
                className={location.status === 'requesting' ? 'animate-spin' : ''}
              />
            }
            iconPosition="start"
            className="border border-[#bcd3f0] bg-[#eff5fd] text-[12.5px] font-extrabold text-[#1659b7]"
          >
            {location.status === 'requesting'
              ? 'Mendeteksi lokasi...'
              : location.status === 'granted' && !selectedCityName
              ? 'Perbarui lokasi saya'
              : 'Gunakan lokasi saya'}
          </GlassButton>

          {location.status === 'granted' && (
            <div className="flex items-center gap-2 text-[11px] font-bold text-[#1659b7]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {selectedCityName ? selectedCityName : 'GPS Aktif'}
              </span>
              <GlassButton
                size="sm"
                material="tinted"
                onClick={() => {
                  setSelectedCityName(null);
                  clearLocation();
                }}
                icon={<RotateCcw />}
                iconPosition="start"
                className="border border-black/10 bg-white text-[11.5px] text-[#555555]"
              >
                Reset
              </GlassButton>
            </div>
          )}
        </div>

        {/* Insecure Context or Permission Warning */}
        {(location.status === 'insecure_context' ||
          location.status === 'denied' ||
          location.status === 'timeout' ||
          location.status === 'unavailable') && (
          <div className="rounded-lg bg-[#fff9e6] border border-[#f2e2b6] p-3 text-[11px] text-[#784b08] space-y-1.5">
            <p className="font-bold">
              {location.status === 'insecure_context'
                ? '⚠️ GPS HP memerlukan koneksi HTTPS'
                : 'Izin lokasi belum aktif'}
            </p>
            <p className="leading-relaxed">
              {location.errorMessage ||
                'Aktifkan izin lokasi di browser atau pilih kota terdekat di bawah.'}
            </p>
            {location.status !== 'insecure_context' && (
              <button
                type="button"
                onClick={() => setShowTroubleshootGuide((v) => !v)}
                className="font-extrabold text-[#1659b7] underline cursor-pointer"
              >
                {showTroubleshootGuide ? 'Tutup panduan' : 'Cara aktifkan GPS di iOS / Android'}
              </button>
            )}

            {showTroubleshootGuide && (
              <div className="mt-2 bg-white rounded-lg border border-[#ececec] p-2.5 text-[#1f1f1f]">
                <div className="mb-2.5">
                  <GlassTabs
                    aria-label="Panduan Sistem Operasi"
                    size="sm"
                    value={activeTab}
                    onValueChange={setActiveTab}
                    options={[
                      { value: 'ios', label: 'iPhone (Safari)' },
                      { value: 'android', label: 'Android (Chrome)' }
                    ]}
                  />
                </div>
                {activeTab === 'ios' ? (
                  <ol className="list-decimal pl-4 space-y-1 text-[11px] text-[#555]">
                    <li>Pengaturan iPhone &gt; Privasi &amp; Keamanan &gt; Layanan Lokasi (ON).</li>
                    <li>Di Safari, ketuk <strong>aA</strong> &gt; Pengaturan Situs Web &gt; Lokasi &gt; Izinkan.</li>
                  </ol>
                ) : (
                  <ol className="list-decimal pl-4 space-y-1 text-[11px] text-[#555]">
                    <li>Aktifkan toggle Lokasi/GPS di panel atas HP.</li>
                    <li>Di Chrome, ketuk ikon kiri URL &gt; Izin &gt; Lokasi &gt; Izinkan.</li>
                  </ol>
                )}
              </div>
            )}
          </div>
        )}

        {/* Quick City Chips */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {POPULAR_CITIES.map((city) => {
            const isActive = selectedCityName === city.name;
            return (
              <button
                key={city.name}
                type="button"
                onClick={() => handleSelectCityPreset(city)}
                className={`text-[11px] px-3 py-1 rounded-full whitespace-nowrap font-bold transition cursor-pointer ${
                  isActive
                    ? 'bg-[#1659b7] text-white'
                    : 'bg-[#f6f6f6] text-[#555555] border border-[#e8e8e8] hover:border-[#bcd3f0] hover:text-[#1659b7]'
                }`}
              >
                {city.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Loading Indicator */}
      {isLoadingLive && (
        <div className="px-4 py-2.5 flex items-center justify-center gap-2 text-[12px] font-bold text-[#1659b7] bg-[#eff5fd]/60">
          <span className="w-3.5 h-3.5 border-2 border-[#1659b7] border-t-transparent rounded-full animate-spin" />
          <span>Mencari outlet terdekat...</span>
        </div>
      )}

      {/* Outlet Cards List (Flappyyu Elevated White Cards with Crimson Distance + Blue OPEN NOW) */}
      <main className="p-4 space-y-4 flex-1 bg-white pb-12">
        {displayOutlets.length === 0 ? (
          <div className="text-center py-14">
            <p className="font-extrabold text-[15px] text-[#1f1f1f]">Outlet tidak ditemukan</p>
            <p className="text-[12px] text-[#867e80] mt-1">Coba gunakan kata kunci pencarian lain.</p>
          </div>
        ) : (
          displayOutlets.map((outlet) => {
            const isSelected = currentOutlet?.id === outlet.id;
            return (
              <div
                key={`${outlet.id}-${outlet.name}`}
                onClick={() => handleSelectOutlet(outlet)}
                className={`rounded-[10px] border p-4 shadow-[0_4px_16px_rgba(15,23,42,0.10)] transition cursor-pointer ${
                  isSelected
                    ? 'bg-[#f4f9ff] border-[#1659b7]'
                    : 'bg-white border-[#ececec] hover:bg-[#f8fbff] hover:border-[#b9d7ff]'
                }`}
              >
                <div className="flex gap-3.5 items-start">
                  {/* Left Square Store Thumbnail */}
                  <div className="w-[74px] h-[74px] rounded-lg bg-[#f6f6f6] border border-[#ececec] shrink-0 overflow-hidden flex items-center justify-center">
                    <img
                      src="https://jasdorkopi.id/images/outlet-default.png"
                      alt={outlet.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  {/* Right Details */}
                  <div className="flex-1 min-w-0">
                    {/* Top Badge Row: Crimson Distance + Blue OPEN NOW Pill */}
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      {outlet.distance && (
                        <span className="text-[11px] font-extrabold text-[#bf1926] uppercase tracking-tight">
                          {outlet.distance}
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-extrabold leading-none px-2 py-1 rounded uppercase ${
                          outlet.is_open
                            ? 'text-[#1659b7] bg-white ring-1 ring-[#cfe3ff]'
                            : 'text-[#bf1926] bg-[#fef2f2] ring-1 ring-[#fecaca]'
                        }`}
                      >
                        {outlet.is_open ? 'OPEN NOW' : 'CLOSED'}
                      </span>
                      {outlet.is_drive_thru && (
                        <span className="text-[10px] font-extrabold text-[#c39155] bg-[#fdf8f2] px-1.5 py-0.5 rounded">
                          DRIVE THRU
                        </span>
                      )}
                    </div>

                    {/* Outlet Name (Bold Royal Blue) */}
                    <h2 className="text-[15px] font-extrabold text-[#1659b7] leading-snug">
                      {outlet.name}
                    </h2>

                    {/* 3-line Muted Address */}
                    <p className="text-[12px] text-[#867e80] line-clamp-3 leading-snug mt-1">
                      {outlet.address}
                    </p>

                    {/* Subtle Footer Links */}
                    <div className="mt-2.5 pt-2 border-t border-[#f2f2f2] flex items-center justify-between text-[11px]">
                      <span className="text-[#9b9b9b] font-semibold">
                        {outlet.hours || '07:00 - 23:00 WIB'}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDetailModalOutlet(outlet);
                          }}
                          className="font-bold text-[#1659b7] hover:underline cursor-pointer"
                        >
                          Detail
                        </button>
                        {outlet.maps_url && (
                          <a
                            href={outlet.maps_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="font-bold text-[#867e80] hover:text-[#1659b7]"
                          >
                            Maps ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </main>

      {/* Outlet Detail Modal */}
      {detailModalOutlet && (
        <OutletDetailModal
          isOpen={Boolean(detailModalOutlet)}
          outlet={detailModalOutlet}
          userLat={location.lat}
          userLng={location.lng}
          onClose={() => setDetailModalOutlet(null)}
          onSelect={(outlet: Outlet) => {
            setDetailModalOutlet(null);
            handleSelectOutlet(outlet);
          }}
        />
      )}

      {/* Location Success Modal */}
      {selectedSuccessOutlet && (
        <LocationSuccessModal
          isOpen={Boolean(selectedSuccessOutlet)}
          outlet={selectedSuccessOutlet}
          onFinishRedirect={handleSuccessRedirectFinish}
        />
      )}
    </div>
  );
};
