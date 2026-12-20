// Adalet Zinciri — Sasani dünyası: kostüm, mekân, zincir/çan
Object.assign(KINDS, {
  nusi: { skin: '#c69a72', cloth: '#8a1f2e', trim: '#e0b23a', sleeve: '#8a1f2e', hair: 'crown', hairCol: '#1a120c', beard: 'full', beardCol: '#1a120c', body: 'kaftan', pattern: 1 },
  vezir: { skin: '#b98a62', cloth: '#2a4f5e', trim: '#c9a85a', sleeve: '#2a4f5e', hair: 'turban', turbanCol: '#ece4d0', beard: 'full', beardCol: '#6a5a4a', body: 'kaftan' },
  vezir2: { skin: '#c49670', cloth: '#4a3a5e', trim: '#b8984a', sleeve: '#4a3a5e', hair: 'turban', turbanCol: '#d8c8a0', beard: 'short', beardCol: '#2a1a10', body: 'kaftan' },
  usak: { skin: '#b07a52', cloth: '#8a6a3a', hair: 'kolah', capCol: '#6a3a22', body: 'tunic', clean: 1, pants: '#5a4a3a', sleeve: '#8a6a3a' },
  hizmet: { skin: '#a8724c', cloth: '#5a6a3a', hair: 'kolah', capCol: '#3a4a2a', body: 'tunic', clean: 1, pants: '#4a3a2a', beard: 'short', beardCol: '#2a1a10', sleeve: '#5a6a3a' },
  esnaf: { skin: '#a06a45', cloth: '#9a5a2a', trim: '#6a3a1a', hair: 'turban', turbanCol: '#c8b090', beard: 'full', beardCol: '#3a2a1a', body: 'kaftan', sleeve: '#9a5a2a' },
  camasir: { skin: '#b07a52', cloth: '#6a7a8a', hair: 'kolah', capCol: '#3a4a5a', beard: 'short', beardCol: '#3a2a1a', body: 'tunic', pants: '#5a5550', clean: 1, sleeve: '#6a7a8a' },
  camasirY: { skin: '#b88258', cloth: '#7a8a9a', hair: 'kolah', capCol: '#4a5a6a', body: 'tunic', pants: '#5a5550', clean: 1, sleeve: '#7a8a9a' },
  muhafizP: { skin: '#b08058', cloth: '#6a2a22', hair: 'helm', beard: 'short', beardCol: '#1a100a', body: 'scythian', pants: '#3a2e26', sleeve: '#6a2a22' },
  kadinP: { skin: '#b98258', cloth: '#4a3a6a', hair: 'hood', body: 'dress', fem: 1, greek: 1 },
  dulP: { skin: '#a8784e', cloth: '#2e2a38', hair: 'hood', body: 'dress', fem: 1, greek: 1, old: 1 },
  cocukP: { skin: '#a8704a', cloth: '#b89a6a', hair: 'short', body: 'tunic', clean: 1 },
  koyluP: { skin: '#94593a', cloth: '#a08a5a', hair: 'kolah', capCol: '#6a5a3a', beard: 'short', beardCol: '#1a100a', body: 'tunic' },
  yasliP: { skin: '#a8784e', cloth: '#7a6a4a', hair: 'turban', turbanCol: '#e8e2d4', beard: 'full', beardCol: '#e6e0d4', body: 'kaftan', trim: '#5a4a2a', old: 1 },
  demirci: { skin: '#8a5636', cloth: '#4a3a2a', hair: 'bald', beard: 'full', beardCol: '#1a100a', body: 'tunic', clean: 1, pants: '#3a2a1a' },
  halk1: { skin: '#b07a52', cloth: '#6a4a6a', trim: '#c9a85a', hair: 'turban', turbanCol: '#e0d4b8', beard: 'short', body: 'kaftan', sleeve: '#6a4a6a' },
  halk2: { skin: '#9e6644', cloth: '#4a6a5a', hair: 'kolah', capCol: '#8a3a2a', beard: 'full', body: 'tunic', clean: 1, pants: '#4a3a2a', sleeve: '#4a6a5a' },
  halk3: { skin: '#c49670', cloth: '#9a7a4a', trim: '#5a3a1a', hair: 'turban', turbanCol: '#a8483a', body: 'kaftan', sleeve: '#9a7a4a' },
  halk4: { skin: '#a8704a', cloth: '#7a5a3a', hair: 'kolah', capCol: '#2a3a4a', body: 'tunic', clean: 1, pants: '#3a3a3a' },
});
const HALK = ['halk1', 'halk2', 'halk3', 'halk4', 'koyluP', 'kadinP', 'esnaf', 'cocukP', 'yasliP'];

