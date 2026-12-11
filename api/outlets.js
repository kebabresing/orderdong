import https from 'https';

const MAX_UPSTREAM_BYTES = 2 * 1024 * 1024; // 2 MB hard cap against memory DoS
const ALLOWED_ORIGINS = new Set([
  'https://orderdong.xyz',
  'https://www.orderdong.xyz',
  'http://localhost:5173',
  'http://127.0.0.1:5173'
]);

function decodeHtmlText(str) {
  if (!str) return '';
  return str
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function proxyJasdor(path) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'jasdorkopi.id',
      port: 443,
      path,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        'X-Live-Search': '1',
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'text/html,*/*'
      }
    };
    const req = https.request(options, (res) => {
      if (res.statusCode && res.statusCode >= 400) {
        res.resume();
        reject(new Error(`Upstream HTTP ${res.statusCode}`));
        return;
      }
      const chunks = [];
      let totalBytes = 0;
      res.on('data', (chunk) => {
        totalBytes += chunk.length;
        if (totalBytes > MAX_UPSTREAM_BYTES) {
          req.destroy();
          reject(new Error('Upstream response exceeded size limit'));
          return;
        }
        chunks.push(chunk);
      });
      res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    });
    req.on('error', reject);
    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('timeout'));
    });
    req.end();
  });
}

function parseOutlets(html) {
  const labelRegex = /<label[^>]*class=["'][^"']*outlet-item[^"']*["'][\s\S]*?<\/label>/g;
  const outlets = [];
  let m;

  while ((m = labelRegex.exec(html)) !== null) {
    const block = m[0];
    const nameMatch = block.match(/data-outlet-name=["']([^"']*)["']/);
    const addrMatch = block.match(/data-outlet-address=["']([^"']*)["']/);
    const distMatch = block.match(/data-outlet-distance=["']([^"']*)["']/);
    const radioMatch = block.match(/<input[^>]*value=["']([^"']*)["'][^>]*class=["'][^"']*outlet-radio/);
    const hoursMatch = block.match(/(\d{2}:\d{2}\s*-\s*\d{2}:\d{2}\s*WIB)/);
    const isDriveThru = block.includes('Drive Thru');
    const isOpen = !block.includes('Tutup') && !block.includes('Closed');

    const mapsMatch = block.match(/maps\.google\.com\/maps\/search[^"']*query=([-\d.]+),([-\d.]+)/);
    const mapsMatch2 = block.match(/google\.com\/maps\/search[^\s"']*query=([-\d.]+),([-\d.]+)/);

    let lat = null;
    let lng = null;
    if (mapsMatch) {
      lat = parseFloat(mapsMatch[1]);
      lng = parseFloat(mapsMatch[2]);
    } else if (mapsMatch2) {
      lat = parseFloat(mapsMatch2[1]);
      lng = parseFloat(mapsMatch2[2]);
    }
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      lat = null;
      lng = null;
    }

    const name = nameMatch ? decodeHtmlText(nameMatch[1]).slice(0, 140) : '';
    if (!name) continue;

    const rawId = radioMatch ? radioMatch[1].replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) : '';
    const id = rawId || String(outlets.length + 1);
    const address = addrMatch ? decodeHtmlText(addrMatch[1]).slice(0, 300) : '';
    const distance = distMatch ? decodeHtmlText(distMatch[1]).slice(0, 32) : '';
    const hours = hoursMatch ? decodeHtmlText(hoursMatch[1]).slice(0, 40) : '07:00 - 23:00 WIB';

    const mapsUrl =
      lat !== null && lng !== null
        ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`;

    outlets.push({
      id,
      name,
      address,
      distance,
      hours,
      is_open: isOpen,
      is_drive_thru: isDriveThru,
      phone: '08128888400',
      maps_url: mapsUrl,
      lat_hint: lat,
      lng_hint: lng
    });
  }

  return outlets;
}

export default async function handler(req, res) {
  const origin = req.headers?.origin || '';
  const allowOrigin =
    ALLOWED_ORIGINS.has(origin) || origin.endsWith('.vercel.app')
      ? origin
      : 'https://orderdong.xyz';

  res.setHeader('Access-Control-Allow-Origin', allowOrigin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=120');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'GET') {
    res.status(405).json({ success: false, error: 'Method not allowed', outlets: [] });
    return;
  }

  const { lat, lng, q } = req.query || {};

  try {
    const params = [];
    const latNum = lat !== undefined ? Number(lat) : NaN;
    const lngNum = lng !== undefined ? Number(lng) : NaN;
    if (
      Number.isFinite(latNum) &&
      Number.isFinite(lngNum) &&
      latNum >= -90 &&
      latNum <= 90 &&
      lngNum >= -180 &&
      lngNum <= 180
    ) {
      params.push(`lat=${latNum}&lng=${lngNum}`);
    }
    if (typeof q === 'string' && q.trim()) {
      params.push(`q=${encodeURIComponent(q.trim().slice(0, 100))}`);
    }
    const qs = params.length > 0 ? `?${params.join('&')}` : '';

    const html = await proxyJasdor(`/pilih-outlet${qs}`);
    const outlets = parseOutlets(html);

    res.status(200).json({
      success: true,
      outlets,
      count: outlets.length,
      source: 'live'
    });
  } catch {
    res.status(502).json({
      success: false,
      error: 'Gagal memuat data outlet live',
      outlets: []
    });
  }
}

