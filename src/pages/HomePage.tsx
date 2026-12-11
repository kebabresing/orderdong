import React, { useState, useMemo, useEffect, useLayoutEffect, useRef, lazy, Suspense, memo } from 'react';
import { ArrowRight, ChevronDown, FileText, Menu, RefreshCw, Search, Wifi } from 'lucide-react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { Outlet, Product, CartItem } from '../types';
import { useProducts } from '../hooks/useProducts';
import { formatRupiah } from '../utils/formatters';
import { applyOutletPricingToProducts, isRestAreaOutlet } from '../utils/outletPricing';

const ProductModal = lazy(() =>
  import('../components/modals/ProductModal').then((m) => ({ default: m.ProductModal }))
);

interface ProductCardProps {
  product: Product;
  qtyInCart: number;
  onSelect: (product: Product) => void;
}

const ProductCard = memo<ProductCardProps>(({ product, qtyInCart, onSelect }) => {
  const hasCustomOptions = Boolean(
    (product.options && product.options.length > 0) ||
    (product.addons && product.addons.length > 0)
  );
  const isNewItem = Boolean(product.is_promo) || product.category_id === 'GRP_NEW_PRODUCT';
  const discountedPrice = Math.floor(product.price * 0.5);

  return (
    <article
      onClick={() => onSelect(product)}
      className="flex flex-col cursor-pointer group select-none"
    >
      <div className="relative w-full aspect-square flex items-center justify-center mb-2 overflow-hidden rounded-xl bg-white">
        <img
          src={product.image}
          alt={product.name}
          className="w-[88%] h-[88%] object-contain group-hover:scale-105 transition-transform duration-200"
          loading="lazy"
          decoding="async"
          onError={(e) => {
            const target = e.currentTarget;
            if (!target.dataset.fallbackApplied) {
              target.dataset.fallbackApplied = '1';
              target.src = '/products/bluebericano.png';
            }
          }}
        />

        {qtyInCart > 0 && (
          <div className="absolute top-1.5 left-1.5 flex flex-col items-start gap-1">
            <span className="bg-[#bf1926] text-white rounded px-2 py-1 text-[11px] font-extrabold leading-none shadow-xs">
              {qtyInCart} x
            </span>
            {hasCustomOptions && (
              <span className="bg-[#bf1926] text-white rounded px-2 py-1 text-[11px] font-extrabold leading-none shadow-xs">
                Custom
              </span>
            )}
          </div>
        )}

        {isNewItem && (
          <span className="absolute bottom-1 left-1 bg-[#ecfdf5] text-[#059669] rounded px-1.5 py-0.5 text-[10px] font-extrabold leading-none">
            New
          </span>
        )}
      </div>

      <h3 className="text-[14px] font-extrabold leading-tight text-[#1f1f1f] line-clamp-2 mb-1.5 group-hover:text-[#1659b7] transition-colors">
        {product.name}
      </h3>

      <div className="flex items-center flex-wrap gap-1.5 mt-auto">
        <span className="inline-flex items-center bg-[#1659b7] text-white rounded px-1.5 py-0.5 text-[12px] font-extrabold leading-none">
          {formatRupiah(discountedPrice)}
        </span>
        <span className="text-[11px] font-bold text-[#9b9b9b] line-through leading-none">
          {formatRupiah(product.price)}
        </span>
      </div>
    </article>
  );
});
ProductCard.displayName = 'ProductCard';

