/**
 * Google Apps Script — Live JSON API (0 Delay) untuk Orderdong
 *
 * Cara pasang (1 menit):
 * 1. Buka Google Sheets menu kamu -> klik menu atas: Ekstensi (Extensions) -> Apps Script
 * 2. Hapus kode lama, paste seluruh kode di file ini, lalu klik Simpan (Ctrl+S)
 * 3. Klik tombol kanan atas: Terapkan (Deploy) -> Deployment baru (New deployment)
 * 4. Pilih jenis: Aplikasi web (Web app)
 *    - Jalankan sebagai (Execute as): Saya (Me)
 *    - Yang memiliki akses (Who has access): Siapa saja (Anyone)
 * 5. Klik Terapkan -> Izinkan akses -> Copy "URL aplikasi web" (berakhiran /exec)
 * 6. Paste URL tersebut ke `googleSheetApiUrl` di src/data/config.ts
 */

function doGet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var values = sheet.getDataRange().getValues();

  if (values.length < 2) {
    return ContentService.createTextOutput(JSON.stringify({ ok: true, items: [] }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  var headers = values[0].map(function (h) {
    return String(h || '').trim().toLowerCase();
  });

  var items = [];
  for (var r = 1; r < values.length; r++) {
    var row = values[r];
    var obj = {};
    var hasData = false;
    for (var c = 0; c < headers.length; c++) {
      if (!headers[c]) continue;
      var val = row[c];
      if (val !== '' && val !== null && val !== undefined) hasData = true;
      obj[headers[c]] = val;
    }
    if (hasData) items.push(obj);
  }

  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      updatedAt: new Date().toISOString(),
      count: items.length,
      items: items
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
