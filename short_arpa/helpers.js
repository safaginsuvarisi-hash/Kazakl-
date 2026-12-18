// Belagatli Köylü — yatay (1920x1080) çekimler
const T = [0, ...TIM.map(s => s.a)];
const TE = [0, ...TIM.map(s => s.b)];
function cam(g, cx, cy, z) { g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -cy); }
const talkAt = (t, sp = 11) => clamp(0.35 + 0.65 * Math.sin(t * sp) * Math.sin(t * sp * 0.37 + 1), 0, 1);
const speaking = (i, t) => t >= T[i] && t <= TE[i];
const blinkAt = (t, seed = 0) => ((t + hash(seed) * 3) % 3.3) < 0.12;
let BLUR = {};
function blurred(key, src, px) { if (!BLUR[key]) { const c = mkC(src.width / 2, src.height / 2), x = c.getContext('2d'); x.filter = `blur(${px / 2}px)`; x.drawImage(src, 0, 0, c.width, c.height); BLUR[key] = c; } return BLUR[key]; }

// ---- sahne zeminleri ----
function nile(g, camX, t, o = {}) {
  const n = nileBG(), WW = n.WW;
  const fx = -((camX * 0.35) % (WW - 2200)) - 100; g.drawImage(n.far, fx, 0);
  sunGlow(g, camX * 0.35 + (o.sunX ?? 1300), o.sunY ?? 560, 900, o.sunA ?? 0.5);
  // tekneler
  for (let i = 0; i < 4; i++) { const bx = ((hash(i + 3) * 4000 + t * (25 + i * 8) * (i % 2 ? -1 : 1)) % 4000 + 4000) % 4000 - 600 + camX * 0.55; boat(g, bx, 1060 + i * 38, 0.22 + i * 0.05, t, { dir: i % 2 ? -1 : 1 }); }
  // kuşlar
  g.save(); g.strokeStyle = 'rgba(60,40,25,0.6)'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { const bx = ((camX * 0.3 + 200 + i * 140 + t * 45) % 2600) + camX * 0.0, by = 420 + i * 26 + Math.sin(t + i) * 12, f = Math.sin(t * 8 + i) * 9; g.beginPath(); g.moveTo(bx - 15, by - f); g.quadraticCurveTo(bx - 5, by - 6, bx, by); g.quadraticCurveTo(bx + 5, by - 6, bx + 15, by - f); g.stroke(); } g.restore();
  const nx = -(camX % WW); g.drawImage(n.near, nx, 0); g.drawImage(n.near, nx + WW, 0);
  g.fillStyle = '#dcbf8e'; g.fillRect(camX - 3000, 1566, 9000, 1500);
  // ibisler
  for (let i = 0; i < 3; i++) { const ix = ((hash(i * 7) * 3000) - camX % 3000 + 3000) % 3000; ibis(g, ix + camX - 200 + 0 * i, 1232, 0.5, t + i); }
}
function ibis(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#f2ede0'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(0, -60, 40, 24, -0.2, 0, PI * 2); g.fill(); g.stroke(); g.fillStyle = '#1a1410'; g.beginPath(); g.ellipse(-34, -56, 16, 10, 0, 0, PI * 2); g.fill(); g.strokeStyle = '#1a1410'; g.lineWidth = 4; const nd = Math.sin(t * 1.3) * 10; g.beginPath(); g.moveTo(30, -70); g.quadraticCurveTo(50, -110 + nd, 60, -95 + nd); g.quadraticCurveTo(80, -70 + nd, 70, -40 + nd); g.stroke(); g.beginPath(); g.moveTo(-6, -40); g.lineTo(-6, 0); g.moveTo(8, -40); g.lineTo(10, 0); g.stroke(); g.restore(); }
function cloth(g, x, p, wob = 0) { // yolun karşısına serilen kumaş: sudan (üst) tarlaya (alt)
  const y0 = 1236, y1 = lerp(y0, 1572, p);
  g.save(); g.beginPath(); g.moveTo(x, y0); g.lineTo(x + 170, y0); g.lineTo(x + 170 + 90 * (y1 - y0) / 336, y1); g.lineTo(x + 90 * (y1 - y0) / 336, y1); g.closePath();
  const cg = g.createLinearGradient(x, 0, x + 260, 0); cg.addColorStop(0, '#e9dcc0'); cg.addColorStop(1, '#cbb890'); g.fillStyle = cg; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.clip(); g.fillStyle = '#b8352a'; g.fillRect(x + 14, y0 - 10, 12, 400); g.fillRect(x + 150, y0 - 10, 12, 400); g.save(); g.translate(x, 0); g.transform(1, 0, 0.27, 1, -0.27 * y0, 0); g.fillStyle = '#2c6fa8'; for (let y = y0; y < y1; y += 50) g.fillRect(70, y, 30, 18); g.restore(); g.restore();
  if (p < 1) { g.beginPath(); g.ellipse(x + 90 + 90 * (y1 - y0) / 336, y1, 110, 26, 0.05, 0, PI * 2); g.fillStyle = '#e1d2b0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
}
function oasis(g, ox) { g.drawImage(oasisBG().c, -ox, 0); g.fillStyle = '#c9a978'; g.fillRect(-3000, 1918, 9000, 2000); }
function col(g, ox) { g.drawImage(colonnadeBG().c, -ox, 0); g.fillStyle = '#a8855a'; g.fillRect(-3000, 1918, 9000, 2000); }
function thr(g, ox) { g.drawImage(throneBG().c, -ox, 0); g.fillStyle = '#1a0e06'; g.fillRect(-3000, 1918, 9000, 2000); }
function quay(g, ox, t) { g.drawImage(quayBG().c, -ox, 0); barge(g, 2300 - ox, 1180, 0.9, t); g.fillStyle = '#a8885e'; g.fillRect(-3000, 1918, 9000, 2000); }
function night(g, ox) { g.drawImage(nightBG().c, -ox, 0); g.fillStyle = '#18213a'; g.fillRect(-3000, 1918, 9000, 2000); }
function mult(g, col, a = 1) { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = a; g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); }

// ---- aksesuarlar ----
const roll = len => (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.2); g.beginPath(); g.roundRect(-40, -len / 2, 80, len, 30); g.fillStyle = '#e1d2b0'; g.fill(); g.stroke(); g.fillStyle = '#b8352a'; g.fillRect(-40, -len / 2 + 30, 80, 14); g.fillRect(-40, len / 2 - 44, 80, 14); g.restore(); };
const stick = ang => (g, x, y) => { g.save(); g.translate(x, y); g.rotate(ang); g.strokeStyle = '#4a5a22'; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 60); g.quadraticCurveTo(10, -150, -20, -380); g.stroke(); g.fillStyle = '#6a8a3a'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(-20 + (i % 2 ? 26 : -26), -200 - i * 34, 26, 10, i % 2 ? 0.6 : -0.6, 0, PI * 2); g.fill(); } g.restore(); };
const crook = (g, x, y) => { g.save(); g.translate(x, y); g.rotate(-0.25); g.fillStyle = '#e3b437'; g.beginPath(); g.roundRect(-10, -260, 20, 360, 8); g.fill(); g.stroke(); g.beginPath(); g.arc(28, -260, 38, PI, 2 * PI); g.lineWidth = 26; g.strokeStyle = '#23336e'; g.stroke(); g.restore(); };
const basket = (g, x, y) => { g.save(); g.translate(x, y); g.beginPath(); g.ellipse(0, 40, 110, 70, 0, 0, PI); g.lineTo(-110, 40); g.fillStyle = '#a77d42'; g.fill(); g.stroke(); g.fillStyle = '#d9a45a'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(i * 38, 28 - Math.abs(i) * 4, 30, 24, 0, 0, PI * 2); g.fill(); g.stroke(); } g.restore(); };
const scroll = w => (g, x, y) => { g.save(); g.translate(x, y); g.fillStyle = '#e8d3a0'; g.fillRect(-20, -40, w, 80); g.strokeRect(-20, -40, w, 80); srand(4); for (let i = 0; i < w / 40; i++) glyph(g, (rnd() * 9) | 0, i * 40, 0, 26, 'rgba(60,35,15,0.7)'); g.restore(); };
const scoop = (g, x, y) => { g.save(); g.translate(x, y); g.beginPath(); g.ellipse(30, 10, 50, 28, 0.2, 0, PI); g.closePath(); g.fillStyle = '#8a6a3a'; g.fill(); g.stroke(); g.fillStyle = '#e0bb4a'; g.beginPath(); g.ellipse(30, 6, 44, 10, 0.2, 0, PI * 2); g.fill(); g.restore(); };
const bag = (g, x, y) => sack(g, x + 10, y + 120, 0.7);

