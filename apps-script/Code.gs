/**
 * Backend for Lhan Gemm Café Log. Paste this into Extensions > Apps Script of the Google Sheet.
 * Public can READ. Writing needs the ADMIN_KEY set in Project Settings > Script properties.
 */
var VISITS = 'visits';
var LHANS = 'lhans';
var ROSTER = 'roster';
var BUILTIN = 35; // the 35 original lhans live in the web page; new ones get ids from 36
var MAXID = 9999;

function sheet_(name, headers) {
  var ss = SpreadsheetApp.getActive();
  var s = ss.getSheetByName(name);
  if (!s) {
    s = ss.insertSheet(name);
    s.appendRow(headers);
    s.getRange(1, 1, s.getMaxRows(), headers.length).setNumberFormat('@'); // plain text, so dates stay dates-as-text
  }
  return s;
}
function visitsSheet_() {
  return sheet_(VISITS, ['id', 'date', 'ids', 'at']);
}
function lhansSheet_() {
  var s = sheet_(LHANS, ['id', 'birthday', 'guardian', 'debut', 'first']);
  if (s.getLastColumn() < 5) { // sheets made before debut/first existed
    s.getRange(1, 4, 1, 2).setValues([['debut', 'first']]);
    s.getRange(1, 4, s.getMaxRows(), 2).setNumberFormat('@');
  }
  return s;
}
function rosterSheet_() { return sheet_(ROSTER, ['id', 'name', 'color']); }

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function text_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, SpreadsheetApp.getActive().getSpreadsheetTimeZone(), 'yyyy-MM-dd');
  return String(v == null ? '' : v);
}
function safe_(v, max) {
  var s = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function all_() {
  var v = visitsSheet_().getDataRange().getValues().slice(1)
    .filter(function (r) { return r[0]; })
    .map(function (r) {
      return {
        id: text_(r[0]),
        date: text_(r[1]),
        ids: text_(r[2]).split(',').map(Number).filter(function (n) { return n >= 1 && n <= MAXID; }),
        at: Number(r[3]) || 0
      };
    });
  var l = lhansSheet_().getDataRange().getValues().slice(1)
    .filter(function (r) { return r[0]; })
    .map(function (r) { return { id: Number(r[0]), birthday: text_(r[1]), guardian: text_(r[2]), debut: text_(r[3]), first: text_(r[4]) }; });
  var ro = rosterSheet_().getDataRange().getValues().slice(1)
    .filter(function (r) { return r[0]; })
    .map(function (r) { return { id: Number(r[0]), name: text_(r[1]), color: text_(r[2]) }; });
  return { visits: v, lhans: l, roster: ro };
}

// Writes answer with the fresh data so the page does not need a second request.
function done_(extra) {
  var o = { ok: true, data: all_() };
  if (extra) for (var k in extra) o[k] = extra[k];
  return json_(o);
}

function doGet() {
  return json_(all_());
}

function doPost(e) {
  var body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad_json' }); }
  var key = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  if (!key || body.key !== key) return json_({ ok: false, error: 'forbidden' });

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (body.action === 'check') return json_({ ok: true });

    if (body.action === 'add') {
      var date = String(body.date || '');
      var ids = (body.ids || []).map(Number).filter(function (n) { return n >= 1 && n <= MAXID && n % 1 === 0; });
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !ids.length) return json_({ ok: false, error: 'invalid' });
      var vs = visitsSheet_(), nr = vs.getLastRow() + 1;
      vs.getRange(nr, 1, 1, 3).setNumberFormat('@'); // new row: keep date and ids as text
      vs.getRange(nr, 1, 1, 4).setValues([[Utilities.getUuid().slice(0, 8), date, ids.join(','), Date.now()]]);
      return done_();
    }

    if (body.action === 'delete') {
      var s = visitsSheet_();
      var rows = s.getDataRange().getValues();
      for (var i = rows.length - 1; i >= 1; i--) {
        if (text_(rows[i][0]) === String(body.id)) { s.deleteRow(i + 1); break; }
      }
      return done_();
    }

    if (body.action === 'setInfo') {
      var id = Number(body.id);
      if (!(id >= 1 && id <= MAXID)) return json_({ ok: false, error: 'invalid' });
      var ls = lhansSheet_();
      var data = ls.getDataRange().getValues();
      var row = [id, safe_(body.birthday, 60), safe_(body.guardian, 80), safe_(body.debut, 60), safe_(body.first, 120)];
      for (var j = 1; j < data.length; j++) {
        if (Number(data[j][0]) === id) { ls.getRange(j + 1, 1, 1, 5).setValues([row]); return done_(); }
      }
      ls.appendRow(row);
      return done_();
    }

    if (body.action === 'addLhan') {
      var name = String(body.name || '').trim().slice(0, 40);
      if (!name) return json_({ ok: false, error: 'invalid' });
      var color = /^#[0-9a-fA-F]{6}$/.test(String(body.color || '')) ? String(body.color) : '#8fd0ff';
      var rs = rosterSheet_();
      var maxId = BUILTIN;
      rs.getDataRange().getValues().slice(1).forEach(function (r) { maxId = Math.max(maxId, Number(r[0]) || 0); });
      if (maxId >= MAXID) return json_({ ok: false, error: 'full' });
      rs.appendRow([maxId + 1, safe_(name, 40), color]);
      return done_({ id: maxId + 1 });
    }

    if (body.action === 'deleteLhan') {
      var lid = Number(body.id);
      if (!(lid > BUILTIN)) return json_({ ok: false, error: 'invalid' });
      var ds = rosterSheet_();
      var rr = ds.getDataRange().getValues();
      for (var k = rr.length - 1; k >= 1; k--) {
        if (Number(rr[k][0]) === lid) { ds.deleteRow(k + 1); break; }
      }
      return done_();
    }

    return json_({ ok: false, error: 'unknown_action' });
  } finally {
    lock.releaseLock();
  }
}
