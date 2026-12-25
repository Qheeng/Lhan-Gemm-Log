/* Draws the shareable ticket picture of one lhan onto a 1080x1500 canvas context.
   Pure drawing code (no DOM) so it can be tested outside the browser. */
(function (root) {
  var W = 1080, H = 1500;
  function rrPath(c, x, y, w, h, r) {
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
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
  function draw(c, o) {
    var navy = '#12305c', muted = '#7f93b3', F = o.font || 'Anuphan, sans-serif', FD = o.fontDisplay || 'Fredoka, Anuphan, sans-serif';
    function spacing(px) { if ('letterSpacing' in c) c.letterSpacing = px + 'px'; }
    // sky background
    var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#bfe3ff'); bg.addColorStop(.6, '#d3ebff'); bg.addColorStop(1, '#c4e2fb');
    c.fillStyle = bg; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,255,255,.75)';
    [[140, 1380, 70], [215, 1400, 52], [900, 1395, 64], [820, 1410, 44]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], p[2], 0, 6.283); c.fill(); });

    var X = 60, Y = 60, TW = 960, TH = 1380, BAND = 480, cut = Y + BAND;
    var X0 = 60, Y0 = 60; c.fillStyle = 'rgba(70,130,205,.28)'; c.beginPath(); rrPath(c, X0, Y0 + 12, 960, 1380, 56); c.fill();
    // ticket body with round notches on the perforation
    c.save(); c.beginPath(); rrPath(c, X, Y, TW, TH, 56);
    c.moveTo(X + 34, cut); c.arc(X, cut, 34, 0, 6.283); c.moveTo(X + TW + 34, cut); c.arc(X + TW, cut, 34, 0, 6.283);
    c.clip('evenodd');
    c.fillStyle = '#fff'; c.fillRect(X, Y, TW, TH);
    var g = c.createLinearGradient(X, Y, X + TW, Y + BAND); g.addColorStop(0, '#6ec1ff'); g.addColorStop(1, '#a9a4ff');
    c.fillStyle = g; c.fillRect(X, Y, TW, BAND);
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(X + 120, Y + 90, 90, 0, 6.283); c.fill(); c.beginPath(); c.arc(X + TW - 90, Y + 380, 120, 0, 6.283); c.fill();

    c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,.95)'; c.font = '700 26px ' + F; spacing(6);
    c.fillText('LHAN GEMM CAFÉ · ADMIT ONE', X + TW / 2, Y + 70); spacing(0);

    // photo
    var cx = X + TW / 2, cy = Y + 245, r = 105;
    c.beginPath(); c.arc(cx, cy, r + 14, 0, 6.283); c.fillStyle = '#fff'; c.fill();
    c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 6.283); c.clip();
    if (o.photo) c.drawImage(o.photo, cx - r, cy - r, r * 2, r * 2);
    else { c.fillStyle = (o.color || '#8aa4c8') + '88'; c.fillRect(cx - r, cy - r, r * 2, r * 2); c.fillStyle = navy; c.font = '700 110px ' + F; c.textBaseline = 'middle'; c.fillText(o.initial || '?', cx, cy + 6); c.textBaseline = 'alphabetic'; }
    c.restore();

    // name
    c.fillStyle = '#fff'; var fs = 84; c.font = '600 ' + fs + 'px ' + FD;
    while (c.measureText(o.name).width > TW - 120 && fs > 40) { fs -= 4; c.font = '600 ' + fs + 'px ' + FD; }
    c.fillText(o.name, cx, Y + 440);

    // perforation
    c.strokeStyle = '#cfe0f5'; c.lineWidth = 5; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(X + 50, cut); c.lineTo(X + TW - 50, cut); c.stroke(); c.setLineDash([]);

    // fields
    c.textAlign = 'left';
    function field(label, value, x, y, maxW, maxLines) {
      c.fillStyle = muted; c.font = '700 26px ' + F; spacing(3); c.fillText(label, x, y); spacing(0);
      c.fillStyle = navy; c.font = '700 44px ' + F;
      lines(c, value, maxW, maxLines || 1).forEach(function (ln, i) { c.fillText(ln, x, y + 58 + i * 56); });
    }
    var f = o.fields, L = X + 70;
    field(f[0].label, f[0].value, L, cut + 90, 400); field(f[1].label, f[1].value, X + 500, cut + 90, 400);
    field(f[2].label, f[2].value, L, cut + 250, TW - 140);
    field(f[3].label, f[3].value, L, cut + 410, TW - 140, 2);

    // stub: visits + QR
    var SY = Y + TH - 330;
    c.fillStyle = '#f4f9ff'; c.beginPath(); rrPath(c, X + 50, SY, TW - 100, 250, 36); c.fill();
    c.fillStyle = muted; c.font = '700 24px ' + F; spacing(4); c.fillText('VISITS', X + 90, SY + 70); spacing(0);
    c.fillStyle = navy; c.font = '600 62px ' + FD; c.fillText(o.visits, X + 90, SY + 150);
    c.fillStyle = muted; c.font = '500 26px ' + F; c.fillText(o.host || '', X + 90, SY + 200);
    var qs = 200, qx = X + TW - 50 - 25 - qs - 20, qy = SY + 25;
    c.fillStyle = '#fff'; c.beginPath(); rrPath(c, qx, qy, qs + 20, qs, 22); c.fill();
    if (o.qr) {
      var n = o.qr.n, cell = Math.floor((qs - 24) / n), sz = cell * n, ox = qx + 10 + Math.floor((qs - sz) / 2), oy = qy + Math.floor((qs - sz) / 2);
      c.fillStyle = navy;
      for (var rr = 0; rr < n; rr++) for (var cc = 0; cc < n; cc++) if (o.qr.dark(rr, cc)) c.fillRect(ox + cc * cell, oy + rr * cell, cell, cell);
    }
    c.restore();

    c.textAlign = 'center'; c.fillStyle = '#4a6285'; c.font = '600 28px ' + F; c.fillText('Lhan Gemm Café Log', W / 2, H - 28);
  }
  draw.W = W; draw.H = H;
  root.drawShareCard = draw;
  if (typeof module !== 'undefined') module.exports = draw;
})(typeof window !== 'undefined' ? window : globalThis);