function title(g, txt, t, a0, a1, x = W / 2, y = 150, size = 64) {
  const a = clamp((t - a0) / 0.4) * clamp((a1 - t) / 0.4); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${size}px Anton`; g.letterSpacing = '6px';
  const w = g.measureText(txt).width + 70; g.fillStyle = 'rgba(20,10,4,0.6)'; g.fillRect(x - w / 2, y - size * 0.72, w, size * 1.44);
  g.strokeStyle = 'rgba(243,210,122,0.7)'; g.lineWidth = 3; g.strokeRect(x - w / 2 + 8, y - size * 0.72 + 8, w - 16, size * 1.44 - 16);
  g.fillStyle = '#f3d27a'; g.fillText(txt, x, y); g.restore();
}
function tag(g, txt, x, y, a, size = 46) { if (a <= 0) return; g.save(); g.globalAlpha = clamp(a); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${size}px Anton`; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#1a0c04'; g.strokeText(txt, x, y); g.fillStyle = '#f3d27a'; g.fillText(txt, x, y); g.restore(); }
function bigNum(g, txt, lk, x = W / 2, y = 260, size = 260) { const sc = 1 + 0.35 * (1 - eo(lk / 0.18)); g.save(); g.translate(x, y); g.scale(sc, sc); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${size}px Anton`; g.lineWidth = 20; g.lineJoin = 'round'; g.strokeStyle = '#1a0c04'; g.strokeText(txt, 0, 0); g.fillStyle = '#f3d27a'; g.fillText(txt, 0, 0); g.restore(); }

