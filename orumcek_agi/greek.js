// Atina / İskit sahneleri ve örümcek ağı
// ---------- ÖRÜMCEK AĞI (ekran koordinatı 1920x1080) ----------
const GREEK = 'ΝΟΜΟΣΔΙΚΗΘΕΜΙΣΣΟΛΩΝΑΘΗΝΑΙΠΟΛΙΣΔΗΜΟΣ';
function webGeom(cx, cy, R, seed = 3) {
  srand(seed); const N = 22, rad = [], rings = [];
  for (let i = 0; i < N; i++) rad.push(i / N * PI * 2 + (rnd() - 0.5) * 0.12);
  for (let r = 40; r < R; r *= 1.13) rings.push(r + 6 * rnd());
  return { cx, cy, R, rad, rings, N };
}
function bend(px, py, holes) { for (const h of holes) { const dx = px - h.x, dy = py - h.y, d = Math.hypot(dx, dy); if (d < h.r && h.r > 1) { const k = h.r / Math.max(d, 1); px = h.x + dx * k; py = h.y + dy * k; } } return [px, py]; }
function drawWeb(g, W0, t, o = {}) {
  const { cx, cy, R, rad, rings } = W0, holes = o.holes || [], vib = o.vib || 0, alpha = o.alpha ?? 1;
  g.save(); g.globalAlpha = alpha; g.lineCap = 'round';
  const glow = (pathFn, w) => { g.strokeStyle = 'rgba(255,220,150,0.18)'; g.lineWidth = w * 4; pathFn(); g.stroke(); g.strokeStyle = 'rgba(255,240,205,0.85)'; g.lineWidth = w; pathFn(); g.stroke(); };
  const P = (a, r) => { let x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.92; const wv = vib * Math.sin(t * 40 + r * 0.05) * Math.exp(-r / 500); return bend(x + wv, y + wv * 0.5, holes); };
  // radyaller
  for (const a of rad) glow(() => { g.beginPath(); for (let r = 0; r <= R; r += 20) { const [x, y] = P(a, r); r ? g.lineTo(x, y) : g.moveTo(x, y); } }, 2.2);
  // spiraller
  rings.forEach((r, j) => glow(() => { g.beginPath(); for (let i = 0; i <= rad.length; i++) { const a0 = rad[i % rad.length], a1 = rad[(i + 1) % rad.length] + (i + 1 >= rad.length ? PI * 2 : 0); for (let s = 0; s <= 6; s++) { const a = lerp(a0 + (i >= rad.length ? PI * 2 : 0), a1, s / 6), sag = Math.sin(s / 6 * PI) * r * 0.035; const [x, y] = P(a, r - sag); (i === 0 && s === 0) ? g.moveTo(x, y) : g.lineTo(x, y); } } }, 1.5));
  // ip üstünde yunan harfleri
  if (o.letters !== false) { g.fillStyle = 'rgba(255,236,190,0.55)'; g.font = '18px serif'; g.textAlign = 'center'; srand(9);
    rings.forEach((r, j) => { if (j % 2) return; for (let i = 0; i < rad.length; i += 3) { const a = rad[i] + 0.12; const [x, y] = P(a, r); g.fillText(GREEK[(i + j * 3) % GREEK.length], x, y - 6); } }); }
  // çiy damlaları
  srand(13); g.fillStyle = 'rgba(255,250,230,0.9)'; for (let i = 0; i < 70; i++) { const a = rad[(rnd() * rad.length) | 0], r = rings[(rnd() * rings.length) | 0]; const [x, y] = P(a, r); g.beginPath(); g.arc(x, y, 2 + rnd() * 2.5, 0, PI * 2); g.fill(); }
  g.restore();
}
function webBG(g, t, tint = '#3a2410', col = null) {
  const gr = g.createRadialGradient(960, 480, 100, 960, 540, 1300); gr.addColorStop(0, col || '#8a5a2a'); gr.addColorStop(1, tint); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  srand(21); for (let i = 0; i < 34; i++) { const x = rnd() * W, y = rnd() * H, r = 30 + rnd() * 90; const bg = g.createRadialGradient(x, y, 0, x, y, r); const a = 0.06 + rnd() * 0.12; bg.addColorStop(0, `rgba(255,${(180 + rnd() * 60) | 0},120,${a})`); bg.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = bg; g.beginPath(); g.arc(x + Math.sin(t * 0.3 + i) * 10, y, r, 0, PI * 2); g.fill(); }
  // flu zeytin dalları
  g.save(); g.filter = 'blur(10px)'; g.fillStyle = 'rgba(40,50,25,0.55)'; for (let i = 0; i < 9; i++) { g.save(); g.translate(i < 5 ? -40 : W + 40, 100 + i * 110); g.rotate(i < 5 ? 0.4 : -0.4 + PI); g.beginPath(); g.ellipse(120, 0, 160, 34, 0, 0, PI * 2); g.fill(); g.restore(); } g.filter = 'none'; g.restore();
}
function fly(g, x, y, s, t, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  const fl = o.stuck ? Math.sin(t * 45) * 0.5 : Math.sin(t * 70) * 0.9;
  g.fillStyle = 'rgba(220,230,240,0.45)'; g.strokeStyle = 'rgba(40,40,50,0.6)'; g.lineWidth = 1.5;
  for (const sgn of [-1, 1]) { g.save(); g.rotate(sgn * (0.5 + fl * 0.5)); g.beginPath(); g.ellipse(0, -22, 9, 22, 0, 0, PI * 2); g.fill(); g.stroke(); g.restore(); }
  g.fillStyle = '#3a3a40'; g.beginPath(); g.ellipse(0, 6, 9, 15, 0, 0, PI * 2); g.fill();
  g.fillStyle = '#2a2a2e'; g.beginPath(); g.arc(0, -10, 8, 0, PI * 2); g.fill();
  g.fillStyle = '#8a2a22'; g.beginPath(); g.arc(-4, -13, 3.5, 0, PI * 2); g.arc(4, -13, 3.5, 0, PI * 2); g.fill();
  g.strokeStyle = '#2a2a2e'; g.lineWidth = 2; for (let i = 0; i < 3; i++) for (const sgn of [-1, 1]) { const k = o.stuck ? Math.sin(t * 30 + i) * 4 : 0; g.beginPath(); g.moveTo(sgn * 6, i * 6); g.lineTo(sgn * (16 + k), i * 8 + 6); g.stroke(); }
  if (o.wheat) { g.strokeStyle = '#c9a23a'; g.lineWidth = 2; g.beginPath(); g.moveTo(4, 14); g.lineTo(10, 30); g.stroke(); g.fillStyle = '#e0bb4a'; g.beginPath(); g.ellipse(10, 34, 3, 6, 0.3, 0, PI * 2); g.fill(); }
  g.restore();
}
function beetle(g, x, y, s, t, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot || 0);
  const c1 = o.c1 || '#f2c650', c2 = o.c2 || '#2a8a5a';
  // kanatlar (zar)
  const wb = Math.sin(t * 60) * 0.35; g.fillStyle = 'rgba(230,240,255,0.35)'; g.strokeStyle = 'rgba(255,255,255,0.4)';
  for (const sgn of [-1, 1]) { g.save(); g.rotate(sgn * (1.0 + wb)); g.beginPath(); g.ellipse(0, -60, 22, 62, 0, 0, PI * 2); g.fill(); g.stroke(); g.restore(); }
  // bacaklar
  g.strokeStyle = '#2a1a0a'; g.lineWidth = 5; for (let i = 0; i < 3; i++) for (const sgn of [-1, 1]) { g.beginPath(); g.moveTo(sgn * 20, -10 + i * 22); g.lineTo(sgn * 44, -18 + i * 26); g.lineTo(sgn * 52, i * 30); g.stroke(); }
  // gövde
  const gr = g.createLinearGradient(-40, -40, 40, 60); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(0.25, c1); gr.addColorStop(0.7, c2); gr.addColorStop(1, '#0e2a1a');
  g.fillStyle = gr; g.strokeStyle = '#1a1008'; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 14, 36, 54, 0, 0, PI * 2); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(0, -36); g.lineTo(0, 66); g.stroke();
  g.fillStyle = c2; g.beginPath(); g.ellipse(0, -44, 26, 18, 0, 0, PI * 2); g.fill(); g.stroke();
  g.fillStyle = '#1a1008'; g.beginPath(); g.ellipse(0, -62, 16, 12, 0, 0, PI * 2); g.fill();
  g.strokeStyle = '#1a1008'; g.lineWidth = 3; g.beginPath(); g.moveTo(-6, -70); g.quadraticCurveTo(-20, -96, -30, -92); g.moveTo(6, -70); g.quadraticCurveTo(20, -96, 30, -92); g.stroke();
  // mücevher + parıltı
  g.fillStyle = o.gem || '#c8203a'; g.beginPath(); g.arc(0, 4, 9, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(-14, -8, 6, 14, -0.4, 0, PI * 2); g.fill();
  if (o.crown) { g.fillStyle = '#f2c650'; g.strokeStyle = '#5a3008'; g.lineWidth = 3; g.beginPath(); g.moveTo(-18, -70); g.lineTo(-18, -92); g.lineTo(-9, -80); g.lineTo(0, -98); g.lineTo(9, -80); g.lineTo(18, -92); g.lineTo(18, -70); g.closePath(); g.fill(); g.stroke(); }
  g.restore();
  // ışıltı
  g.save(); g.globalCompositeOperation = 'lighter'; const sg = g.createRadialGradient(x, y, 0, x, y, 120 * s); sg.addColorStop(0, 'rgba(255,220,120,0.35)'); sg.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = sg; g.fillRect(x - 130 * s, y - 130 * s, 260 * s, 260 * s); g.restore();
}
function spider(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#1a1008'; g.lineWidth = 4; for (let i = 0; i < 4; i++) for (const sgn of [-1, 1]) { const k = Math.sin(t * 3 + i) * 3; g.beginPath(); g.moveTo(0, -4 + i * 6); g.quadraticCurveTo(sgn * 30, -30 + i * 16 + k, sgn * 48, -10 + i * 22); g.stroke(); } g.fillStyle = '#2a1a0e'; g.beginPath(); g.ellipse(0, 18, 18, 24, 0, 0, PI * 2); g.fill(); g.beginPath(); g.arc(0, -10, 11, 0, PI * 2); g.fill(); g.fillStyle = '#c9962e'; g.beginPath(); g.arc(0, 18, 6, 0, PI * 2); g.fill(); g.restore(); }

// web sahnesi: olaylar zaman çizgisinde
// o.events: [{type:'fly'|'beetle', t0, from:[x,y], to:[x,y], stick:true, ...}]
function webShot(g, lt, t, o = {}) {
  webBG(g, t, o.tint, o.col);
  const W0 = webGeom(o.cx ?? 960, o.cy ?? 520, o.R ?? 1100, o.seed ?? 3);
  const holes = []; let vib = 0;
  for (const e of (o.events || [])) {
    if (e.type === 'beetle' && lt > e.t0) { const p = clamp((lt - e.t0) / e.dur); const [x, y] = [lerp(e.from[0], e.to[0], p), lerp(e.from[1], e.to[1], p)]; const near = 1 - clamp(Math.abs(p - 0.5) / 0.35); holes.push({ x, y, r: (e.hole || 170) * ease(near * 1.6) }); }
    if (e.type === 'fly' && lt > e.t0 + e.dur && lt < e.t0 + e.dur + 0.6) vib = Math.max(vib, 14 * (1 - (lt - e.t0 - e.dur) / 0.6));
  }
  if (o.closed) holes.length = 0;
  if (o.extraHoles) holes.push(...o.extraHoles);
  drawWeb(g, W0, t, { holes, vib });
  if (o.spider) spider(g, W0.cx, W0.cy, 1.1, t);
  for (const e of (o.events || [])) {
    if (lt < e.t0) continue;
    const p = clamp((lt - e.t0) / e.dur); let x = lerp(e.from[0], e.to[0], ease(p)), y = lerp(e.from[1], e.to[1], ease(p));
    if (e.type === 'fly') { x += Math.sin(lt * 9 + e.t0) * (1 - p) * 14; fly(g, x, y, e.s || 1.1, t + e.t0, { stuck: p >= 1, wheat: e.wheat, rot: e.rot || 0 }); }
    else { if (e.bounce && p > 0.5) { const q = clamp((lt - e.t0 - e.dur * 0.5) / 0.5); x = lerp(e.from[0], e.to[0], 0.5) - q * 30; y = lerp(e.from[1], e.to[1], 0.5) + q * 10; }
      beetle(g, x, y, e.s || 1, t + e.t0, { rot: Math.atan2(e.to[1] - e.from[1], e.to[0] - e.from[0]) + PI / 2, crown: e.crown, c1: e.c1, c2: e.c2, gem: e.gem }); }
  }
}

// ---------- ATİNA ----------
let CITY = null;
function cityBG() {
  if (CITY) return CITY;
  const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, 1000); gr.addColorStop(0, '#9ec4dc'); gr.addColorStop(0.7, '#e8dcc0'); gr.addColorStop(1, '#f2e6cc'); g.fillStyle = gr; g.fillRect(0, 0, WW, WH);
  // uzak dağlar
  g.fillStyle = '#9aa6a8'; g.beginPath(); g.moveTo(0, 820); for (let x = 0; x <= WW; x += 50) g.lineTo(x, 700 + Math.sin(x * 0.003) * 60 + Math.sin(x * 0.011) * 20); g.lineTo(WW, 900); g.lineTo(0, 900); g.fill();
  // deniz (sağ)
  gr = g.createLinearGradient(0, 860, 0, 1000); gr.addColorStop(0, '#5a8aa8'); gr.addColorStop(1, '#3a6a88'); g.fillStyle = gr; g.fillRect(2300, 860, 900, 160);
  for (let i = 0; i < 5; i++) { g.save(); g.translate(2400 + i * 160, 900 + (i % 2) * 30); g.scale(0.3, 0.3); g.fillStyle = '#5a3a1e'; g.beginPath(); g.moveTo(-220, -40); g.quadraticCurveTo(0, 40, 240, -60); g.lineTo(200, -10); g.quadraticCurveTo(0, 50, -200, 0); g.fill(); g.fillStyle = '#efe6d2'; g.fillRect(-90, -300, 180, 220); g.fillStyle = '#5a3a1e'; g.fillRect(-5, -320, 10, 300); g.restore(); }
  // Akropolis tepesi
  g.fillStyle = '#b8a07a'; g.beginPath(); g.moveTo(700, 1000); g.quadraticCurveTo(820, 760, 1050, 720); g.lineTo(1650, 710); g.quadraticCurveTo(1850, 740, 1950, 1000); g.fill();
  g.fillStyle = '#a08a64'; g.beginPath(); g.moveTo(1650, 710); g.quadraticCurveTo(1850, 740, 1950, 1000); g.lineTo(1800, 1000); g.quadraticCurveTo(1720, 800, 1600, 720); g.fill();
  // arkaik tapınak
  g.fillStyle = '#efe4cc'; g.fillRect(1120, 620, 460, 22); for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#e6d8bc' : '#f2e8d2'; g.fillRect(1135 + i * 45, 500, 26, 120); } g.fillStyle = '#e6d8bc'; g.fillRect(1110, 480, 480, 26); g.fillStyle = '#c9b28a'; g.beginPath(); g.moveTo(1100, 482); g.lineTo(1350, 410); g.lineTo(1600, 482); g.fill(); g.fillStyle = '#8a3a2a'; g.fillRect(1110, 500, 480, 6);
  // surlar
  g.fillStyle = '#c9b48e'; g.fillRect(1000, 690, 700, 40);
  // şehir evleri
  srand(31); for (let i = 0; i < 80; i++) { const x = rnd() * WW, y = 900 + rnd() * 160, w = 70 + rnd() * 90, h = 50 + rnd() * 50; if (x > 2250 && y < 960) continue; g.fillStyle = ['#efe4cc', '#e2cfa8', '#d8c098', '#f2ead6'][i % 4]; g.fillRect(x, y - h, w, h); g.fillStyle = '#b8583a'; g.beginPath(); g.moveTo(x - 8, y - h); g.lineTo(x + w / 2, y - h - 26); g.lineTo(x + w + 8, y - h); g.fill(); g.fillStyle = 'rgba(40,25,10,0.5)'; g.fillRect(x + w * 0.4, y - h * 0.5, w * 0.18, h * 0.5); }
  // zeytinlikler
  for (let i = 0; i < 26; i++) olive(g, rnd() * WW, 1080 + rnd() * 60, 120 + rnd() * 60);
  gr = g.createLinearGradient(0, 1100, 0, WH); gr.addColorStop(0, '#c9ae7c'); gr.addColorStop(1, '#a8885a'); g.fillStyle = gr; g.fillRect(0, 1120, WW, WH);
  CITY = { c, WW }; return CITY;
}
function olive(g, x, y, h, col = '#6a7a4a') { g.save(); g.translate(x, y); g.strokeStyle = '#5a4630'; g.lineWidth = h * 0.09; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(h * 0.1, -h * 0.4, -h * 0.05, -h * 0.7); g.stroke(); srand((x * 7) | 0); for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? col : shade(col, 0.85); g.beginPath(); g.ellipse((rnd() - 0.5) * h * 0.9, -h * 0.75 + (rnd() - 0.5) * h * 0.5, h * 0.3, h * 0.18, 0, 0, PI * 2); g.fill(); } g.restore(); }

