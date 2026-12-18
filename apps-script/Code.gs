/**
 * Brazen stock check — shared data store.
 * Paste this into Extensions > Apps Script of the "Brazen Stock App data" Google Sheet,
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 *
 * Sheets it uses (created automatically):
 *  - "Stock days": one readable row per stock day (what was ordered, notes, end of shift).
 *  - "_data": the app's working data. Hidden. Don't edit by hand.
 */

const SHEET_ID = '1gJD_Cs-v6Es2Ky8NipY-Y_kc7tOIyif_SfVhQehNkiw'; // Brazen Stock App data
const DATA = '_data';
const LOG = 'Stock days';
const KEEP_DAYS = 7; // live day records kept this long; "Stock days" and weekly usage are kept forever

function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    if (p.op === 'day') return json(readDay(p.day));
    if (p.op === 'contacts') return json(getKey('contacts') || {});
    if (p.op === 'checks') return json(listChecks());
    if (p.op === 'ping') return json({ ok: true });
    return json({ error: 'unknown op' });
  } catch (err) {
    return json({ error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const day = String(b.day || '');
    if (b.op !== 'contacts' && !/^\d{4}-\d{2}-\d{2}$/.test(day)) return json({ error: 'bad day' });

    if (b.op === 'item') {
      const d = readDay(day);
      if (b.data) d.items[String(b.id)] = b.data; else delete d.items[String(b.id)];
      writeDay(day, d);
    } else if (b.op === 'meta') {
      const d = readDay(day);
      d.meta = b.data || null;
      writeDay(day, d);
    } else if (b.op === 'reset') {
      writeDay(day, { items: {}, meta: { notes: '', eos1: false, eos2: false, at: Date.now() } });
      putKey('check|' + day, null);
      writeLog(day, null);
    } else if (b.op === 'check') {
      putKey('check|' + day, b.data || null);
      writeLog(day, b.data || null);
      tidy();
    } else if (b.op === 'contacts') {
      putKey('contacts', b.data || {});
    } else {
      return json({ error: 'unknown op' });
    }
    return json({ ok: true });
  } catch (err) {
    return json({ error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- storage ---------- */

function book() {
  return SpreadsheetApp.openById(SHEET_ID);
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function dataSheet() {
  const ss = book();
  let sh = ss.getSheetByName(DATA);
  if (!sh) {
    sh = ss.insertSheet(DATA);
    sh.appendRow(['key', 'json', 'updated']);
    sh.hideSheet();
  }
  return sh;
}

function rows() {
  const sh = dataSheet();
  const v = sh.getDataRange().getValues();
  const m = {};
  for (let i = 1; i < v.length; i++) m[v[i][0]] = { row: i + 1, val: v[i][1] };
  return m;
}

function getKey(k) {
  const cache = CacheService.getScriptCache();
  const c = cache.get(k);
  if (c) return JSON.parse(c);
  const r = rows()[k];
  if (!r || !r.val) return null;
  if (String(r.val).length < 90000) cache.put(k, String(r.val), 21600);
  return JSON.parse(r.val);
}

function putKey(k, obj) {
  const sh = dataSheet();
  const r = rows()[k];
  const cache = CacheService.getScriptCache();
  if (obj == null) {
    if (r) sh.deleteRow(r.row);
    cache.remove(k);
    return;
  }
  const s = JSON.stringify(obj);
  if (r) sh.getRange(r.row, 2, 1, 2).setValues([[s, new Date()]]);
  else sh.appendRow([k, s, new Date()]);
  if (s.length < 90000) cache.put(k, s, 21600); else cache.remove(k);
}

function readDay(day) {
  const d = getKey('day|' + day) || {};
  return { items: d.items || {}, meta: d.meta || null };
}

function writeDay(day, d) {
  putKey('day|' + day, d);
}

function listChecks() {
  const m = rows();
  const out = [];
  Object.keys(m).forEach(k => {
    if (k.indexOf('check|') === 0 && m[k].val) {
      try { out.push(JSON.parse(m[k].val)); } catch (e) {}
    }
  });
  return out;
}

function tidy() {
  const cutoff = Utilities.formatDate(new Date(Date.now() - KEEP_DAYS * 864e5), 'Europe/London', 'yyyy-MM-dd');
  const m = rows();
  const old = Object.keys(m).filter(k => k.indexOf('day|') === 0 && k.slice(4) < cutoff).map(k => m[k].row).sort((a, b) => b - a);
  const sh = dataSheet();
  old.forEach(r => sh.deleteRow(r));
}

/* ---------- readable log ---------- */

function writeLog(day, c) {
  const ss = book();
  let sh = ss.getSheetByName(LOG);
  if (!sh) {
    sh = ss.insertSheet(LOG, 0);
    sh.appendRow(['Stock day', 'Items checked', 'To order', 'Anything else', 'End of shift done', 'Checked by', 'Last updated', 'Till change – Cheat Daze (£)', 'Till change – Brazen (£)']);
    sh.setFrozenRows(1);
    sh.getRange('1:1').setFontWeight('bold');
  }
  const v = sh.getRange(1, 1, Math.max(1, sh.getLastRow()), 1).getDisplayValues();
  let row = 0;
  for (let i = 1; i < v.length; i++) if (v[i][0] === day) { row = i + 1; break; }
  if (!c) { if (row) sh.deleteRow(row); return; }
  const vals = [[
    "'" + day,
    c.checked || 0,
    (c.list || []).join('\n'),
    c.notes || '',
    c.eos ? 'Yes' : 'No',
    c.who || '',
    new Date(),
    c.tillCD || '',
    c.tillBZ || ''
  ]];
  if (row) sh.getRange(row, 1, 1, 9).setValues(vals);
  else sh.appendRow(vals[0]);
}
