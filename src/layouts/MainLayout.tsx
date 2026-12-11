import React, { useState, useEffect, lazy, Suspense } from 'react';
import { ArrowLeft } from 'lucide-react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { NavTab } from '../components/common/BottomNav';
import { HomePage } from '../pages/HomePage';
import { CartItem, Outlet } from '../types';
import { formatRupiah } from '../utils/formatters';
import { useOutlet } from '../hooks/useOutlet';
import { useCart, getItemDiscountedTotal } from '../hooks/useCart';

// Lazy-loaded pages (keeps 727-outlet dataset & secondary screens out of initial bundle)
const PilihOutletPage = lazy(() =>
  import('../pages/PilihOutletPage').then((m) => ({ default: m.PilihOutletPage }))
);
const KategoriPage = lazy(() =>
  import('../pages/KategoriPage').then((m) => ({ default: m.KategoriPage }))
);
const KeranjangPage = lazy(() =>
  import('../pages/KeranjangPage').then((m) => ({ default: m.KeranjangPage }))
);
const LoyaltyPage = lazy(() =>
  import('../pages/LoyaltyPage').then((m) => ({ default: m.LoyaltyPage }))
);
const OrderPage = lazy(() =>
  import('../pages/OrderPage').then((m) => ({ default: m.OrderPage }))
);

// Lazy-loaded modals (only downloaded when opened)
const MenuModal = lazy(() =>
  import('../components/modals/MenuModal').then((m) => ({ default: m.MenuModal }))
);
const ContactModal = lazy(() =>
  import('../components/modals/ContactModal').then((m) => ({ default: m.ContactModal }))
);
const BestSellerModal = lazy(() =>
  import('../components/modals/BestSellerModal').then((m) => ({ default: m.BestSellerModal }))
);
const FaqModal = lazy(() =>
  import('../components/modals/FaqModal').then((m) => ({ default: m.FaqModal }))
);
const AboutModal = lazy(() =>
  import('../components/modals/AboutModal').then((m) => ({ default: m.AboutModal }))
);
const WifiModal = lazy(() =>
  import('../components/modals/WifiModal').then((m) => ({ default: m.WifiModal }))
);
const FeeModal = lazy(() =>
  import('../components/modals/FeeModal').then((m) => ({ default: m.FeeModal }))
);

const PageLoader = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-2.5 text-[#867e80]">
    <span className="w-6 h-6 border-2 border-[#1659b7] border-t-transparent rounded-full animate-spin" />
    <span className="text-[12px] font-bold">Memuat halaman...</span>
  </div>
);

