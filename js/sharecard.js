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

  function draw(c, o) {
    var f = o.fields, F = o.font || 'Anuphan, sans-serif', FD = o.fontDisplay || 'Fredoka, Anuphan, sans-serif', col = o.color || '#8fd0ff';
    var X = 0, Y = 0, CW = W, CH = H;
    c.clearRect(0, 0, W, H); c.imageSmoothingEnabled = true; if ('imageSmoothingQuality' in c) c.imageSmoothingQuality = 'high';
    // foil frame in the lhan's color, cream card inside
    var fg = c.createLinearGradient(X, Y, X + CW, Y + CH); fg.addColorStop(0, '#ffe27a'); fg.addColorStop(.35, col); fg.addColorStop(.7, '#ff9ec7'); fg.addColorStop(1, '#8fd0ff');
    c.fillStyle = fg; c.beginPath(); rrPath(c, X, Y, CW, CH, 54); c.fill();
    c.fillStyle = '#fffaf0'; c.beginPath(); rrPath(c, X + 22, Y + 22, CW - 44, CH - 44, 36); c.fill();

    // title bar
    c.textAlign = 'left'; c.fillStyle = NAVY; fitText(c, o.name, 520, 70, '600', FD, 36); c.fillText(o.name, X + 60, Y + 108);
    c.fillStyle = MUTED; c.font = '700 22px ' + F; spacing(c, 4); c.fillText('GMMTV · LHAN GEM', X + 62, Y + 146); spacing(c, 0);
    var rk = o.rank ? '#' + o.rank : '-';
    c.fillStyle = col; circle(c, X + CW - 130, Y + 108, 66); c.fill();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '600 54px ' + FD; c.fillText(rk, X + CW - 130, Y + 128);

    // art window
    var ax = X + 56, ay = Y + 200, aw = CW - 112, ah = 450;
    c.save(); c.beginPath(); rrPath(c, ax, ay, aw, ah, 26); c.clip();
    var ag = c.createLinearGradient(ax, ay, ax + aw, ay + ah); ag.addColorStop(0, col + 'cc'); ag.addColorStop(1, '#ffffffee'); c.fillStyle = ag; c.fillRect(ax, ay, aw, ah);
    c.fillStyle = 'rgba(255,255,255,.55)';
    for (var s = 0; s < 14; s++) { var sx = ax + ((s * 211) % aw), sy = ay + ((s * 127) % ah); c.save(); c.translate(sx, sy); c.rotate(.785); c.fillRect(-9, -9, 18, 18); c.restore(); }
    photoAt(c, o, ax + aw / 2, ay + ah / 2 + 6, 205, 12, F); c.restore();
    c.strokeStyle = 'rgba(18,48,92,.18)'; c.lineWidth = 4; c.beginPath(); rrPath(c, ax, ay, aw, ah, 26); c.stroke();

    // stats
    var sy2 = ay + ah + 62; c.textAlign = 'left';
    for (var k = 0; k < 3; k++) {
      var yy = sy2 + k * 84; c.fillStyle = MUTED; c.font = '700 28px ' + F; c.fillText(f[k].label, ax + 6, yy);
      c.strokeStyle = 'rgba(18,48,92,.25)'; c.lineWidth = 3; c.setLineDash([3, 9]);
      var lw = c.measureText(f[k].label).width; c.font = '700 34px ' + F; var vw = c.measureText(lines(c, f[k].value, 560, 1)[0]).width;
      c.beginPath(); c.moveTo(ax + lw + 22, yy - 8); c.lineTo(ax + aw - 26 - vw, yy - 8); c.stroke(); c.setLineDash([]);
      c.fillStyle = NAVY; c.textAlign = 'right'; c.fillText(lines(c, f[k].value, 560, 1)[0], ax + aw - 6, yy); c.textAlign = 'left';
    }
    var y3 = sy2 + 3 * 84; c.fillStyle = MUTED; c.font = '700 28px ' + F; c.fillText(f[3].label, ax + 6, y3);
    c.fillStyle = NAVY; c.font = '700 32px ' + F; lines(c, f[3].value, aw - 12, 2).forEach(function (ln, i) { c.fillText(ln, ax + 6, y3 + 44 + i * 40); });

    // footer: visits + QR
    var by = Y + CH - 210; c.fillStyle = '#eef5ff'; c.beginPath(); rrPath(c, ax, by, aw, 150, 30); c.fill();
    c.fillStyle = MUTED; c.font = '700 22px ' + F; spacing(c, 4); c.fillText('VISITS', ax + 34, by + 50); spacing(c, 0);
    c.fillStyle = NAVY; c.font = '600 64px ' + FD; c.fillText(String(o.visits).split(' · ')[0], ax + 34, by + 118);
    qrAt(c, o, ax + aw - 140, by + 10, 130, 8);
  }
  draw.size = function () { return [W, H]; };
  root.drawShareCard = draw;
  if (typeof module !== 'undefined') module.exports = draw;
})(typeof window !== 'undefined' ? window : globalThis);
