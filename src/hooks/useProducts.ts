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

const CATEGORY_ORDER: { id: string; name: string; aliases: string[] }[] = [
  { id: 'GRP_NEW_PRODUCT', name: 'Baru!', aliases: ['baru!', 'baru', 'new', 'new product'] },
  { id: 'Menu0002', name: 'Coffee', aliases: ['coffee', 'kopi'] },
  { id: 'Menu0003', name: 'Non Coffee', aliases: ['non coffee', 'non-coffee', 'noncoffee'] },
  { id: 'APPFRAPPESERIES', name: 'Kenangan Frappe', aliases: ['kenangan frappe', 'frappe'] },
  { id: 'Group0005', name: 'Food', aliases: ['food', 'makanan', 'roti', 'snack', 'toast'] }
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

/**
 * RFC-4180 compliant CSV parser (handles quoted fields, escaped quotes, and commas inside quotes)
 */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  const clean = text.replace(/^\uFEFF/, ''); // strip UTF-8 BOM if present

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

function parsePrice(raw: string): number {
  const digits = (raw || '').replace(/[^\d]/g, '');
  const n = parseInt(digits, 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function parseBool(raw: string, defaultVal: boolean): boolean {
  const v = (raw || '').trim().toLowerCase();
  if (!v) return defaultVal;
  if (['ya', 'yes', 'true', '1', 'aktif', 'on'].includes(v)) return true;
  if (['tidak', 'no', 'false', '0', 'nonaktif', 'off', 'habis'].includes(v)) return false;
  return defaultVal;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS_DATA);
  const [categories, setCategories] = useState<CategoryInfo[]>(CATEGORIES_DATA);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  const syncFromGoogleSheet = useCallback(async (forceBustCache = false) => {
    const csvUrl = (APP_CONFIG.googleSheetCsvUrl || '').trim();
    if (!csvUrl) return;

    setIsSyncing(true);
    setSyncError(null);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const separator = csvUrl.includes('?') ? '&' : '?';
      const url = forceBustCache ? `${csvUrl}${separator}_t=${Date.now()}` : csvUrl;

      const res = await fetch(url, {
        cache: forceBustCache ? 'no-store' : 'default',
        signal: controller.signal
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const csvText = await res.text();
      const rows = parseCsv(csvText);
      if (rows.length < 2) throw new Error('Sheet kosong');

      // Map headers flexibly (case-insensitive)
      const headers = rows[0].map((h) => h.toLowerCase().trim());
      const col = (names: string[]) => headers.findIndex((h) => names.includes(h));

      const idxId = col(['id', 'kode']);
      const idxName = col(['name', 'nama', 'nama menu', 'menu', 'produk']);
      const idxCategory = col(['category', 'kategori']);
      const idxPrice = col(['price', 'harga', 'harga normal']);
      const idxActive = col(['active', 'aktif', 'tersedia', 'status']);
      const idxIsNew = col(['is_new', 'new', 'baru']);
      const idxDesc = col(['description', 'deskripsi', 'keterangan']);
      const idxImage = col(['image', 'gambar', 'foto', 'image_url']);

      if (idxName === -1 || idxPrice === -1) {
        throw new Error('Header wajib "name" dan "price" tidak ditemukan');
      }

      // Build lookup maps from bundled data to preserve options, addons, and HD images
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

      for (let r = 1; r < rows.length; r++) {
        const cells = rows[r];
        const name = (cells[idxName] || '').trim();
        if (!name) continue;

        const isActive = idxActive > -1 ? parseBool(cells[idxActive], true) : true;
        if (!isActive) continue;

        const rawId = idxId > -1 ? (cells[idxId] || '').trim() : '';
        const existing =
          (rawId ? byId.get(rawId.toLowerCase()) : undefined) ||
          byName.get(name.toLowerCase());

        const parsedPrice = parsePrice(cells[idxPrice]);
        const price = parsedPrice > 0 ? parsedPrice : existing?.price || 0;
        if (price <= 0) continue;

        const rawCat = idxCategory > -1 ? cells[idxCategory] : existing?.category_name || 'Coffee';
        const cat = resolveCategory(rawCat);

        const desc =
          idxDesc > -1 && cells[idxDesc]
            ? cells[idxDesc]
            : existing?.description || '';

        const image =
          idxImage > -1 && cells[idxImage]
            ? cells[idxImage]
            : existing?.image || '/products/bluebericano.png';

        const isNew =
          idxIsNew > -1
            ? parseBool(cells[idxIsNew], cat.id === 'GRP_NEW_PRODUCT')
            : cat.id === 'GRP_NEW_PRODUCT';

        const isFood = cat.id === 'Group0005';
        const id = rawId || `sheet-${r}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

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
          options: existing?.options ?? (isFood ? [] : drinkOptionsTemplate?.options || []),
          addons: existing?.addons ?? (isFood ? [] : drinkOptionsTemplate?.addons || []),
          is_promo: isNew,
          original_price: null
        });
      }

      if (liveList.length > 0) {
        // Rebuild ordered category list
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

        setProducts(liveList);
        setCategories(Array.from(catMap.values()));
        setLastSyncedAt(new Date());
      }
    } catch (err: any) {
      const message =
        err?.name === 'AbortError'
          ? 'Koneksi ke Google Sheets lambat (timeout). Menampilkan data tersimpan.'
          : 'Gagal memuat harga live. Menampilkan data tersimpan.';
      console.warn('[useProducts] Google Sheet sync fallback to local data:', err?.message || err);
      setSyncError(message);
    } finally {
      clearTimeout(timeoutId);
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    syncFromGoogleSheet(true);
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