// tarla + borç taşı
let FARM = null;
function farmBG() {
  if (FARM) return FARM;
  const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, 1000); gr.addColorStop(0, '#b8a888'); gr.addColorStop(1, '#e6d4ae'); g.fillStyle = gr; g.fillRect(0, 0, WW, WH);
  g.fillStyle = '#a89a7a'; g.beginPath(); g.moveTo(0, 900); for (let x = 0; x <= WW; x += 60) g.lineTo(x, 760 + Math.sin(x * 0.004) * 50); g.lineTo(WW, 1000); g.lineTo(0, 1000); g.fill();
  for (let k = 0; k < 4; k++) { g.fillStyle = ['#b8a26a', '#a8925a', '#c2aa72', '#9a8650'][k]; g.beginPath(); g.moveTo(0, 940 + k * 90); for (let x = 0; x <= WW; x += 80) g.lineTo(x, 930 + k * 90 + Math.sin(x * 0.006 + k) * 12); g.lineTo(WW, 1100 + k * 90); g.lineTo(0, 1100 + k * 90); g.fill(); }
  g.strokeStyle = 'rgba(80,60,30,0.3)'; g.lineWidth = 3; for (let y = 1000; y < 1300; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(WW, y + 10); g.stroke(); }
  srand(41); for (let i = 0; i < 20; i++) olive(g, rnd() * WW, 960 + rnd() * 40, 110 + rnd() * 50, '#7a8458');
  // çiftlik evi
  g.fillStyle = '#d8c49c'; g.fillRect(2100, 820, 420, 300); g.fillStyle = '#9a5a3a'; g.beginPath(); g.moveTo(2080, 822); g.lineTo(2310, 740); g.lineTo(2540, 822); g.fill(); g.fillStyle = '#2a1a0e'; g.fillRect(2260, 980, 90, 140);
  gr = g.createLinearGradient(0, 1300, 0, WH); gr.addColorStop(0, '#b09a6a'); gr.addColorStop(1, '#8a7448'); g.fillStyle = gr; g.fillRect(0, 1320, WW, WH);
  FARM = { c, WW }; return FARM;
}
function horos(g, x, y, s, rise = 1) { // borç taşı
  g.save(); g.translate(x, y); g.scale(s, s * rise); g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-50, 0); g.lineTo(-44, -260); g.quadraticCurveTo(0, -290, 44, -260); g.lineTo(50, 0); g.closePath(); const gr = g.createLinearGradient(-50, 0, 50, 0); gr.addColorStop(0, '#8a8478'); gr.addColorStop(0.5, '#c8c2b4'); gr.addColorStop(1, '#7a7468'); g.fillStyle = gr; g.fill(); g.stroke();
  g.fillStyle = '#3a342a'; g.font = '40px serif'; g.textAlign = 'center'; g.fillText('ΟΡΟΣ', 0, -190); g.font = '22px serif'; g.fillText('ΧΡΕΟΣ', 0, -150); g.fillText('Δ  Δ', 0, -115);
  g.restore();
}

