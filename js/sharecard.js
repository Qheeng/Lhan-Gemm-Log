/* Draws the shareable collectible card of one lhan onto a canvas (transparent outside the card).
   Pure drawing code (no DOM) so it can be tested outside the browser. */
(function (root) {
  var W = 860, H = 1320, NAVY = '#12305c', MUTED = '#5b7298';
  function rrPath(c, x, y, w, h, r) {
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function circle(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, 6.283); }
  function lines(c, text, maxW, maxLines) {
    var words = String(text).split(/(\s+)/), out = [], cur = '';
    words.forEach(function (w) {
      var t = cur + w;
      if (c.measureText(t).width > maxW && cur.trim()) { out.push(cur.trim()); cur = w.trim() ? w : ''; } else cur = t;
    });
    if (cur.trim()) out.push(cur.trim());
    if (out.length > maxLines) { out = out.slice(0, maxLines); out[maxLines - 1] = out[maxLines - 1].replace(/.{0,2}$/, '…'); }
    return out;
  }
  function fitText(c, text, maxW, size, weight, family, min) {
    var s = size; c.font = weight + ' ' + s + 'px ' + family;
    while (c.measureText(text).width > maxW && s > (min || 36)) { s -= 4; c.font = weight + ' ' + s + 'px ' + family; }
  }
  function spacing(c, px) { if ('letterSpacing' in c) c.letterSpacing = px + 'px'; }
  function photoAt(c, o, cx, cy, r, ring, F) {
    if (ring) { circle(c, cx, cy, r + ring); c.fillStyle = '#fff'; c.fill(); }
    c.save(); circle(c, cx, cy, r); c.clip();
    if (o.photo) c.drawImage(o.photo, cx - r, cy - r, r * 2, r * 2);
    else {
      c.fillStyle = (o.color || '#8aa4c8') + '88'; c.fillRect(cx - r, cy - r, r * 2, r * 2);
      c.fillStyle = NAVY; c.font = '700 ' + Math.round(r * 1.05) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.initial || '?', cx, cy + 6); c.textBaseline = 'alphabetic';
    }
    c.restore();
  }
  function qrAt(c, o, x, y, size, pad) {
    c.fillStyle = '#fff'; c.beginPath(); rrPath(c, x, y, size, size, 22); c.fill();
    if (!o.qr) return;
    var n = o.qr.n, cell = Math.floor((size - pad * 2) / n), sz = cell * n, ox = x + Math.floor((size - sz) / 2), oy = y + Math.floor((size - sz) / 2);
    c.fillStyle = NAVY;
    for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (o.qr.dark(r, k)) c.fillRect(ox + k * cell, oy + r * cell, cell, cell);
  }

  // official accounts block (Instagram / X / TikTok), drawn like the profile's follow list
  var ICON = {
    instagram: 'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 6a1 1 0 110 2 1 1 0 010-2z',
    x: 'M17.7 3h3.1l-6.8 7.7L22 21h-6.3l-4.9-6.4L5.1 21H2l7.3-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.3 4.7H5.5z',
    tiktok: 'M16.6 2h-3.3v13.2a2.9 2.9 0 11-2.9-2.9c.3 0 .6 0 .9.1V9a6.2 6.2 0 106.2 6.2V8.7a7.5 7.5 0 004.2 1.3V6.8a4.3 4.3 0 01-4.2-4.8z'
  };
  var SNAME = { instagram: 'Instagram', x: 'X', tiktok: 'TikTok' };
  function socRows(c, o, x, y, w, step, F) {
    (o.socials || []).forEach(function (s, i) {
      var cy = y + i * step, t = 44, tx = x, ty = cy + (step - t) / 2;
      var g = c.createLinearGradient(tx, ty + t, tx + t, ty);
      if (s.k === 'instagram') { g.addColorStop(0, '#fdc468'); g.addColorStop(.45, '#f5576c'); g.addColorStop(.75, '#a34fd0'); g.addColorStop(1, '#4f6bed'); } else { g.addColorStop(0, '#111'); g.addColorStop(1, '#111'); }
      c.fillStyle = g; c.beginPath(); rrPath(c, tx, ty, t, t, 13); c.fill();
      c.save(); c.translate(tx + 9, ty + 9); c.scale(26 / 24, 26 / 24); c.fillStyle = '#fff'; if (typeof Path2D !== 'undefined') c.fill(new Path2D(ICON[s.k])); c.restore();
      c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = NAVY; c.font = '700 30px ' + F; c.fillText(SNAME[s.k], tx + t + 18, cy + step / 2 + 2);
      c.textAlign = 'right'; c.fillStyle = MUTED; c.font = '500 26px ' + F;
      var hw = x + w - (tx + t + 18) - c.measureText(SNAME[s.k]).width - 40; c.fillText(lines(c, s.handle, Math.max(160, hw), 1)[0], x + w, cy + step / 2 + 2);
      c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      if (i) { c.strokeStyle = 'rgba(18,48,92,.1)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, cy); c.lineTo(x + w, cy); c.stroke(); }
    });
  }
  // the three stat rows; an unset one (flagged hide) is left out
  function rowsOf(o) { return ((o && o.fields) || []).slice(0, 3).filter(function (x) { return !x.hide; }); }
  // layout numbers: ah = art height, step = spacing of the 3 stat rows, soc = style of the accounts block
  function plan(o) {
    var nr = rowsOf(o).length, n = (o && o.socials && o.socials.length) || 0, st = n ? (o.socLayout || 'tall') : 'none';
    var ah = 450, step = 84, bh = 0, foot = 150;
    if (st === 'tall') bh = 74 + n * 62 + 18;
    if (st === 'compact') { ah = 340; step = 74; bh = n * 58 + 26; }
    if (st === 'merged') { ah = 400; foot = 150 + n * 58 + 26; }
    var y3 = 200 + ah + 62 + nr * step, by = y3 + 146 + (st === 'tall' || st === 'compact' ? bh + 24 : 0);
    return { n: n, st: st, ah: ah, step: step, bh: bh, foot: foot, by: by, H: by + foot + 60 };
  }

  function draw(c, o) {
    var P = plan(o), H = P.H;
    var f = o.fields, F = o.font || 'Anuphan, sans-serif', FD = o.fontDisplay || 'Fredoka, Anuphan, sans-serif', col = o.color || '#8fd0ff';
    var X = 0, Y = 0, CW = W, CH = H;
    c.clearRect(0, 0, W, H); c.imageSmoothingEnabled = true; if ('imageSmoothingQuality' in c) c.imageSmoothingQuality = 'high';
    // foil frame in the lhan's color, cream card inside
    var fg = c.createLinearGradient(X, Y, X + CW, Y + CH); fg.addColorStop(0, '#d5ecff'); fg.addColorStop(.5, col); fg.addColorStop(1, '#8fd0ff');
    c.fillStyle = fg; c.beginPath(); rrPath(c, X, Y, CW, CH, 54); c.fill();
    c.fillStyle = '#f4f9ff'; c.beginPath(); rrPath(c, X + 22, Y + 22, CW - 44, CH - 44, 36); c.fill();

    // title bar
    c.textAlign = 'left'; c.fillStyle = NAVY; fitText(c, o.name, 520, 70, '600', FD, 36); c.fillText(o.name, X + 60, Y + 108);
    c.fillStyle = MUTED; c.font = '700 22px ' + F; spacing(c, 4); c.fillText('GMMTV · LHAN GEM', X + 62, Y + 146); spacing(c, 0);
    var rk = o.rank ? '#' + o.rank : '-';
    c.fillStyle = col; circle(c, X + CW - 130, Y + 108, 66); c.fill();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '600 54px ' + FD; c.fillText(rk, X + CW - 130, Y + 128);

    // art window
    var ax = X + 56, ay = Y + 200, aw = CW - 112, ah = P.ah;
    c.save(); c.beginPath(); rrPath(c, ax, ay, aw, ah, 26); c.clip();
    var ag = c.createLinearGradient(ax, ay, ax + aw, ay + ah); ag.addColorStop(0, col + 'cc'); ag.addColorStop(1, '#ffffffee'); c.fillStyle = ag; c.fillRect(ax, ay, aw, ah);
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (var s = 0; s < 14; s++) { var sx = ax + ((s * 211) % aw), sy = ay + ((s * 127) % ah); c.save(); c.translate(sx, sy); c.rotate(.785); c.fillRect(-9, -9, 18, 18); c.restore(); }
    photoAt(c, o, ax + aw / 2, ay + ah / 2 + 6, Math.min(205, Math.round(ah / 2 - 28)), 12, F); c.restore();
    c.strokeStyle = 'rgba(18,48,92,.18)'; c.lineWidth = 4; c.beginPath(); rrPath(c, ax, ay, aw, ah, 26); c.stroke();

    // stats
    var sy2 = ay + ah + 62; c.textAlign = 'left';
    var rws = rowsOf(o);
    for (var k = 0; k < rws.length; k++) {
      var yy = sy2 + k * P.step; c.fillStyle = MUTED; c.font = '700 28px ' + F; c.fillText(rws[k].label, ax + 6, yy);
      c.strokeStyle = 'rgba(18,48,92,.25)'; c.lineWidth = 3; c.setLineDash([3, 9]);
      var lw = c.measureText(rws[k].label).width; c.font = '700 34px ' + F; var vw = c.measureText(lines(c, rws[k].value, 560, 1)[0]).width;
      c.beginPath(); c.moveTo(ax + lw + 22, yy - 8); c.lineTo(ax + aw - 26 - vw, yy - 8); c.stroke(); c.setLineDash([]);
      c.fillStyle = NAVY; c.textAlign = 'right'; c.fillText(lines(c, rws[k].value, 560, 1)[0], ax + aw - 6, yy); c.textAlign = 'left';
    }
    var y3 = sy2 + rws.length * P.step; c.fillStyle = MUTED; c.font = '700 28px ' + F; c.fillText(f[3].label, ax + 6, y3);
    c.fillStyle = NAVY; c.font = '700 32px ' + F; lines(c, f[3].value, aw - 12, 2).forEach(function (ln, i) { c.fillText(ln, ax + 6, y3 + 44 + i * 40); });

    // footer: visits + QR
    var by = P.by; c.fillStyle = '#eef5ff'; c.beginPath(); rrPath(c, ax, by, aw, P.foot, 30); c.fill();
    if (P.st === 'merged') { c.strokeStyle = 'rgba(18,48,92,.12)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ax + 30, by + 160); c.lineTo(ax + aw - 30, by + 160); c.stroke(); socRows(c, o, ax + 30, by + 168, aw - 60, 58, F); }
    if (P.st === 'tall' || P.st === 'compact') {
      var bx = ax, bw = aw, bt = by - 24 - P.bh; c.fillStyle = '#eef5ff'; c.beginPath(); rrPath(c, bx, bt, bw, P.bh, 30); c.fill();
      if (P.st === 'tall') { c.fillStyle = MUTED; c.font = '700 22px ' + F; spacing(c, 4); c.fillText('FOLLOW', bx + 34, bt + 50); spacing(c, 0); socRows(c, o, bx + 30, bt + 66, bw - 60, 62, F); } else socRows(c, o, bx + 30, bt + 13, bw - 60, 58, F);
    }
    c.fillStyle = MUTED; c.font = '700 22px ' + F; spacing(c, 4); c.fillText('VISITS', ax + 34, by + 50); spacing(c, 0);
    c.fillStyle = NAVY; c.font = '600 64px ' + FD; c.fillText(String(o.visits).split(' · ')[0], ax + 34, by + 118);
    qrAt(c, o, ax + aw - 140, by + 10, 130, 8);
  }
  draw.size = function (o) { return [W, plan(o).H]; };
  root.drawShareCard = draw;
  if (typeof module !== 'undefined') module.exports = draw;
})(typeof window !== 'undefined' ? window : globalThis);
