/**
 * Backend for Lhan Gemm Café Log. Paste this into Extensions > Apps Script of the Google Sheet.
 * Public can READ. Writing needs the ADMIN_KEY set in Project Settings > Script properties.
 */
var VISITS = 'visits';
var LHANS = 'lhans';

function sheet_(name, headers) {
  var ss = SpreadsheetApp.getActive();
  var s = ss.getSheetByName(name);
  if (!s) {
    s = ss.insertSheet(name);
    s.appendRow(headers);
    s.getRange(1, 1, s.getMaxRows(), headers.length).setNumberFormat('@');
  }
  return s;
}
function visitsSheet_() {
  var s = sheet_(VISITS, ['id', 'date', 'ids', 'at']);
  s.getRange(1, 2, s.getMaxRows(), 2).setNumberFormat('@'); // keep date and ids as plain text
  return s;
}
function lhansSheet_() { return sheet_(LHANS, ['id', 'birthday', 'guardian']); }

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
        ids: text_(r[2]).split(',').map(Number).filter(function (n) { return n >= 1 && n <= 35; }),
        at: Number(r[3]) || 0
      };
    });
  var l = lhansSheet_().getDataRange().getValues().slice(1)
    .filter(function (r) { return r[0]; })
    .map(function (r) { return { id: Number(r[0]), birthday: text_(r[1]), guardian: text_(r[2]) }; });
  return { visits: v, lhans: l };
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
      var ids = (body.ids || []).map(Number).filter(function (n) { return n >= 1 && n <= 35 && n % 1 === 0; });
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !ids.length) return json_({ ok: false, error: 'invalid' });
      visitsSheet_().appendRow([Utilities.getUuid().slice(0, 8), date, ids.join(','), Date.now()]);
      return json_({ ok: true });
    }

    if (body.action === 'delete') {
      var s = visitsSheet_();
      var rows = s.getDataRange().getValues();
      for (var i = rows.length - 1; i >= 1; i--) {
        if (text_(rows[i][0]) === String(body.id)) { s.deleteRow(i + 1); return json_({ ok: true }); }
      }
      return json_({ ok: true });
    }

    if (body.action === 'setInfo') {
      var id = Number(body.id);
      if (!(id >= 1 && id <= 35)) return json_({ ok: false, error: 'invalid' });
      var ls = lhansSheet_();
      var data = ls.getDataRange().getValues();
      var row = [id, safe_(body.birthday, 60), safe_(body.guardian, 80)];
      for (var j = 1; j < data.length; j++) {
        if (Number(data[j][0]) === id) { ls.getRange(j + 1, 1, 1, 3).setValues([row]); return json_({ ok: true }); }
      }
      ls.appendRow(row);
      return json_({ ok: true });
    }

    return json_({ ok: false, error: 'unknown_action' });
  } finally {
    lock.releaseLock();
  }
}