// Solon'un evi (iç)
let HOUSE = null;
function houseBG() {
  if (HOUSE) return HOUSE;
  const WW = 2800, c = mkC(WW, WH), g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, WH); gr.addColorStop(0, '#e2cfa8'); gr.addColorStop(1, '#c9b083'); g.fillStyle = gr; g.fillRect(0, 0, WW, WH);
  g.fillStyle = '#8a2e22'; g.fillRect(0, 1180, WW, 210); g.fillStyle = '#1e140c'; g.fillRect(0, 1380, WW, 16); g.fillStyle = '#d9a72e'; g.fillRect(0, 1176, WW, 8);
  // meander bandı
  g.strokeStyle = '#1e140c'; g.lineWidth = 8; for (let x = 0; x < WW; x += 80) { g.beginPath(); g.moveTo(x, 1250); g.lineTo(x, 1220); g.lineTo(x + 50, 1220); g.lineTo(x + 50, 1300); g.lineTo(x + 20, 1300); g.lineTo(x + 20, 1260); g.stroke(); }
  // kapı (avluya açılan, gün ışığı)
  g.fillStyle = '#f6ecd2'; g.fillRect(1900, 520, 380, 870); const dl = g.createLinearGradient(1900, 0, 2280, 0); dl.addColorStop(0, '#fff6dc'); dl.addColorStop(1, '#e8d6a8'); g.fillStyle = dl; g.fillRect(1920, 540, 340, 850);
  olive(g, 2090, 1180, 380, '#8a9a6a'); g.fillStyle = '#5a3a1e'; g.fillRect(1880, 500, 420, 30); g.fillRect(1880, 500, 24, 900); g.fillRect(2276, 500, 24, 900);
  // raf, amforalar
  g.fillStyle = '#6a4626'; g.fillRect(200, 700, 600, 20); for (let i = 0; i < 4; i++) amphora(g, 260 + i * 150, 700, 0.55);
  amphora(g, 1600, 1420, 1.1); amphora(g, 1720, 1430, 0.95);
  gr = g.createLinearGradient(0, 1390, 0, WH); gr.addColorStop(0, '#8a6a46'); gr.addColorStop(1, '#5a4228'); g.fillStyle = gr; g.fillRect(0, 1394, WW, WH);
  HOUSE = { c, WW }; return HOUSE;
}
function amphora(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-16, -200); g.lineTo(16, -200); g.lineTo(18, -170); g.quadraticCurveTo(70, -140, 56, -60); g.quadraticCurveTo(40, -10, 0, 0); g.quadraticCurveTo(-40, -10, -56, -60); g.quadraticCurveTo(-70, -140, -18, -170); g.closePath(); const gr = g.createLinearGradient(-60, 0, 60, 0); gr.addColorStop(0, '#8a4a22'); gr.addColorStop(0.45, '#c8763e'); gr.addColorStop(1, '#7a3e1a'); g.fillStyle = gr; g.fill(); g.stroke(); g.fillStyle = '#1e140c'; g.fillRect(-48, -120, 96, 34); g.fillStyle = '#c8763e'; for (let i = -40; i < 44; i += 18) g.fillRect(i, -112, 8, 18); g.beginPath(); g.moveTo(-18, -180); g.quadraticCurveTo(-46, -190, -40, -140); g.moveTo(18, -180); g.quadraticCurveTo(46, -190, 40, -140); g.stroke(); g.restore(); }
function table(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = '#7a5230'; g.fillRect(-300, -300, 600, 30); g.strokeRect(-300, -300, 600, 30); g.fillRect(-270, -270, 26, 270); g.fillRect(244, -270, 26, 270); g.restore(); }
function tablets(g, x, y, s, n = 5) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 3; for (let i = 0; i < n; i++) { g.save(); g.translate(i * 70 - n * 35, -8 - i % 2 * 4); g.rotate((i % 3 - 1) * 0.08); g.fillStyle = '#c8a46a'; g.fillRect(-30, -12, 60, 16); g.strokeRect(-30, -12, 60, 16); g.restore(); } g.fillStyle = '#d8c49a'; g.fillRect(-60, -60, 120, 46); g.strokeRect(-60, -60, 120, 46); g.fillStyle = '#3a2a1a'; g.font = '14px serif'; g.fillText('ΝΟΜΟΙ ΣΟΛΩΝΟΣ', -54, -32); g.restore(); }
function lamp(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#8a5a2a'; g.beginPath(); g.ellipse(0, 0, 40, 16, 0, 0, PI * 2); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.globalCompositeOperation = 'lighter'; const f = 1 + Math.sin(t * 17) * 0.1; const gl = g.createRadialGradient(40, -20, 0, 40, -20, 260 * f); gl.addColorStop(0, 'rgba(255,190,90,0.55)'); gl.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = gl; g.fillRect(-260, -300, 600, 560); g.fillStyle = 'rgba(255,220,140,0.95)'; g.beginPath(); g.ellipse(40, -18 * f, 7, 16 * f, 0, 0, PI * 2); g.fill(); g.restore(); }

// Agora / meclis
let AGORA = null;
function agoraBG() {
  if (AGORA) return AGORA;
  const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d'), ci = cityBG();
  g.drawImage(ci.c, -200, -120);
  g.fillStyle = 'rgba(242,230,204,0.25)'; g.fillRect(0, 0, WW, WH);
  // stoa
  g.fillStyle = '#e6d8bc'; g.fillRect(200, 900, 2600, 30); for (let x = 240; x < 2800; x += 130) { const gr = g.createLinearGradient(x - 22, 0, x + 22, 0); gr.addColorStop(0, '#b8a88a'); gr.addColorStop(0.5, '#f2e8d2'); gr.addColorStop(1, '#a8987a'); g.fillStyle = gr; g.fillRect(x - 22, 930, 44, 340); g.fillStyle = '#d8c8a8'; g.fillRect(x - 32, 920, 64, 16); }
  g.fillStyle = '#c9b48e'; g.fillRect(200, 860, 2600, 50); g.fillStyle = '#b8583a'; g.beginPath(); g.moveTo(180, 862); g.lineTo(1500, 800); g.lineTo(2820, 862); g.fill();
  g.fillStyle = 'rgba(60,40,20,0.35)'; g.fillRect(200, 930, 2600, 340);
  let gr = g.createLinearGradient(0, 1270, 0, WH); gr.addColorStop(0, '#d4bc8c'); gr.addColorStop(1, '#b09864'); g.fillStyle = gr; g.fillRect(0, 1270, WW, WH);
  g.strokeStyle = 'rgba(90,60,30,0.18)'; g.lineWidth = 3; for (let y = 1300; y < WH; y += 50) { g.beginPath(); g.moveTo(0, y); g.lineTo(WW, y); g.stroke(); }
  AGORA = { c, WW }; return AGORA;
}
function bema(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#c8bca4'; g.strokeStyle = INK; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.fillRect(-200 + i * 30, -60 * (i + 1), 400 - i * 60, 60); g.strokeRect(-200 + i * 30, -60 * (i + 1), 400 - i * 60, 60); } g.restore(); }
const CROWD = ['yunan1', 'yunan2', 'yunan3', 'yunan4', 'yunan5', 'yunan6', 'borclu', 'zengin', 'cocukG', 'kadinG'];
function crowd(g, x0, x1, y, s, t, o = {}) { srand(o.seed || 5); const n = o.n || 14, P = []; for (let i = 0; i < n; i++) { const dy = (rnd() - 0.5) * 110; P.push({ i, x: lerp(x0, x1, (i + rnd() * 0.8) / n), y: y + dy, sc: s * (1 + dy / 900) * (0.9 + rnd() * 0.16), k: o.kinds ? o.kinds[i % o.kinds.length] : CROWD[(rnd() * CROWD.length) | 0], dir: o.dir ?? (rnd() < 0.5 ? 1 : -1), r: rnd() }); } P.sort((a, b) => a.y - b.y);
  for (const p of P) { const i = p.i; const up = o.hands && (o.hands === 2 ? p.r > 0.15 : Math.sin(t * 2 + i * 1.7) > -0.3); fig(g, p.x, p.y, p.sc, p.k, { dir: p.dir, armF: up ? [2.6 + p.r * 0.4, 0.1] : [0.2 + 0.15 * Math.sin(t + i), 0.4], armB: up && p.r > 0.6 ? [2.5, 0.2] : [0.1, 0.3], talk: o.talk ? talkAt(t + i, 10) * 0.7 : 0, expr: o.expr, blink: ((t + i) % 3.1) < 0.1, headTilt: o.tilt ? Math.sin(t * 1.5 + i) * 0.06 : 0 }); } }
function axon(g, x, y, s, rot) { // dönen ahşap kanun levhası
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = '#5a3a1e'; g.fillRect(-140, -420, 20, 420); g.fillRect(120, -420, 20, 420); g.fillRect(-150, -430, 300, 18);
  for (let f = 0; f < 4; f++) { const a = rot + f * PI / 2, w = Math.cos(a); if (w <= 0) continue; const xx = Math.sin(a) * 50; g.save(); g.translate(xx, -250); g.scale(w, 1); g.fillStyle = shade('#c8a46a', 0.75 + 0.3 * w); g.fillRect(-100, -130, 200, 260); g.strokeRect(-100, -130, 200, 260); g.fillStyle = 'rgba(40,25,10,0.75)'; g.font = '20px serif'; for (let l = 0; l < 9; l++) g.fillText('ΝΟΜΟΣ ' + 'ΑΒΓΔΕΖΗΘΙ'[(l + f) % 9] + ' · ΔΙΚΗ', -88, -100 + l * 28); g.restore(); }
  g.restore();
}

// deniz / gemi
function seaBG(g, ox, t, o = {}) {
  let gr = g.createLinearGradient(0, 0, 0, 1000); gr.addColorStop(0, o.sky1 || '#8ab4d0'); gr.addColorStop(1, o.sky2 || '#e8dcc0'); g.fillStyle = gr; g.fillRect(-2000, -1000, 6000, 3000);
  if (o.land) { g.fillStyle = '#a89a7a'; g.beginPath(); g.moveTo(-500, 1000); g.quadraticCurveTo(300, 820, 900, 900); g.lineTo(900, 1000); g.fill(); }
  gr = g.createLinearGradient(0, 940, 0, 1920); gr.addColorStop(0, '#4a7a98'); gr.addColorStop(1, '#1e3e58'); g.fillStyle = gr; g.fillRect(-2000, 960, 6000, 2000);
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.lineWidth = 3; for (let i = 0; i < 40; i++) { const y = 990 + i * 24, x = ((i * 337 + t * 40) % 3000) - 600 - ox * 0.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 8, x + 80, y); g.stroke(); }
}
function greekShip(g, x, y, s, t, o = {}) {
  g.save(); g.translate(x, y + Math.sin(t * 1.3) * 6 * s); g.rotate(Math.sin(t * 1.1) * 0.015); g.scale(s * (o.dir || 1), s); g.strokeStyle = INK; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-640, -150); g.quadraticCurveTo(-600, 30, -300, 40); g.lineTo(420, 40); g.quadraticCurveTo(620, 20, 700, -120); g.lineTo(760, -150); g.lineTo(640, -150); g.closePath(); const gr = g.createLinearGradient(0, -150, 0, 40); gr.addColorStop(0, '#5a3a22'); gr.addColorStop(1, '#2a1a0e'); g.fillStyle = gr; g.fill(); g.stroke();
  g.strokeStyle = 'rgba(200,160,110,0.35)'; g.lineWidth = 3; for (let y2 = -120; y2 < 30; y2 += 30) { g.beginPath(); g.moveTo(-600, y2); g.lineTo(640, y2 - 6); g.stroke(); }
  // göz
  g.fillStyle = '#f2e8d2'; g.beginPath(); g.ellipse(560, -80, 40, 20, 0, 0, PI * 2); g.fill(); g.fillStyle = '#1a1008'; g.beginPath(); g.arc(570, -80, 12, 0, PI * 2); g.fill();
  g.fillStyle = '#8a2e22'; g.fillRect(-560, -160, 1150, 14);
  if (o.sail !== false) { g.fillStyle = '#5a3a1e'; g.fillRect(-10, -760, 20, 620); const sw = Math.sin(t * 0.8) * 20; g.beginPath(); g.moveTo(-280, -720); g.lineTo(280, -720); g.quadraticCurveTo(300 + sw, -460, 260, -220); g.lineTo(-260, -220); g.quadraticCurveTo(-300 + sw, -460, -280, -720); g.closePath(); g.fillStyle = '#ece0c4'; g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.fillStyle = 'rgba(138,46,34,0.6)'; g.fillRect(-280, -560, 560, 26); g.fillRect(-270, -380, 540, 26); }
  g.restore();
}