export const MainLayout: React.FC = () => {
  const { selectedOutlet, selectOutlet } = useOutlet();
  const {
    items,
    totalItems,
    subtotal,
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
  } = useCart();

  // Keep cart item prices in sync when switching between Regular & Rest Area outlets
  useEffect(() => {
    syncCartForOutlet(selectedOutlet);
  }, [selectedOutlet, syncCartForOutlet]);

  const [activeTab, setActiveTab] = useState<NavTab | 'loyalty'>('home');

  // Modals state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isBestSellersOpen, setIsBestSellersOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isWifiOpen, setIsWifiOpen] = useState(false);
  const [isFeeOpen, setIsFeeOpen] = useState(false);

  // Listen to hash changes for browser back/forward or deep links
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'pilih-outlet' || hash === 'lokasi') {
        setActiveTab('lokasi');
      } else if (hash === 'kategori') {
        setActiveTab('kategori');
      } else if (hash === 'keranjang') {
        setActiveTab('keranjang');
      } else if (hash === 'order') {
        setActiveTab('order');
      } else if (hash === 'loyalty') {
        setActiveTab('loyalty');
      } else {
        setActiveTab('home');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleAddToCartWithToast = (item: CartItem) => {
    addToCart(item);
    toast.success(`${item.name} masuk keranjang`, {
      description: `${item.quantity}x · ${formatRupiah(getItemDiscountedTotal(item))}`
    });
  };

  const handleSelectOutletWithToast = (outlet: Outlet) => {
    selectOutlet(outlet);
    toast.info('Outlet aktif diubah', {
      description: outlet.name
    });
  };

  const handleSelectTab = (tab: NavTab | 'loyalty') => {
    setActiveTab(tab);
    window.location.hash = tab === 'home' ? '' : `#${tab}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6] text-[#1f1f1f] font-sans selection:bg-[#1659b7]/15 selection:text-[#1659b7]">
      {/* Centered Mobile-First App Column */}
      <div className="app-column flex flex-col">
        {activeTab === 'home' && (
          <HomePage
            currentOutlet={selectedOutlet}
            cartItems={items}
            totalItems={totalItems}
            subtotal={subtotal}
            grandTotal={grandTotal}
            onSwitchOutlet={() => handleSelectTab('lokasi')}
            onOpenMenu={() => setIsMenuOpen(true)}
            onOpenCart={() => handleSelectTab('keranjang')}
            onOpenOrder={() => handleSelectTab('order')}
            onAddToCart={handleAddToCartWithToast}
            onOpenBestSellers={() => setIsBestSellersOpen(true)}
            onOpenFaq={() => setIsFaqOpen(true)}
            onOpenAbout={() => setIsAboutOpen(true)}
            onOpenWifi={() => setIsWifiOpen(true)}
            onOpenFee={() => setIsFeeOpen(true)}
            onOpenContact={() => setIsContactOpen(true)}
          />
        )}

        <Suspense fallback={<PageLoader />}>
          {activeTab === 'lokasi' && (
            <PilihOutletPage
              currentOutlet={selectedOutlet}
              onSelectOutlet={handleSelectOutletWithToast}
              onBackToHome={() => handleSelectTab('home')}
            />
          )}

          {activeTab === 'kategori' && (
            <KategoriPage
              currentOutlet={selectedOutlet}
              onSelectCategory={() => handleSelectTab('home')}
              onAddToCart={handleAddToCartWithToast}
            />
          )}

          {activeTab === 'keranjang' && (
            <KeranjangPage
              items={items}
              subtotal={subtotal}
              addonsSubtotal={addonsSubtotal}
              discount={discount}
              fee={fee}
              grandTotal={grandTotal}
              activeTierLabel={activeTierLabel}
              maxDiscount={maxDiscount}
              isDiscountCapped={isDiscountCapped}
              currentOutlet={selectedOutlet}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeFromCart}
              onClearCart={clearCart}
              onContinueShopping={() => handleSelectTab('home')}
              onSwitchOutlet={() => handleSelectTab('lokasi')}
              onOpenFeeInfo={() => setIsFeeOpen(true)}
            />
          )}

          {activeTab === 'loyalty' && (
            <div>
              <header className="sticky top-0 z-30 bg-white border-b border-[#ececec] px-4 h-14 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleSelectTab('home')}
                  aria-label="Kembali"
                  className="w-10 h-10 rounded-full border border-black/10 bg-white hover:bg-[#f6f6f6] text-[#1f1f1f] flex items-center justify-center active:scale-95 transition cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="text-[16px] font-extrabold text-[#1f1f1f]">Loyalty Card</h1>
                <div className="w-10" />
              </header>
              <LoyaltyPage />
            </div>
          )}

          {activeTab === 'order' && (
            <div>
              <header className="sticky top-0 z-30 bg-white border-b border-[#ececec] px-4 h-14 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleSelectTab('home')}
                  aria-label="Kembali"
                  className="w-10 h-10 rounded-full border border-black/10 bg-white hover:bg-[#f6f6f6] text-[#1f1f1f] flex items-center justify-center active:scale-95 transition cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h1 className="text-[16px] font-extrabold text-[#1f1f1f]">Riwayat & Lacak Pesanan</h1>
                <div className="w-10" />
              </header>
              <OrderPage
                onReorder={(reorderItems) => {
                  reorderItems.forEach((item) => addToCart(item));
                  handleSelectTab('keranjang');
                }}
                onGoHome={() => handleSelectTab('home')}
              />
            </div>
          )}
        </Suspense>
      </div>

      {/* Global Modals (mounted & downloaded only when opened) */}
      <Suspense fallback={null}>
        {isMenuOpen && (
          <MenuModal
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            onOpenLoyalty={() => handleSelectTab('loyalty')}
            onOpenBestSellers={() => setIsBestSellersOpen(true)}
            onOpenFaq={() => setIsFaqOpen(true)}
            onOpenAbout={() => setIsAboutOpen(true)}
            onOpenFee={() => setIsFeeOpen(true)}
            onOpenWifi={() => setIsWifiOpen(true)}
            onOpenContact={() => setIsContactOpen(true)}
            onSwitchOutlet={() => handleSelectTab('lokasi')}
            currentOutlet={selectedOutlet}
          />
        )}

        {isContactOpen && (
          <ContactModal
            isOpen={isContactOpen}
            onClose={() => setIsContactOpen(false)}
          />
        )}

        {isBestSellersOpen && (
          <BestSellerModal
            isOpen={isBestSellersOpen}
            onClose={() => setIsBestSellersOpen(false)}
            onSelectProduct={() => handleSelectTab('home')}
          />
        )}

        {isFaqOpen && (
          <FaqModal
            isOpen={isFaqOpen}
            onClose={() => setIsFaqOpen(false)}
          />
        )}

        {isAboutOpen && (
          <AboutModal
            isOpen={isAboutOpen}
            onClose={() => setIsAboutOpen(false)}
          />
        )}

        {isWifiOpen && (
          <WifiModal
            isOpen={isWifiOpen}
            onClose={() => setIsWifiOpen(false)}
          />
        )}

        {isFeeOpen && (
          <FeeModal
            isOpen={isFeeOpen}
            onClose={() => setIsFeeOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
};