interface HomePageProps {
  currentOutlet: Outlet | null;
  cartItems: CartItem[];
  totalItems: number;
  subtotal: number;
  grandTotal: number;
  onSwitchOutlet: () => void;
  onOpenMenu: () => void;
  onOpenCart: () => void;
  onOpenOrder: () => void;
  onAddToCart: (item: CartItem) => void;
  onOpenBestSellers: () => void;
  onOpenFaq: () => void;
  onOpenAbout: () => void;
  onOpenWifi: () => void;
  onOpenFee: () => void;
  onOpenContact: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentOutlet,
  cartItems,
  totalItems,
  subtotal,
  grandTotal,
  onSwitchOutlet,
  onOpenMenu,
  onOpenCart,
  onOpenOrder,
  onAddToCart,
  onOpenFee,
  onOpenWifi
}) => {
  const { products, categories, isSyncing, syncError, refreshProducts } = useProducts();
  const isRestArea = useMemo(() => isRestAreaOutlet(currentOutlet), [currentOutlet]);
  const outletProducts = useMemo(
    () => applyOutletPricingToProducts(products, currentOutlet),
    [products, currentOutlet]
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dismissSyncError, setDismissSyncError] = useState(false);

  // Map productId -> quantity in cart for crimson "1 x" badge on product cards
  const cartQtyByProduct = useMemo(() => {
    const map: Record<string, number> = {};
    cartItems.forEach((item) => {
      map[item.productId] = (map[item.productId] || 0) + item.quantity;
    });
    return map;
  }, [cartItems]);

  // Filter products by search or selected category (deduplicate by name when searching)
  const filteredProducts = useMemo(() => {
    let list = outletProducts;
    if (activeCategory === 'GRP_NEW_PRODUCT') {
      list = list.filter((p) => Boolean(p.is_promo) || p.category_id === 'GRP_NEW_PRODUCT');
    } else if (activeCategory !== 'all') {
      list = list.filter((p) => p.category_id === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const seen = new Set<string>();
      list = list.filter((p) => {
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category_name.toLowerCase().includes(q);
        if (!matches) return false;
        const key = p.name.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    return list;
  }, [outletProducts, activeCategory, searchQuery]);

  // Group products by category for default scrollable view
  const groupedProducts = useMemo(() => {
    if (searchQuery.trim() || activeCategory !== 'all') {
      return null;
    }
    return categories
      .map((cat) => ({
        ...cat,
        items:
          cat.id === 'GRP_NEW_PRODUCT'
            ? outletProducts.filter((p) => Boolean(p.is_promo) || p.category_id === 'GRP_NEW_PRODUCT')
            : outletProducts.filter((p) => p.category_id === cat.id)
      }))
      .filter((g) => g.items.length > 0);
  }, [outletProducts, categories, activeCategory, searchQuery]);

  const tabsRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);

  // Slide the glass thumb under the active tab (iOS-style spring), and keep it in view
  useLayoutEffect(() => {
    const track = tabsRef.current;
    const el = track?.querySelector<HTMLElement>('[data-active="true"]');
    if (!track || !el) return;
    setThumb({ left: el.offsetLeft, width: el.offsetWidth });
    el.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [activeCategory, categories]);

  const categoryTabOptions = useMemo(
    () => [
      { value: 'all', label: 'Semua' },
      ...categories.map((cat) => ({ value: cat.id, label: cat.name }))
    ],
    [categories]
  );

  const handleCategoryClick = (catId: string) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRefresh = async () => {
    setDismissSyncError(false);
    setIsRefreshing(true);
    await refreshProducts();
    setTimeout(() => setIsRefreshing(false), 450);
  };

  const renderProductCard = (product: Product) => (
    <ProductCard
      key={product.id}
      product={product}
      qtyInCart={cartQtyByProduct[product.id] || 0}
      onSelect={setSelectedProduct}
    />
  );

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Sticky Liquid Glass Header (lightweight CSS controls + hero WebGL2 GlassTabs) */}
      <header className="sticky top-0 z-40 ios-glass-header">
        {/* Row 1: Compact 40px Top Bar */}
        <div className="px-3.5 pt-2.5 pb-2 flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Menu Utama"
            title="Menu Utama"
            className="w-10 h-10 rounded-full ios-glass-pill text-[#1d1d1f] flex items-center justify-center shrink-0 active:scale-95 transition cursor-pointer"
          >
            <Menu className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={onSwitchOutlet}
            className="flex-1 min-w-0 h-10 rounded-full ios-glass-pill pl-3.5 pr-2.5 flex items-center justify-between gap-2 text-left active:scale-[0.98] transition cursor-pointer"
          >
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-extrabold text-[#1d1d1f] truncate leading-tight tracking-[-0.01em]">
                {currentOutlet ? currentOutlet.name : 'Pilih Outlet'}
              </p>
              <p className="text-[10px] font-medium text-[#6e6e73] truncate leading-tight mt-0.5">
                {currentOutlet ? currentOutlet.address : 'Ketuk untuk memilih outlet'}
              </p>
            </div>
            <ChevronDown className="w-4 h-4 text-[#1659b7] shrink-0" />
          </button>

          <div className="h-10 rounded-full ios-glass-pill px-1 flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={handleRefresh}
              aria-label="Refresh Menu"
              title="Refresh Menu"
              className="w-8 h-8 rounded-full text-[#1d1d1f] hover:bg-black/[0.05] flex items-center justify-center active:scale-90 transition cursor-pointer"
            >
              <RefreshCw
                className={`w-4 h-4 ${isRefreshing || isSyncing ? 'animate-spin text-[#1659b7]' : ''}`}
              />
            </button>
            <span className="w-px h-4 bg-black/[0.08]" />
            <button
              type="button"
              onClick={onOpenOrder}
              aria-label="Riwayat Pesanan"
              title="Riwayat & Lacak Pesanan"
              className="w-8 h-8 rounded-full text-[#1d1d1f] hover:bg-black/[0.05] flex items-center justify-center active:scale-90 transition cursor-pointer"
            >
              <FileText className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Row 2: CSS Liquid Glass Category Tabs (no WebGL, so they never disappear on mobile) */}
        <div className="px-3.5 pb-2">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Kategori Menu"
            className="glass-tab-track relative h-10 overflow-x-auto no-scrollbar flex items-center gap-0.5 p-[3px]"
          >
            {thumb && (
              <span
                aria-hidden
                className="glass-tab-thumb"
                style={{ width: thumb.width, transform: `translateX(${thumb.left}px)` }}
              />
            )}
            {categoryTabOptions.map((tab) => {
              const isActive = tab.value === activeCategory;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-active={isActive}
                  onClick={() => handleCategoryClick(tab.value)}
                  className={`glass-tab h-full px-3.5 rounded-full text-[12px] font-bold whitespace-nowrap shrink-0 active:scale-95 cursor-pointer focus:outline-none ${
                    isActive ? 'glass-tab-active' : ''
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 3: Fast Search Capsule + Info Fee & WiFi */}
        <div className="px-3.5 pb-2.5 flex items-center gap-2">
          <div className="relative flex-1 flex items-center rounded-full ios-glass-search transition">
            <Search className="w-3.5 h-3.5 text-[#8e8e93] absolute left-3.5 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari menu..."
              className="w-full h-10 pl-9 pr-8 bg-transparent rounded-full text-[13px] font-medium text-[#1d1d1f] placeholder-[#8e8e93] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 w-5 h-5 rounded-full bg-black/10 hover:bg-black/20 text-[#1d1d1f] text-[10px] font-bold flex items-center justify-center cursor-pointer transition"
              >
                ✕
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenFee}
            className="h-10 px-3.5 rounded-full border border-[#bcd3f0] bg-[#eff5fd] hover:bg-[#e1edfc] text-[12px] font-extrabold text-[#1659b7] whitespace-nowrap shrink-0 active:scale-95 transition cursor-pointer"
          >
            Info Fee
          </button>

          <button
            type="button"
            onClick={onOpenWifi}
            aria-label="Password WiFi"
            title="Password WiFi"
            className="w-10 h-10 rounded-full ios-glass-pill text-[#1d1d1f] flex items-center justify-center shrink-0 active:scale-95 transition cursor-pointer"
          >
            <Wifi className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Subtle Rest Area Pricing Notice */}
      {isRestArea && (
        <div className="mx-3.5 mt-2 rounded-2xl bg-[#eff5fd] border border-[#bcd3f0] px-3.5 py-2 flex items-center justify-between gap-2 text-[11px] text-[#1659b7]">
          <span className="font-bold leading-snug">
            Outlet Rest Area aktif · Harga otomatis menyesuaikan tarif Rest Area (+Rp3.000).
          </span>
        </div>
      )}

      {/* Subtle Sync Fallback Notice if Google Sheets fails */}
      {syncError && !dismissSyncError && (
        <div className="mx-3.5 mt-2 rounded-2xl bg-[#fff9e6] border border-[#f2e2b6] px-3.5 py-2 flex items-center justify-between gap-2 text-[11px] text-[#784b08]">
          <span className="font-semibold leading-snug">{syncError}</span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleRefresh}
              className="font-extrabold text-[#1659b7] hover:underline cursor-pointer"
            >
              Coba Lagi
            </button>
            <button
              type="button"
              onClick={() => setDismissSyncError(true)}
              aria-label="Tutup pemberitahuan"
              className="text-[#92600a] hover:text-[#1d1d1f] cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Main Product Catalog */}
      <main className={`px-3.5 pt-3 flex-1 ${totalItems > 0 ? 'pb-28' : 'pb-10'}`}>
        {groupedProducts ? (
          <div className="space-y-8">
            {groupedProducts.map((group) => (
              <section key={group.id} id={`cat-${group.id}`} className="catalog-section">
                <h2 className="text-[21px] font-extrabold leading-tight text-[#1f1f1f] mb-4">
                  {group.name}
                </h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                  {group.items.map((product) => renderProductCard(product))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div>
            {searchQuery && (
              <p className="text-[13px] font-bold text-[#867e80] mb-4">
                Menampilkan {filteredProducts.length} hasil untuk &ldquo;{searchQuery}&rdquo;
              </p>
            )}

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 px-4">
                <p className="text-[15px] font-extrabold text-[#1f1f1f]">Produk tidak ditemukan</p>
                <p className="text-[12px] text-[#867e80] mt-1">Coba cari dengan kata kunci lain.</p>
              </div>
            ) : (
              <div>
                {!searchQuery && activeCategory !== 'all' && (
                  <h2 className="text-[21px] font-extrabold leading-tight text-[#1f1f1f] mb-4">
                    {categories.find((c) => c.id === activeCategory)?.name || 'Menu'}
                  </h2>
                )}
                <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                  {filteredProducts.map((product) => renderProductCard(product))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Bottom Cart Bar (WebGL2 Liquid Glass Royal Blue Capsule) */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[416px] z-40">
          <GlassButton
            size="xl"
            material="tinted"
            onClick={onOpenCart}
            icon={<ArrowRight />}
            className="w-full !justify-between bg-[#1659b7] !px-5 text-white shadow-lg"
          >
            <div className="text-left">
              <span className="block text-[11px] font-bold text-white/90 leading-tight">
                {totalItems} produk · termasuk fee
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-[18px] font-extrabold leading-none">
                  {formatRupiah(grandTotal)}
                </span>
                <span className="text-[12px] font-bold text-white/70 line-through leading-none">
                  {formatRupiah(subtotal)}
                </span>
              </div>
            </div>
          </GlassButton>
        </div>
      )}

      {/* Product Detail Sheet / Modal (lazy-loaded on click) */}
      {selectedProduct && (
        <Suspense fallback={null}>
          <ProductModal
            product={selectedProduct}
            isOpen={!!selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={onAddToCart}
          />
        </Suspense>
      )}
    </div>
  );
};
