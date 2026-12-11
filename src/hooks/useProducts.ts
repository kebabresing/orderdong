import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import { CATEGORIES_DATA, PRODUCTS_DATA } from '../data/products';
import { APP_CONFIG } from '../data/config';
import { formatRupiah } from '../utils/formatters';

export interface CategoryInfo {
  id: string;
  name: string;
  count: number;
}

interface SheetRowInput {
  id?: string;
  name?: string;
  category?: string;
  price?: string | number;
  large_delta?: string | number;
  active?: string | boolean;
  is_new?: string | boolean;
  description?: string;
  image?: string;
}

const CATEGORY_ORDER: { id: string; name: string; aliases: string[] }[] = [
  { id: 'GRP_NEW_PRODUCT', name: 'Baru!', aliases: ['baru!', 'baru', 'new', 'new product'] },
  { id: 'Menu0002', name: 'Coffee', aliases: ['coffee', 'kopi'] },
  { id: 'Menu0003', name: 'Non Coffee', aliases: ['non coffee', 'non-coffee', 'noncoffee'] },
  { id: 'APPFRAPPESERIES', name: 'Kenangan Frappe', aliases: ['kenangan frappe', 'frappe'] },
  { id: 'TOAST', name: 'Kenangan Toast', aliases: ['kenangan toast', 'toast'] },
  { id: 'Group0005', name: 'Food', aliases: ['food', 'makanan', 'roti', 'snack'] }
];

function resolveCategory(rawCat: string): { id: string; name: string } {
  const norm = (rawCat || '').trim().toLowerCase();
  const found = CATEGORY_ORDER.find(
    (c) => c.id.toLowerCase() === norm || c.name.toLowerCase() === norm || c.aliases.includes(norm)
  );
  if (found) return { id: found.id, name: found.name };
  const cleanName = (rawCat || 'Lainnya').trim();
  return {
    id: `CAT_${cleanName.toUpperCase().replace(/[^A-Z0-9]+/g, '_')}`,
    name: cleanName
  };
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  const clean = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field.trim());
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell !== ''));
}