// İskit bozkırı / ormanı
let STEPPE = null;
function steppeBG() {
  if (STEPPE) return STEPPE;
  const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, 1050); gr.addColorStop(0, '#5a4a6a'); gr.addColorStop(0.5, '#c8785a'); gr.addColorStop(1, '#e8b47a'); g.fillStyle = gr; g.fillRect(0, 0, WW, WH);
  // kurganlar
  g.fillStyle = '#6a5a3a'; for (const [x, w] of [[400, 500], [1500, 380], [2600, 600]]) { g.beginPath(); g.ellipse(x, 1000, w, 120, 0, PI, 2 * PI); g.fill(); }
  g.fillStyle = '#7a6a42'; g.fillRect(0, 990, WW, 60);
  // orman kenarı (Hylaia)
  srand(61); for (let i = 0; i < 70; i++) { const x = rnd() * WW, h = 260 + rnd() * 260, y = 1010; g.fillStyle = ['#2e3a24', '#3a4628', '#26301e'][i % 3]; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x - h * 0.22, y); g.lineTo(x + h * 0.22, y); g.fill(); }
  gr = g.createLinearGradient(0, 1040, 0, WH); gr.addColorStop(0, '#8a7a46'); gr.addColorStop(1, '#5a4a2a'); g.fillStyle = gr; g.fillRect(0, 1040, WW, WH);
  srand(62); g.strokeStyle = 'rgba(200,180,110,0.5)'; g.lineWidth = 3; for (let i = 0; i < 900; i++) { const x = rnd() * WW, y = 1060 + rnd() * 860, h = 20 + rnd() * 40; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 16, y - h); g.stroke(); }
  STEPPE = { c, WW }; return STEPPE;
}
const tambourine = (g, x, y) => { g.save(); g.translate(x, y); g.beginPath(); g.ellipse(0, 0, 60, 60, 0, 0, PI * 2); g.fillStyle = '#e6d2a6'; g.fill(); g.lineWidth = 10; g.strokeStyle = '#8a5a2a'; g.stroke(); g.fillStyle = '#d9a72e'; for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; g.beginPath(); g.arc(Math.cos(a) * 60, Math.sin(a) * 60, 9, 0, PI * 2); g.fill(); } g.restore(); };
const bow = drawn => (g, x, y) => { g.save(); g.translate(x, y); g.strokeStyle = '#4a2a12'; g.lineWidth = 12; g.beginPath(); g.moveTo(0, -200); g.quadraticCurveTo(70 - drawn * 30, -110, 30, -20); g.quadraticCurveTo(-10, 0, 30, 20); g.quadraticCurveTo(70 - drawn * 30, 110, 0, 200); g.stroke(); g.strokeStyle = '#d8c8a8'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -200); g.lineTo(-drawn * 120, 0); g.lineTo(0, 200); g.stroke(); if (drawn > 0) { g.strokeStyle = '#3a2410'; g.lineWidth = 6; g.beginPath(); g.moveTo(-drawn * 120, 0); g.lineTo(140, 0); g.stroke(); g.fillStyle = '#8a8478'; g.beginPath(); g.moveTo(140, -10); g.lineTo(170, 0); g.lineTo(140, 10); g.fill(); } g.restore(); };
const club = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.3); g.fillStyle = '#6a4a26'; g.beginPath(); g.moveTo(-8, 60); g.lineTo(8, 60); g.lineTo(22, -240); g.quadraticCurveTo(0, -270, -22, -240); g.closePath(); g.fill(); g.stroke(); g.restore(); };
const shield = (g, x, y) => { g.save(); g.translate(x + 30, y); g.beginPath(); g.arc(0, 0, 130, 0, PI * 2); const gr = g.createRadialGradient(-30, -30, 10, 0, 0, 130); gr.addColorStop(0, '#f2c870'); gr.addColorStop(1, '#8a5a1a'); g.fillStyle = gr; g.fill(); g.lineWidth = 10; g.strokeStyle = '#5a3a0a'; g.stroke(); g.fillStyle = '#1a1008'; g.beginPath(); g.moveTo(-40, 30); g.quadraticCurveTo(0, -60, 40, 30); g.quadraticCurveTo(0, 0, -40, 30); g.fill(); g.restore(); };
const spearG = (g, x, y) => { g.save(); g.translate(x, y); g.fillStyle = '#6a4a2a'; g.fillRect(-7, -640, 14, 820); g.beginPath(); g.moveTo(-20, -640); g.lineTo(0, -740); g.lineTo(20, -640); g.closePath(); g.fillStyle = '#c8a050'; g.fill(); g.restore(); };
function armor(g, x, y, s) { // zırh (göğüs) — figürün üstüne
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5; const gr = g.createLinearGradient(-60, 0, 70, 0); gr.addColorStop(0, '#8a5a1a'); gr.addColorStop(0.5, '#f2c870'); gr.addColorStop(1, '#a86a20'); g.fillStyle = gr;
  g.beginPath(); g.moveTo(-58, -800); g.quadraticCurveTo(0, -822, 64, -800); g.quadraticCurveTo(78, -680, 60, -560); g.lineTo(-50, -560); g.quadraticCurveTo(-72, -680, -58, -800); g.closePath(); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(90,50,10,0.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-30, -720); g.quadraticCurveTo(10, -700, 50, -720); g.moveTo(-20, -640); g.quadraticCurveTo(10, -630, 46, -640); g.stroke();
  g.fillStyle = '#8a2e22'; for (let i = 0; i < 6; i++) { g.fillRect(-52 + i * 19, -560, 15, 70); } g.restore();
}
function helmet(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4; const gr = g.createLinearGradient(-40, 0, 40, 0); gr.addColorStop(0, '#8a5a1a'); gr.addColorStop(0.5, '#f2c870'); gr.addColorStop(1, '#a86a20'); g.fillStyle = gr; g.beginPath(); g.moveTo(-50, 40); g.quadraticCurveTo(-60, -60, 0, -70); g.quadraticCurveTo(60, -60, 50, 40); g.lineTo(20, 40); g.lineTo(14, -10); g.lineTo(-14, -10); g.lineTo(-20, 40); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#8a2e22'; g.beginPath(); g.moveTo(-50, -60); g.quadraticCurveTo(0, -140, 60, -60); g.lineTo(40, -64); g.quadraticCurveTo(0, -110, -40, -64); g.closePath(); g.fill(); g.restore(); }
function cart(g, x, y, s, t, o = {}) { // katırlı araba
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = '#7a5230'; g.fillRect(-260, -260, 380, 140); g.strokeRect(-260, -260, 380, 140);
  const wr = (o.roll || 0); for (const wx of [-170, 40]) { g.save(); g.translate(wx, -100); g.rotate(wr); g.beginPath(); g.arc(0, 0, 100, 0, PI * 2); g.fillStyle = '#5a3a1e'; g.fill(); g.stroke(); for (let i = 0; i < 4; i++) { g.rotate(PI / 4); g.beginPath(); g.moveTo(-90, 0); g.lineTo(90, 0); g.stroke(); } g.restore(); }
  g.fillStyle = '#5a3a1e'; g.fillRect(110, -200, 420, 16); g.restore();
}
