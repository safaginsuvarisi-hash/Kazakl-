// Dikey kadraj: motorun kamerasını kaydır
let OFFX = 0;
screen = ctx => ctx.setTransform(BASE, 0, 0, BASE, OFFX, 0);
cam = (ctx, cx, cy, z, rot = 0, p = 1) => { const x = 540 + (cx - 540) * p, y = 960 + (cy - 960) * p, zz = 1 + (z - 1) * p; ctx.setTransform(BASE, 0, 0, BASE, OFFX, 0); ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.scale(zz, zz); ctx.translate(-x, -y); };
const line = (c, pts, w, col = INK) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
const COAT = '#a9672f', SKN = '#cf9c74';
function patch(c, x, y, w, h, col, rot = 0, kind = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.moveTo(-w / 2, -h / 2 + 3); c.lineTo(w / 2 - 4, -h / 2); c.lineTo(w / 2, h / 2 - 2); c.lineTo(-w / 2 + 3, h / 2); c.closePath(); fs(c, col, 4);
  c.save(); c.clip(); if (kind === 1) { c.fillStyle = 'rgba(255,240,210,0.35)'; for (let i = -3; i < 4; i++) { c.fillRect(i * 14, -60, 4, 120); c.fillRect(-60, i * 14, 120, 4); } } if (kind === 2) { c.fillStyle = 'rgba(30,20,20,0.3)'; for (let i = -5; i < 6; i++) c.fillRect(-60, i * 11, 120, 4); } c.restore();
  // iri, eğri el dikişi
  const st = (x0, y0, x1, y1, nx, ny) => { const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 11)); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, X = lerp(x0, x1, t), Y = lerp(y0, y1, t), k = 5 + rnd(i + x) * 3; line(c, [[X - nx * k, Y - ny * k], [X + nx * k + ny * 2, Y + ny * k + nx * 2]], 2.4, '#e8dcc0'); } };
  st(-w / 2, -h / 2, w / 2, -h / 2, 0, 1); st(-w / 2, h / 2, w / 2, h / 2, 0, 1); st(-w / 2, -h / 2, -w / 2, h / 2, 1, 0); st(w / 2, -h / 2, w / 2, h / 2, 1, 0); c.restore(); }
function coatPath(c, sway) { c.beginPath(); c.moveTo(-70, -388); c.quadraticCurveTo(-128, -378, -138, -318); c.lineTo(-158 + sway, -86);
  const n = 16; for (let i = 0; i <= n; i++) { const x = lerp(-158, 158, i / n) + sway; c.lineTo(x, -80 + (i % 2 ? 9 : -3) + Math.sin(i * 2.3) * 7); } c.lineTo(138, -318); c.quadraticCurveTo(128, -378, 70, -388); c.closePath(); }
function lastikF(c, x, y, sd) { // kara lastik: yırtık burun, iple bağlı
  c.beginPath(); c.moveTo(x - 34, y - 26); c.quadraticCurveTo(x - 46, y + 12, x - 30, y + 14); c.lineTo(x + 38, y + 14); c.quadraticCurveTo(x + 50, y - 10, x + 24, y - 26); c.closePath(); fs(c, '#1b1a1e', 6); line(c, [[x - 24, y - 14], [x + 18, y - 16]], 4, 'rgba(255,255,255,0.18)');
  if (sd < 0) { ell(c, x - 24, y + 0, 15, 11, 0.2); fs(c, SKN, 4); line(c, [[x - 29, y - 4], [x - 29, y + 5]], 2.5); line(c, [[x - 20, y - 5], [x - 20, y + 5]], 2.5); }
  else { line(c, [[x - 40, y - 10], [x + 40, y - 4]], 6, '#c8a86a'); line(c, [[x - 38, y + 2], [x + 42, y - 14]], 5, '#c8a86a'); line(c, [[x + 6, y - 6], [x + 14, y - 26]], 4, '#c8a86a'); } }
