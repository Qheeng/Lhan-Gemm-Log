/**
 * Backend for Lhan Gemm Café Log. Paste this into Extensions > Apps Script of the Google Sheet.
 * Public can READ. Writing needs the ADMIN_KEY set in Project Settings > Script properties.
 */
var VISITS = 'visits';
var LHANS = 'lhans';
var ROSTER = 'roster';
var SCHEDULE = 'schedule'; // events: id, date, time, title, place, ids, with, flags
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
function scheduleSheet_() {
  var s = sheet_(SCHEDULE, ['id', 'date', 'time', 'title', 'place', 'ids', 'with', 'flags', 'tags']);
  if (s.getLastColumn() < 9) { // sheets made before hashtags existed
    s.getRange(1, 9).setValue('tags');
    s.getRange(1, 9, s.getMaxRows(), 1).setNumberFormat('@');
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
  var sc = scheduleSheet_().getDataRange().getValues().slice(1)
    .filter(function (r) { return r[0]; })
    .map(function (r) {
      var f = text_(r[7]).split(',');
      return {
        id: text_(r[0]), date: text_(r[1]), time: text_(r[2]), title: text_(r[3]), place: text_(r[4]),
        ids: text_(r[5]).split(',').map(Number).filter(function (n) { return n >= 1 && n <= MAXID; }),
        with: text_(r[6]), tags: text_(r[8]),
        live: f.indexOf('live') >= 0, closed: f.indexOf('closed') >= 0, updated: f.indexOf('updated') >= 0, cancelled: f.indexOf('cancelled') >= 0
      };
    });
  return { visits: v, lhans: l, roster: ro, schedule: sc };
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

    if (body.action === 'readPoster') return readPoster_(body);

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

    if (body.action === 'addEvent' || body.action === 'setEvent') {
      var ev = body.ev || {};
      var edate = String(ev.date || ''), etitle = safe_(ev.title, 120);
      var eids = (ev.ids || []).map(Number).filter(function (n) { return n >= 1 && n <= MAXID && n % 1 === 0; });
      var etime = String(ev.time || '').trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(edate) || !etitle || !eids.length || (etime && !/^\d{1,2}:\d{2}$/.test(etime))) return json_({ ok: false, error: 'invalid' });
      var fl = [];
      if (ev.live) fl.push('live'); if (ev.closed) fl.push('closed'); if (ev.updated) fl.push('updated'); if (ev.cancelled) fl.push('cancelled');
      var erow = [null, edate, etime, etitle, safe_(ev.place, 120), eids.join(','), safe_(ev.with, 120), fl.join(','), safe_(ev.tags, 200)];
      var ss = scheduleSheet_();
      if (body.action === 'setEvent') {
        var sd = ss.getDataRange().getValues();
        for (var q = 1; q < sd.length; q++) {
          if (text_(sd[q][0]) === String(body.id)) {
            erow[0] = text_(sd[q][0]);
            ss.getRange(q + 1, 1, 1, 9).setNumberFormat('@').setValues([erow]);
            return done_();
          }
        }
        return json_({ ok: false, error: 'not_found' });
      }
      erow[0] = Utilities.getUuid().slice(0, 8);
      var er = ss.getLastRow() + 1;
      ss.getRange(er, 1, 1, 9).setNumberFormat('@').setValues([erow]);
      return done_();
    }

    if (body.action === 'deleteEvent') {
      var ds2 = scheduleSheet_();
      var dr = ds2.getDataRange().getValues();
      for (var w = dr.length - 1; w >= 1; w--) {
        if (text_(dr[w][0]) === String(body.id)) { ds2.deleteRow(w + 1); break; }
      }
      return done_();
    }

    return json_({ ok: false, error: 'unknown_action' });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Read an event poster image with Claude and return paste-format lines (one event per line).
 * Needs the script property ANTHROPIC_KEY (Project Settings > Script properties). Never put the key in code.
 */
var POSTER_MODEL = 'claude-sonnet-5-6';
function readPoster_(body) {
  var apiKey = PropertiesService.getScriptProperties().getProperty('ANTHROPIC_KEY');
  if (!apiKey) return json_({ ok: false, error: 'no_ai_key' });
  var img = String(body.image || '');
  var mime = String(body.mime || 'image/jpeg');
  if (!img || img.length > 7000000 || ['image/jpeg', 'image/png', 'image/webp'].indexOf(mime) < 0) return json_({ ok: false, error: 'bad_image' });
  var names = (body.names || []).map(function (n) { return String(n).slice(0, 40); }).slice(0, 300).join(', ');
  var today = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd');
  var prompt =
    'This is a GMMTV event poster (Thai/English). Today is ' + today + '. Extract every event on it.\n' +
    'Output ONLY lines, one per event, in exactly this format (no markdown, no explanation):\n' +
    'D/M/YYYY HH:MM Event title @Place [Lhan; Lhan] with Artist, Artist #Tag #Tag\n' +
    '- Time is 24-hour (06:00 PM = 18:00). Omit the time if the poster has none.\n' +
    '- Keep the title and place in the poster language, as written, without the date/time, hashtags or footnotes.\n' +
    '- If the poster shows a LIVE badge with a channel (e.g. TikTok : Name), use that channel as the place, like @TikTok: Name.\n' +
    '- "Lhans" are the mascots (Anuban Lhan Gem). Put in [ ] only the people on the poster whose name matches this list, spelled exactly like the list: ' + names + '\n' +
    '- Every other person (actors, singers) goes after "with" separated by commas, using their name as printed.\n' +
    '- Hashtags printed on the poster go at the very end of the line, each starting with # and separated by spaces, exactly as printed (Thai or English). Never put hashtags in the title.\n' +
    '- Omit "@Place", "[ ]", "with" or hashtags when the poster has none. If the poster has no event, output NOTHING.';
  var res = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
    payload: JSON.stringify({
      model: POSTER_MODEL, max_tokens: 800,
      messages: [{ role: 'user', content: [
        { type: 'image', source: { type: 'base64', media_type: mime, data: img } },
        { type: 'text', text: prompt }
      ] }]
    })
  });
  var code = res.getResponseCode(), out;
  try { out = JSON.parse(res.getContentText()); } catch (e) { return json_({ ok: false, error: 'ai_bad_reply' }); }
  if (code !== 200 || !out.content) return json_({ ok: false, error: 'ai_' + code });
  var text = out.content.filter(function (c) { return c.type === 'text'; }).map(function (c) { return c.text; }).join('\n').trim();
  return json_({ ok: true, text: text });
}

/**
 * Run this once from the Apps Script editor (select testClaude, press Run): it asks for the
 * "connect to an external service" permission and checks that ANTHROPIC_KEY works. See the log.
 */
function testClaude() {
  var apiKey = PropertiesService.getScriptProperties().getProperty('ANTHROPIC_KEY');
  if (!apiKey) { Logger.log('ANTHROPIC_KEY is not set in Script properties'); return; }
  var res = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
    payload: JSON.stringify({ model: POSTER_MODEL, max_tokens: 20, messages: [{ role: 'user', content: 'Say OK' }] })
  });
  Logger.log(res.getResponseCode() + ' ' + res.getContentText().slice(0, 300));
}
