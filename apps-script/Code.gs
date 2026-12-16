/**
 * Backend RSVP undangan digital — Google Apps Script (gratis).
 *
 * SATU deployment ini dipakai untuk SEMUA klien.
 * Setiap klien otomatis mendapat tab sheet sendiri sesuai "slug"-nya (mis. tab "dimas-sekar").
 *
 * Endpoint:
 *   GET  ?action=ping                    → cek koneksi
 *   GET  ?action=wishes&slug=<slug>      → daftar ucapan (terbaru dulu)
 *   GET  ?action=summary&slug=<slug>&key=<ID spreadsheet>
 *                                        → rekap RSVP untuk admin (tab RSVP di generator).
 *                                          "key" = ID Google Sheets ini, jadi hanya pemilik sheet yang bisa melihat.
 *   POST body JSON {slug,name,attendance,guests,message,website}
 *                                        → simpan RSVP sebagai baris baru
 *
 * Cara pasang: lihat README.md bagian "Google Sheets & Apps Script".
 */

var VERSION = '1.1.0';
var HEADERS = ['Waktu', 'Nama', 'Kehadiran', 'Jumlah Tamu', 'Ucapan', 'Tampilkan', 'Halaman'];
var MAX_WISHES = 300;
var SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
// Opsional: batasi slug yang boleh menulis. Kosongkan [] untuk mengizinkan semua slug yang valid.
var ALLOWED_SLUGS = [];

function doGet(e) {
  var p = (e && e.parameter) || {};
  try {
    if (p.action === 'ping') return json({ ok: true, version: VERSION });
    if (p.action === 'wishes') return json({ ok: true, wishes: readWishes(cleanSlug(p.slug)) });
    if (p.action === 'summary') return json(summary(cleanSlug(p.slug), p.key));
    return json({ ok: false, error: 'unknown_action' });
  } catch (err) {
    return json({ ok: false, error: String(err && err.message || err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (body.website) return json({ ok: true }); // honeypot: bot mengisi field tersembunyi

    var slug = cleanSlug(body.slug);
    var name = clean(body.name, 80);
    if (name.length < 2) return json({ ok: false, error: 'name_required' });
    var attendance = body.attendance === 'Tidak Hadir' ? 'Tidak Hadir' : 'Hadir';
    var guests = attendance === 'Hadir' ? Math.max(1, Math.min(20, parseInt(body.guests, 10) || 1)) : 0;
    var message = clean(body.message, 500);
    var page = clean(body.page, 200);

    lock.waitLock(10000);
    var sheet = getSheet(slug);
    sheet.appendRow([new Date(), safe(name), attendance, guests, safe(message), true, safe(page)]);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err && err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) { /* abaikan */ }
  }
}

/* ---------- Helper ---------- */

function readWishes(slug) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(slug);
  if (!sheet || sheet.getLastRow() < 2) return [];
  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).getValues();
  var out = [];
  for (var i = rows.length - 1; i >= 0 && out.length < MAX_WISHES; i--) {
    var r = rows[i];
    // Kolom "Tampilkan" = FALSE menyembunyikan ucapan (untuk moderasi manual).
    if (!r[4] || r[5] === false || String(r[5]).toUpperCase() === 'FALSE') continue;
    out.push({
      name: unsafe(r[1]),
      attendance: r[2],
      message: unsafe(r[4]),
      time: r[0] instanceof Date ? r[0].toISOString() : String(r[0])
    });
  }
  return out;
}

/** Rekap lengkap satu klien, khusus admin (butuh ID spreadsheet sebagai kunci). */
function summary(slug, key) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (String(key || '') !== ss.getId()) return { ok: false, error: 'bad_key' };
  var sheet = ss.getSheetByName(slug);
  var out = { ok: true, slug: slug, hadir: 0, tidak: 0, orang: 0, rows: [] };
  if (!sheet || sheet.getLastRow() < 2) return out;
  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).getValues();
  for (var i = rows.length - 1; i >= 0; i--) {
    var r = rows[i];
    if (!r[1]) continue;
    var hadir = r[2] !== 'Tidak Hadir';
    if (hadir) { out.hadir++; out.orang += parseInt(r[3], 10) || 1; } else out.tidak++;
    out.rows.push({
      time: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
      name: unsafe(r[1]), attendance: hadir ? 'Hadir' : 'Tidak Hadir', guests: hadir ? (parseInt(r[3], 10) || 1) : 0,
      message: unsafe(r[4]), shown: !(r[5] === false || String(r[5]).toUpperCase() === 'FALSE')
    });
  }
  return out;
}

function getSheet(slug) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(slug);
  if (sheet) return sheet;
  sheet = ss.insertSheet(slug);
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#f3e7d6');
  sheet.setFrozenRows(1);
  sheet.setColumnWidth(1, 150);
  sheet.setColumnWidth(2, 200);
  sheet.setColumnWidth(5, 380);
  sheet.getRange('A:A').setNumberFormat('dd/mm/yyyy hh:mm');
  sheet.getRange('F2:F').insertCheckboxes();
  return sheet;
}

function cleanSlug(s) {
  s = String(s || '').toLowerCase().trim();
  if (!SLUG_RE.test(s) || s.length > 60) throw new Error('invalid_slug');
  if (ALLOWED_SLUGS.length && ALLOWED_SLUGS.indexOf(s) < 0) throw new Error('slug_not_allowed');
  return s;
}

function clean(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').trim().slice(0, max);
}

/** Cegah formula injection: teks yang diawali = + - @ disimpan sebagai teks biasa. */
function safe(v) {
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}
function unsafe(v) {
  v = String(v == null ? '' : v);
  return v.charAt(0) === "'" ? v.slice(1) : v;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Jalankan sekali dari editor (pilih fungsi "setup" → Run) untuk memberi izin & membuat tab contoh. */
function setup() {
  getSheet('contoh-dimas-sekar');
  Logger.log('Siap. Sekarang Deploy → New deployment → Web app.');
}