function sleeve(c, sd, tgt, S) { const sx = sd * 112, sy = -334, [ex, ey] = ik(sx, sy, tgt[0], tgt[1], 122, 116), [hx, hy] = tgt, w = 64;
  const drop = S.torn && sd > 0 ? S.torn : 0;
  const P = [[sx + drop * 16, sy + drop * 26], [ex, ey], [hx, hy]];
  if (!S.only) { circ(c, hx, hy + 6, 20); fs(c, S.bw ? '#c4c4c4' : SKN, 6); }
  line(c, P, w + 13); line(c, P, w, shade(COAT, 0.93));
  // yıpranmış kol ağzı
  const a = Math.atan2(hy - ey, hx - ex); c.save(); c.translate(hx, hy); c.rotate(a); c.beginPath(); c.moveTo(-16, -34); for (let i = 0; i <= 6; i++) c.lineTo(8 + (i % 2) * 9, -34 + i * 11.4); c.lineTo(-16, 34); c.closePath(); fs(c, shade(COAT, 0.75), 5); for (let i = 0; i < 4; i++) line(c, [[12, -24 + i * 16], [26 + (i % 2) * 10, -20 + i * 15]], 2.2, '#a89a80'); c.restore();
  patch(c, ex, ey, 46, 42, sd > 0 ? '#7d3f36' : '#46566e', a * 0.5, sd > 0 ? 1 : 2);
  if (sd > 0 && S.torn) { const T = S.torn; // omuz söküğü: içlik + pamuk + iplik
    c.save(); c.translate(sx + 2, sy - 6); c.rotate(0.32); c.beginPath(); c.moveTo(-46, -26 * T); for (let i = 1; i < 6; i++) c.lineTo(-46 + i * 17, -(30 - (i % 2) * 10) * T); c.lineTo(52, 8 * T); for (let i = 5; i > 0; i--) c.lineTo(-46 + i * 17, (30 - (i % 2) * 11) * T); c.lineTo(-46, 24 * T); c.closePath(); fs(c, '#2a1a1c', 5); c.save(); c.clip(); c.fillStyle = '#b9b2a4'; c.fillRect(-50, -12, 60, 50);
    c.restore(); for (const [x, y, r] of [[-26, 10, 14], [-4, 16, 17], [20, 10, 15], [36, 2, 10], [8, 30, 11]]) { circ(c, x, y * T + 6, r * T); c.fillStyle = '#efe9dc'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = 'rgba(90,70,60,0.6)'; c.stroke(); }
    for (let i = 0; i < 6; i++) line(c, [[-40 + i * 17, -18 * T], [-36 + i * 17 + Math.sin(i * 5) * 8, (4 + (i % 3) * 10) * T]], 2.4, '#d8c8a0'); line(c, [[4, 34 * T], [10, 58 * T], [4, 78 * T]], 2.6, '#d8c8a0'); c.restore(); }
  if (sd > 0 && S.sewn) { c.save(); c.translate(sx, sy - 6); c.rotate(0.32); c.beginPath(); c.moveTo(-46, 0); c.quadraticCurveTo(0, 14, 50, 4); c.lineWidth = 4; c.strokeStyle = '#2a1a1c'; c.stroke(); for (let i = 0; i < 9; i++) if (i / 9 < S.sewn) line(c, [[-42 + i * 11, -11 + Math.sin(i) * 3], [-37 + i * 11, 18 + Math.cos(i * 2) * 3]], 4, '#f0e6cc'); c.restore(); }
}
const FAKIR = { skin: SKN, earCol: '#d08a72', hair: 'none', hairCol: '#33241e', brow: 8 };
function fakir(c, x, y, s, S, f) { c.save(); c.translate(x, y); c.scale(s, s); const only = S.only, GR = S.bw ? 'grayscale(1) contrast(1.4)' : 'none'; if (!only) { ell(c, 0, 4, 165, 26); c.fillStyle = 'rgba(40,30,40,0.28)'; c.fill(); }
  const br = Math.sin(f * 0.11) * 3 + (S.shiver ? Math.sin(f * 1.9) * 2.2 : 0), sway = S.walk != null ? Math.sin(S.walk) * 8 : 0;
  c.save(); c.filter = GR; if (!only) for (const sd of [-1, 1]) { let fx = 0, lift = 0; if (S.walk != null) { const q = S.walk + (sd > 0 ? Math.PI : 0); fx = Math.sin(q) * 34; lift = Math.max(0, Math.cos(q)) * 16; } const lx = sd * 42;
    rr(c, lx + fx - 14, -62 - lift, 28, 40, 8); fs(c, shade(SKN, 0.94), 6);
    c.beginPath(); c.moveTo(lx - 34, -150); c.lineTo(lx + 34, -150); c.lineTo(lx + fx + 30, -52 - lift); for (let i = 4; i >= 0; i--) c.lineTo(lx + fx - 30 + i * 15, -50 - lift + (i % 2 ? 7 : -3)); c.closePath(); fs(c, sd > 0 ? '#4e4a52' : '#54504e', 6);
    if (S.who) { ell(c, lx + fx + sd * 6, -18 - lift, 44, 22); fs(c, '#5a3a24', 7); } else lastikF(c, lx + fx + sd * 4, -14 - lift, sd); } c.restore();
  c.translate(0, br * 0.5); c.save(); c.translate(0, -160); c.rotate(S.lean || 0); c.translate(0, 160);
  const tr = S.armR || [142, -128], tl = S.armL || [-142, -128];
  if (!S.noCoat) { coatPath(c, sway); fs(c, COAT, 8); c.save(); coatPath(c, sway); c.clip(); c.fillStyle = 'rgba(30,24,24,0.16)'; c.fillRect(-200, -130, 400, 100); c.fillStyle = 'rgba(255,240,200,0.10)'; c.fillRect(-150, -390, 120, 300);
    for (const [x0, y0, x1, y1] of [[-60, -150, -90, -80], [40, -160, 62, -78], [96, -240, 104, -180]]) line(c, [[x0, y0], [x1, y1]], 4, 'rgba(40,30,30,0.35)'); for (const [x0, y0, r] of [[-95, -110, 26], [70, -90, 30], [-20, -330, 18]]) { ell(c, x0, y0, r, r * 0.6); c.fillStyle = 'rgba(48,36,26,0.28)'; c.fill(); } c.restore();
    line(c, [[0, -340], [4, -62]], 5);
    patch(c, -78, -262, 58, 54, '#8a7448', -0.1, 2); patch(c, 74, -118, 64, 56, '#4d6a52', 0.12, 1); patch(c, -88, -108, 52, 48, '#8c4a3c', 0.08); patch(c, 60, -262, 38, 40, '#5a5470', -0.14);
    // birbirini tutmayan düğmeler + çengelli iğne
    circ(c, 16, -300, 9); fs(c, '#d8c8a0', 4); line(c, [[10, -250], [34, -256]], 4, '#c4c8d0'); circ(c, 10, -250, 5); fs(c, '#c4c8d0', 2); circ(c, 18, -136, 10); fs(c, '#a83a30', 4);
    // ip kemer
    c.beginPath(); c.moveTo(-148 + sway * 0.6, -196); c.quadraticCurveTo(0, -178, 148 + sway * 0.6, -196); c.lineWidth = 19; c.strokeStyle = INK; c.stroke(); c.lineWidth = 11; c.strokeStyle = '#c8a86a'; c.stroke(); for (let i = -9; i < 10; i++) line(c, [[i * 15 - 4, -192 + (1 - Math.abs(i) / 10) * 9], [i * 15 + 4, -183 + (1 - Math.abs(i) / 10) * 9 - 5]], 2.5, '#7a5f34'); circ(c, -8, -186, 13); fs(c, '#c8a86a', 5); line(c, [[-12, -176], [-26 + sway, -120]], 7, '#c8a86a'); line(c, [[-4, -176], [4 + sway, -128]], 7, '#c8a86a');
    // geniş, yıpranmış yaka
    for (const d of [-1, 1]) { c.beginPath(); c.moveTo(0, -330); c.lineTo(d * 40, -396); c.lineTo(d * 100, -382); c.lineTo(d * 82, -334); c.lineTo(d * 52, -318); c.closePath(); fs(c, shade(COAT, 0.72), 6); }
    if (!only) { c.save(); c.filter = GR; rr(c, -34, -392, 68, 46, 10); fs(c, S.who ? S.who.topCol : SKN, 5); c.beginPath(); c.moveTo(-38, -362); c.lineTo(0, -322); c.lineTo(38, -362); c.closePath(); fs(c, S.who ? S.who.topCol : '#a59c8c', 4); c.restore(); }
  } else { rr(c, -92, -376, 184, 232, [50, 50, 18, 18]); fs(c, '#a59c8c', 7); patch(c, -40, -220, 40, 36, '#8a7448', 0.1, 2); patch(c, 44, -300, 30, 30, '#6a7a86', -0.1); }
  // baş
  if (S.who) { c.save(); c.filter = GR; c.translate(0, -380); c.rotate(S.tilt || 0); c.translate(0, 380); drawHead(c, S.who, Object.assign({ mouth: 'flat', brows: 'worry' }, S), f); c.restore(); }
  if (!only && !S.who) { c.save(); c.filter = GR; c.translate(0, -380); c.rotate(S.tilt || 0); c.scale(0.98, 1); c.translate(0, 380 + (S.headDy || 0));
  drawHead(c, FAKIR, Object.assign({ mouth: 'flat', brows: 'worry' }, S), f);
  c.save(); ell(c, 0, -492, 137, 125); c.clip();
  for (const d of [-1, 1]) { ell(c, d * 47, -462, 24, 9); c.fillStyle = 'rgba(96,56,84,0.36)'; c.fill(); c.beginPath(); c.moveTo(d * 150, -470); c.quadraticCurveTo(d * 78, -430, d * 66, -372); c.lineTo(d * 150, -360); c.closePath(); c.fillStyle = 'rgba(90,46,40,0.26)'; c.fill(); }
  for (const [x0, y0, a, b, r] of [[-78, -448, 24, 10, 0.4], [92, -500, 16, 9, -0.6], [30, -396, 20, 7, 0.1]]) { ell(c, x0, y0, a, b, r); c.fillStyle = 'rgba(70,48,34,0.35)'; c.fill(); } c.restore();
  ell(c, 1, -466, 15, 10); c.fillStyle = 'rgba(214,72,64,0.5)'; c.fill();
  // dağınık, kötü kırpılmış saç
  c.beginPath(); c.moveTo(-143, -478); const tip = [[-150, -560], [-118, -600], [-128, -640], [-78, -626], [-62, -668], [-26, -636], [8, -672], [30, -634], [74, -654], [82, -616], [130, -616], [122, -574], [152, -548], [143, -478]]; tip.forEach(p => c.lineTo(...p)); const fr = [[120, -528], [98, -556], [80, -520], [56, -562], [30, -522], [6, -560], [-22, -516], [-44, -558], [-72, -518], [-92, -556], [-118, -520]]; fr.forEach(p => c.lineTo(...p)); c.closePath(); fs(c, FAKIR.hairCol, 7); for (const [a, b, d, e] of [[-70, -610, -50, -560], [10, -620, 20, -565], [70, -600, 62, -565]]) line(c, [[a, b], [d, e]], 4, '#5a4236');
  // patlak dudak
  if (S.blood !== 0) { ell(c, 17, -424, 8, 6); fs(c, '#a81e22', 2.5); line(c, [[19, -420], [21, -406 + (S.drip || 0)]], 5, '#b0252a'); ell(c, 66, -446, 26, 17); c.fillStyle = 'rgba(120,40,90,0.35)'; c.fill(); }
  if (S.tear) { const q = (f * 0.022) % 1; ell(c, -58, -462 + q * 62, 6, 9); c.fillStyle = `rgba(190,228,255,${0.95 - q * 0.5})`; c.fill(); line(c, [[-56, -468], [-58, -462 + q * 58]], 4, 'rgba(190,228,255,0.55)'); }
  c.restore(); }
  if (!S.noCoat) { sleeve(c, -1, tl, S); sleeve(c, 1, tr, S); if (S.over) sleeve(c, -1, tl, S); } else { for (const d of [-1, 1]) { const t = d > 0 ? tr : tl, e = ik(d * 86, -330, ...t, 112, 108), P = [[d * 86, -330], e, t]; line(c, P, 50); line(c, P, 38, '#a59c8c'); circ(c, ...t, 21); fs(c, SKN, 5); } }
  c.restore(); c.restore(); }