function parsePrice(raw: string | number | undefined): number {
  if (typeof raw === 'number') return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
  const digits = String(raw || '').replace(/[^\d]/g, '');
  const n = parseInt(digits, 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function parseOptionalDelta(raw: string | number | undefined): number | null {
  if (raw === undefined || raw === null || String(raw).trim() === '') return null;
  if (typeof raw === 'number') return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : null;
  const digits = String(raw).replace(/[^\d]/g, '');
  if (!digits) return null;
  const n = parseInt(digits, 10);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

function parseBool(raw: string | boolean | undefined, defaultVal: boolean): boolean {
  if (typeof raw === 'boolean') return raw;
  const v = String(raw || '').trim().toLowerCase();
  if (!v) return defaultVal;
  if (['ya', 'yes', 'true', '1', 'aktif', 'on'].includes(v)) return true;
  if (['tidak', 'no', 'false', '0', 'nonaktif', 'off', 'habis'].includes(v)) return false;
  return defaultVal;
}

function applyLargeDelta(options: Product['options'], largeDelta: number | null): Product['options'] {
  if (largeDelta === null || !Array.isArray(options) || options.length === 0) return options;
  return options.map((opt) => {
    if (opt.key !== 'size') return opt;
    return {
      ...opt,
      choices: opt.choices.map((c) =>
        c.label.toLowerCase() === 'large' ? { ...c, price: largeDelta } : c
      )
    };
  });
}

function buildProductsFromRows(sheetRows: SheetRowInput[]): {
  products: Product[];
  categories: CategoryInfo[];
} {
  const byId = new Map<string, Product>();
  const byName = new Map<string, Product>();
  PRODUCTS_DATA.forEach((p) => {
    byId.set(p.id.toLowerCase(), p);
    if (!byName.has(p.name.toLowerCase())) {
      byName.set(p.name.toLowerCase(), p);
    }
  });

  const drinkOptionsTemplate =
    PRODUCTS_DATA.find((p) => p.category_id === 'Menu0002' && p.options && p.options.length > 0) ||
    PRODUCTS_DATA[0];

  const liveList: Product[] = [];

  for (let r = 0; r < sheetRows.length; r++) {
    const row = sheetRows[r];
    const name = String(row.name || '').trim();
    if (!name) continue;

    if (!parseBool(row.active, true)) continue;

    const rawId = String(row.id || '').trim();
    const existing =
      (rawId ? byId.get(rawId.toLowerCase()) : undefined) ||
      byName.get(name.toLowerCase());

    const parsedPrice = parsePrice(row.price);
    const price = parsedPrice > 0 ? parsedPrice : existing?.price || 0;
    if (price <= 0) continue;

    const rawCat = String(row.category || existing?.category_name || 'Coffee');
    const cat = resolveCategory(rawCat);

    const desc =
      row.description && String(row.description).trim()
        ? String(row.description).trim()
        : existing?.description || '';

    const image =
      row.image && String(row.image).trim()
        ? String(row.image).trim()
        : existing?.image || '/products/bluebericano.png';

    const isNew = parseBool(row.is_new, cat.id === 'GRP_NEW_PRODUCT');
    const isFood = cat.id === 'Group0005';
    const id = rawId || `sheet-${r + 1}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

    const baseOptions = existing?.options ?? (isFood ? [] : drinkOptionsTemplate?.options || []);
    const largeDelta = parseOptionalDelta(row.large_delta);

    liveList.push({
      ...(existing || {}),
      id,
      slug_id: existing?.slug_id || id,
      name,
      description: desc,
      image,
      price,
      price_display: formatRupiah(price),
      category_id: cat.id,
      category_name: cat.name,
      options: applyLargeDelta(baseOptions, largeDelta),
      addons: existing?.addons ?? (isFood ? [] : drinkOptionsTemplate?.addons || []),
      is_promo: isNew,
      original_price: null
    });
  }

  const catMap = new Map<string, CategoryInfo>();
  CATEGORY_ORDER.forEach((c) => {
    const count = liveList.filter((p) => p.category_id === c.id).length;
    if (count > 0) catMap.set(c.id, { id: c.id, name: c.name, count });
  });
  liveList.forEach((p) => {
    if (!catMap.has(p.category_id)) {
      const count = liveList.filter((x) => x.category_id === p.category_id).length;
      catMap.set(p.category_id, { id: p.category_id, name: p.category_name, count });
    }
  });

  return { products: liveList, categories: Array.from(catMap.values()) };
}

function csvToRowInputs(csvText: string): SheetRowInput[] {
  const rows = parseCsv(csvText);
  if (rows.length < 2) throw new Error('Sheet kosong');

  const headers = rows[0].map((h) => h.toLowerCase().trim());
  const col = (names: string[]) => headers.findIndex((h) => names.includes(h));

  const idxId = col(['id', 'kode']);
  const idxName = col(['name', 'nama', 'nama menu', 'menu', 'produk']);
  const idxCategory = col(['category', 'kategori']);
  const idxPrice = col(['price', 'harga', 'harga normal']);
  const idxLarge = col(['large_delta', 'large', 'tambahan_large', 'harga_large']);
  const idxActive = col(['active', 'aktif', 'tersedia', 'status']);
  const idxIsNew = col(['is_new', 'new', 'baru']);
  const idxDesc = col(['description', 'deskripsi', 'keterangan']);
  const idxImage = col(['image', 'gambar', 'foto', 'image_url']);

  if (idxName === -1 || idxPrice === -1) {
    throw new Error('Header wajib "name" dan "price" tidak ditemukan');
  }

  const result: SheetRowInput[] = [];
  for (let r = 1; r < rows.length; r++) {
    const cells = rows[r];
    result.push({
      id: idxId > -1 ? cells[idxId] : undefined,
      name: cells[idxName],
      category: idxCategory > -1 ? cells[idxCategory] : undefined,
      price: cells[idxPrice],
      large_delta: idxLarge > -1 ? cells[idxLarge] : undefined,
      active: idxActive > -1 ? cells[idxActive] : undefined,
      is_new: idxIsNew > -1 ? cells[idxIsNew] : undefined,
      description: idxDesc > -1 ? cells[idxDesc] : undefined,
      image: idxImage > -1 ? cells[idxImage] : undefined
    });
  }
  return result;
}

function jsonItemToRowInput(item: Record<string, any>): SheetRowInput {
  return {
    id: item.id ?? item.kode,
    name: item.name ?? item.nama ?? item['nama menu'] ?? item.menu ?? item.produk,
    category: item.category ?? item.kategori,
    price: item.price ?? item.harga ?? item['harga normal'],
    large_delta: item.large_delta ?? item.large ?? item.tambahan_large ?? item.harga_large,
    active: item.active ?? item.aktif ?? item.tersedia ?? item.status,
    is_new: item.is_new ?? item.new ?? item.baru,
    description: item.description ?? item.deskripsi ?? item.keterangan,
    image: item.image ?? item.gambar ?? item.foto ?? item.image_url
  };
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS_DATA);
  const [categories, setCategories] = useState<CategoryInfo[]>(CATEGORIES_DATA);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  const syncFromGoogleSheet = useCallback(async (forceBustCache = true) => {
    const apiUrl = (APP_CONFIG.googleSheetApiUrl || '').trim();
    const csvUrl = (APP_CONFIG.googleSheetCsvUrl || '').trim();
    if (!apiUrl && !csvUrl) return;

    setIsSyncing(true);
    setSyncError(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      let rowInputs: SheetRowInput[] = [];

      // Priority 1: Google Apps Script Web App JSON (0 delay, instant updates)
      if (apiUrl) {
        try {
          const sep = apiUrl.includes('?') ? '&' : '?';
          const url = forceBustCache ? `${apiUrl}${sep}_t=${Date.now()}` : apiUrl;
          const res = await fetch(url, {
            cache: 'no-store',
            signal: controller.signal
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const json = await res.json();
          const items = Array.isArray(json) ? json : Array.isArray(json?.items) ? json.items : [];
          rowInputs = items.map(jsonItemToRowInput);
        } catch (apiErr) {
          if (!csvUrl) throw apiErr;
          console.warn('[useProducts] Apps Script failed, falling back to CSV:', apiErr);
        }
      }

      // Priority 2: Published Google Sheet CSV fallback
      if (rowInputs.length === 0 && csvUrl) {
        const sep = csvUrl.includes('?') ? '&' : '?';
        const url = forceBustCache ? `${csvUrl}${sep}_t=${Date.now()}` : csvUrl;
        const res = await fetch(url, {
          cache: forceBustCache ? 'no-store' : 'default',
          signal: controller.signal
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const csvText = await res.text();
        rowInputs = csvToRowInputs(csvText);
      }

      if (rowInputs.length > 0) {
        const built = buildProductsFromRows(rowInputs);
        if (built.products.length > 0) {
          setProducts(built.products);
          setCategories(built.categories);
          setLastSyncedAt(new Date());
        }
      }
    } catch (err: any) {
      const message =
        err?.name === 'AbortError'
          ? 'Koneksi sinkronisasi lambat (timeout). Menampilkan data tersimpan.'
          : 'Gagal memuat harga live. Menampilkan data tersimpan.';
      console.warn('[useProducts] Sync fallback to local data:', err?.message || err);
      setSyncError(message);
    } finally {
      clearTimeout(timeoutId);
      setIsSyncing(false);
    }
  }, []);

  // Initial load + automatic re-sync when user returns to browser tab
  useEffect(() => {
    syncFromGoogleSheet(true);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncFromGoogleSheet(true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [syncFromGoogleSheet]);

  return {
    products,
    categories,
    isSyncing,
    lastSyncedAt,
    syncError,
    refreshProducts: () => syncFromGoogleSheet(true)
  };
}
