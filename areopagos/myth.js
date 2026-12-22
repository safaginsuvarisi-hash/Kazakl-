// Areopagos — Oresteia dünyası: kostümler, mekânlar, efektler
Object.assign(KINDS, {
  agam: { skin: '#b9845a', cloth: '#8a1f22', border: '#e0b23a', hair: 'curly', hairCol: '#2a1e16', beard: 'full', beardCol: '#2a1e16', body: 'himation', head2: 'diadem' },
  klyt: { skin: '#c49670', cloth: '#5a2a5e', hair: 'bun', hairCol: '#1a0e08', body: 'dress', fem: 1, greek: 1, head2: 'diadem' },
  klytG: { skin: '#9aaac0', cloth: '#5a6a8a', hair: 'bun', hairCol: '#3a4a5a', body: 'dress', fem: 1, greek: 1, head2: 'diadem' },
  ifig: { skin: '#d0a07a', cloth: '#f2ede0', hair: 'long', hairCol: '#4a2e18', body: 'dress', fem: 1, greek: 1, head2: 'flowers' },
  elektra: { skin: '#b98258', cloth: '#4a4038', hair: 'long', hairCol: '#1a100a', body: 'dress', fem: 1, greek: 1 },
  orestes: { skin: '#b07a52', cloth: '#2a3a5a', hair: 'curly', hairCol: '#1a120c', beard: 'short', beardCol: '#1a120c', body: 'tunic', clean: 1, pants: '#3a2a1a', sleeve: '#2a3a5a', cape: '#5a2a1a' },
  pylades: { skin: '#a8724c', cloth: '#6a5a3a', hair: 'curly', hairCol: '#3a2a1a', body: 'tunic', clean: 1, pants: '#3a2a1a', sleeve: '#6a5a3a' },
  kahin: { skin: '#b08860', cloth: '#ece4d0', border: '#4a3a6a', hair: 'bald', beard: 'full', beardCol: '#e8e2d4', body: 'himation', old: 1, head2: 'laurel' },
  apollon: { skin: '#e0b088', cloth: '#f4eee0', border: '#e0b23a', hair: 'curly', hairCol: '#d8a838', body: 'himation', head2: 'laurel' },
  athena: { skin: '#e0b896', cloth: '#ece6d6', hair: 'long', hairCol: '#3a2414', body: 'dress', fem: 1, greek: 1, head2: 'chelmet' },
  erinys: { skin: '#7e8496', cloth: '#16121c', hair: 'snakes', hairCol: '#2a3a24', body: 'dress', fem: 1, greek: 1 },
  asker: { skin: '#b07a52', cloth: '#8a2a22', hair: 'short', hairCol: '#1a100a', beard: 'short', body: 'tunic', clean: 1, pants: '#6a4a2a', head2: 'ghelmet' },
});
function headBack(g, k, o) {
  if (k.hair === 'snakes') { const t = o.t || 0; for (let i = 0; i < 9; i++) { const a = -PI * 0.95 + i * 0.13 * PI, L = 120 + (i % 3) * 30; g.save(); g.rotate(a + PI / 2 + Math.sin(t * 3 + i) * 0.1); g.strokeStyle = k.hairCol; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -50); for (let s = 1; s <= 6; s++) g.lineTo(Math.sin(s * 1.3 + t * 5 + i) * 16, -50 - s * L / 6); g.stroke(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); const hx = Math.sin(6 * 1.3 + t * 5 + i) * 16, hy = -50 - L; g.fillStyle = '#3a5a2a'; g.beginPath(); g.ellipse(hx, hy, 12, 18, 0, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = '#e83020'; g.beginPath(); g.arc(hx + 4, hy - 4, 3, 0, PI * 2); g.fill(); g.restore(); } }
  if (k.head2 === 'chelmet') { // tüylü sorguç
    g.save(); g.beginPath(); g.moveTo(-90, -120); g.quadraticCurveTo(-40, -230, 70, -150); g.quadraticCurveTo(-10, -175, -90, -120); g.closePath(); g.fillStyle = '#b8231a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 2; for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(-80 + i * 14, -126 - i * 2); g.lineTo(-60 + i * 12, -200 + i * 4); g.stroke(); } g.restore(); }
  if (k.head2 === 'ghelmet') { g.save(); g.beginPath(); g.moveTo(-70, -100); g.quadraticCurveTo(-20, -190, 60, -110); g.quadraticCurveTo(0, -140, -70, -100); g.fillStyle = '#c8352a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.restore(); }
}
function headFront(g, k, o) {
  if (k.head2 === 'diadem') { const gr = g.createLinearGradient(0, -100, 0, -50); gr.addColorStop(0, '#ffe58a'); gr.addColorStop(1, '#b8861e'); g.beginPath(); g.moveTo(-66, -52); g.lineTo(52, -50); g.lineTo(46, -74); for (let x = 46; x > -66; x -= 18) { g.lineTo(x - 9, -96); g.lineTo(x - 18, -74); } g.lineTo(-66, -70); g.closePath(); g.fillStyle = gr; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = '#b8231a'; g.beginPath(); g.arc(-4, -64, 7, 0, PI * 2); g.fill(); }
  if (k.head2 === 'laurel' || k.head2 === 'flowers') { const c = k.head2 === 'laurel' ? '#6a8a3a' : '#e8e0f0'; for (let i = 0; i < 11; i++) { const a = PI * 1.05 + i * 0.09 * PI, x = Math.cos(a) * 70, y = Math.sin(a) * 52 - 22; g.save(); g.translate(x, y); g.rotate(a + PI / 2); g.fillStyle = k.head2 === 'flowers' && i % 2 ? '#e86a8a' : c; g.beginPath(); g.ellipse(0, 0, 9, 20, 0.5, 0, PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); g.restore(); } }
  if (k.head2 === 'chelmet' || k.head2 === 'ghelmet') {
    const gr = g.createLinearGradient(-80, 0, 60, 0); gr.addColorStop(0, '#8a5a14'); gr.addColorStop(0.5, '#ffd870'); gr.addColorStop(1, '#a8761e');
    g.beginPath(); g.moveTo(60, -30); g.quadraticCurveTo(66, -100, 10, -118); g.quadraticCurveTo(-60, -124, -82, -60); g.lineTo(-84, 30); g.lineTo(-50, 40); g.lineTo(-40, -20); g.lineTo(30, -42); g.closePath(); g.fillStyle = gr; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    if (k.head2 === 'chelmet') { g.beginPath(); g.moveTo(-60, -60); g.lineTo(50, -64); g.strokeStyle = '#7a5210'; g.lineWidth = 6; g.stroke(); }
  }
  if (k.hair === 'snakes') { g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(34, -6, 0, 34, -6, 40); rg.addColorStop(0, 'rgba(255,40,20,0.95)'); rg.addColorStop(1, 'rgba(255,0,0,0)'); g.fillStyle = rg; g.fillRect(-10, -50, 90, 90); g.restore(); }
}
// kanatlı Erinys
function erinys(g, x, y, s, o = {}) {
  const t = o.t || 0, f = Math.sin(t * 6 + x) * 0.25, dir = o.dir || 1;
  g.save(); g.translate(x, y - (o.fly || 0)); g.scale(s * dir, s); g.strokeStyle = INK; g.lineWidth = 4 / s * s;
  for (const [sgn, sh] of [[-1, 0.7], [1, 1]]) { g.save(); g.translate(-20, -720); g.rotate(sgn * 0.1 - 0.4 + f * sgn); g.fillStyle = shade('#1e1a26', sh); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-260, -320, -520, -200); for (let i = 0; i < 5; i++) { g.lineTo(-470 + i * 90, -60 + i * 30); g.lineTo(-440 + i * 90, -150 + i * 30); } g.lineTo(0, 60); g.closePath(); g.fill(); g.stroke(); g.restore(); }
  g.restore();
  fig(g, x, y - (o.fly || 0), s, 'erinys', { noShadow: o.fly ? 1 : 0, dir, armF: o.armF || [1.4 + Math.sin(t * 4 + x) * 0.2, -0.2], armB: o.armB || [1.6, -0.3], handF: 'open', handB: 'open', talk: o.talk || 0, expr: 'angry', t, blink: 0 });
}
// Athena aksesuarları
const athSpear = (g, x, y) => { g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = '#6a4626'; g.fillRect(-7, -620, 14, 900); g.strokeRect(-7, -620, 14, 900); g.fillStyle = '#e0b23a'; g.beginPath(); g.moveTo(-22, -620); g.lineTo(0, -740); g.lineTo(22, -620); g.closePath(); g.fill(); g.stroke(); g.restore(); };
const athShield = (g, x, y) => { g.save(); g.translate(x, y); g.strokeStyle = INK; g.lineWidth = 5; const gr = g.createRadialGradient(-30, -30, 10, 0, 0, 170); gr.addColorStop(0, '#ffe08a'); gr.addColorStop(1, '#9a6a14'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 160, 0, PI * 2); g.fill(); g.stroke(); g.beginPath(); g.arc(0, 0, 120, 0, PI * 2); g.stroke(); // baykuş
  g.fillStyle = '#5a3a1a'; g.beginPath(); g.ellipse(0, 10, 50, 66, 0, 0, PI * 2); g.fill(); g.fillStyle = '#f4ead0'; g.beginPath(); g.arc(-20, -16, 16, 0, PI * 2); g.arc(20, -16, 16, 0, PI * 2); g.fill(); g.fillStyle = '#1a0e08'; g.beginPath(); g.arc(-20, -16, 7, 0, PI * 2); g.arc(20, -16, 7, 0, PI * 2); g.fill(); g.restore(); };
function owl(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4; const w = Math.sin(t * 2) * 0.05; g.rotate(w); g.fillStyle = '#7a5a3a'; g.beginPath(); g.ellipse(0, -60, 50, 70, 0, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = '#c8a878'; g.beginPath(); g.ellipse(0, -40, 30, 40, 0, 0, PI * 2); g.fill(); g.fillStyle = '#f4ead0'; g.beginPath(); g.arc(-18, -86, 17, 0, PI * 2); g.arc(18, -86, 17, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = '#e0a020'; g.beginPath(); g.arc(-18, -86, 9, 0, PI * 2); g.arc(18, -86, 9, 0, PI * 2); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(-18, -86, 4, 0, PI * 2); g.arc(18, -86, 4, 0, PI * 2); g.fill(); g.fillStyle = '#c8901a'; g.beginPath(); g.moveTo(-6, -72); g.lineTo(6, -72); g.lineTo(0, -58); g.fill(); g.restore(); }
const daggerP = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(PI); g.strokeStyle = INK; g.lineWidth = 3; g.fillStyle = '#4a2e18'; g.fillRect(-7, -10, 14, 60); g.fillStyle = '#c9962e'; g.fillRect(-22, -14, 44, 10); g.fillStyle = '#d8dce0'; g.beginPath(); g.moveTo(-9, -14); g.lineTo(0, -120); g.lineTo(9, -14); g.closePath(); g.fill(); g.stroke(); g.restore(); };
const pebbleP = (g, x, y, c = '#f0ece0') => { g.save(); g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, 16, 12, 0.3, 0, PI * 2); g.fill(); g.stroke(); g.restore(); };
function urn(g, x, y, s, c = '#8a4a22') { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-60, -260); g.lineTo(60, -260); g.quadraticCurveTo(140, -180, 110, -80); g.quadraticCurveTo(80, 0, 0, 0); g.quadraticCurveTo(-80, 0, -110, -80); g.quadraticCurveTo(-140, -180, -60, -260); g.closePath(); const gr = g.createLinearGradient(-120, 0, 120, 0); gr.addColorStop(0, shade(c, 0.6)); gr.addColorStop(0.45, shade(c, 1.3)); gr.addColorStop(1, shade(c, 0.6)); g.fillStyle = gr; g.fill(); g.stroke(); g.fillStyle = '#1a0e06'; g.fillRect(-100, -170, 200, 40); g.beginPath(); g.ellipse(0, -260, 60, 14, 0, 0, PI * 2); g.fillStyle = '#0a0503'; g.fill(); g.stroke(); g.restore(); }
function torchG(g, x, y, s, t, k = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#4a2e18'; g.strokeStyle = INK; g.lineWidth = 4; g.fillRect(-10, 0, 20, 160); g.strokeRect(-10, 0, 20, 160); const f = 1 + 0.15 * Math.sin(t * 13 + k) + 0.1 * Math.sin(t * 7.3 + k); g.beginPath(); g.moveTo(-26, 0); g.quadraticCurveTo(-32 * f, -64 * f, 0, -120 * f); g.quadraticCurveTo(32 * f, -64 * f, 26, 0); g.closePath(); g.fillStyle = '#ffb030'; g.fill(); g.beginPath(); g.moveTo(-12, 0); g.quadraticCurveTo(-14, -40 * f, 0, -66 * f); g.quadraticCurveTo(14, -40 * f, 12, 0); g.fillStyle = '#fff0b0'; g.fill(); g.restore(); sunGlow(g, x, y - 40 * s, 380 * s, 0.5 + 0.1 * Math.sin(t * 9 + k), '255,150,60'); }
function steam(g, t, a = 1, x0 = 0, w = 1920) { g.save(); for (let i = 0; i < 22; i++) { const ph = (t * 0.08 + hash(i)) % 1; g.fillStyle = `rgba(240,230,220,${0.12 * a * Math.sin(ph * PI)})`; g.beginPath(); g.arc(x0 + hash(i + 2) * w, 1100 - ph * 1000, 120 + ph * 200, 0, PI * 2); g.fill(); } g.restore(); }
function lightning(g, x, t, seed) { g.save(); g.strokeStyle = 'rgba(255,250,240,0.95)'; g.lineWidth = 6; g.shadowColor = '#c8d8ff'; g.shadowBlur = 30; g.beginPath(); let px = x, py = -40; g.moveTo(px, py); srand(seed); for (let i = 0; i < 9; i++) { px += (rnd() - 0.5) * 160; py += 70 + rnd() * 50; g.lineTo(px, py); } g.stroke(); g.restore(); }
function snake(g, x, y, s, t, dir = 1) { g.save(); g.translate(x, y); g.scale(s * dir, s); g.strokeStyle = '#2a4a1e'; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 20; i++) { const xx = -300 + i * 30, yy = Math.sin(i * 0.7 + t * 4) * 30; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.strokeStyle = '#4a7a2e'; g.lineWidth = 18; g.stroke(); const hy = Math.sin(20 * 0.7 + t * 4) * 30; g.fillStyle = '#2a4a1e'; g.beginPath(); g.ellipse(310, hy, 40, 26, 0, 0, PI * 2); g.fill(); g.fillStyle = '#e83020'; g.beginPath(); g.arc(325, hy - 8, 5, 0, PI * 2); g.fill(); g.strokeStyle = '#c82020'; g.lineWidth = 4; g.beginPath(); g.moveTo(350, hy); g.lineTo(380, hy - 6); g.moveTo(350, hy); g.lineTo(380, hy + 6); g.stroke(); g.restore(); }

// ---------- mekânlar ----------
let MEG, LION, TOMB, DELF, AREO, AULI, CAVE;
function skyG(g, ww, c1, c2, y1 = 1300) { const gr = g.createLinearGradient(0, 0, 0, y1); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, ww, y1); }
function stones(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = 'rgba(40,30,20,0.35)'; g.lineWidth = 3; srand((x + y) | 0); for (let yy = y; yy < y + h; yy += 90) { g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); let xx = x + rnd() * 80; while (xx < x + w) { g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + 10, yy + 90); g.stroke(); xx += 110 + rnd() * 90; } } g.restore(); }
function megaronBG() { // Miken sarayı içi: aşağı incelen kırmızı sütunlar, freskler, ocak
  if (MEG) return MEG; const WW = 3400, c = mkC(WW, WH), g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, 1600); gr.addColorStop(0, '#3a1a10'); gr.addColorStop(1, '#6a3420'); g.fillStyle = gr; g.fillRect(0, 0, WW, 1600);
  // fresk bandı: spiral + dalga
  g.fillStyle = '#c8a870'; g.fillRect(0, 760, WW, 220); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(0, 760, WW, 220);
  g.strokeStyle = '#2a4a6a'; g.lineWidth = 10; for (let x = 60; x < WW; x += 140) { g.beginPath(); for (let a = 0; a < PI * 3; a += 0.2) { const r = 8 + a * 9; g.lineTo(x + Math.cos(a) * r, 870 + Math.sin(a) * r); } g.stroke(); }
  g.fillStyle = '#8a2a22'; g.fillRect(0, 980, WW, 40); g.fillStyle = '#e8dcc0'; g.fillRect(0, 720, WW, 40);
  // sütunlar
  for (let i = 0; i < 8; i++) { const x = 200 + i * 440; g.beginPath(); g.moveTo(x - 70, 380); g.lineTo(x + 70, 380); g.lineTo(x + 46, 1580); g.lineTo(x - 46, 1580); g.closePath(); const cg = g.createLinearGradient(x - 70, 0, x + 70, 0); cg.addColorStop(0, '#6a1a14'); cg.addColorStop(0.5, '#c8352a'); cg.addColorStop(1, '#5a1410'); g.fillStyle = cg; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.fillStyle = '#1a0e08'; g.beginPath(); g.ellipse(x, 360, 100, 40, 0, 0, PI * 2); g.fill(); g.stroke(); g.fillRect(x - 110, 300, 220, 50); g.strokeRect(x - 110, 300, 220, 50); }
  g.fillStyle = '#2a1208'; g.fillRect(0, 0, WW, 300);
  gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#8a6a4a'); gr.addColorStop(1, '#4a3420'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  g.strokeStyle = 'rgba(40,20,10,0.3)'; g.lineWidth = 3; for (let x = -400; x < WW + 400; x += 160) { g.beginPath(); g.moveTo(x, 1600); g.lineTo(x + (x - 1700) * 0.5, WH); g.stroke(); }
  MEG = { c, WW }; return MEG;
}
function lionGateBG() { // Aslanlı Kapı dışı
  if (LION) return LION; const WW = 3400, c = mkC(WW, WH), g = c.getContext('2d');
  skyG(g, WW, '#d88a5a', '#f6d8a8', 1400);
  g.fillStyle = '#8a7a6a'; g.beginPath(); g.moveTo(0, 1200); for (let x = 0; x <= WW; x += 100) g.lineTo(x, 1050 - 200 * Math.abs(Math.sin(x * 0.0015))); g.lineTo(WW, 1600); g.lineTo(0, 1600); g.fill();
  stones(g, 600, 500, 900, 1100, '#b8a68a'); stones(g, 2100, 500, 900, 1100, '#b8a68a'); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(600, 500, 900, 1100); g.strokeRect(2100, 500, 900, 1100);
  stones(g, 1500, 400, 600, 400, '#c4b296'); g.strokeRect(1500, 400, 600, 400);
  // kapı açıklığı
  g.fillStyle = '#1a120c'; g.fillRect(1560, 900, 480, 700); g.strokeRect(1560, 900, 480, 700);
  g.fillStyle = '#a8967a'; g.fillRect(1520, 820, 560, 90); g.strokeRect(1520, 820, 560, 90);
  // aslan üçgeni
  g.fillStyle = '#9a8a6e'; g.beginPath(); g.moveTo(1560, 820); g.lineTo(1800, 470); g.lineTo(2040, 820); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#7a6a52'; g.beginPath(); g.moveTo(1760, 800); g.lineTo(1840, 800); g.lineTo(1830, 560); g.lineTo(1770, 560); g.closePath(); g.fill(); g.stroke();
  for (const sg of [-1, 1]) { g.save(); g.translate(1800, 0); g.scale(sg, 1); g.fillStyle = '#857558'; g.beginPath(); g.moveTo(60, 800); g.quadraticCurveTo(60, 640, 110, 600); g.quadraticCurveTo(170, 560, 200, 640); g.lineTo(220, 800); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(120, 580, 40, 0, PI * 2); g.fill(); g.stroke(); g.restore(); }
  let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#a8946a'); gr.addColorStop(1, '#6a5a3a'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  LION = { c, WW }; return LION;
}
function tombBG() { // alacakaranlıkta mezar höyüğü
  if (TOMB) return TOMB; const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d');
  skyG(g, WW, '#3a2a4a', '#c86a4a', 1450);
  g.fillStyle = '#4a3a3a'; g.beginPath(); g.moveTo(0, 1350); for (let x = 0; x <= WW; x += 80) g.lineTo(x, 1250 - 120 * Math.abs(Math.sin(x * 0.002 + 1))); g.lineTo(WW, 1600); g.lineTo(0, 1600); g.fill();
  g.fillStyle = '#5a4a3a'; g.beginPath(); g.ellipse(1600, 1600, 620, 300, 0, PI, 0); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#8a7a6a'; g.fillRect(1520, 1180, 160, 240); g.strokeRect(1520, 1180, 160, 240);
  // kurumuş ağaç
  g.strokeStyle = '#1e140e'; g.lineCap = 'round'; const br = (x, y, a, l, w) => { if (l < 30) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); br(x2, y2, a - 0.45, l * 0.72, w * 0.7); br(x2, y2, a + 0.4, l * 0.68, w * 0.7); }; br(2500, 1600, -PI / 2, 300, 34);
  let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#4a3a2a'); gr.addColorStop(1, '#2a1e14'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  TOMB = { c, WW }; return TOMB;
}
function delphiBG() { // dağ yamacında tapınak, gece
  if (DELF) return DELF; const WW = 3400, c = mkC(WW, WH), g = c.getContext('2d');
  skyG(g, WW, '#141a34', '#3a3a5a', 1300);
  g.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 120; i++) g.fillRect(hash(i) * WW, hash(i + 3) * 800, 2, 2);
  g.fillStyle = '#2a2a3a'; g.beginPath(); g.moveTo(0, 1100); g.lineTo(700, 500); g.lineTo(1300, 900); g.lineTo(2100, 380); g.lineTo(3400, 1000); g.lineTo(3400, 1600); g.lineTo(0, 1600); g.fill();
  // tapınak
  g.fillStyle = '#d8d0c0'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(900, 1520, 1600, 80); g.strokeRect(900, 1520, 1600, 80); g.fillRect(940, 1460, 1520, 60); g.strokeRect(940, 1460, 1520, 60);
  for (let i = 0; i < 8; i++) { const x = 1000 + i * 200; const cg = g.createLinearGradient(x - 40, 0, x + 40, 0); cg.addColorStop(0, '#a8a090'); cg.addColorStop(0.5, '#f0e8d8'); cg.addColorStop(1, '#988f80'); g.fillStyle = cg; g.fillRect(x - 40, 820, 80, 640); g.strokeRect(x - 40, 820, 80, 640); g.fillStyle = '#d8d0c0'; g.fillRect(x - 56, 800, 112, 30); g.strokeRect(x - 56, 800, 112, 30); }
  g.fillStyle = '#d8d0c0'; g.fillRect(940, 720, 1520, 90); g.strokeRect(940, 720, 1520, 90); g.beginPath(); g.moveTo(920, 720); g.lineTo(1700, 520); g.lineTo(2480, 720); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(1040, 830, 1320, 630);
  let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#5a5248'); gr.addColorStop(1, '#2a2620'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  DELF = { c, WW }; return DELF;
}
function areoBG() { // Areopagos: kayalık tepe, oyulmuş taş sıralar, arkada Akropolis
  if (AREO) return AREO; const WW = 3600, c = mkC(WW, WH), g = c.getContext('2d');
  skyG(g, WW, '#0e1228', '#3a2a40', 1300);
  g.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 160; i++) g.fillRect(hash(i) * WW, hash(i + 3) * 900, 2, 2);
  g.fillStyle = '#f4ecd8'; g.beginPath(); g.arc(2900, 260, 70, 0, PI * 2); g.fill();
  // Akropolis tepesi ve tapınak siluetleri
  g.fillStyle = '#2a2232'; g.beginPath(); g.moveTo(1800, 1200); g.quadraticCurveTo(2000, 880, 2400, 860); g.lineTo(3100, 860); g.quadraticCurveTo(3400, 900, 3600, 1200); g.fill();
  g.fillStyle = '#3a3044'; g.fillRect(2450, 700, 520, 160); g.beginPath(); g.moveTo(2430, 700); g.lineTo(2710, 610); g.lineTo(2990, 700); g.fill(); for (let x = 2470; x < 2960; x += 50) { g.fillStyle = '#2a2232'; g.fillRect(x, 720, 14, 140); }
  // kaya tepe
  g.fillStyle = '#4a4048'; g.beginPath(); g.moveTo(0, 1300); g.quadraticCurveTo(600, 1050, 1500, 1120); g.quadraticCurveTo(2300, 1180, 3600, 1350); g.lineTo(3600, 1600); g.lineTo(0, 1600); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  // taş sıralar (yarım daire)
  for (let r = 0; r < 3; r++) { g.fillStyle = shade('#8a8078', 1 - r * 0.1); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.ellipse(1800, 1640, 1300 - r * 200, 260 - r * 40, 0, PI, 0); g.lineTo(1800 + 1300 - r * 200 - 120, 1640); g.ellipse(1800, 1640, 1180 - r * 200, 210 - r * 40, 0, 0, PI, true); g.closePath(); g.fill(); g.stroke(); }
  let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#6a6058'); gr.addColorStop(1, '#3a3430'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  g.strokeStyle = 'rgba(20,15,10,0.3)'; for (let i = 0; i < 30; i++) { g.beginPath(); g.moveTo(hash(i) * WW, 1620 + hash(i + 1) * 280); g.lineTo(hash(i) * WW + 60, 1640 + hash(i + 1) * 280); g.stroke(); }
  AREO = { c, WW }; return AREO;
}
function aulisBG(g, ox, t, o = {}) { seaBG(g, ox, t, { sky1: o.sky1 || '#5a5a7a', sky2: o.sky2 || '#d8b890', land: 1 }); for (let i = 0; i < 7; i++) greekShip(g, 700 + i * 520 - ox * 0.6, 1000 + (i % 2) * 40, 0.32 + (i % 3) * 0.04, o.still ? 0 : t, {}); g.fillStyle = '#b8a07a'; g.fillRect(-2000, 1350, 7000, 1000); g.fillStyle = 'rgba(80,60,40,0.3)'; g.fillRect(-2000, 1350, 7000, 16); }
function altar(g, x, y, s, t, fire = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#d8d0c0'; g.fillRect(-160, -220, 320, 220); g.strokeRect(-160, -220, 320, 220); g.fillRect(-190, -250, 380, 40); g.strokeRect(-190, -250, 380, 40); g.fillStyle = '#b8b0a0'; for (let x = -130; x < 140; x += 65) { g.beginPath(); g.arc(x, -120, 20, 0, PI * 2); g.fill(); g.stroke(); } g.restore(); if (fire) brazier(g, x, y - 250 * s, s * 1.2, t, 7); }
function caveBG() { if (CAVE) return CAVE; const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d'); skyG(g, WW, '#1a1430', '#4a2a3a', 1300); g.fillStyle = '#3a3238'; g.beginPath(); g.moveTo(0, 1500); g.quadraticCurveTo(900, 700, 1700, 760); g.quadraticCurveTo(2500, 800, 3200, 1400); g.lineTo(3200, 1600); g.lineTo(0, 1600); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); g.beginPath(); g.ellipse(1700, 1600, 360, 460, 0, PI, 0); g.fillStyle = '#0a0606'; g.fill(); g.stroke(); let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#5a5048'); gr.addColorStop(1, '#2a2420'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600); CAVE = { c, WW }; return CAVE; }