function kaftanDeco(g, k, shY, hipY, hemY, ph) {
  const sw = ph != null ? 18 * Math.sin(ph) : 0, tr = k.trim || shade(k.cloth, 0.7);
  if (k.pattern) { g.save(); g.beginPath(); g.moveTo(-62, shY + 6); g.lineTo(62, shY + 6); g.lineTo(70, hipY - 20); g.lineTo(84 + sw, hemY); g.lineTo(-84 + sw, hemY); g.lineTo(-66, hipY - 20); g.closePath(); g.clip();
    g.fillStyle = 'rgba(240,200,90,0.35)'; for (let y = shY + 30; y < hemY; y += 70) for (let x = -80; x < 90; x += 70) { const xx = x + ((y / 70) % 2 ? 35 : 0); g.beginPath(); g.arc(xx, y, 16, 0, PI * 2); g.fill(); g.beginPath(); g.moveTo(xx, y - 30); g.lineTo(xx + 8, y - 18); g.lineTo(xx - 8, y - 18); g.fill(); } g.restore(); }
  g.save(); g.lineCap = 'round';
  g.strokeStyle = tr; g.lineWidth = 14; g.beginPath(); g.moveTo(-84 + sw, hemY - 10); g.lineTo(84 + sw, hemY - 10); g.stroke();
  g.beginPath(); g.moveTo(30, shY + 8); g.quadraticCurveTo(10, shY + 90, 26 + sw * 0.5, hemY - 10); g.stroke();
  g.lineWidth = 22; g.strokeStyle = tr; g.beginPath(); g.moveTo(-64, hipY - 30); g.lineTo(72, hipY - 30); g.stroke();
  g.lineWidth = 3; g.strokeStyle = INK; g.beginPath(); g.moveTo(-64, hipY - 41); g.lineTo(72, hipY - 41); g.moveTo(-64, hipY - 19); g.lineTo(72, hipY - 19); g.stroke();
  g.beginPath(); g.moveTo(-50, shY + 4); g.quadraticCurveTo(10, shY + 40, 60, shY + 4); g.strokeStyle = tr; g.lineWidth = 12; g.stroke();
  g.restore();
}
function headBack(g, k, o) {
  if (k.hair === 'crown') { // kurdeleler + omuza dökülen kıvırcık saç
    const t = o.t || 0, w = Math.sin(t * 3) * 14;
    g.save(); g.lineWidth *= 1; for (const [dy, c] of [[0, '#e8d8b0'], [22, '#b8352a']]) { g.beginPath(); g.moveTo(-60, -52 + dy); g.bezierCurveTo(-120, -40 + dy + w, -150, 10 + dy - w, -210, -10 + dy + w * 1.4); g.lineTo(-205, 14 + dy + w * 1.4); g.bezierCurveTo(-145, 34 + dy - w, -115, -14 + dy + w, -60, -30 + dy); g.closePath(); g.fillStyle = c; g.fill(); g.stroke(); } g.restore();
    g.fillStyle = k.hairCol; srand(11); for (let i = 0; i < 12; i++) { const a = PI * 0.4 + i * 0.13; g.beginPath(); g.arc(-40 + Math.cos(a) * 70, 20 + Math.sin(a) * 90, 17 + rnd() * 6, 0, PI * 2); g.fill(); g.stroke(); }
  }
  if (k.hair === 'helm') { g.beginPath(); g.moveTo(-60, -20); g.lineTo(-96, 120); g.lineTo(-10, 128); g.lineTo(0, 40); g.closePath(); g.fillStyle = '#6a6e74'; g.fill(); g.stroke(); g.save(); g.clip(); g.strokeStyle = 'rgba(20,20,20,0.35)'; g.lineWidth = 2; for (let y = -20; y < 130; y += 10) for (let x = -100; x < 10; x += 12) { g.beginPath(); g.arc(x + (y % 20 ? 6 : 0), y, 5, 0, PI); g.stroke(); } g.restore(); }
}
function headFront(g, k, o) {
  if (k.hair === 'crown') {
    // ön saç
    g.beginPath(); g.moveTo(44, -42); g.quadraticCurveTo(10, -66, -40, -58); g.quadraticCurveTo(-74, -40, -70, 0); g.lineTo(-40, 6); g.quadraticCurveTo(-40, -30, 44, -42); g.fillStyle = k.hairCol; g.fill();
    // taç bandı + mazgallar
    const gr = g.createLinearGradient(0, -130, 0, -40); gr.addColorStop(0, '#ffe58a'); gr.addColorStop(1, '#b8861e');
    g.beginPath(); g.moveTo(-74, -44); g.lineTo(54, -46);
    const top = -96, merl = [[-74, -54], [-42, -22], [-14, 14], [18, 52]];
    g.lineTo(54, top); for (let i = merl.length - 1; i >= 0; i--) { const [a, b] = merl[i]; g.lineTo(b, top); g.lineTo(b, top - 26); g.lineTo(b - 8, top - 26); g.lineTo(b - 8, top - 14); g.lineTo(a + 8, top - 14); g.lineTo(a + 8, top - 26); g.lineTo(a, top - 26); g.lineTo(a, top); }
    g.lineTo(-74, top); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    g.fillStyle = '#2a8ac0'; g.beginPath(); g.arc(-8, -70, 9, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = '#c0283a'; g.beginPath(); g.arc(28, -70, 7, 0, PI * 2); g.fill(); g.beginPath(); g.arc(-44, -70, 7, 0, PI * 2); g.fill();
    g.fillStyle = '#f4ead0'; for (let x = -66; x < 50; x += 14) { g.beginPath(); g.arc(x, -48, 3.5, 0, PI * 2); g.fill(); }
    // hilal + küre
    g.beginPath(); g.arc(-10, -150, 40, 0.15 * PI, 0.85 * PI); g.arc(-10, -166, 34, 0.85 * PI, 0.15 * PI, true); g.closePath(); g.fillStyle = gr; g.fill(); g.stroke();
    const sg = g.createRadialGradient(-22, -210, 6, -10, -198, 46); sg.addColorStop(0, '#ffe9a8'); sg.addColorStop(1, '#a8761a');
    g.beginPath(); g.arc(-10, -200, 42, 0, PI * 2); g.fillStyle = sg; g.fill(); g.stroke();
    g.save(); g.globalAlpha = 0.45; g.strokeStyle = '#7a5210'; g.beginPath(); g.ellipse(-10, -200, 42, 14, 0, 0, PI * 2); g.stroke(); g.restore();
  }
  if (k.hair === 'kolah') {
    const c = k.capCol || '#6a3a22';
    g.beginPath(); g.moveTo(52, -40); g.quadraticCurveTo(52, -120, 0, -150); g.quadraticCurveTo(-60, -160, -80, -90); g.lineTo(-74, -22); g.lineTo(-46, -16); g.quadraticCurveTo(-30, -48, 52, -40); g.closePath();
    const gr = g.createLinearGradient(60, 0, -80, 0); gr.addColorStop(0, shade(c, 1.15)); gr.addColorStop(1, shade(c, 0.8)); g.fillStyle = gr; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(54, -38); g.quadraticCurveTo(0, -60, -76, -26); g.lineTo(-76, -10); g.quadraticCurveTo(0, -46, 56, -24); g.closePath(); g.fillStyle = shade(c, 0.65); g.fill(); g.stroke();
    g.fillStyle = '#1a100a'; g.beginPath(); g.moveTo(-46, -10); g.quadraticCurveTo(-60, 20, -44, 40); g.lineTo(-30, 30); g.quadraticCurveTo(-36, 10, -30, -10); g.fill();
  }
  if (k.hair === 'turban') {
    const c = k.turbanCol || '#ece4d0';
    g.beginPath(); g.ellipse(-10, -64, 84, 52, -0.08, 0, PI * 2); const gr = g.createLinearGradient(0, -120, 0, -20); gr.addColorStop(0, shade(c, 1.08)); gr.addColorStop(1, shade(c, 0.78)); g.fillStyle = gr; g.fill(); g.stroke();
    g.save(); g.clip(); g.strokeStyle = shade(c, 0.6); g.lineWidth = 4; for (let i = -3; i < 5; i++) { g.beginPath(); g.moveTo(-100, -40 + i * 18); g.quadraticCurveTo(-10, -100 + i * 18, 80, -70 + i * 18); g.stroke(); } g.restore();
    g.beginPath(); g.ellipse(-12, -118, 26, 14, 0, 0, PI * 2); g.fillStyle = shade(c, 0.9); g.fill(); g.stroke();
  }
  if (k.hair === 'helm') {
    g.beginPath(); g.moveTo(58, -34); g.quadraticCurveTo(50, -110, -6, -176); g.quadraticCurveTo(-60, -110, -78, -30); g.closePath(); const gr = g.createLinearGradient(60, 0, -80, 0); gr.addColorStop(0, '#d8dce0'); gr.addColorStop(1, '#5a5e64'); g.fillStyle = gr; g.fill(); g.stroke();
    g.save(); g.strokeStyle = '#c9962e'; g.lineWidth = 9; for (const x of [-6]) { g.beginPath(); g.moveTo(x, -174); g.lineTo(x + 2, -40); g.stroke(); } g.beginPath(); g.moveTo(-78, -38); g.quadraticCurveTo(0, -56, 58, -38); g.lineWidth = 14; g.stroke(); g.restore();
    g.beginPath(); g.moveTo(50, -40); g.lineTo(56, 10); g.lineTo(62, 10); g.lineTo(60, -42); g.fillStyle = '#8a8e94'; g.fill(); g.stroke();
  }
}

// ---------- zincir ve çan ----------
function bell(g, x, y, s, sw = 0, glow = 0) {
  g.save(); g.translate(x, y); g.rotate(sw); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4 / Math.sqrt(s);
  if (glow > 0) { g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(0, 40, 10, 0, 40, 160); rg.addColorStop(0, `rgba(255,210,110,${0.55 * glow})`); rg.addColorStop(1, 'rgba(255,180,80,0)'); g.fillStyle = rg; g.fillRect(-170, -120, 340, 330); g.restore(); }
  g.beginPath(); g.arc(0, -6, 12, PI, 0); g.stroke();
  g.beginPath(); g.moveTo(-30, 0); g.quadraticCurveTo(-34, 50, -60, 86); g.quadraticCurveTo(0, 104, 60, 86); g.quadraticCurveTo(34, 50, 30, 0); g.quadraticCurveTo(0, -14, -30, 0); g.closePath();
  const gr = g.createLinearGradient(-60, 0, 60, 0); gr.addColorStop(0, '#7a4e14'); gr.addColorStop(0.35, '#ffe08a'); gr.addColorStop(0.6, '#d9a02e'); gr.addColorStop(1, '#6a4010'); g.fillStyle = gr; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(0, 88, 60, 12, 0, 0, PI * 2); g.fillStyle = '#3a2408'; g.fill(); g.stroke();
  g.beginPath(); g.arc(Math.sin(-sw * 2) * 30, 100, 11, 0, PI * 2); g.fillStyle = '#5a3a10'; g.fill(); g.stroke();
  g.restore();
}
// dikey zincir: (x,yTop) askı, yBot alt uç; rust 0..1 paslı, glow 0..1 parlama, sway sallanma açısı
function chainV(g, x, yTop, yBot, s, t, o = {}) {
  const n = Math.max(4, Math.round((yBot - yTop) / (46 * s))), sway = o.sway || 0, rust = o.rust || 0, glow = o.glow || 0;
  const cg = rust > 0.5 ? ['#6a4a2a', '#9a6a3a', '#4a2e18'] : ['#8a5a14', '#ffe08a', '#b8801e'];
  g.save(); g.strokeStyle = INK;
  if (glow > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(255,200,90,${0.35 * glow})`; g.lineWidth = 60 * s; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= n; i++) { const f = i / n, px = x + Math.sin(sway * f * 1.6 + Math.sin(t * 2) * 0.05) * (yBot - yTop) * f * 0.5; i ? g.lineTo(px, yTop + (yBot - yTop) * f) : g.moveTo(px, yTop); } g.stroke(); g.restore(); }
  for (let i = 0; i < n; i++) {
    const f = (i + 0.5) / n, px = x + Math.sin(sway * f * 1.6 + Math.sin(t * 2) * 0.05) * (yBot - yTop) * f * 0.5, py = yTop + (yBot - yTop) * f;
    g.save(); g.translate(px, py); g.rotate(-sway * f); g.scale(s, s); g.lineWidth = 4 / Math.sqrt(s);
    const gr = g.createLinearGradient(-20, 0, 20, 0); gr.addColorStop(0, cg[0]); gr.addColorStop(0.45, cg[1]); gr.addColorStop(1, cg[2]);
    if (i % 2) { g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, 9, 30, 0, 0, PI * 2); g.fill(); g.stroke(); }
    else { g.beginPath(); g.ellipse(0, 0, 20, 30, 0, 0, PI * 2); g.ellipse(0, 0, 9, 18, 0, 0, PI * 2, true); g.fillStyle = gr; g.fill('evenodd'); g.stroke(); g.beginPath(); g.ellipse(0, 0, 9, 18, 0, 0, PI * 2); g.stroke(); }
    if (rust > 0) { g.globalAlpha = rust * 0.5; g.fillStyle = '#5a2e14'; g.beginPath(); g.arc(6, 10, 7, 0, PI * 2); g.fill(); g.globalAlpha = 1; }
    g.restore();
  }
  // alt uçta tutamak halka
  const bx = x + Math.sin(sway * 1.6 + Math.sin(t * 2) * 0.05) * (yBot - yTop) * 0.5;
  g.save(); g.translate(bx, yBot + 30 * s); g.scale(s, s); g.lineWidth = 4 / Math.sqrt(s); g.beginPath(); g.arc(0, 20, 34, 0, PI * 2); g.arc(0, 20, 20, 0, PI * 2, true); g.fillStyle = rust > 0.5 ? '#7a5230' : '#e0b23a'; g.fill('evenodd'); g.stroke(); g.restore();
  g.restore();
}
// kapıdaki tam düzen: süslü kol + çan salkımı + zincir
function chainRig(g, x, y0, yBot, s, t, o = {}) {
  const ring = o.ring || 0, sw = ring * Math.sin(t * 18) * 0.35;
  g.save(); g.strokeStyle = INK; g.lineWidth = 5;
  g.fillStyle = '#4a2e18'; g.beginPath(); g.roundRect(x - 220 * s, y0 - 30 * s, 440 * s, 40 * s, 10 * s); g.fill(); g.stroke();
  g.restore();
  for (let i = -2; i <= 2; i++) bell(g, x + i * 80 * s, y0 + 20 * s, s * (i ? 0.7 : 1), sw * (1 + Math.abs(i) * 0.3) * (i % 2 ? -1 : 1), o.glow || 0);
  chainV(g, x, y0 + 120 * s, yBot, s, t, { ...o, sway: (o.sway || 0) + sw * 0.25 });
}

// ---------- mekânlar (dünya: genişlik WW, yükseklik WH=1920; zemin ≈1600) ----------
let PAL, PTHR, BAZ, ALY, HUN, COR, FRG, RIV, MAPC;
function skyG(g, ww, c1, c2, y1 = 1300) { const gr = g.createLinearGradient(0, 0, 0, y1); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, ww, y1); }
function bricks(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = 'rgba(80,50,25,0.22)'; g.lineWidth = 2; for (let yy = y; yy < y + h; yy += 22) { g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); for (let xx = x + ((yy - y) / 22 % 2 ? 0 : 24); xx < x + w; xx += 48) { g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx, yy + 22); g.stroke(); } } g.restore(); }
function archP(g, x, y, w, h) { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h * 0.45); g.bezierCurveTo(x - w / 2, y - h * 0.95, x - w * 0.08, y - h, x, y - h); g.bezierCurveTo(x + w * 0.08, y - h, x + w / 2, y - h * 0.95, x + w / 2, y - h * 0.45); g.lineTo(x + w / 2, y); g.closePath(); }
function palaceBG() {
  if (PAL) return PAL; const WW = 3600, c = mkC(WW, WH), g = c.getContext('2d');
  skyG(g, WW, '#e9a860', '#f6dca0', 1500);
  g.fillStyle = 'rgba(190,120,70,0.35)'; g.beginPath(); g.moveTo(0, 1250); for (let x = 0; x <= WW; x += 120) g.lineTo(x, 1150 - 120 * Math.abs(Math.sin(x * 0.0021)) - 60 * Math.sin(x * 0.007)); g.lineTo(WW, 1500); g.lineTo(0, 1500); g.fill();
  // yan cepheler (kör kemerler)
  for (const [x0, x1] of [[350, 1350], [2250, 3250]]) {
    bricks(g, x0, 520, x1 - x0, 1080, '#cfae7c');
    g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x0, 520, x1 - x0, 1080);
    for (let r = 0; r < 4; r++) { const yb = 760 + r * 230, n = r % 2 ? 7 : 6, w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const ax = x0 + w * (i + 0.5); archP(g, ax, yb + 160, w * 0.55, 200); g.fillStyle = 'rgba(70,40,20,0.45)'; g.fill(); g.stroke(); } g.fillStyle = '#b8956a'; g.fillRect(x0, yb + 165, x1 - x0, 16); }
    for (let x = x0; x < x1; x += 60) { g.fillStyle = '#cfae7c'; g.fillRect(x, 480, 36, 44); g.strokeRect(x, 480, 36, 44); }
  }
  // dev eyvan
  bricks(g, 1350, 260, 900, 1340, '#d6b684'); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(1350, 260, 900, 1340);
  archP(g, 1800, 1600, 720, 1240); const ig = g.createLinearGradient(0, 400, 0, 1600); ig.addColorStop(0, '#1a0e08'); ig.addColorStop(1, '#4a2a16'); g.fillStyle = ig; g.fill(); g.lineWidth = 10; g.stroke();
  archP(g, 1800, 1600, 600, 1130); g.strokeStyle = 'rgba(230,190,120,0.25)'; g.lineWidth = 8; g.stroke();
  // içeride uzak kapı ışığı
  archP(g, 1800, 1600, 200, 380); g.fillStyle = 'rgba(255,190,100,0.5)'; g.fill();
  g.strokeStyle = INK; g.lineWidth = 4; for (let x = 1350; x < 2250; x += 60) { g.fillStyle = '#d6b684'; g.fillRect(x, 220, 36, 44); g.strokeRect(x, 220, 36, 44); }
  // basamaklar + meydan
  let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#c4a674'); gr.addColorStop(1, '#9a7a4e'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  g.strokeStyle = 'rgba(80,55,30,0.25)'; g.lineWidth = 3; for (let y = 1630; y < WH; y += 46) { g.beginPath(); g.moveTo(0, y); g.lineTo(WW, y); g.stroke(); } for (let x = -400; x < WW + 400; x += 140) { g.beginPath(); g.moveTo(x, 1600); g.lineTo(x + (x - 1800) * 0.5, WH); g.stroke(); }
  for (let i = 0; i < 3; i++) { g.fillStyle = shade('#c8ac7c', 1 - i * 0.06); g.fillRect(1300 - i * 40, 1600 + i * 26, 1000 + i * 80, 26); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(1300 - i * 40, 1600 + i * 26, 1000 + i * 80, 26); }
  PAL = { c, WW }; return PAL;
}
function carpet(g, x, y, w, h, c1 = '#8a1f2e', c2 = '#1e3a5e') {
  g.save(); g.translate(x, y); g.fillStyle = c1; g.fillRect(-w / 2, -h / 2, w, h); g.strokeStyle = '#e0b23a'; g.lineWidth = 10; g.strokeRect(-w / 2 + 20, -h / 2 + 20, w - 40, h - 40);
  g.fillStyle = c2; g.fillRect(-w / 2 + 34, -h / 2 + 34, w - 68, h - 68);
  g.beginPath(); g.ellipse(0, 0, w * 0.22, h * 0.32, 0, 0, PI * 2); g.fillStyle = c1; g.fill(); g.strokeStyle = '#e0b23a'; g.lineWidth = 6; g.stroke();
  g.fillStyle = '#e0b23a'; for (let i = 0; i < 8; i++) { const a = i * PI / 4; g.beginPath(); g.ellipse(Math.cos(a) * w * 0.14, Math.sin(a) * h * 0.2, 12, 22, a, 0, PI * 2); g.fill(); }
  g.fillStyle = 'rgba(240,210,150,0.5)'; for (let x2 = -w / 2 + 60; x2 < w / 2 - 40; x2 += 60) { g.beginPath(); g.arc(x2, -h / 2 + 27, 6, 0, PI * 2); g.arc(x2, h / 2 - 27, 6, 0, PI * 2); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-w / 2, -h / 2, w, h); g.restore();
}
function hangLamp(g, x, y, s, t, k = 0) { g.save(); g.strokeStyle = '#3a2a1a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 600); g.lineTo(x, y); g.stroke(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#c9962e'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(-50, 0); g.quadraticCurveTo(0, 70, 50, 0); g.closePath(); g.fill(); g.stroke(); g.restore(); sunGlow(g, x, y + 10 * s, 220 * s, 0.45 + 0.08 * Math.sin(t * 7 + k), '255,190,100'); }
function pThroneBG() {
  if (PTHR) return PTHR; const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, 1600); gr.addColorStop(0, '#2a1410'); gr.addColorStop(1, '#5a2a1e'); g.fillStyle = gr; g.fillRect(0, 0, WW, 1600);
  // arka duvar kemerleri
  for (let i = 0; i < 7; i++) { const x = 250 + i * 450; archP(g, x, 1600, 340, 1100); const ag = g.createLinearGradient(0, 500, 0, 1600); ag.addColorStop(0, '#1e3a5e'); ag.addColorStop(1, '#0e1a2e'); g.fillStyle = ag; g.fill(); g.strokeStyle = '#c9962e'; g.lineWidth = 12; g.stroke(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    g.save(); archP(g, x, 1600, 300, 1060); g.clip(); g.fillStyle = 'rgba(224,178,58,0.12)'; for (let yy = 600; yy < 1600; yy += 90) for (let xx = x - 150; xx < x + 160; xx += 90) { g.beginPath(); g.moveTo(xx, yy - 30); g.lineTo(xx + 30, yy); g.lineTo(xx, yy + 30); g.lineTo(xx - 30, yy); g.fill(); } g.restore(); }
  // sütunlar
  for (let i = 0; i < 8; i++) { const x = 25 + i * 450; const cg = g.createLinearGradient(x - 50, 0, x + 50, 0); cg.addColorStop(0, '#6a3a24'); cg.addColorStop(0.5, '#c88a5a'); cg.addColorStop(1, '#5a2e1a'); g.fillStyle = cg; g.fillRect(x - 50, 300, 100, 1300); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - 50, 300, 100, 1300); g.fillStyle = '#c9962e'; g.fillRect(x - 75, 300, 150, 50); g.strokeRect(x - 75, 300, 150, 50); g.fillRect(x - 70, 1560, 140, 40); }
  g.fillStyle = '#3a1a10'; g.fillRect(0, 0, WW, 300); g.fillStyle = '#c9962e'; g.fillRect(0, 280, WW, 24);
  // zemin
  gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#6a3a24'); gr.addColorStop(1, '#3a1a10'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  carpet(g, 1600, 1760, 1800, 300);
  // taht kürsüsü
  for (let i = 0; i < 3; i++) { g.fillStyle = shade('#8a5a3a', 1 - i * 0.1); g.fillRect(1250 + i * 40, 1500 - i * 40, 700 - i * 80, 40); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(1250 + i * 40, 1500 - i * 40, 700 - i * 80, 40); }
  PTHR = { c, WW }; return PTHR;
}
function persThrone(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5; const gr = g.createLinearGradient(-200, 0, 200, 0); gr.addColorStop(0, '#8a5a14'); gr.addColorStop(0.5, '#ffd870'); gr.addColorStop(1, '#8a5a14'); g.fillStyle = gr; g.beginPath(); g.moveTo(-200, 0); g.lineTo(-200, -700); g.quadraticCurveTo(-200, -820, 0, -880); g.quadraticCurveTo(200, -820, 200, -700); g.lineTo(200, 0); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#8a1f2e'; g.beginPath(); g.moveTo(-150, -60); g.lineTo(-150, -640); g.quadraticCurveTo(0, -760, 150, -640); g.lineTo(150, -60); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#e0b23a'; g.beginPath(); g.arc(0, -560, 50, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = '#c0283a'; g.fillRect(-240, -330, 480, 90); g.strokeRect(-240, -330, 480, 90); g.restore(); }
function bazaarBG() {
  if (BAZ) return BAZ; const WW = 3800, c = mkC(WW, WH), g = c.getContext('2d');
  skyG(g, WW, '#f0c880', '#f8e4b8', 900);
  // arka binalar
  srand(21); for (let x = 0; x < WW; x += 260) { const h = 500 + rnd() * 300; bricks(g, x, 1100 - h, 250, h + 500, shade('#c8a26e', 0.9 + rnd() * 0.15)); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x, 1100 - h, 250, h + 500); if (rnd() > 0.4) { g.beginPath(); g.arc(x + 125, 1100 - h, 90, PI, 0); g.fillStyle = rnd() > 0.5 ? '#3a7a9a' : '#c9a050'; g.fill(); g.stroke(); } archP(g, x + 125, 1100 - h + 260, 70, 140); g.fillStyle = '#2a1a10'; g.fill(); g.stroke(); }
  // tezgâhlar + tenteler
  const CS = [['#b8352a', '#f0e0c0'], ['#2a6a8a', '#f0e0c0'], ['#d9a72e', '#8a3a1a'], ['#3a7a4a', '#f0e0c0']];
  for (let i = 0; i < 9; i++) { const x = 80 + i * 420, [c1, c2] = CS[i % 4];
    g.fillStyle = '#5a3a20'; g.fillRect(x, 1040, 20, 560); g.fillRect(x + 360, 1040, 20, 560);
    g.save(); g.beginPath(); g.moveTo(x - 30, 1100); g.lineTo(x + 410, 1100); g.lineTo(x + 440, 1210); g.lineTo(x - 60, 1210); g.closePath(); g.clip(); for (let k = 0; k < 12; k++) { g.fillStyle = k % 2 ? c1 : c2; g.fillRect(x - 60 + k * 42, 1090, 42, 130); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 30, 1100); g.lineTo(x + 410, 1100); g.lineTo(x + 440, 1210); g.lineTo(x - 60, 1210); g.closePath(); g.stroke();
    for (let k = 0; k < 11; k++) { g.beginPath(); g.arc(x - 40 + k * 44, 1210, 22, 0, PI); g.fillStyle = k % 2 ? c1 : c2; g.fill(); g.stroke(); }
    g.fillStyle = '#7a5230'; g.fillRect(x - 10, 1420, 400, 40); g.strokeRect(x - 10, 1420, 400, 40);
    srand(i * 7 + 3); for (let k = 0; k < 6; k++) { const px = x + 20 + k * 62, kind = i % 3; if (kind === 0) { g.beginPath(); g.moveTo(px - 26, 1420); g.quadraticCurveTo(px, 1340 - rnd() * 30, px + 26, 1420); g.fillStyle = ['#c84a1a', '#e0b23a', '#8a3a1a', '#d97a2a'][k % 4]; g.fill(); g.stroke(); } else if (kind === 1) { g.beginPath(); g.ellipse(px, 1385, 24, 34, 0, 0, PI * 2); g.fillStyle = ['#a8583a', '#3a6a8a', '#c9962e'][k % 3]; g.fill(); g.stroke(); } else { g.fillStyle = ['#8a1f2e', '#2a5a8a', '#d9a72e', '#3a7a4a'][k % 4]; g.fillRect(px - 22, 1240, 44, 180); g.strokeRect(px - 22, 1240, 44, 180); } }
  }
  let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#c4a070'); gr.addColorStop(1, '#9a7448'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  g.fillStyle = 'rgba(60,40,20,0.25)'; g.fillRect(0, 1600, WW, 18);
  BAZ = { c, WW }; return BAZ;
}
function alleyBG() {
  if (ALY) return ALY; const WW = 3400, c = mkC(WW, WH), g = c.getContext('2d');
  skyG(g, WW, '#f4d08a', '#fbeccc', 900);
  srand(5); for (let x = -40; x < WW; x += 340) { const h = 700 + rnd() * 250; bricks(g, x, 1600 - h, 340, h, shade('#c9a06a', 0.88 + rnd() * 0.18)); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x, 1600 - h, 340, h);
    archP(g, x + 170, 1600, 120, 300); g.fillStyle = '#5a3418'; g.fill(); g.stroke(); g.fillStyle = '#c9962e'; g.beginPath(); g.arc(x + 200, 1460, 7, 0, PI * 2); g.fill();
    if (rnd() > 0.3) { archP(g, x + 80, 1600 - h + 260, 50, 100); g.fillStyle = '#2a1a10'; g.fill(); g.stroke(); archP(g, x + 260, 1600 - h + 260, 50, 100); g.fill(); g.stroke(); }
    g.fillStyle = 'rgba(60,30,10,0.18)'; g.fillRect(x + 300, 1600 - h, 40, h); }
  let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#b8946a'); gr.addColorStop(1, '#8a6a42'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  g.fillStyle = 'rgba(40,20,10,0.18)'; for (let i = 0; i < 80; i++) { g.beginPath(); g.ellipse(hash(i) * WW, 1620 + hash(i + 3) * 280, 10 + hash(i + 9) * 20, 4, 0, 0, PI * 2); g.fill(); }
  ALY = { c, WW }; return ALY;
}
function huntBG() {
  if (HUN) return HUN; const WW = 3400, c = mkC(WW, WH), g = c.getContext('2d');
  skyG(g, WW, '#e8925a', '#f8d8a0', 1300);
  for (const [y, col, a] of [[900, '#a87a8a', 260], [1050, '#8a6a6a', 200], [1200, '#6a5a4a', 140]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, 1500); for (let x = 0; x <= WW; x += 60) g.lineTo(x, y - a * Math.abs(Math.sin(x * 0.0017 + y)) - 40 * Math.sin(x * 0.009)); g.lineTo(WW, 1500); g.fill(); }
  let gr = g.createLinearGradient(0, 1300, 0, WH); gr.addColorStop(0, '#a89a5a'); gr.addColorStop(1, '#6a6a3a'); g.fillStyle = gr; g.fillRect(0, 1300, WW, WH);
  srand(9); for (let i = 0; i < 14; i++) { const x = rnd() * WW, y = 1330 + rnd() * 80, h = 120 + rnd() * 120; g.fillStyle = '#4a3a24'; g.fillRect(x - 6, y - h, 12, h); g.beginPath(); g.ellipse(x, y - h, h * 0.45, h * 0.35, 0, 0, PI * 2); g.fillStyle = '#4a5a2a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  g.fillStyle = 'rgba(80,70,30,0.4)'; for (let i = 0; i < 300; i++) g.fillRect(hash(i) * WW, 1350 + hash(i + 1) * 550, 3, 14 + hash(i + 2) * 16);
  HUN = { c, WW }; return HUN;
}
function corridorBG() {
  if (COR) return COR; const WW = 3200, c = mkC(WW, WH), g = c.getContext('2d');
  g.fillStyle = '#1a0e0a'; g.fillRect(0, 0, WW, WH);
  for (let i = 0; i < 8; i++) { const x = 200 + i * 400; bricks(g, x - 200, 300, 400, 1300, '#4a2e20'); archP(g, x, 1600, 260, 900); g.fillStyle = '#0a0604'; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }
  let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#3a2418'); gr.addColorStop(1, '#1a0e08'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  COR = { c, WW }; return COR;
}
function torch(g, x, y, s, t, k = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#4a2e18'; g.strokeStyle = INK; g.lineWidth = 4; g.fillRect(-10, 0, 20, 120); g.strokeRect(-10, 0, 20, 120); const f = 1 + 0.15 * Math.sin(t * 13 + k) + 0.1 * Math.sin(t * 7.3 + k); g.beginPath(); g.moveTo(-24, 0); g.quadraticCurveTo(-30 * f, -60 * f, 0, -110 * f); g.quadraticCurveTo(30 * f, -60 * f, 24, 0); g.closePath(); g.fillStyle = '#ffb030'; g.fill(); g.beginPath(); g.moveTo(-12, 0); g.quadraticCurveTo(-14, -40 * f, 0, -64 * f); g.quadraticCurveTo(14, -40 * f, 12, 0); g.fillStyle = '#fff0b0'; g.fill(); g.restore(); sunGlow(g, x, y - 40 * s, 380 * s, 0.5 + 0.1 * Math.sin(t * 9 + k), '255,150,60'); }
function forgeBG() {
  if (FRG) return FRG; const WW = 2800, c = mkC(WW, WH), g = c.getContext('2d');
  g.fillStyle = '#140a06'; g.fillRect(0, 0, WW, WH); bricks(g, 0, 400, WW, 1200, '#3a2216');
  g.fillStyle = '#2a1810'; g.beginPath(); g.moveTo(1700, 1600); g.lineTo(1700, 1100); g.lineTo(1900, 700); g.lineTo(2100, 1100); g.lineTo(2100, 1600); g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  let gr = g.createLinearGradient(0, 1600, 0, WH); gr.addColorStop(0, '#2a1810'); gr.addColorStop(1, '#0e0604'); g.fillStyle = gr; g.fillRect(0, 1600, WW, WH - 1600);
  FRG = { c, WW }; return FRG;
}
function anvil(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 5; g.fillStyle = '#3a3a40'; g.beginPath(); g.moveTo(-200, -260); g.lineTo(160, -260); g.quadraticCurveTo(260, -250, 300, -220); g.lineTo(160, -200); g.lineTo(80, -200); g.lineTo(60, -100); g.lineTo(120, 0); g.lineTo(-140, 0); g.lineTo(-80, -100); g.lineTo(-100, -200); g.lineTo(-200, -210); g.closePath(); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(-200, -260, 360, 14); g.restore(); }
function riverBG() {
  if (RIV) return RIV; const WW = 3400, c = mkC(WW, WH), g = c.getContext('2d');
  skyG(g, WW, '#f8c890', '#fdeccc', 1200);
  g.fillStyle = '#c8a878'; g.beginPath(); g.moveTo(0, 1250); for (let x = 0; x <= WW; x += 200) g.lineTo(x, 1180 - 60 * Math.sin(x * 0.003)); g.lineTo(WW, 1400); g.lineTo(0, 1400); g.fill();
  srand(3); for (let x = 100; x < WW; x += 380) { bricks(g, x, 950, 260, 300, '#d4b484'); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x, 950, 260, 300); }
  let gr = g.createLinearGradient(0, 1250, 0, 1450); gr.addColorStop(0, '#6aa0b0'); gr.addColorStop(1, '#3a7a8a'); g.fillStyle = gr; g.fillRect(0, 1250, WW, 200);
  g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 3; for (let i = 0; i < 60; i++) { const x = hash(i) * WW, y = 1270 + hash(i + 5) * 160; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 + hash(i + 2) * 60, y); g.stroke(); }
  gr = g.createLinearGradient(0, 1450, 0, WH); gr.addColorStop(0, '#9aa05a'); gr.addColorStop(1, '#6a7038'); g.fillStyle = gr; g.fillRect(0, 1450, WW, WH);
  // çamaşır ipleri
  for (let x = 200; x < WW; x += 900) { g.fillStyle = '#5a3a20'; g.fillRect(x, 1100, 16, 400); g.fillRect(x + 700, 1100, 16, 400); g.strokeStyle = '#3a2a1a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 8, 1110); g.quadraticCurveTo(x + 358, 1180, x + 708, 1110); g.stroke();
    for (let k = 0; k < 6; k++) { const px = x + 60 + k * 110, py = 1110 + 70 * Math.sin(PI * (px - x) / 700) * 0.9; g.fillStyle = ['#f0ece0', '#c8d8e8', '#e8c8b0', '#d8e0c0', '#f0e0e8', '#b8c8d8'][k]; g.beginPath(); g.moveTo(px - 40, py); g.lineTo(px + 40, py); g.lineTo(px + 44, py + 150); g.lineTo(px - 44, py + 140); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); } }
  RIV = { c, WW }; return RIV;
}
function mapC() {
  if (MAPC) return MAPC; const c = mkC(W, H), g = c.getContext('2d');
  const gr = g.createRadialGradient(960, 540, 200, 960, 540, 1100); gr.addColorStop(0, '#ecd8a8'); gr.addColorStop(1, '#a8844a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(90,60,25,0.8)'; g.lineWidth = 4; g.fillStyle = 'rgba(200,170,110,0.6)';
  const land = [[120, 260], [500, 180], [820, 240], [1100, 200], [1500, 260], [1800, 380], [1760, 640], [1500, 900], [1380, 1000], [1250, 780], [1080, 700], [960, 760], [760, 640], [600, 720], [380, 640], [200, 520]];
  g.beginPath(); land.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = 'rgba(80,120,140,0.35)'; g.beginPath(); g.ellipse(980, 820, 140, 70, 0.4, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(560, 330, 110, 60, 0, 0, PI * 2); g.fill();
  g.strokeStyle = 'rgba(90,60,25,0.25)'; g.lineWidth = 2; for (let i = 0; i < 30; i++) { const x = 300 + hash(i) * 1300, y = 300 + hash(i + 7) * 500; g.beginPath(); g.moveTo(x - 20, y + 10); g.lineTo(x, y - 14); g.lineTo(x + 20, y + 10); g.stroke(); }
  MAPC = c; return c;
}
function rain(g, t, a = 1) { g.save(); g.strokeStyle = `rgba(200,215,235,${0.35 * a})`; g.lineWidth = 2; for (let i = 0; i < 160; i++) { const x = (hash(i) * 2200 + t * 300) % 2200 - 140, y = ((hash(i + 9) * 1200 + t * 1700 * (0.8 + hash(i) * 0.4)) % 1300) - 120; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 46); g.stroke(); } g.restore(); }
// yaşlı/uyuz eşek: kaburgalar + yaralar üstüne
function oldDonkey(g, x, y, s, o = {}) {
  donkey(g, x, y, s, { col: '#7a6e62', ...o });
  g.save(); g.translate(x, y + (o.walk != null ? -10 * Math.abs(Math.sin(o.walk)) * s : 0)); g.scale(s * (o.dir || 1), s); g.strokeStyle = 'rgba(40,25,15,0.55)'; g.lineWidth = 7; g.lineCap = 'round';
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-60 + i * 50, -640); g.quadraticCurveTo(-80 + i * 50, -540, -60 + i * 50, -470); g.stroke(); }
  g.fillStyle = 'rgba(150,60,40,0.75)'; for (const [px, py, r] of [[-150, -620, 34], [60, -680, 24], [180, -520, 20], [-240, -500, 18]]) { g.beginPath(); g.ellipse(px, py, r * 1.3, r, 0.3, 0, PI * 2); g.fill(); }
  g.fillStyle = 'rgba(200,190,170,0.5)'; for (const [px, py, r] of [[-60, -580, 40], [120, -600, 30]]) { g.beginPath(); g.ellipse(px, py, r * 1.4, r, 0, 0, PI * 2); g.fill(); }
  g.restore();
}
function pcrowd(g, x0, x1, y, s, t, o = {}) { crowd(g, x0, x1, y, s, t, { kinds: HALK, ...o }); }
