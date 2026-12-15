// Kazak — pure Canvas-2D cartoon. Every frame is a pure function of f (30 fps).
const W = 1920, H = 1080, FPS = 30, N = 7168;
const INK = '#2e1a33';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sm = t => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const eo = t => { t = clamp(t); return 1 - Math.pow(1 - t, 3); };
const ei = t => { t = clamp(t); return t * t * t; };
const lin = t => clamp(t);
const back = t => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const ramp = (f, a, b, e = sm) => e((f - a) / (b - a));
function kf(f, keys, e = sm) {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, va] = keys[i], [b, vb] = keys[i + 1];
    if (f <= b) return lerp(va, vb, e((f - a) / (b - a)));
  }
  return keys[keys.length - 1][1];
}
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function blinkAt(f, seed) { const p = Math.floor(f + seed * 37) % 71; return p < 5 ? [0.4, 1, 1, 0.6, 0.2][p] : 0; }

// ---------- canvas + camera ----------
let BASE = 1;
function cam(ctx, cx, cy, z, rot = 0, p = 1) {
  const x = 540 + (cx - 540) * p, y = 960 + (cy - 960) * p, zz = 1 + (z - 1) * p;
  ctx.setTransform(BASE, 0, 0, BASE, 0, 0);
  ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.scale(zz, zz); ctx.translate(-x, -y);
}
function screen(ctx) { ctx.setTransform(BASE, 0, 0, BASE, 0, 0); }
function lw(ctx, px) {
  const m = ctx.getTransform(); const sc = Math.hypot(m.a, m.b) / BASE;
  return px * clamp(Math.sqrt(sc), 0.75, 1.6) * BASE / Math.hypot(m.a, m.b) * 1;
}
function fs(ctx, fill, px = 6, stroke = INK) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (px) { ctx.lineWidth = lw(ctx, px); ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function ell(ctx, x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, Math.PI * 2); }
function circ(ctx, x, y, r) { ell(ctx, x, y, r, r); }

// ---------- people ----------
const SKIN_BOY = '#d99a66';
const BOY = { skin: SKIN_BOY, hair: 'buzz', hairCol: '#2a1c1c', top: 'sweater', topCol: '#c8323a', top2Col: '#3f8f4a', top3Col: '#3b6fb5', bottom: 'trousers', botCol: '#6b6a72', patch: '#8a6a4a', shoes: '#2b2b30' };

function ik(sx, sy, tx, ty, L1, L2) {
  let dx = tx - sx, dy = ty - sy; let d = Math.hypot(dx, dy);
  if (d >= L1 + L2 - 1) { return [sx + dx * 0.5, sy + dy * 0.5]; }
  d = Math.max(d, Math.abs(L1 - L2) + 1);
  const base = Math.atan2(dy, dx);
  const off = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const a = [sx + L1 * Math.cos(base + off), sy + L1 * Math.sin(base + off)];
  const b = [sx + L1 * Math.cos(base - off), sy + L1 * Math.sin(base - off)];
  // elbow away from body centre, and a little downward
  const sa = Math.abs(a[0]) + a[1] * 0.15, sb = Math.abs(b[0]) + b[1] * 0.15;
  return sa > sb ? a : b;
}

function knit(ctx, x0, y0, x1, y1, col) {
  ctx.beginPath();
  for (let y = y0 + 14; y < y1; y += 24) for (let x = x0 + 10; x < x1; x += 22) {
    ctx.moveTo(x - 6, y - 5); ctx.lineTo(x, y + 3); ctx.lineTo(x + 6, y - 5);
  }
  ctx.lineWidth = lw(ctx, 2.6); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  r = clamp(Math.round(r * k), 0, 255); g = clamp(Math.round(g * k), 0, 255); b = clamp(Math.round(b * k), 0, 255);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

function sweaterLayer(ctx, col, bottom, band) {
  const path = () => { rr(ctx, -114, -370, 228, bottom + 370, [72, 72, 26, 26]); };
  path(); fs(ctx, col, 7);
  ctx.save(); path(); ctx.clip();
  knit(ctx, -114, -360, 114, bottom - 20, shade(col, 0.78));
  if (band) {
    ctx.fillStyle = '#f3e6c8'; ctx.fillRect(-120, -302, 240, 40);
    ctx.beginPath(); for (let x = -120; x < 120; x += 24) { ctx.moveTo(x, -282); ctx.lineTo(x + 12, -294); ctx.lineTo(x + 24, -282); }
    ctx.lineWidth = lw(ctx, 4); ctx.strokeStyle = col; ctx.stroke();
    ctx.fillStyle = shade(col, 0.85); ctx.fillRect(-120, -270, 240, 6);
  }
  // ribbed hem
  ctx.fillStyle = shade(col, 0.82); ctx.fillRect(-120, bottom - 24, 240, 24);
  ctx.beginPath(); for (let x = -110; x < 114; x += 12) { ctx.moveTo(x, bottom - 22); ctx.lineTo(x, bottom - 3); }
  ctx.lineWidth = lw(ctx, 2); ctx.strokeStyle = shade(col, 0.62); ctx.stroke();
  ctx.restore();
  path(); fs(ctx, null, 7);
}

function drawEye(ctx, x, y, S, side) {
  const b = clamp(S.blink || 0);
  if (S.eyes === 'happy') {
    ctx.beginPath(); ctx.moveTo(x - 16, y + 4); ctx.quadraticCurveTo(x, y - 18, x + 16, y + 4); fs(ctx, null, 7); return;
  }
  const sq = S.squint || 0;
  const ry = 21 * (1 - b) * (1 - sq * 0.55);
  if (b > 0.85) { ctx.beginPath(); ctx.moveTo(x - 15, y + 2); ctx.quadraticCurveTo(x, y + 9, x + 15, y + 2); fs(ctx, null, 6); return; }
  const lx = (S.lookX || 0) * 9, ly = (S.lookY || 0) * 8;
  ell(ctx, x + lx, y + ly, 15, ry); fs(ctx, INK, 0);
  if (ry > 8) { ell(ctx, x + lx + 5, y + ly - ry * 0.35, 5, 6); fs(ctx, '#fff', 0); }
  if (S.wet) { ell(ctx, x + lx, y + ly + ry * 0.75, 13, 4); fs(ctx, 'rgba(160,220,255,0.85)', 0); }
}

function drawHead(ctx, P, S, f) {
  const hx = 0, hy = -492;
  // ears
  for (const s of [-1, 1]) { ell(ctx, s * 130, -482, 30, 36); fs(ctx, P.earCol || P.skin, 7); ell(ctx, s * 132, -482, 13, 18); fs(ctx, shade(P.skin, 0.85), 0); }
  ell(ctx, hx, hy, 140, 128); fs(ctx, P.skin, 7);
  // hair
  ctx.save(); ell(ctx, hx, hy, 140, 128); ctx.clip();
  ctx.fillStyle = P.hairCol;
  if (P.hair === 'buzz') {
    ctx.beginPath(); ctx.moveTo(-150, -470); ctx.quadraticCurveTo(-135, -560, -60, -552);
    for (let x = -60; x <= 60; x += 20) ctx.lineTo(x + 10, -548 + (x / 20 % 2 ? 6 : -4));
    ctx.quadraticCurveTo(135, -560, 150, -470); ctx.lineTo(150, -700); ctx.lineTo(-150, -700); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 0.25; ctx.fillStyle = '#000';
    for (let i = 0; i < 40; i++) { ctx.fillRect(-110 + rnd(i) * 220, -610 + rnd(i + 9) * 55, 3, 3); }
    ctx.globalAlpha = 1;
  } else if (P.hair === 'neat' || P.hair === 'spiky' || P.hair === 'curly') {
    ctx.beginPath(); ctx.moveTo(-150, -455); ctx.quadraticCurveTo(-120, -545, -30, -560); ctx.quadraticCurveTo(60, -520, 150, -455);
    ctx.lineTo(150, -700); ctx.lineTo(-150, -700); ctx.closePath(); ctx.fill();
  } else if (P.hair === 'bald') {
    ctx.beginPath(); ctx.rect(-150, -520, 40, 80); ctx.rect(110, -520, 40, 80); ctx.fill();
  }
  ctx.restore();
  ell(ctx, hx, hy, 140, 128); fs(ctx, null, 7);
  // outside hair bits
  if (P.hair === 'buzz') { ctx.beginPath(); ctx.moveTo(-10, -618); ctx.quadraticCurveTo(5, -650, 30, -652); ctx.quadraticCurveTo(14, -636, 14, -618); fs(ctx, P.hairCol, 5); }
  if (P.hair === 'neat') { ctx.beginPath(); ctx.moveTo(-145, -520); ctx.quadraticCurveTo(-120, -650, 10, -632); ctx.quadraticCurveTo(140, -625, 146, -515); ctx.quadraticCurveTo(80, -580, -30, -560); ctx.quadraticCurveTo(-110, -560, -145, -520); fs(ctx, P.hairCol, 6); }
  if (P.hair === 'spiky') { ctx.beginPath(); ctx.moveTo(-135, -540); for (let i = 0; i < 7; i++) { const x = -135 + i * 45; ctx.lineTo(x + 22, -660 - (i % 2) * 18); ctx.lineTo(x + 45, -570); } ctx.quadraticCurveTo(40, -560, -135, -540); fs(ctx, P.hairCol, 6); }
  if (P.hair === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * 0.112); circ(ctx, Math.cos(a) * 128, -492 + Math.sin(a) * 118, 40); fs(ctx, P.hairCol, 6); } }
  if (P.hair === 'bald') { ell(ctx, -40, -585, 34, 14, -0.3); fs(ctx, 'rgba(255,255,255,0.45)', 0); }
  if (P.cap) drawCap(ctx, P.cap);
  if (P.scarf) drawScarf(ctx, P.scarf, P.skin);
  // cheeks
  for (const s of [-1, 1]) { ell(ctx, s * 84, -448, 24, 14); fs(ctx, `rgba(240,110,120,${0.35 + (S.blush || 0) * 0.45})`, 0); }
  if (S.blush > 0.3) { ctx.beginPath(); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.moveTo(s * 72 + k * 10 - 12, -440); ctx.lineTo(s * 72 + k * 10 - 4, -456); } ctx.lineWidth = lw(ctx, 3); ctx.strokeStyle = 'rgba(200,60,80,0.6)'; ctx.stroke(); }
  // eyes + brows
  for (const s of [-1, 1]) drawEye(ctx, s * 47, -490, S, s);
  const rs = S.browR || 0, ls = S.browL || 0;
  for (const s of [-1, 1]) {
    const raise = (s > 0 ? rs : ls) * 26; const by = -532 - raise;
    ctx.beginPath();
    if (S.brows === 'worry') { ctx.moveTo(s * 72, by + 6); ctx.lineTo(s * 24, by - 10); }
    else if (S.brows === 'happy') { ctx.moveTo(s * 70, by + 2); ctx.quadraticCurveTo(s * 47, by - 14, s * 24, by + 2); }
    else { ctx.moveTo(s * 70, by - 2 - raise * 0.2); ctx.lineTo(s * 24, by + 2); }
    fs(ctx, null, P.brow || 8, P.browCol || INK);
  }
  if (P.glasses) {
    for (const s of [-1, 1]) { circ(ctx, s * 50, -490, 33); fs(ctx, 'rgba(220,240,255,0.25)', 6); }
    ctx.beginPath(); ctx.moveTo(-17, -494); ctx.quadraticCurveTo(0, -502, 17, -494); fs(ctx, null, 5);
    const g = (S.glint || 0); if (g > 0) { ctx.save(); circ(ctx, 50, -490, 31); ctx.clip(); ctx.beginPath(); ctx.moveTo(10 + g * 80, -540); ctx.lineTo(30 + g * 80, -540); ctx.lineTo(-10 + g * 80, -440); ctx.lineTo(-30 + g * 80, -440); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill(); ctx.restore(); }
  }
  // nose
  ctx.beginPath(); ctx.moveTo(-8, -470); ctx.quadraticCurveTo(0, -458, 10, -468); fs(ctx, null, 5);
  if (P.mustache) { ctx.beginPath(); ctx.moveTo(0, -452); ctx.quadraticCurveTo(-30, -468, -58, -444); ctx.quadraticCurveTo(-30, -436, 0, -444); ctx.quadraticCurveTo(30, -436, 58, -444); ctx.quadraticCurveTo(30, -468, 0, -452); fs(ctx, P.mustache, 5); }
  // mouth
  const m = S.mouth || 'flat'; const my = P.mustache ? -424 : -428;
  ctx.beginPath();
  if (m === 'flat') { ctx.moveTo(-16, my); ctx.lineTo(16, my); fs(ctx, null, 6); }
  else if (m === 'smile') { ctx.moveTo(-26, my - 6); ctx.quadraticCurveTo(0, my + 20, 26, my - 6); fs(ctx, null, 6); }
  else if (m === 'shy') { ctx.moveTo(-18, my - 2); ctx.quadraticCurveTo(-4, my + 9, 6, my + 2); ctx.quadraticCurveTo(14, my - 2, 20, my - 6); fs(ctx, null, 6); }
  else if (m === 'sad') { ctx.moveTo(-20, my + 6); ctx.quadraticCurveTo(0, my - 10, 20, my + 6); fs(ctx, null, 6); }
  else if (m === 'laugh') { ctx.moveTo(-38, my - 10); ctx.lineTo(38, my - 10); ctx.quadraticCurveTo(36, my + 40, 0, my + 40); ctx.quadraticCurveTo(-36, my + 40, -38, my - 10); fs(ctx, '#7a1f2b', 6); ell(ctx, 0, my + 28, 16, 8); fs(ctx, '#f08a9a', 0); }
  else if (m === 'talk') { const o = clamp(S.open || 0); ell(ctx, 0, my + 2, 15 + o * 4, 3 + o * 15); fs(ctx, '#7a1f2b', 6); }
  else if (m === 'wail') { const o = clamp(S.open || 0.6); ctx.moveTo(-32, my + 12 + o * 12); ctx.quadraticCurveTo(0, my - 12 - o * 14, 32, my + 12 + o * 12); ctx.closePath(); fs(ctx, '#7a1f2b', 6); }
  else if (m === 'o') { ell(ctx, 0, my + 2, 10, 13); fs(ctx, '#7a1f2b', 6); }
  // sweat
  const sw = S.sweat || 0;
  if (sw > 0) {
    const spots = [[-104, -540], [108, -520], [62, -572], [-52, -570], [124, -470], [-122, -480]];
    spots.forEach(([x, y], i) => {
      if (sw * spots.length <= i) return;
      const t = ((f + i * 17) % 46) / 46; const dy = ei(t) * 70; const a = t > 0.8 ? (1 - t) / 0.2 : 1;
      ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x, y + dy - 22); ctx.quadraticCurveTo(x + 13, y + dy, x, y + dy + 8); ctx.quadraticCurveTo(x - 13, y + dy, x, y + dy - 22);
      fs(ctx, '#a8e6ff', 4); ctx.globalAlpha = 1;
    });
  }
}

function drawArm(ctx, P, side, target, S) {
  const sx = side * 100, sy = -338; const L1 = 118, L2 = 112;
  const [ex, ey] = ik(sx, sy, target[0], target[1], L1, L2);
  const [hx, hy] = target;
  const sleeve = P.top === 'sweater' ? P.topCol : P.topCol;
  const w = P.top === 'sweater' ? 50 : 40;
  const pathArm = () => { ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.lineTo(hx, hy); };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // outline
  pathArm(); ctx.lineWidth = w + lw(ctx, 7) * 2; ctx.strokeStyle = INK; ctx.stroke();
  if (P.top === 'sweater') {
    pathArm(); ctx.lineWidth = w; ctx.strokeStyle = sleeve; ctx.stroke();
    // cuff
    const cx0 = lerp(ex, hx, 0.78), cy0 = lerp(ey, hy, 0.78);
    ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(lerp(ex, hx, 0.93), lerp(ey, hy, 0.93)); ctx.lineWidth = w + 4; ctx.strokeStyle = shade(sleeve, 0.8); ctx.stroke();
  } else {
    pathArm(); ctx.lineWidth = w; ctx.strokeStyle = P.skin; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(lerp(sx, ex, 0.7), lerp(sy, ey, 0.7)); ctx.lineWidth = w + 14; ctx.strokeStyle = sleeve; ctx.stroke();
  }
  circ(ctx, hx, hy, P.top === 'sweater' ? 23 : 25); fs(ctx, P.skin, 6);
  if (S && S.point === side) { ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + side * 42, hy - 6); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = P.skin; ctx.stroke(); }
}

function drawBundle(ctx, x, y, s, f = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const path = () => { ctx.beginPath(); ctx.moveTo(-95, -10); ctx.quadraticCurveTo(-110, 70, 0, 72); ctx.quadraticCurveTo(110, 70, 95, -10); ctx.quadraticCurveTo(60, -60, 0, -55); ctx.quadraticCurveTo(-60, -60, -95, -10); };
  path(); fs(ctx, '#e9eef8', 7);
  ctx.save(); path(); ctx.clip(); ctx.fillStyle = '#3c62b0';
  for (let i = -6; i < 6; i++) for (let j = -4; j < 4; j++) if ((i + j) % 2 === 0) ctx.fillRect(i * 24, j * 24, 24, 24);
  ctx.restore(); path(); fs(ctx, null, 7);
  // knot
  for (const s2 of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s2 * 10, -52); ctx.quadraticCurveTo(s2 * 55, -110, s2 * 40, -60); ctx.closePath(); fs(ctx, '#3c62b0', 6); }
  circ(ctx, 0, -55, 16); fs(ctx, '#2d4b8c', 6);
  ctx.restore();
}

function drawPerson(ctx, x, y, s, P, S, f) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // contact shadow
  ell(ctx, 0, 0, 150, 26); ctx.fillStyle = 'rgba(80,40,30,0.25)'; ctx.fill();
  const breathe = Math.sin(f * 0.11 + (S.seed || 0)) * 3;
  const bob = (S.bob || 0);
  // legs
  if (P.bottom) {
    const ph = S.walk;
    for (const sd of [-1, 1]) {
      let fx = 0, lift = 0;
      if (ph != null) { const v = Math.sin(ph + (sd > 0 ? Math.PI : 0)); fx = v * 34; lift = Math.max(0, Math.cos(ph + (sd > 0 ? Math.PI : 0))) * 16; }
      const lx = sd * 38;
      ctx.beginPath(); ctx.moveTo(lx - 28, -160 - bob); ctx.lineTo(lx + 28, -160 - bob); ctx.lineTo(lx + fx + 26, -30 - lift); ctx.lineTo(lx + fx - 26, -30 - lift); ctx.closePath();
      if (P.bottom === 'shorts') {
        fs(ctx, P.skin, 7);
        ctx.beginPath(); ctx.moveTo(lx - 32, -175 - bob); ctx.lineTo(lx + 32, -175 - bob); ctx.lineTo(lx + fx * 0.4 + 32, -95); ctx.lineTo(lx + fx * 0.4 - 32, -95); ctx.closePath(); fs(ctx, P.botCol, 7);
      } else {
        fs(ctx, P.botCol, 7);
        if (P.patches) drawLegPatches(ctx, lx + fx * 0.5, sd);
        if (P.patch && sd < 0) { rr(ctx, lx + fx * 0.5 - 18, -110, 36, 32, 4); fs(ctx, P.patch, 4); ctx.setLineDash([5, 5]); rr(ctx, lx + fx * 0.5 - 13, -105, 26, 22, 3); fs(ctx, null, 2.5, '#f3e6c8'); ctx.setLineDash([]); }
      }
      ell(ctx, lx + fx + sd * 6, -20 - lift, 44, 22); fs(ctx, P.shoes || '#333', 7);
    }
  }
  ctx.translate(0, -bob + breathe * 0.5);
  ctx.save(); ctx.translate(0, -160); ctx.rotate(S.lean || 0); ctx.translate(0, 160);
  // body
  if (P.top === 'sweater') {
    const L1 = S.L1 || 0, L2 = S.L2 || 0;
    if (L2 > 0.01) { rr(ctx, -112, -360, 224, 232, [70, 70, 20, 20]); fs(ctx, P.top3Col, 7); ctx.save(); rr(ctx, -112, -360, 224, 232, 20); ctx.clip(); ctx.beginPath(); for (let yy = -340; yy < -128; yy += 18) { ctx.moveTo(-112, yy); ctx.lineTo(112, yy); } ctx.lineWidth = lw(ctx, 3); ctx.strokeStyle = shade(P.top3Col, 0.8); ctx.stroke(); ctx.restore(); }
    if (L1 > 0.01) sweaterLayer(ctx, P.top2Col, -128 - L2 * 62, false);
    sweaterLayer(ctx, P.topCol, -128 - L1 * 128, true);
    // turtleneck
    rr(ctx, -60, -396, 120, 52, 20); fs(ctx, shade(P.topCol, 0.9), 7);
    ctx.beginPath(); for (let xx = -50; xx <= 50; xx += 12) { ctx.moveTo(xx, -390); ctx.lineTo(xx, -350); } ctx.lineWidth = lw(ctx, 2.5); ctx.strokeStyle = shade(P.topCol, 0.65); ctx.stroke();
    if (S.collar2) { rr(ctx, -46, -404, 92, 16, 8); fs(ctx, P.top2Col, 5); }
  } else if (P.top === 'tshirt') {
    rr(ctx, -30, -390, 60, 40, 10); fs(ctx, P.skin, 6);
    rr(ctx, -108, -365, 216, 225, [66, 66, 22, 22]); fs(ctx, P.topCol, 7);
    if (P.stripe) { ctx.save(); rr(ctx, -108, -365, 216, 225, 22); ctx.clip(); ctx.fillStyle = P.stripe; for (let yy = -330; yy < -140; yy += 44) ctx.fillRect(-120, yy, 240, 16); ctx.restore(); rr(ctx, -108, -365, 216, 225, [66, 66, 22, 22]); fs(ctx, null, 7); }
    ctx.beginPath(); ctx.arc(0, -366, 30, 0.1 * Math.PI, 0.9 * Math.PI); fs(ctx, null, 5);
  } else if (P.top === 'shirt') {
    rr(ctx, -30, -390, 60, 40, 10); fs(ctx, P.skin, 6);
    rr(ctx, -118, -368, 236, 300, [70, 70, 22, 22]); fs(ctx, P.topCol, 7);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -340); ctx.lineTo(sd * 52, -380); ctx.lineTo(sd * 42, -320); ctx.closePath(); fs(ctx, '#f4f8ff', 5); }
    ctx.beginPath(); ctx.moveTo(0, -335); ctx.lineTo(0, -70); fs(ctx, null, 4);
    rr(ctx, 30, -290, 50, 56, 6); fs(ctx, shade(P.topCol, 0.92), 4); rr(ctx, 42, -312, 9, 40, 3); fs(ctx, '#d33', 3); if (P.coatPatches) drawCoatPatches(ctx);
  }
  // head
  ctx.save(); ctx.translate(0, -380); ctx.rotate(S.tilt || 0); ctx.translate(0, 380 + (S.headDy || 0));
  drawHead(ctx, P, S, f);
  ctx.restore();
  if (S.bundle) drawBundle(ctx, S.bundle[0], S.bundle[1], S.bundle[2] || 1, f);
  const hl = S.armL || [-128, -160], hr = S.armR || [128, -160];
  drawArm(ctx, P, -1, hl, S); drawArm(ctx, P, 1, hr, S);
  ctx.restore();
  ctx.restore();
}

// ---------- world pieces ----------
function sky(ctx, top, bot) { screen(ctx); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function sun(ctx, x, y, r, f) {
  const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 3.4); g.addColorStop(0, 'rgba(255,250,210,0.95)'); g.addColorStop(1, 'rgba(255,220,120,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.translate(x, y); ctx.rotate(f * 0.006);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const L = r * (1.55 + 0.12 * Math.sin(f * 0.15 + i)); ctx.beginPath(); ctx.moveTo(Math.cos(a - 0.09) * r * 1.12, Math.sin(a - 0.09) * r * 1.12); ctx.lineTo(Math.cos(a) * L, Math.sin(a) * L); ctx.lineTo(Math.cos(a + 0.09) * r * 1.12, Math.sin(a + 0.09) * r * 1.12); ctx.closePath(); fs(ctx, '#ffcf3a', 5); }
  ctx.restore();
  circ(ctx, x, y, r); fs(ctx, '#ffe066', 7); circ(ctx, x - r * 0.25, y - r * 0.25, r * 0.55); ctx.fillStyle = 'rgba(255,255,230,0.6)'; ctx.fill();
}
function heat(ctx, f, y0, y1, n = 9, alpha = 0.22) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = '#fff6d8'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = 60 + rnd(i * 3) * 960; const t = ((f * 0.9 + rnd(i) * 200) % 200) / 200; const y = lerp(y1, y0, t);
    ctx.globalAlpha = alpha * Math.sin(t * Math.PI);
    ctx.beginPath(); for (let k = 0; k <= 12; k++) { const yy = y - k * 14; const xx = x + Math.sin(k * 0.9 + f * 0.2 + i) * 10; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.lineWidth = lw(ctx, 5); ctx.stroke();
  }
  ctx.restore();
}
function ground(ctx, y, col, x0 = -800, x1 = 1900, y1 = 3200) {
  ctx.beginPath(); ctx.rect(x0, y, x1 - x0, y1 - y); fs(ctx, col, 0);
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); fs(ctx, null, 6);
  for (let i = 0; i < 60; i++) { const px = x0 + rnd(i + 40) * (x1 - x0), py = y + 30 + rnd(i + 90) * (y1 - y - 30); ell(ctx, px, py, 8 + rnd(i) * 10, 4 + rnd(i) * 4); ctx.fillStyle = shade(col, 0.82); ctx.fill(); }
}
function tuft(ctx, x, y, s) { ctx.beginPath(); for (let i = -2; i <= 2; i++) { ctx.moveTo(x + i * 8 * s, y); ctx.quadraticCurveTo(x + i * 12 * s, y - 30 * s, x + i * 20 * s + 6, y - 36 * s); } ctx.lineWidth = lw(ctx, 4); ctx.strokeStyle = '#a08a3a'; ctx.stroke(); }

function flag(ctx, x, top, f) {
  rr(ctx, x - 9, top, 18, 1700, 6); fs(ctx, '#d9d9e0', 6); circ(ctx, x, top - 8, 16); fs(ctx, '#e8c547', 5);
  const fw = 260, fh = 170;
  const pt = (u, v) => [x + 9 + u * fw, top + 20 + v * fh + Math.sin(u * 5 - f * 0.25) * 16 * u];
  ctx.beginPath(); ctx.moveTo(...pt(0, 0)); for (let u = 0.05; u <= 1.001; u += 0.05) ctx.lineTo(...pt(u, 0)); for (let u = 1; u >= -0.001; u -= 0.05) ctx.lineTo(...pt(u, 1)); ctx.closePath(); fs(ctx, '#e30a17', 6);
  // crescent + star (opening toward the fly)
  const [cx, cy] = pt(0.38, 0.5); const R = fh * 0.25;
  circ(ctx, cx, cy, R); ctx.fillStyle = '#fff'; ctx.fill(); circ(ctx, cx + R * 0.25, cy, R * 0.8); ctx.fillStyle = '#e30a17'; ctx.fill();
  const [sx, sy] = pt(0.56, 0.5); const r1 = R * 0.5, r2 = r1 * 0.42;
  ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI + i * Math.PI / 5; const r = i % 2 ? r2 : r1; ctx.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
}

function school(ctx, x0, top, w, h, opts = {}) {
  // roof
  ctx.beginPath(); ctx.moveTo(x0 - 40, top); ctx.lineTo(x0 + 80, top - 170); ctx.lineTo(x0 + w - 80, top - 170); ctx.lineTo(x0 + w + 40, top); ctx.closePath(); fs(ctx, '#c0533a', 7);
  ctx.save(); ctx.clip(); ctx.beginPath(); for (let y = top - 150; y < top; y += 34) { ctx.moveTo(x0 - 50, y); ctx.lineTo(x0 + w + 50, y); } ctx.lineWidth = lw(ctx, 3); ctx.strokeStyle = '#8f3826'; ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.rect(x0, top, w, h); fs(ctx, '#f1d9a6', 7);
  ctx.beginPath(); ctx.rect(x0, top + h - 90, w, 90); fs(ctx, '#caa36a', 6);
  const win = opts.windows || [];
  for (const [wx, wy] of win) {
    rr(ctx, wx - 65, wy - 90, 130, 180, 8); fs(ctx, '#ffffff', 7); rr(ctx, wx - 52, wy - 77, 104, 154, 4); fs(ctx, '#7fb7d6', 4);
    ctx.beginPath(); ctx.moveTo(wx, wy - 77); ctx.lineTo(wx, wy + 77); ctx.moveTo(wx - 52, wy - 10); ctx.lineTo(wx + 52, wy - 10); fs(ctx, null, 5, '#ffffff');
    ctx.beginPath(); ctx.moveTo(wx - 40, wy - 60); ctx.lineTo(wx - 20, wy - 60); ctx.lineTo(wx - 44, wy - 20); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fill();
  }
  if (opts.door) { const [dx, dy] = opts.door; rr(ctx, dx - 110, dy - 280, 220, 280, [12, 12, 0, 0]); fs(ctx, '#3d6ea6', 7); ctx.beginPath(); ctx.moveTo(dx, dy - 280); ctx.lineTo(dx, dy); fs(ctx, null, 5); circ(ctx, dx - 20, dy - 130, 8); fs(ctx, '#e8c547', 3); circ(ctx, dx + 20, dy - 130, 8); fs(ctx, '#e8c547', 3); }
  if (opts.sign) {
    const [sx, sy, sw] = opts.sign; rr(ctx, sx - sw / 2, sy - 55, sw, 110, 10); fs(ctx, '#1f3a6b', 7);
    rr(ctx, sx - sw / 2 + 12, sy - 43, sw - 24, 86, 6); fs(ctx, null, 3, '#f3e6c8');
    ctx.fillStyle = '#ffffff'; ctx.font = `bold ${opts.signSize || 50}px "DejaVu Sans", "Arial", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('YATILI BÖLGE ORTAOKULU', sx, sy + 3);
  }
}

function thermometer(ctx, x, top, temp, f) {
  const yOf = t => lerp(top + 360, top + 30, (t - 20) / 30);
  rr(ctx, x - 70, top - 30, 140, 520, 30); fs(ctx, '#ffffff', 7);
  rr(ctx, x - 16, top + 10, 32, 380, 16); fs(ctx, '#eef2f6', 5);
  const ly = yOf(temp); rr(ctx, x - 9, ly, 18, top + 420 - ly, 9); fs(ctx, '#e8283a', 0);
  circ(ctx, x, top + 420, 34); fs(ctx, '#e8283a', 6);
  ctx.fillStyle = INK; ctx.font = 'bold 26px "DejaVu Sans", sans-serif'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let t = 20; t <= 50; t += 10) { const y = yOf(t); ctx.fillText(String(t), x - 26, y); ctx.fillRect(x + 18, y - 2, 26, 4); }
  for (let t = 25; t <= 45; t += 10) { ctx.fillRect(x + 18, yOf(t) - 1.5, 14, 3); }
}

function bus(ctx, x, y, s, f) { // rear view, anchor bottom centre
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(0, Math.sin(f * 0.9) * 3);
  for (const sd of [-1, 1]) { rr(ctx, sd * 200 - 40, -70, 80, 80, 18); fs(ctx, '#2b2b30', 7); }
  rr(ctx, -250, -470, 500, 420, [50, 50, 18, 18]); fs(ctx, '#f2efe6', 7);
  ctx.beginPath(); ctx.rect(-250, -250, 500, 46); fs(ctx, '#2a9d8f', 0);
  ctx.beginPath(); ctx.rect(-250, -190, 500, 14); fs(ctx, '#e9c46a', 0);
  rr(ctx, -250, -470, 500, 420, [50, 50, 18, 18]); fs(ctx, null, 7);
  rr(ctx, -195, -435, 390, 150, 18); fs(ctx, '#5b7d93', 6); ctx.beginPath(); ctx.moveTo(-150, -420); ctx.lineTo(-90, -420); ctx.lineTo(-160, -300); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fill();
  for (const sd of [-1, 1]) { rr(ctx, sd * 200 - 26, -170, 52, 64, 10); fs(ctx, '#d62828', 5); }
  rr(ctx, -260, -90, 520, 50, 14); fs(ctx, '#9aa0a6', 6);
  rr(ctx, -70, -150, 140, 40, 6); fs(ctx, '#ffffff', 4);
  ctx.restore();
}
function dust(ctx, x, y, r, a) { ctx.globalAlpha = a; for (let k = 0; k < 3; k++) { circ(ctx, x + (k - 1) * r * 0.7, y - (k === 1 ? r * 0.35 : 0), r * (k === 1 ? 1 : 0.75)); ctx.fillStyle = '#ead6aa'; ctx.fill(); } ctx.globalAlpha = 1; }

function suitcase(ctx, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -12, -420, 24, 140, 6); fs(ctx, '#9aa0a6', 5); rr(ctx, -50, -432, 100, 24, 10); fs(ctx, '#555', 5);
  rr(ctx, -110, -300, 220, 280, 26); fs(ctx, col, 7);
  ctx.beginPath(); for (const xx of [-55, 0, 55]) { ctx.moveTo(xx, -285); ctx.lineTo(xx, -35); } fs(ctx, null, 4, shade(col, 0.7));
  for (const sd of [-1, 1]) { circ(ctx, sd * 70, -8, 18); fs(ctx, '#333', 5); }
  ctx.restore();
}
function backpack(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -80, -220, 160, 200, 50); fs(ctx, col, 7); rr(ctx, -55, -120, 110, 80, 20); fs(ctx, shade(col, 0.85), 5); ctx.restore(); }

// ---------- cast specs ----------
const KID1 = { skin: '#f2c6a0', hair: 'neat', hairCol: '#5a3a22', top: 'tshirt', topCol: '#ffd23f', bottom: 'shorts', botCol: '#3a5a9c', shoes: '#ffffff' };
const KID2 = { skin: '#e8b48a', hair: 'spiky', hairCol: '#1e1e24', top: 'tshirt', topCol: '#4cc9f0', stripe: '#ffffff', bottom: 'shorts', botCol: '#e76f51', shoes: '#e63946' };
const KID3 = { skin: '#f5d0b0', hair: 'curly', hairCol: '#a0522d', top: 'tshirt', topCol: '#ff7eb6', bottom: 'shorts', botCol: '#2a9d8f', shoes: '#ffffff' };
const CLERK = { skin: '#efbf98', hair: 'bald', hairCol: '#8a8a8a', top: 'shirt', topCol: '#9cc7e8', bottom: null, glasses: true, mustache: '#4a3a34', brow: 9, browCol: '#4a3a34' };

function blurLayer(ctx, draw, px) {
  BASE = 1 / 3; draw(bctx); BASE = 1;
  screen(ctx); ctx.save(); ctx.filter = `blur(${px}px)`; ctx.imageSmoothingEnabled = true; ctx.drawImage(bcan, -20, -20, W + 40, H + 40); ctx.restore();
}
function drawLegPatches(ctx, x, sd) {
  const list = sd < 0 ? [[x - 4, -75, 30, 26, '#5b84c4']] : [[x + 2, -130, 34, 30, '#b5651d'], [x - 6, -70, 28, 24, '#7a9a4a']];
  for (const [px, py, w, h, col] of list) { rr(ctx, px - w / 2, py - h / 2, w, h, 4); fs(ctx, col, 4); ctx.setLineDash([4, 4]); rr(ctx, px - w / 2 + 4, py - h / 2 + 4, w - 8, h - 8, 3); fs(ctx, null, 2.2, '#f3e6c8'); ctx.setLineDash([]); }
}
function drawCap(ctx, col) {
  ctx.beginPath(); ctx.moveTo(-150, -520); ctx.quadraticCurveTo(-150, -650, 0, -655); ctx.quadraticCurveTo(150, -650, 150, -520); ctx.closePath(); fs(ctx, col, 7);
  ctx.beginPath(); ctx.moveTo(-150, -520); ctx.quadraticCurveTo(0, -470, 160, -515); ctx.lineTo(150, -540); ctx.quadraticCurveTo(0, -500, -150, -540); ctx.closePath(); fs(ctx, shade(col, 0.8), 6);
}
function drawCoatPatches(ctx) {
  for (const [x, y, w, h, c] of [[-70, -230, 50, 44, '#7a6a50'], [60, -130, 44, 40, '#5a5a48']]) { rr(ctx, x - w / 2, y - h / 2, w, h, 5); fs(ctx, c, 4); }
}
function drawScarf() {}
function hand(ctx, x, y, s, rot, cuff, skin = SKIN_BOY) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(ctx, -200, -55, 170, 110, 30); fs(ctx, cuff, 7);
  ell(ctx, 10, 0, 70, 55); fs(ctx, skin, 7);
  for (let i = 0; i < 3; i++) { rr(ctx, 40, -44 + i * 30, 70, 28, 14); fs(ctx, skin, 6); }
  rr(ctx, 0, -78, 64, 30, 15); fs(ctx, skin, 6);
  ctx.restore();
}
function cookie(ctx, x, y, r, rot, broken) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  if (broken) { ctx.moveTo(-r, 0); ctx.arc(0, 0, r, Math.PI, Math.PI * 2.05); ctx.lineTo(r * 0.3, r * 0.15); ctx.lineTo(-r * 0.2, -r * 0.05); ctx.closePath(); } else ctx.arc(0, 0, r, 0, Math.PI * 2);
  fs(ctx, '#6b3a1e', 5); ctx.restore();
}
// ---- classroom ----
function classWall(ctx) {
  ctx.beginPath(); ctx.rect(-600, -300, 2300, 1600); fs(ctx, '#f1e2bf', 0);
  ctx.beginPath(); ctx.rect(-600, 1080, 2300, 220); fs(ctx, '#c79a5e', 6);
  rr(ctx, 120, 340, 840, 520, 14); fs(ctx, '#8a5a34', 8); rr(ctx, 144, 364, 792, 472, 6); fs(ctx, '#2f4a3a', 5);
  ctx.save(); ctx.fillStyle = 'rgba(240,240,230,0.9)'; ctx.font = 'bold 74px "DejaVu Serif", Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(BOARD, 540, 400);
  ctx.fillStyle = 'rgba(240,240,230,0.5)'; for (let i = 0; i < 3; i++) ctx.fillRect(260, 540 + i * 80, 560 - (i % 2) * 140, 10); ctx.restore();
  rr(ctx, 1080, 420, 160, 160, 80); fs(ctx, '#ffffff', 6);
}
function clockHands(ctx, f) { ctx.beginPath(); ctx.moveTo(1160, 500); ctx.lineTo(1160, 445); ctx.moveTo(1160, 500); const a = f * 0.105; ctx.lineTo(1160 + Math.sin(a) * 60, 500 - Math.cos(a) * 60); fs(ctx, null, 5); }
function desk(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -230, -20, 460, 40, 8); fs(ctx, '#a8683c', 7); rr(ctx, -215, 20, 430, 170, 6); fs(ctx, '#8a5a34', 7);
  for (const sd of [-1, 1]) { rr(ctx, sd * 200 - 10, 190, 20, 160, 4); fs(ctx, '#5c6470', 5); }
  ctx.restore();
}
function seated(ctx, x, y, s, P, S, f) { drawPerson(ctx, x, y + 120 * s, s, P, S, f); desk(ctx, x, y - 30 * s, s); }
function classroom(ctx, cx, cy, z, f, kidS, boyS, rot = 0) {
  cam(ctx, cx, cy, z, rot, 0.8); classWall(ctx); clockHands(ctx, f);
  cam(ctx, cx, cy, z, rot);
  ctx.beginPath(); ctx.rect(-600, 1300, 2300, 900); fs(ctx, '#b3865a', 6);
  SEATS.forEach(([P, x, y, s], i) => seated(ctx, x, y, s, P, kidS(i), f));
  seated(ctx, BOYSEAT[0], BOYSEAT[1], BOYSEAT[2], boyS.P || BOYB, boyS, f);
}
function bubble(ctx, x, y, w, h, a, tail, draw) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.scale(0.6 + 0.4 * a, 0.6 + 0.4 * a);
  ctx.beginPath(); ctx.moveTo(tail[0], tail[1]); ctx.lineTo(-30, h / 2 - 10); ctx.lineTo(30, h / 2 - 10); ctx.closePath(); fs(ctx, '#ffffff', 6);
  rr(ctx, -w / 2, -h / 2, w, h, 40); fs(ctx, '#ffffff', 7);
  ctx.save(); rr(ctx, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 30); ctx.clip(); draw(); ctx.restore();
  ctx.restore();
}

const CAPS = [[0,1,""],[1,2,""],[2,3,""],[3,4,""],[4,5,""],[5,6,""],[6,7,""],[7,8,""],[8,9,""]];
// ---------- 2. Sezon: Fotoğraf Parası ----------
const BOARD = '';
const hsh = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const BOYB = Object.assign({}, BOY, { patches: true, shoes: '#141418' });
const BOYK = Object.assign({}, BOYB, { hair: 'bald', scarf: 'stubble' });
const BOYH = Object.assign({}, BOYK, { cap: '#2f4a7a' });
const MERT = { skin: '#f0c4a0', hair: 'neat', hairCol: '#4a3020', top: 'sweater', topCol: '#3f8f4a', top2Col: '#3f8f4a', top3Col: '#3f8f4a', bottom: 'trousers', botCol: '#3a5a9c', shoes: '#5a3a22' };
const MERTC = Object.assign({}, MERT, { top: 'shirt', topCol: '#2f6a3a' });          // in his coat for the road
const MERTMOM = { skin: '#f0c4a0', hair: 'neat', hairCol: '#3a2a20', top: 'shirt', topCol: '#6a7f9a', bottom: 'trousers', botCol: '#4a4a58', shoes: '#2b2b30', scarf: '#d9c49a' };
function drawScarf(ctx, col) {
  if (col === 'stubble') { ctx.save(); ell(ctx, 0, -492, 142, 130); ctx.clip(); ctx.fillStyle = 'rgba(70,70,95,0.32)'; ctx.fillRect(-160, -640, 320, 110); ctx.fillStyle = 'rgba(40,40,60,0.35)'; for (let i = 0; i < 60; i++) ctx.fillRect(-130 + hsh(i) * 260, -620 + hsh(i + 9) * 80, 3, 3); ctx.restore(); return; }
  ctx.beginPath(); ctx.ellipse(0, -505, 172, 165, 0, 0, Math.PI * 2); ctx.ellipse(0, -468, 116, 112, 0, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill('evenodd'); ctx.lineWidth = lw(ctx, 6); ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, -350); ctx.lineTo(0, -300); ctx.lineTo(40, -350); ctx.closePath(); fs(ctx, col, 5);
}

const GOREVLI = { skin: '#e8b48a', hair: 'neat', hairCol: '#6a6a6a', top: 'shirt', topCol: '#7a6a5a', bottom: 'trousers', botCol: '#3a3a40', shoes: '#2b2b30', mustache: '#4a3a34', glasses: true, brow: 9, browCol: '#4a3a34' };
const SIB3 = Object.assign({}, BOY, { top: 'tshirt', topCol: '#7a9a7a', bottom: 'shorts', botCol: '#4a5a4a', shoes: '#c48a5a', hair: 'buzz' });
const CS = i => Math.round(CAPS[i][0] * 30), CE = i => Math.round(CAPS[i][1] * 30);
const END0 = CS(6) - 3;
const BOUNDS = [0, CS(1) - 3, CS(2) - 3, CS(3) - 3, CS(4) - 3, CS(5) - 3, END0, N];
function shotIndex(f) { for (let i = BOUNDS.length - 2; i >= 0; i--) if (f >= BOUNDS[i]) return i; return 0; }
const SB = f => { const i = shotIndex(f); return [BOUNDS[i], BOUNDS[i + 1]]; };
function suitcase2(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -150, -220, 300, 220, 16); fs(ctx, '#8a5a34', 7); rr(ctx, -50, -260, 100, 50, 14); fs(ctx, null, 10, '#5a3a22'); ctx.beginPath(); ctx.moveTo(-150, -150); ctx.lineTo(150, -150); fs(ctx, null, 6, '#6a4424'); ctx.restore(); }
function glove(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-50, 80); ctx.lineTo(-55, -20); ctx.quadraticCurveTo(-60, -90, -30, -90); ctx.lineTo(30, -90); ctx.quadraticCurveTo(60, -90, 55, -20); ctx.lineTo(80, -40); ctx.quadraticCurveTo(100, -20, 60, 20); ctx.lineTo(50, 80); ctx.closePath(); fs(ctx, '#3f8f4a', 6);
  rr(ctx, -56, 60, 112, 34, 8); fs(ctx, '#2f6a3a', 5); ctx.restore(); }
function bunk(ctx, x, y, s, made) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); for (const px of [-320, 320]) { ctx.moveTo(px, 140); ctx.lineTo(px, -620); } ctx.moveTo(-320, -560); ctx.lineTo(320, -560); fs(ctx, null, 16, '#5a6470');
  rr(ctx, -320, -600, 640, 60, 12); fs(ctx, '#7a8290', 6); rr(ctx, -320, -40, 640, 70, 12); fs(ctx, made ? '#e8e2d4' : '#a9a49a', 6);
  if (!made) { ctx.beginPath(); for (let i = 0; i < 6; i++) { ctx.moveTo(-300 + i * 110, -36); ctx.lineTo(-300 + i * 110, 26); } fs(ctx, null, 4, '#8a857a'); }
  ctx.restore(); }
function moonDorm(ctx, cx, cy, z, f) { dormWall(ctx, cx, cy, z, f, true);
  screen(ctx); ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#dfe8ff'; ctx.beginPath(); const p = (x, y) => { const sx = (x - cx) * z + W / 2, sy = (y - cy) * z + H / 2; return [sx, sy]; };
  const [ax, ay] = p(400, 700), [bx, by] = p(680, 700), [cx2, cy2] = p(900, 1800), [dx, dy] = p(200, 1800); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx2, cy2); ctx.lineTo(dx, dy); ctx.closePath(); ctx.fill(); ctx.restore();
  cam(ctx, cx, cy, z, 0); }


function dorm(ctx, cx, cy, z, f) { dormWall(ctx, cx, cy, z, f, false); }
function locker(ctx, x, y, s, open, count, mold = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -220, -700, 440, 700, 8); fs(ctx, '#6f8a9a', 8); rr(ctx, -200, -680, 400, 660, 4); fs(ctx, '#2e3a44', 0);
  for (const sy of [-450, -230]) { rr(ctx, -200, sy, 400, 18, 4); fs(ctx, '#8aa0ad', 4); }
  // folded clothes on the top shelf
  rr(ctx, -170, -520, 200, 70, 10); fs(ctx, '#c8323a', 5); rr(ctx, 40, -510, 130, 60, 10); fs(ctx, '#7a8290', 5);
  const pos = [[-140, -268], [-60, -268], [20, -268], [100, -268], [-100, -320], [-20, -320], [60, -320]];
  for (let i = 0; i < count && i < pos.length; i++) orange(ctx, pos[i][0], pos[i][1], 40, i === 0 ? mold : 0, i * 0.7);
  if (open < 1) { ctx.save(); ctx.translate(-220, 0); ctx.scale(Math.cos(open * Math.PI / 2 * 1.1) || 0.001, 1); rr(ctx, 0, -700, 440, 700, 8); fs(ctx, '#7f9aab', 8);
    for (let i = 0; i < 6; i++) { rr(ctx, 120, -640 + i * 22, 200, 8, 4); fs(ctx, '#5f7a8a', 0); } rr(ctx, 380, -380, 24, 90, 8); fs(ctx, '#c9ced4', 4); ctx.restore(); }
  ctx.restore(); }
function shake(f, t0, amp = 22, dec = 0.18) { const k = f - t0; if (k < 0) return [0, 0]; const e = Math.exp(-k * dec) * amp; return [Math.sin(k * 2.1) * e, Math.cos(k * 2.7) * e * 0.7]; }
function shoe(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-120, 30); ctx.lineTo(-120, -50); ctx.quadraticCurveTo(-110, -80, -60, -80); ctx.lineTo(10, -70); ctx.quadraticCurveTo(60, -30, 120, -20); ctx.quadraticCurveTo(150, -10, 145, 30); ctx.closePath(); fs(ctx, '#6a4026', 6);
  rr(ctx, -128, 22, 280, 22, 8); fs(ctx, '#2b2b30', 5); ctx.beginPath(); for (let i = 0; i < 3; i++) { ctx.moveTo(-30 + i * 24, -66 + i * 8); ctx.lineTo(-6 + i * 24, -58 + i * 8); } fs(ctx, null, 4, '#f4f1ea'); ctx.restore(); }
function shoeBox(ctx, x, y, s, rot = 0, open = 0, label = '') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(ctx, -170, -90, 340, 120, 6); fs(ctx, '#c9a26a', 6);
  if (label) { ctx.save(); ctx.fillStyle = '#5a3a22'; ctx.font = 'bold 44px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.fillText(label, 0, -10); ctx.restore(); }
  ctx.save(); ctx.translate(-170, -90); ctx.rotate(-open * 1.9); rr(ctx, 0, -26, 350, 30, 6); fs(ctx, '#b88f58', 6); ctx.restore(); ctx.restore(); }
function table(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -420, -40, 840, 50, 6); fs(ctx, '#8a5a34', 7); rr(ctx, -380, 10, 30, 340, 6); fs(ctx, '#6a4424', 5); rr(ctx, 350, 10, 30, 340, 6); fs(ctx, '#6a4424', 5); ctx.restore(); }
function boxStack(ctx, x, y, s) { for (let i = 0; i < 4; i++) shoeBox(ctx, x + (i % 2) * 40 * s, y - i * 120 * s, s, (i % 2 ? 0.04 : -0.03), 0, ['34', '31', '28', '36'][i]); }
function newsPack(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -150, -70, 300, 140, 10); fs(ctx, '#d9d2bd', 6); ctx.fillStyle = 'rgba(60,60,60,0.45)'; for (let i = 0; i < 6; i++) ctx.fillRect(-125, -52 + i * 18, i % 2 ? 120 : 220, 6); ctx.fillRect(30, -52, 90, 40); ctx.restore(); }
function hole(ctx, x, y, s) { ell(ctx, x, y, 70 * s, 40 * s); fs(ctx, '#8b8790', 5); ctx.save(); ctx.globalAlpha = 0.5; ell(ctx, x - 10 * s, y - 6 * s, 30 * s, 14 * s); fs(ctx, '#a7a3ac', 0); ctx.restore(); }

function bohca(ctx, x, y, s, open) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const w = 520 * (0.6 + 0.4 * open), h = 380 * (0.6 + 0.4 * open);
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(0, -h / 2); ctx.lineTo(w / 2, 0); ctx.lineTo(0, h / 2); ctx.closePath(); fs(ctx, '#f4f1ea', 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(200,50,58,0.75)'; for (let i = -12; i < 12; i++) { ctx.fillRect(i * 50, -h, 22, h * 2); ctx.fillRect(-w, i * 50, w * 2, 22); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(0, -h / 2); ctx.lineTo(w / 2, 0); ctx.lineTo(0, h / 2); ctx.closePath(); fs(ctx, null, 7, INK); ctx.restore(); }
function coin(ctx, x, y, r) { circ(ctx, x, y, r); fs(ctx, '#c9b27a', 4); circ(ctx, x, y, r * 0.6); fs(ctx, null, 2, '#9a8450'); }
function mendil(ctx, x, y, s, rot = 0, knot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(ctx, -120, -120, 240, 240, 6); fs(ctx, '#fbf8ef', 6); const cols = ['#e63946', '#e9c46a', '#3f8f4a', '#e76f9a'];
  for (let side = 0; side < 4; side++) { ctx.save(); ctx.rotate(side * Math.PI / 2); for (let i = 0; i < 8; i++) { const px = -105 + i * 30; ctx.beginPath(); ctx.moveTo(px, 120); ctx.lineTo(px + 15, 146); ctx.lineTo(px + 30, 120); ctx.closePath(); fs(ctx, cols[(i + side) % 4], 3); } ctx.restore(); }
  if (knot > 0) { circ(ctx, 100, 100, 34 * knot); fs(ctx, '#f4f1ea', 5); ctx.beginPath(); ctx.moveTo(80, 120); ctx.lineTo(140, 150); ctx.moveTo(120, 80); ctx.lineTo(150, 140); fs(ctx, null, 6 * knot, '#e8e2d4'); }
  ctx.restore(); }

const ENGT = { skin: '#b07a52', hair: 'neat', hairCol: '#22201e', top: 'shirt', topCol: '#3a3f4a', bottom: 'trousers', botCol: '#2e323a', shoes: '#1a1a1a', glasses: true, brow: 10, browCol: '#22201e' };
const KID4 = { skin: '#f0c4a0', hair: 'buzz', hairCol: '#3a2a1a', top: 'tshirt', topCol: '#9a6ad0', bottom: 'shorts', botCol: '#3a3a4a', shoes: '#ffffff' };
const MOMH = { skin: '#d9a070', hair: 'neat', hairCol: '#3a2a20', top: 'shirt', topCol: '#7a4c6a', bottom: 'trousers', botCol: '#5a3a5a', shoes: '#c48a5a', scarf: '#e8dcc0' };
const SEATS = [[KID1, 160, 1360, 0.6], [KID3, 540, 1360, 0.6], [KID2, 920, 1360, 0.6], [KID4, 200, 1600, 0.72]];
const BOYSEAT = [880, 1600, 0.72];
function fat(ctx, x, y, s, P, S, f, k = 1.24) { ctx.save(); ctx.translate(x, y); ctx.scale(k, 1); drawPerson(ctx, 0, 0, s, P, S, f); ctx.restore(); }
function paper(ctx, x, y, s, rot, mark = true) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(ctx, -150, -200, 300, 400, 6); fs(ctx, '#fbf8ef', 6); ctx.fillStyle = 'rgba(60,60,90,0.45)'; for (let i = 0; i < 8; i++) ctx.fillRect(-120, -150 + i * 40, i % 3 ? 220 : 160, 7);
  if (mark) { ctx.save(); ctx.strokeStyle = '#d42a2a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(80, -120, 60, 0, 7); ctx.stroke(); ctx.fillStyle = '#d42a2a'; ctx.font = 'bold 90px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1', 80, -116); ctx.restore(); }
  ctx.restore(); }
function emptyDesk(ctx) { desk(ctx, 540, 1600 - 30 * 0.72, 0.72); }
function sepia(ctx, a = 0.55) { screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = `rgba(190,150,100,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  const g = ctx.createRadialGradient(540, 960, 300, 540, 960, 1100); g.addColorStop(0, 'rgba(255,240,210,0)'); g.addColorStop(1, 'rgba(255,240,210,0.75)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

function bowl(ctx, x, y, s, fill) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-70, -30); ctx.quadraticCurveTo(-60, 40, 0, 44); ctx.quadraticCurveTo(60, 40, 70, -30); ctx.closePath(); fs(ctx, '#e8e2d4', 6); ell(ctx, 0, -30, 70, 16); fs(ctx, fill > 0 ? '#c98a4a' : '#d9d2bd', 5); ctx.restore(); }

const BOYT = Object.assign({}, BOYB, { top: 'tshirt', topCol: '#e8e2cc' });
const KEMAL = { skin: '#e0b088', hair: 'neat', hairCol: '#6a4a2a', top: 'shirt', topCol: '#3f7a5a', bottom: 'trousers', botCol: '#4a4a52', shoes: '#141418' };
function ball(ctx, x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); circ(ctx, 0, 0, r); fs(ctx, '#f4f1ea', 5); ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 1.2566; ctx.lineTo(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42); } ctx.closePath(); fs(ctx, '#2b2b30', 0); ctx.restore(); }
function cast(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-90, -400); ctx.lineTo(110, -400); ctx.lineTo(40, -250); ctx.closePath(); fs(ctx, '#8fb3d9', 6);
  ctx.save(); ctx.rotate(-0.12); rr(ctx, -150, -360, 260, 86, 40); fs(ctx, '#fbfbf8', 7); ctx.globalAlpha = 0.25; ctx.strokeStyle = '#9a9a9a'; ctx.lineWidth = 4; for (let i = -120; i < 100; i += 30) { ctx.beginPath(); ctx.moveTo(i, -355); ctx.lineTo(i + 14, -280); ctx.stroke(); } ctx.restore();
  ell(ctx, 120, -340, 34, 30); fs(ctx, '#e7a487', 5); ctx.restore(); }
function hospital(ctx, cx, cy, z) { cam(ctx, cx, cy, z, 0, 0.8); ctx.beginPath(); ctx.rect(-600, -400, 2300, 1500); fs(ctx, '#eef2f2', 0); ctx.beginPath(); ctx.rect(-600, 1100, 2300, 400); fs(ctx, '#8fb3c4', 0);
  rr(ctx, 760, 520, 160, 160, 10); fs(ctx, '#ffffff', 6); rr(ctx, 815, 545, 50, 110, 4); fs(ctx, '#d42a2a', 0); rr(ctx, 785, 575, 110, 50, 4); fs(ctx, '#d42a2a', 0);
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-600, 1500, 2300, 900); fs(ctx, '#c9cfd2', 6); }
function cafeteria(ctx, cx, cy, z) { cam(ctx, cx, cy, z, 0, 0.8); ctx.beginPath(); ctx.rect(-600, -400, 2300, 1900); fs(ctx, '#d9cdb4', 0); for (let i = 0; i < 4; i++) { rr(ctx, -200 + i * 420, 600, 220, 300, 8); fs(ctx, '#a9c3d6', 6); }
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-600, 1500, 2300, 900); fs(ctx, '#9a7a56', 6); }


const BOYW = Object.assign({}, BOY, { top: 'tshirt', topCol: '#eeeae0', bottom: 'shorts', botCol: '#4a5a7a', shoes: '#e7a487', patches: false });
function castBare(ctx, x, y, s, bag = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.rotate(-0.12); rr(ctx, -150, -360, 260, 86, 40); fs(ctx, '#fbfbf8', 7); ctx.restore(); ell(ctx, 120, -340, 34, 30); fs(ctx, '#e7a487', 5);
  if (bag > 0) { ctx.save(); ctx.globalAlpha = 0.55 * bag; ctx.rotate(-0.12); ctx.beginPath(); ctx.moveTo(-190, -380); ctx.quadraticCurveTo(-30, -410, 170, -380); ctx.lineTo(180, -260); ctx.quadraticCurveTo(-20, -240, -190, -262); ctx.closePath(); fs(ctx, '#f4f8ff', 5, '#9ab0c8');
    ctx.globalAlpha = 0.7 * bag; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; for (let i = -150; i < 150; i += 50) { ctx.beginPath(); ctx.moveTo(i, -370); ctx.lineTo(i + 25, -300); ctx.stroke(); } ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.8 * bag; ctx.translate(-195, -320); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-40, -30); ctx.lineTo(-30, 10); ctx.closePath(); fs(ctx, '#e8eef8', 4, '#9ab0c8'); ctx.restore(); }
  ctx.restore(); }
function bathroom(ctx, cx, cy, z, f, hot = 1) {
  cam(ctx, cx, cy, z, 0, 0.85); ctx.beginPath(); ctx.rect(-600, -400, 2300, 2900); fs(ctx, '#cfdde3', 0);
  ctx.save(); ctx.strokeStyle = '#a9bcc4'; ctx.lineWidth = 4; for (let x = -600; x < 1700; x += 110) { ctx.beginPath(); ctx.moveTo(x, -400); ctx.lineTo(x, 2500); ctx.stroke(); } for (let y = -400; y < 2500; y += 110) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(1700, y); ctx.stroke(); } ctx.restore();
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-600, 1840, 2300, 700); fs(ctx, '#9aaab2', 6);
  if (hot > 0) { ctx.save(); ctx.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) { const t = ((f * 0.6 + i * 37) % 160) / 160; ctx.globalAlpha = 0.25 * hot * Math.sin(t * Math.PI); ctx.beginPath(); ctx.arc(200 + hsh(i) * 700 + Math.sin(t * 4 + i) * 40, 1700 - t * 900, 90 + t * 120, 0, 7); ctx.fill(); } ctx.restore(); }
}
function showerHead(ctx, x, y) { rr(ctx, x - 12, y - 500, 24, 500, 8); fs(ctx, '#8a9aa2', 5); ctx.beginPath(); ctx.moveTo(x - 80, y + 40); ctx.lineTo(x + 80, y + 40); ctx.lineTo(x + 30, y - 10); ctx.lineTo(x - 30, y - 10); ctx.closePath(); fs(ctx, '#9aaab2', 6); }
function water(ctx, x, y0, y1, f, a = 0.6) { ctx.save(); ctx.strokeStyle = `rgba(160,200,235,${a})`; ctx.lineWidth = 5; for (let i = 0; i < 12; i++) { const xx = x - 70 + i * 13; const off = ((f * 40 + i * 53) % 120); for (let y = y0 + off - 120; y < y1; y += 120) { ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx + 3, y + 60); ctx.stroke(); } } ctx.restore(); }
function bottle(ctx, x, y, s, rot = 0, fill = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(ctx, -60, -200, 120, 220, 30); fs(ctx, '#f2c14e', 6); if (fill > 0) { ctx.save(); rr(ctx, -54, -194, 108, 208, 26); ctx.clip(); ctx.fillStyle = 'rgba(170,210,240,0.8)'; ctx.fillRect(-60, 20 - 220 * fill, 120, 220 * fill); ctx.restore(); rr(ctx, -60, -200, 120, 220, 30); fs(ctx, null, 6, INK); }
  rr(ctx, -26, -250, 52, 56, 10); fs(ctx, '#d94a3a', 5); rr(ctx, -40, -130, 80, 70, 10); fs(ctx, '#ffffff', 3); ctx.restore(); }
function tap(ctx, x, y) { rr(ctx, x - 90, y - 30, 120, 40, 12); fs(ctx, '#9aaab2', 5); rr(ctx, x + 10, y - 30, 30, 70, 10); fs(ctx, '#9aaab2', 5); circ(ctx, x - 60, y - 50, 22); fs(ctx, '#c9ced4', 4); }
function bubbles(ctx, x, y, n, f) { for (let i = 0; i < n; i++) { const t = ((f + i * 13) % 40) / 40; circ(ctx, x + (hsh(i) - 0.5) * 120, y - t * 80, 7 + hsh(i + 3) * 8); fs(ctx, 'rgba(255,255,255,0.85)', 2); } }
function soba(ctx, x, y, s, f) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -120, -320, 240, 320, 20); fs(ctx, '#3a3a40', 7); rr(ctx, -60, -220, 120, 90, 12); fs(ctx, '#ff8a3a', 5); rr(ctx, -20, -700, 40, 380, 6); fs(ctx, '#4a4a50', 5);
  const g = ctx.createRadialGradient(0, -175, 10, 0, -175, 300); g.addColorStop(0, `rgba(255,150,70,${0.45 + 0.08 * Math.sin(f * 0.7)})`); g.addColorStop(1, 'rgba(255,150,70,0)'); ctx.fillStyle = g; ctx.fillRect(-400, -500, 800, 700); ctx.restore(); }


const SIBB = Object.assign({}, SIB3, { top: 'sweater', topCol: '#a07a4a', top2Col: '#a07a4a', top3Col: '#a07a4a', bottom: 'trousers', botCol: '#5a5a62', shoes: BOY.skin });
const SIBN = Object.assign({}, SIBB, { shoes: '#6a4026' });
function village(ctx, cx, cy, z, f, morning = false) {
  sky(ctx, morning ? '#9cc6e8' : '#a9bccf', morning ? '#fbefd2' : '#efe4cf');
  cam(ctx, cx, cy, z, 0, 0.35);
  for (const [hx, hw, hh, c] of [[-200, 900, 260, '#9aa88a'], [700, 1100, 330, '#8a9a7c'], [1500, 900, 240, '#9aa88a']]) { ell(ctx, hx, 1300, hw, hh); fs(ctx, c, 0); }
  cam(ctx, cx, cy, z, 0, 0.7);
  for (let i = 0; i < 6; i++) { const tx = -250 + i * 330 + hsh(i) * 80; rr(ctx, tx - 10, 1080, 20, 260, 6); fs(ctx, '#6a5038', 3); ell(ctx, tx, 1010, 48, 170); fs(ctx, i % 2 ? '#c9a24a' : '#b8913a', 4); }
  cam(ctx, cx, cy, z, 0); ground(ctx, 1320, '#b49a6a');
  ctx.beginPath(); ctx.moveTo(470, 1320); ctx.lineTo(620, 1320); ctx.lineTo(1150, 2600); ctx.lineTo(-80, 2600); ctx.closePath(); fs(ctx, '#c9b080', 0);
  for (let i = 0; i < 14; i++) { ell(ctx, hsh(i + 4) * 1100, 1400 + hsh(i + 8) * 900, 14 + hsh(i) * 10, 6); fs(ctx, 'rgba(110,90,60,0.4)', 0); }
}
function house(ctx, x, y, s, f, door = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -340, -560, 680, 560, 6); fs(ctx, '#cfae80', 8);
  ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 10; i++) { ell(ctx, -300 + hsh(i) * 600, -520 + hsh(i + 3) * 480, 30 + hsh(i + 1) * 30, 10); fs(ctx, '#8a6a44', 0); } ctx.restore();
  rr(ctx, -380, -600, 760, 60, 10); fs(ctx, '#6a5a4a', 7);
  rr(ctx, 200, -760, 60, 170, 6); fs(ctx, '#8a7a6a', 6);
  for (let i = 0; i < 5; i++) { const t = ((f * 0.5 + i * 24) % 120) / 120; ctx.save(); ctx.globalAlpha = 0.45 * Math.sin(t * Math.PI); circ(ctx, 230 + Math.sin(t * 5 + i) * 30 + t * 60, -780 - t * 380, 30 + t * 50); fs(ctx, '#e8e4dc', 0); ctx.restore(); }
  rr(ctx, -110, -380, 190, 380, 6); fs(ctx, '#3a2a1e', 6);
  ctx.save(); ctx.translate(-110, -380); ctx.scale(Math.max(0.05, door), 1); rr(ctx, 0, 0, 190, 380, 6); fs(ctx, '#7a5030', 6); ctx.beginPath(); ctx.moveTo(95, 20); ctx.lineTo(95, 360); fs(ctx, null, 4, '#5a3a22'); circ(ctx, 160, 200, 10); fs(ctx, '#c9b27a', 3); ctx.restore();
  rr(ctx, 150, -400, 140, 130, 6); fs(ctx, '#fbe3a8', 6); ctx.beginPath(); ctx.moveTo(220, -400); ctx.lineTo(220, -270); ctx.moveTo(150, -335); ctx.lineTo(290, -335); fs(ctx, null, 5, '#5a3a22');
  ctx.restore(); }
function boxShoes(ctx, x, y, s, open, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.translate(-x, -y);
  shoeBox(ctx, x, y, s, 0, open * 0.75, '30');
  if (open > 0.3) { ctx.save(); ctx.globalAlpha = Math.min(1, (open - 0.3) * 3); shoe(ctx, x - 75 * s, y - 95 * s, 0.5 * s, -0.08); shoe(ctx, x + 75 * s, y - 88 * s, 0.5 * s, 0.06); ctx.restore(); rr(ctx, x - 170 * s, y - 90 * s, 340 * s, 90 * s, 6); fs(ctx, '#c9a26a', 6); ctx.save(); ctx.fillStyle = '#5a3a22'; ctx.font = `bold ${Math.round(44 * s)}px "DejaVu Sans", sans-serif`; ctx.textAlign = 'center'; ctx.fillText('30', x, y - 30 * s); ctx.restore(); } ctx.restore(); }
function toes(ctx, x, y, s) { ell(ctx, x, y, 34 * s, 18 * s); fs(ctx, '#e7a487', 4); ctx.beginPath(); ctx.moveTo(x - 10 * s, y - 14 * s); ctx.lineTo(x - 8 * s, y + 10 * s); ctx.moveTo(x + 10 * s, y - 14 * s); ctx.lineTo(x + 12 * s, y + 10 * s); fs(ctx, null, 3, '#b8735a'); }


function orange(ctx, x, y, r, mold = 0, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  circ(ctx, 0, 0, r); fs(ctx, mold > 0.5 ? '#c98a3a' : '#f28c1e', Math.max(3, r * 0.08));
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#c96a10'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(Math.cos(i * 2.1) * r * 0.55, Math.sin(i * 1.7) * r * 0.55, r * 0.05, 0, 7); ctx.fill(); } ctx.restore();
  ell(ctx, -r * 0.35, -r * 0.4, r * 0.25, r * 0.15); fs(ctx, 'rgba(255,230,170,0.7)', 0);
  ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(r * 0.12, -r * 1.2); fs(ctx, null, Math.max(3, r * 0.08), '#5a3a1a');
  ctx.beginPath(); ctx.ellipse(r * 0.3, -r * 1.12, r * 0.28, r * 0.12, -0.4, 0, 7); fs(ctx, '#3f8f4a', Math.max(2, r * 0.05));
  if (mold > 0) { ctx.save(); ctx.globalAlpha = mold; ctx.fillStyle = '#6f8a4a'; ctx.beginPath(); ctx.arc(r * 0.25, r * 0.25, r * 0.62 * mold + 2, 0, 7); ctx.fill(); ctx.fillStyle = '#c8d4b0'; for (const [dx, dy, rr2] of [[0.3, 0.2, 0.25], [0.05, 0.4, 0.15], [0.45, 0.45, 0.12]]) { ctx.beginPath(); ctx.arc(r * dx, r * dy, r * rr2 * mold + 1, 0, 7); ctx.fill(); } ctx.restore(); }
  ctx.restore(); }
function peeled(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); circ(ctx, 0, 0, r); fs(ctx, '#f7b25a', 5); ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } fs(ctx, null, 3, '#fbe3b8'); ctx.restore(); }
function squashed(ctx, x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1.3, 0.62); orange(ctx, 0, 0, r, 0.9); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.5; ell(ctx, x + r * 0.5, y + r * 0.5, r * 0.9, r * 0.25); fs(ctx, '#b8863a', 0); ctx.restore(); }
function slice(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(0, -46, 34, 0); ctx.quadraticCurveTo(0, 12, -34, 0); fs(ctx, '#f7b25a', 4); ctx.beginPath(); ctx.moveTo(-24, -4); ctx.quadraticCurveTo(0, -34, 24, -4); fs(ctx, null, 3, '#fbe3b8'); ctx.restore(); }
const BABA = { skin: '#d9a070', hair: 'neat', hairCol: '#4a4a4a', top: 'shirt', topCol: '#6a6a5a', bottom: 'trousers', botCol: '#3a3a40', shoes: '#2b2b30', mustache: '#3a2a20', brow: 9, browCol: '#3a2a20' };
const SIBC = Object.assign({}, SIB3, { top: 'sweater', topCol: '#5a7aa0', top2Col: '#5a7aa0', top3Col: '#5a7aa0', bottom: 'trousers', botCol: '#4a4a52', shoes: '#4a4a52', hair: 'neat', hairCol: '#3a2a1a' });
function homeIn(ctx, cx, cy, z, f) { cam(ctx, cx, cy, z, 0, 0.85); ctx.beginPath(); ctx.rect(-500, -400, 2100, 2900); fs(ctx, '#7a5a3e', 0);
  rr(ctx, 150, 700, 260, 220, 8); fs(ctx, '#2a3448', 6); ctx.beginPath(); ctx.moveTo(280, 700); ctx.lineTo(280, 920); ctx.moveTo(150, 810); ctx.lineTo(410, 810); fs(ctx, null, 6, '#5a3a22');
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-500, 1800, 2100, 900); fs(ctx, '#8a6a48', 6);
  ctx.save(); ctx.globalAlpha = 0.9; rr(ctx, -100, 1830, 1300, 400, 10); fs(ctx, '#a8323a', 0); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#e9c46a'; ctx.lineWidth = 8; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-100 + i * 170, 1840); ctx.lineTo(-40 + i * 170, 2220); ctx.stroke(); } ctx.restore();
  soba(ctx, 900, 1800, 0.9, f); }


function yufka(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 120, Math.PI, 0); ctx.closePath(); fs(ctx, '#efd9a6', 6); ctx.fillStyle = 'rgba(160,110,50,0.5)'; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(-80 + hsh(i) * 160, -20 - hsh(i + 3) * 80, 8, 0, 7); ctx.fill(); } ctx.restore(); }
function peynir(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -80, -50, 160, 100, 14); fs(ctx, '#fbf6e6', 6); ctx.fillStyle = 'rgba(200,190,160,0.6)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-50 + i * 25, -10 + (i % 2) * 20, 6, 0, 7); ctx.fill(); } ctx.restore(); }
function jar(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -60, -150, 120, 160, 20); fs(ctx, '#5a2a14', 6); ell(ctx, -25, -100, 12, 30); fs(ctx, 'rgba(255,200,150,0.35)', 0); rr(ctx, -70, -175, 140, 40, 10); fs(ctx, '#d64a4a', 5); ctx.beginPath(); ctx.moveTo(-70, -150); ctx.lineTo(70, -150); fs(ctx, null, 4, '#f4f1ea'); ctx.restore(); }
function banknote(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-130, -60); ctx.lineTo(-40, -70); ctx.lineTo(40, -56); ctx.lineTo(130, -66); ctx.lineTo(136, 60); ctx.lineTo(30, 70); ctx.lineTo(-50, 58); ctx.lineTo(-134, 66); ctx.closePath(); fs(ctx, '#a8c49a', 6); circ(ctx, -60, 0, 34); fs(ctx, null, 4, '#5a7a50'); ctx.fillStyle = '#5a7a50'; ctx.font = 'bold 46px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('5', 70, 16); ctx.beginPath(); ctx.moveTo(-40, -70); ctx.lineTo(-50, 58); ctx.moveTo(40, -56); ctx.lineTo(30, 70); fs(ctx, null, 3, 'rgba(60,80,50,0.5)'); ctx.restore(); }
// inside the bus: window with the countryside scrolling past
function busIn(ctx, cx, cy, z, f) {
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-600, -400, 2300, 3000); fs(ctx, '#7c8796', 0);
  ctx.save(); rr(ctx, 120, 900, 840, 560, 30); ctx.clip();
  const g = ctx.createLinearGradient(0, 900, 0, 1460); g.addColorStop(0, '#b9c6d2'); g.addColorStop(1, '#efe4cf'); ctx.fillStyle = g; ctx.fillRect(120, 900, 840, 560);
  const off = f * 2.2; for (let i = -2; i < 6; i++) { const hx = ((i * 420 - off * 0.4) % 2100 + 2100) % 2100 - 400; ell(ctx, hx, 1300, 380, 140); fs(ctx, '#9aa88a', 0); }
  ctx.beginPath(); ctx.rect(120, 1300, 840, 200); fs(ctx, '#b49a6a', 0);
  for (let i = -2; i < 8; i++) { const tx = ((i * 260 - off * 1.4) % 2080 + 2080) % 2080 - 300; rr(ctx, tx - 8, 1180, 16, 130, 4); fs(ctx, '#6a5038', 0); ell(ctx, tx, 1140, 34, 100); fs(ctx, i % 2 ? '#c9a24a' : '#b8913a', 0); }
  ctx.restore(); rr(ctx, 120, 900, 840, 560, 30); fs(ctx, null, 14, '#4a525e'); ctx.beginPath(); ctx.moveTo(540, 900); ctx.lineTo(540, 1460); fs(ctx, null, 10, '#4a525e');
  rr(ctx, 100, 1460, 880, 40, 10); fs(ctx, '#5a626e', 6);
}
function seatBack(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -260, -300, 520, 420, 50); fs(ctx, '#2f4a6a', 8); rr(ctx, -220, -270, 440, 120, 30); fs(ctx, '#3e5c80', 0); ctx.restore(); }


const BULLY = Object.assign({}, KID2, { top: 'shirt', topCol: '#7a5230', bottom: 'trousers', botCol: '#2e3440', shoes: '#2b2b30', hair: 'spiky', hairCol: '#1e1e24' });
const BULLY2 = Object.assign({}, KID1, { top: 'shirt', topCol: '#3a3a44', bottom: 'trousers', botCol: '#2e3440', shoes: '#2b2b30', hairCol: '#2a1e14' });
function spoon(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -6, 0, 12, 110, 6); fs(ctx, '#c9ccd2', 4); ell(ctx, 0, -10, 22, 30); fs(ctx, '#d8dbe0', 4); ell(ctx, 0, -14, 14, 18); fs(ctx, '#5a2a14', 0); ctx.restore(); }
function bedRow(ctx) { bunk(ctx, 260, 1900, 0.9, true); bunk(ctx, 900, 1900, 0.9, false); }



// ---------- props from 'Hediye' ----------
function cologne(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -34, -120, 68, 120, 14); fs(ctx, col, 6); rr(ctx, -16, -150, 32, 32, 6); fs(ctx, '#e8c547', 5); rr(ctx, -22, -86, 44, 40, 6); fs(ctx, '#ffffff', 4); ctx.restore(); }
function flowers(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); for (const a of [-0.4, -0.15, 0.1, 0.35]) { ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * 160, -150); } fs(ctx, null, 7, '#3f8f4a');
  [[-62, -150, '#e63946'], [-22, -175, '#f4a259'], [18, -165, '#e9c46a'], [55, -145, '#e76f9a'], [-5, -130, '#ffffff']].forEach(([a, b, c]) => { circ(ctx, a, b, 26); fs(ctx, c, 5); circ(ctx, a, b, 8); fs(ctx, '#7a4c2a', 0); });
  ctx.beginPath(); ctx.moveTo(-50, -60); ctx.lineTo(50, -60); ctx.lineTo(20, 20); ctx.lineTo(-20, 20); ctx.closePath(); fs(ctx, '#f6d6e0', 6); ctx.restore(); }
function chocBox(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -90, -70, 180, 70, 8); fs(ctx, col, 6); ctx.fillStyle = '#e8c547'; ctx.fillRect(-12, -70, 24, 70); ctx.beginPath(); ctx.ellipse(-22, -76, 22, 12, 0.3, 0, 7); ctx.ellipse(22, -76, 22, 12, -0.3, 0, 7); fs(ctx, '#e8c547', 5); ctx.restore(); }
function newsPackH(ctx, x, y, s, rot = 0, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -70, -44, 140, 44, 6); fs(ctx, '#d9d2bd', 5); ctx.fillStyle = 'rgba(60,60,60,0.45)'; for (let i = 0; i < 4; i++) ctx.fillRect(-58, -36 + i * 9, i % 2 ? 60 : 100, 4); ctx.fillRect(10, -36, 46, 22); ctx.restore(); }
function mendilO(ctx, x, y, s, rot = 0) { // white handkerchief with a colourful oya border
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(ctx, -120, -120, 240, 240, 6); fs(ctx, '#fbf8ef', 6);
  const cols = ['#e63946', '#e9c46a', '#3f8f4a', '#e76f9a'];
  for (let side = 0; side < 4; side++) { ctx.save(); ctx.rotate(side * Math.PI / 2); for (let i = 0; i < 8; i++) { const px = -105 + i * 30; ctx.beginPath(); ctx.moveTo(px, 120); ctx.lineTo(px + 15, 146); ctx.lineTo(px + 30, 120); ctx.closePath(); fs(ctx, cols[(i + side) % 4], 3); circ(ctx, px + 15, 132, 5); fs(ctx, '#ffffff', 0); } ctx.restore(); }
  ctx.beginPath(); ctx.rect(-100, -100, 200, 200); fs(ctx, null, 3, 'rgba(230,57,70,0.35)');
  ctx.restore();
}
function decorations(ctx, f) { // bunting over the board
  const cols = ['#e63946', '#e9c46a', '#3f8f4a', '#4a7fd1', '#f4a259'];
  ctx.beginPath(); ctx.moveTo(60, 260); ctx.quadraticCurveTo(540, 330, 1020, 260); fs(ctx, null, 4, INK);
  for (let i = 0; i < 12; i++) { const t = (i + 0.5) / 12, x = 60 + t * 960, y = 260 + 4 * t * (1 - t) * 70 + Math.sin(f * 0.08 + i) * 2;
    ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x + 30, y); ctx.lineTo(x, y + 60); ctx.closePath(); fs(ctx, cols[i % 5], 4); }
  ctx.save(); ctx.fillStyle = 'rgba(240,240,230,0.8)'; ctx.font = 'bold 54px "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.fillText('Kutlu Olsun', 540, 560); ctx.restore();
}
function teacherDesk(ctx, f, opts = {}) {
  rr(ctx, 80, 1380, 920, 50, 8); fs(ctx, '#a8683c', 7); rr(ctx, 110, 1430, 860, 400, 6); fs(ctx, '#8a5a34', 7);
  const open = opts.open || 0; // how many gifts have been opened (0..4)
  flowers(ctx, 220, 1385, 1.1); cologne(ctx, 400, 1385, 1.1, '#9ad1d4'); chocBox(ctx, 600, 1385, 1.0, '#7a3a8a'); cologne(ctx, 760, 1385, 0.95, '#f4c6a0'); chocBox(ctx, 880, 1385, 0.8, '#c8323a');
  if (opts.pack !== false) newsPackH(ctx, opts.packX || 960, 1385, 1.0, opts.packRot || 0.05);
}
function bin(ctx, x, y, s, full = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-110, -240); ctx.lineTo(110, -240); ctx.lineTo(85, 0); ctx.lineTo(-85, 0); ctx.closePath(); fs(ctx, '#5f7a8a', 7);
  ctx.beginPath(); for (let x2 = -80; x2 <= 80; x2 += 32) { ctx.moveTo(x2, -230); ctx.lineTo(x2 * 0.8, -10); } fs(ctx, null, 3, '#4a6070');
  if (full > 0) for (let i = 0; i < 6; i++) { circ(ctx, -70 + i * 28, -240 - Math.sin(i * 2.1) * 14 * full, 26 * full); fs(ctx, i % 2 ? '#e8e2cc' : '#d9d2bd', 4); }
  rr(ctx, -120, -260, 240, 26, 6); fs(ctx, '#4a6070', 6); ctx.restore(); }
const TEACH = Object.assign({}, CLERK, { bottom: 'trousers', botCol: '#4a4a58', shoes: '#2b2b30', topCol: '#c9b48a' });
function eveClass(ctx, cx, cy, z) {
  cam(ctx, cx, cy, z, 0, 0.85);
  ctx.beginPath(); ctx.rect(-800, -400, 2700, 1800); fs(ctx, '#c9c2ad', 0); ctx.beginPath(); ctx.rect(-800, 1080, 2700, 220); fs(ctx, '#6f9079', 6);
  rr(ctx, 160, 300, 760, 420, 10); fs(ctx, '#2f4a3a', 10); ctx.save(); ctx.fillStyle = 'rgba(240,240,230,0.8)'; ctx.font = 'bold 54px "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.fillText('Öğretmenler Günü', 540, 520); ctx.restore();
  rr(ctx, 1000, 500, 300, 560, 8); fs(ctx, '#e8b860', 0); rr(ctx, 1040, 520, 260, 540, 8); fs(ctx, '#8a5a34', 7);
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-800, 1300, 2700, 1000); fs(ctx, '#a99877', 6);
}
function corridor(ctx, cx, cy, z) { cam(ctx, cx, cy, z, 0, 0.9); ctx.beginPath(); ctx.rect(-800, -400, 2700, 2000); fs(ctx, '#bfb8a2', 0); ctx.beginPath(); ctx.rect(-800, 1100, 2700, 200); fs(ctx, '#6f9079', 6);
  rr(ctx, 620, 560, 320, 740, 8); fs(ctx, '#2a2420', 6); ctx.save(); ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(620, 1300); ctx.lineTo(940, 1300); ctx.lineTo(1100, 2000); ctx.lineTo(460, 2000); ctx.closePath(); ctx.fillStyle = '#ffe2a8'; ctx.fill(); ctx.restore();
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-800, 1300, 2700, 1000); fs(ctx, '#8f8270', 6); }


const BABAM = Object.assign({}, BABA, { topCol: '#5a5a4a', botCol: '#4a4038', shoes: '#3a2a1e' });
function mudLegs(ctx, x, y, s) { ctx.save(); ctx.fillStyle = 'rgba(110,80,45,0.75)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(x + (hsh(i) - 0.5) * 120 * s, y - (20 + hsh(i + 7) * 170) * s, (12 + hsh(i + 2) * 14) * s, (8 + hsh(i + 3) * 8) * s, hsh(i) * 3, 0, 7); ctx.fill(); } ctx.restore(); }
function torba(ctx, x, y, s, open = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, -150); ctx.quadraticCurveTo(-120, 0, -80, 20); ctx.lineTo(80, 20); ctx.quadraticCurveTo(120, 0, 90, -150); ctx.closePath(); fs(ctx, '#e8dcc0', 6); ctx.fillStyle = 'rgba(160,120,70,0.35)'; for (let i = 0; i < 6; i++) ctx.fillRect(-80 + i * 30, -140, 4, 150);
  if (!open) { ctx.beginPath(); ctx.moveTo(-90, -150); ctx.quadraticCurveTo(0, -190, 90, -150); fs(ctx, null, 8, '#8a5a34'); } ctx.restore(); }
function bazlama(ctx, x, y, s, f, steam = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 0, 150, 52); fs(ctx, '#e9c27a', 6); ell(ctx, 0, -8, 120, 36); fs(ctx, '#f3d79a', 0); ctx.fillStyle = 'rgba(150,90,30,0.55)'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(-100 + hsh(i) * 200, -20 + hsh(i + 4) * 34, 14, 7, 0, 0, 7); ctx.fill(); }
  for (let i = 0; i < 3; i++) { const t = ((f * 0.6 + i * 22) % 66) / 66; ctx.save(); ctx.globalAlpha = 0.45 * steam * Math.sin(t * Math.PI); ctx.beginPath(); ctx.moveTo(-50 + i * 50, -40); ctx.bezierCurveTo(-80 + i * 50, -100 - t * 80, -20 + i * 50, -150 - t * 80, -50 + i * 50, -220 - t * 120); fs(ctx, null, 10, '#ffffff'); ctx.restore(); } ctx.restore(); }
function say(ctx, x, y, w, t, txt, col = '#d42a2a') { screen(ctx); bubble(ctx, x, y, w, 170, t, [60, 130], () => { ctx.fillStyle = col; ctx.font = 'bold 64px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); }); }
function winWall(ctx, cx, cy, z, f) { cam(ctx, cx, cy, z, 0, 0.85); ctx.beginPath(); ctx.rect(-800, -400, 2700, 3000); fs(ctx, '#d9d4c0', 0); ctx.beginPath(); ctx.rect(-800, 1080, 2700, 220); fs(ctx, '#7fa38a', 6);
  rr(ctx, 160, 420, 760, 600, 12); fs(ctx, '#bcd3e6', 10); ctx.save(); ctx.beginPath(); ctx.rect(170, 430, 740, 580); ctx.clip(); ctx.beginPath(); ctx.rect(170, 820, 740, 200); fs(ctx, '#eef2f4', 0); rr(ctx, 600, 700, 26, 140, 6); fs(ctx, '#5f6670', 0); rr(ctx, 680, 700, 26, 140, 6); fs(ctx, '#5f6670', 0); ctx.restore();
  ctx.beginPath(); ctx.moveTo(540, 420); ctx.lineTo(540, 1020); ctx.moveTo(160, 720); ctx.lineTo(920, 720); fs(ctx, null, 10, '#8a5a34'); rr(ctx, 160, 420, 760, 600, 12); fs(ctx, null, 12, '#8a5a34');
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-800, 1300, 2700, 1000); fs(ctx, '#a99877', 6); }


function tripodCam(ctx, x, y, s, f, flash = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(-120, 0); ctx.moveTo(0, -300); ctx.lineTo(120, 0); ctx.moveTo(0, -300); ctx.lineTo(0, 0); fs(ctx, null, 10, '#4a3a2a');
  rr(ctx, -110, -470, 220, 170, 14); fs(ctx, '#2b2b30', 7); circ(ctx, 90, -385, 50); fs(ctx, '#4a4a52', 6); circ(ctx, 90, -385, 26); fs(ctx, '#9ab0c0', 4);
  ctx.beginPath(); ctx.moveTo(-110, -470); ctx.quadraticCurveTo(-200, -420, -170, -260); ctx.lineTo(-100, -300); ctx.closePath(); fs(ctx, '#1e1e24', 5);
  if (flash > 0) { ctx.globalAlpha = flash; circ(ctx, 90, -385, 160); fs(ctx, '#fffbe6', 0); } ctx.restore(); }
function classPhoto(ctx, cx, cy, z, f, gapGlow = 0) {
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-600, -400, 2300, 3000); fs(ctx, '#5a4632', 0);
  rr(ctx, 90, 1060, 900, 680, 6); fs(ctx, '#f3ead6', 0);
  ctx.save(); ctx.beginPath(); ctx.rect(130, 1100, 820, 560); ctx.clip();
  ctx.fillStyle = '#cfc6b0'; ctx.fillRect(130, 1100, 820, 560); ctx.fillStyle = '#b8ad94'; ctx.fillRect(130, 1500, 820, 160);
  rr(ctx, 140, 1120, 800, 140, 6); fs(ctx, '#a89a80', 0);
  const back = [KID1, KEMAL, null, KID3, BULLY2, KID4], front = [KID2, BULLY, KID1, KID3, KEMAL];
  back.forEach((P, i) => { const x = 200 + i * 136; if (!P) return; drawPerson(ctx, x, 1470, 0.34, P, { seed: 90 + i, mouth: 'smile', blink: 0 }, f); });
  front.forEach((P, i) => drawPerson(ctx, 230 + i * 155, 1700, 0.36, P, { seed: 100 + i, mouth: 'smile', blink: 0 }, f));
  if (gapGlow > 0) { ctx.save(); ctx.globalAlpha = 0.35 * gapGlow; ell(ctx, 472, 1350, 64, 120); fs(ctx, '#fff6dc', 0); ctx.restore(); }
  ctx.restore();
}


const SNOW = '#eef3f7';

function snowfall(ctx, f, n = 110, speed = 1, alpha = 0.9) {
  screen(ctx); ctx.save(); ctx.fillStyle = '#ffffff';
  for (let i = 0; i < n; i++) { const r = 3 + hsh(i) * 7, sp = (2 + hsh(i + 50) * 4) * speed * (r / 6);
    const x = ((hsh(i + 9) * 1200 + Math.sin(f * 0.04 + i) * 26) % 1140) - 30, y = ((hsh(i + 500) * 2000 + f * sp) % 2040) - 60;
    ctx.globalAlpha = alpha * (0.5 + 0.5 * hsh(i + 77)); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  ctx.restore();
}
function breath(ctx, x, y, f, period = 40, s = 1) { const t = (f % period) / period; if (t > 0.6) return; const a = Math.sin(t / 0.6 * Math.PI);
  ctx.save(); ctx.globalAlpha = 0.55 * a; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + (20 + i * 26) * s * (0.4 + t), y - (10 + i * 14) * s * t * 2, (16 + i * 6) * s * (0.5 + t), 0, 7); ctx.fill(); } ctx.restore(); }
function snowGround(ctx, y) { ground(ctx, y, SNOW); ctx.save(); ctx.fillStyle = 'rgba(160,190,215,0.35)'; for (let i = 0; i < 9; i++) { ell(ctx, -300 + i * 230, y + 60 + (i % 3) * 120, 120, 16); ctx.fill(); } ctx.restore(); }
function yard(ctx, cx, cy, z, f, skyTop = '#9fb0c2', skyBot = '#dfe6ec') {
  sky(ctx, skyTop, skyBot);
  cam(ctx, cx, cy, z, 0, 0.6);
  school(ctx, 60, 600, 1000, 380, { windows: [[200, 780], [380, 780], [700, 780], [880, 780]], sign: [540, 650, 640], signSize: 34 });
  ctx.beginPath(); ctx.moveTo(40, 604); ctx.quadraticCurveTo(560, 560, 1080, 604); ctx.lineTo(1080, 630); ctx.quadraticCurveTo(560, 600, 40, 630); ctx.closePath(); fs(ctx, '#ffffff', 5);
  cam(ctx, cx, cy, z, 0); snowGround(ctx, 1000);
}
function shiver(f) { return Math.sin(f * 2.3) * 3; }

// the black rubber shoe ("kara lastik"), seen close up from the side
function lastik(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-380, -120); ctx.quadraticCurveTo(-400, 60, -200, 70); ctx.lineTo(260, 70); ctx.quadraticCurveTo(420, 60, 400, -60); ctx.quadraticCurveTo(360, -150, 160, -150); ctx.lineTo(-200, -150); ctx.quadraticCurveTo(-370, -170, -380, -120); ctx.closePath(); fs(ctx, '#1b1b20', 8);
  ctx.beginPath(); ctx.moveTo(-370, 20); ctx.lineTo(390, 10); fs(ctx, null, 6, '#33333a');
  ctx.save(); ctx.globalAlpha = 0.35; ell(ctx, 150, -90, 150, 20); fs(ctx, '#8a8a99', 0); ctx.restore();
  ctx.restore(); }
function lastikMouth(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-360, -140); ctx.quadraticCurveTo(-120, -110, 60, -150); fs(ctx, null, 12, '#2b2b33'); ctx.restore(); }
function sockLeg(ctx, x, y, s, wet = 0, hole = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -150, -1500, 300, 1420, 40); fs(ctx, '#8b8790', 7);
  ctx.save(); rr(ctx, -150, -1500, 300, 1420, 40); ctx.clip();
  ctx.beginPath(); for (let i = -130; i < 150; i += 34) { ctx.moveTo(i, -1500); ctx.lineTo(i, -80); } fs(ctx, null, 4, '#77737c');
  if (wet > 0) { const g = ctx.createLinearGradient(0, -80, 0, -80 - 900 * wet); g.addColorStop(0, 'rgba(40,45,60,0.7)'); g.addColorStop(1, 'rgba(40,45,60,0)'); ctx.fillStyle = g; ctx.fillRect(-160, -1000, 320, 920); }
  ctx.restore();
  if (hole) { ell(ctx, 40, -260, 62, 46); fs(ctx, '#e7a487', 6); ell(ctx, 40, -260, 62, 46); fs(ctx, null, 6, '#5d5a62'); ctx.save(); ctx.globalAlpha = 0.5; ell(ctx, 30, -250, 30, 18); fs(ctx, '#d0605a', 0); ctx.restore(); }
  ctx.restore(); }
function stove(ctx, x, y, s, glow) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -50, -900, 100, 540, 6); fs(ctx, '#3a3a3e', 7);
  rr(ctx, -260, -380, 520, 380, 30); fs(ctx, '#2b2b30', 8); rr(ctx, -290, -420, 580, 60, 18); fs(ctx, '#45454c', 7);
  rr(ctx, -120, -260, 240, 150, 20); fs(ctx, '#ff8a2a', 6); ctx.save(); ctx.globalAlpha = 0.6 + 0.3 * glow; rr(ctx, -100, -240, 200, 110, 16); fs(ctx, '#ffd36a', 0); ctx.restore();
  ctx.restore(); }
function sockFlat(ctx, x, y, s, rot, col = '#8b8790', hole = true) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-60, -200); ctx.lineTo(60, -200); ctx.lineTo(60, 20); ctx.quadraticCurveTo(160, 20, 170, 90); ctx.quadraticCurveTo(170, 140, 100, 140); ctx.lineTo(-30, 140); ctx.quadraticCurveTo(-60, 140, -60, 100); ctx.closePath(); fs(ctx, col, 6);
  ctx.beginPath(); ctx.moveTo(-60, -170); ctx.lineTo(60, -170); fs(ctx, null, 5, shade(col, 0.8));
  if (hole) { ell(ctx, 120, 100, 22, 16); fs(ctx, '#3a3a40', 3); }
  ctx.restore(); }


// ---- dorm ----
function dormWall(ctx, cx, cy, z, f, dark) {
  cam(ctx, cx, cy, z, 0, 0.85);
  ctx.beginPath(); ctx.rect(-800, -400, 2700, 1800); fs(ctx, '#cfc6b2', 0); ctx.beginPath(); ctx.rect(-800, 1100, 2700, 200); fs(ctx, '#9aa88f', 6);
  rr(ctx, 380, 300, 320, 420, 10); fs(ctx, '#d9d4c8', 7); rr(ctx, 398, 318, 284, 384, 4); fs(ctx, dark ? '#16224a' : '#5a6f9a', 5);
  ctx.beginPath(); ctx.moveTo(540, 318); ctx.lineTo(540, 702); ctx.moveTo(398, 510); ctx.lineTo(682, 510); fs(ctx, null, 7, '#d9d4c8');
  // the bell on the wall
  ctx.save(); const ring = bellRing(f); ctx.translate(1000 + Math.sin(f * 4) * 4 * ring, 260);
  circ(ctx, 0, 0, 56); fs(ctx, '#c9a227', 7); circ(ctx, 0, 0, 16); fs(ctx, '#7a5f14', 4); rr(ctx, -20, 50, 40, 30, 6); fs(ctx, '#555', 5);
  if (ring > 0) { ctx.globalAlpha = ring; for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(0, 0, 80 + k * 26, sd < 0 ? Math.PI - 0.5 : -0.5, sd < 0 ? Math.PI + 0.5 : 0.5); fs(ctx, null, 6, '#ffffff'); } }
  ctx.restore();
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-800, 1300, 2700, 1200); fs(ctx, '#8f6f4c', 6);
}
let BELL = [];
function bellRing(f) { for (const [a, b] of BELL) if (f >= a && f < b) return 1; return 0; }
function bed(ctx, x, y, s, blanket) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-300, -40); ctx.lineTo(-300, 120); ctx.moveTo(300, -40); ctx.lineTo(300, 120); ctx.moveTo(-300, -200); ctx.lineTo(-300, -40); fs(ctx, null, 14, '#5a6470');
  rr(ctx, -300, -80, 600, 60, 12); fs(ctx, '#e8e2d4', 6); ctx.restore(); }
// a child lying on his side in bed: head on the pillow at the left, a thin blanket over the body
function lying(ctx, x, y, s, P, S, f, blanket = '#8a7a6a', thin = true) {
  bed(ctx, x, y + 40 * s, s);
  ell(ctx, x - 230 * s, y - 40 * s, 110 * s, 50 * s); fs(ctx, '#f4f1ea', 6);
  ctx.save(); ctx.translate(x + 137 * s, y - 90 * s); ctx.rotate(-Math.PI / 2); drawPerson(ctx, 0, 0, 0.75 * s, P, S, f); ctx.restore();
  const lift = S.bob || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-120, -20); ctx.quadraticCurveTo(-110, -195 - lift, 60, -190 - lift); ctx.quadraticCurveTo(280, -180, 310, -40); ctx.lineTo(310, -10); ctx.lineTo(-130, -10); ctx.closePath(); fs(ctx, blanket, 7);
  if (thin) { ctx.beginPath(); ctx.moveTo(-60, -110 - lift); ctx.lineTo(-20, -60); ctx.moveTo(120, -130); ctx.lineTo(150, -70); fs(ctx, null, 4, shade(blanket, 0.8)); rr(ctx, 160, -110, 60, 50, 6); fs(ctx, '#6a5a4a', 4); }
  ctx.restore();
}

const TL = {"00": {"t0": 0.6, "dur": 15.324, "sents": [0.65, 3.32, 5.55, 7.84, 10.24, 11.26, 14.97], "end": 15.92}, "01": {"t0": 21.124, "dur": 17.014, "sents": [21.17, 27.15, 29.44, 32.71, 35.41, 37.09], "end": 38.14}, "02": {"t0": 39.338, "dur": 20.316, "sents": [39.39, 44.44, 47.04, 48.97, 51.39, 54.83, 57.47], "end": 59.65}, "03": {"t0": 60.854, "dur": 18.363, "sents": [60.9, 66.32, 68.26, 72.3, 74.75], "end": 79.22}, "04": {"t0": 80.417, "dur": 21.212, "sents": [80.47, 82.74, 84.06, 85.42, 87.69, 90.53, 93.49, 95.93, 98.38], "end": 101.63}, "05": {"t0": 102.829, "dur": 16.214, "sents": [102.88, 105.82, 108.83, 112.43, 113.87, 116.29], "end": 119.04}, "06": {"t0": 120.243, "dur": 15.069, "sents": [120.29, 123.7, 124.85, 127.32, 129.55, 133.01], "end": 135.31}, "07": {"t0": 136.512, "dur": 17.87, "sents": [136.56, 139.37, 143.13, 146.24, 148.15, 150.34, 152.75], "end": 154.38}, "08": {"t0": 155.582, "dur": 20.394, "sents": [155.63, 158.41, 161.22, 163.48, 166.59, 170.09, 173.7], "end": 175.98}, "09": {"t0": 177.176, "dur": 13.442, "sents": [177.23, 179.83, 183.14, 185.51], "end": 190.62}, "10": {"t0": 191.818, "dur": 21.364, "sents": [191.87, 195.19, 196.88, 199.18, 200.55, 202.33, 204.19, 205.96, 209.33, 210.99], "end": 213.18}, "11": {"t0": 214.382, "dur": 12.123, "sents": [214.43, 217.69, 221.44], "end": 226.5}, "12": {"t0": 227.705, "dur": 6.245, "sents": [227.75, 231.12, 232.71], "end": 233.95}, "total": 238.95};
// ================= Kazaklı Çocuk — Kuma 5 (uzun video, yatay) =================
const FR = t => Math.round(t * 30);
const ST = (k, i) => { const s = TL[k].sents; return s[Math.min(i, s.length - 1)]; };
const SH = [];
function at(t, tone, fn) { SH.push([FR(t), fn, tone]); }

// ---------- extra props ----------
function kofte(ctx, x, y, r) { ell(ctx, x, y, r, r * 0.75); fs(ctx, '#7a4a2a', 4); ctx.fillStyle = 'rgba(40,20,10,0.4)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(x - r * 0.4 + i * r * 0.25, y - r * 0.1 + (i % 2) * r * 0.2, r * 0.1, 0, 7); ctx.fill(); } }
function plate(ctx, x, y, s, n = 3) { ell(ctx, x, y, 120 * s, 40 * s); fs(ctx, '#f2f2ee', 5); ell(ctx, x, y - 4 * s, 90 * s, 28 * s); fs(ctx, '#e6e4dc', 0); for (let i = 0; i < n; i++) kofte(ctx, x - 40 * s + i * 40 * s, y - 10 * s, 22 * s); }
function tableC(ctx, x, y, w) { rr(ctx, x - w / 2, y, w, 34, 8); fs(ctx, '#b88a5a', 6); rr(ctx, x - w / 2 + 20, y + 34, 24, 200, 6); fs(ctx, '#8a6440', 5); rr(ctx, x + w / 2 - 44, y + 34, 24, 200, 6); fs(ctx, '#8a6440', 5); }
function breadSlice(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -60, -50, 120, 100, 30); fs(ctx, '#c99a5a', 6); rr(ctx, -46, -36, 92, 74, 22); fs(ctx, '#efd9a6', 0); ctx.fillStyle = 'rgba(150,110,60,0.5)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-30 + (i % 3) * 30, -14 + Math.floor(i / 3) * 26, 4, 0, 7); ctx.fill(); } ctx.restore(); }
function pencil(ctx, x, y, s, rot, cap = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -40, -10, 80, 20, 4); fs(ctx, '#e8c040', 4); ctx.beginPath(); ctx.moveTo(-40, -10); ctx.lineTo(-62, 0); ctx.lineTo(-40, 10); ctx.closePath(); fs(ctx, '#e9c89a', 4); ctx.beginPath(); ctx.moveTo(-56, -3); ctx.lineTo(-62, 0); ctx.lineTo(-56, 3); ctx.closePath(); fs(ctx, '#333', 0); if (cap) { rr(ctx, 36, -13, 90, 26, 8); fs(ctx, '#2a5aa8', 4); rr(ctx, 60, -18, 50, 8, 3); fs(ctx, '#2a5aa8', 3); } ctx.restore(); }
function zarf(ctx, x, y, s, rot = 0, txt = '', stamp = 0, open = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -200, -120, 400, 240, 8); fs(ctx, '#efe6cf', 6);
  ctx.beginPath(); if (open) { ctx.moveTo(-200, -120); ctx.lineTo(0, -260); ctx.lineTo(200, -120); } else { ctx.moveTo(-200, -120); ctx.lineTo(0, 10); ctx.lineTo(200, -120); } fs(ctx, null, 5, '#b8a888');
  rr(ctx, 120, -100, 60, 70, 4); if (stamp) { fs(ctx, '#c8323a', 4); ctx.fillStyle = '#fff'; ctx.fillRect(132, -88, 36, 46); ctx.fillStyle = '#c8323a'; ctx.beginPath(); ctx.arc(150, -66, 12, 0, 7); ctx.fill(); } else { ctx.setLineDash([8, 6]); fs(ctx, null, 3, '#a89878'); ctx.setLineDash([]); }
  if (txt) { ctx.fillStyle = '#2a2a50'; ctx.font = 'italic 34px "DejaVu Serif", serif'; ctx.textAlign = 'center'; txt.split('\n').forEach((l, i) => ctx.fillText(l, -10, 40 + i * 42)); } ctx.restore(); }
function letterP(ctx, x, y, s, rot, lines, reveal = 1, w = 640) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const h = 120 + lines.length * 62; rr(ctx, -w / 2, -h / 2, w, h, 6); fs(ctx, '#fbf8ef', 6);
  ctx.strokeStyle = 'rgba(120,150,200,0.45)'; ctx.lineWidth = 2; for (let yy = -h / 2 + 70; yy < h / 2 - 20; yy += 62) { ctx.beginPath(); ctx.moveTo(-w / 2 + 30, yy + 14); ctx.lineTo(w / 2 - 30, yy + 14); ctx.stroke(); }
  ctx.fillStyle = '#25305a'; ctx.font = 'italic 40px "DejaVu Serif", serif'; ctx.textAlign = 'left'; const tot = lines.join('').length; let n = Math.floor(tot * reveal);
  lines.forEach((l, i) => { const t = l.slice(0, Math.max(0, n)); n -= l.length; ctx.fillText(t, -w / 2 + 40, -h / 2 + 76 + i * 62); }); ctx.restore(); }
function paperBall(ctx, x, y, r) { circ(ctx, x, y, r); fs(ctx, '#f4f1ea', 5); ctx.beginPath(); ctx.moveTo(x - r * 0.6, y - r * 0.2); ctx.lineTo(x, y + r * 0.1); ctx.lineTo(x + r * 0.5, y - r * 0.4); ctx.moveTo(x - r * 0.2, y + r * 0.6); ctx.lineTo(x + r * 0.2, y + r * 0.1); fs(ctx, null, 3, '#b8b2a4'); }
function radiator(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 9; i++) { rr(ctx, -270 + i * 60, -260, 50, 260, 20); fs(ctx, '#c9ccd2', 5); } rr(ctx, -290, -40, 580, 30, 8); fs(ctx, '#aeb2ba', 5); ctx.restore(); }
function simit(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 60, 0, 7); ctx.arc(0, 0, 28, 0, 7, true); ctx.fillStyle = '#b86a2a'; ctx.fill('evenodd'); ctx.lineWidth = 5; ctx.strokeStyle = '#2a1a10'; ctx.stroke(); ctx.fillStyle = '#f4e6c0'; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; ctx.fillRect(Math.cos(a) * 44 - 2, Math.sin(a) * 44 - 2, 4, 3); } ctx.restore(); }
function gazoz(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -22, -120, 44, 120, 12); fs(ctx, '#6fbf6a', 4); rr(ctx, -10, -150, 20, 34, 6); fs(ctx, '#6fbf6a', 4); rr(ctx, -12, -158, 24, 10, 3); fs(ctx, '#d33', 3); rr(ctx, -22, -80, 44, 30, 2); fs(ctx, '#f4e6c0', 3); ctx.restore(); }
function sheep(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, dy] of [[-60, -80], [0, -100], [60, -80], [-30, -50], [30, -50]]) { circ(ctx, dx, dy, 55); fs(ctx, '#f2efe6', 5); } ell(ctx, 110, -110, 36, 30); fs(ctx, '#3a3a3a', 5); for (const lx of [-50, -15, 25, 60]) { rr(ctx, lx, -30, 14, 60, 4); fs(ctx, '#3a3a3a', 3); } ctx.restore(); }
function notebook(ctx, x, y, s, rot = 0, torn = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -260, -180, 520, 360, 8); fs(ctx, '#3f6aa8', 6); rr(ctx, -240, -170, 480, 340, 4); fs(ctx, '#fbf8ef', 3); ctx.strokeStyle = 'rgba(120,150,200,0.45)'; ctx.lineWidth = 2; for (let yy = -130; yy < 160; yy += 40) { ctx.beginPath(); ctx.moveTo(-230, yy); ctx.lineTo(230, yy); ctx.stroke(); }
  if (torn) { ctx.fillStyle = '#fbf8ef'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-240, -170); for (let i = 0; i <= 12; i++) ctx.lineTo(-240 + i * 6 * (i % 2 ? 1 : 0.4), -170 + i * 28); ctx.stroke(); } ctx.restore(); }
function sockC(ctx, x, y, s, rot, burn = 0, stiff = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-40, -200); ctx.lineTo(40, -200); ctx.lineTo(40, -40 + stiff * 10); ctx.quadraticCurveTo(60, 20, 140, 30); ctx.quadraticCurveTo(180, 50, 150, 80); ctx.lineTo(-10, 80); ctx.quadraticCurveTo(-40, 70, -40, 20); ctx.closePath(); fs(ctx, '#8b8790', 6);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; for (let yy = -190; yy < -60; yy += 24) { ctx.beginPath(); ctx.moveTo(-36, yy); ctx.lineTo(36, yy); ctx.stroke(); }
  if (burn) { ctx.globalAlpha = burn; ell(ctx, -10, 50, 40, 26); fs(ctx, '#2a1a10', 0); ell(ctx, -10, 50, 26, 16); fs(ctx, '#e7a487', 3, '#1a0e08'); } ctx.restore(); }
function bellPost(ctx, f) { }
function sky2(ctx, a, b) { sky(ctx, a, b); }
function dark(ctx, a) { screen(ctx); ctx.fillStyle = `rgba(0,0,0,${a})`; ctx.fillRect(0, 0, W, H); }
function bigText(ctx, txt, y, size, col = '#fff', a = 1, font = '"DejaVu Sans", sans-serif') { screen(ctx); ctx.save(); ctx.globalAlpha = a; ctx.font = `bold ${size}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.12; ctx.strokeStyle = '#1a1418'; ctx.strokeText(txt, W / 2, y); ctx.fillStyle = col; ctx.fillText(txt, W / 2, y); ctx.restore(); }
const BOYH0 = BOYH; // 1. sezon görünüşü (bere)
const KIDS = [KID1, KID2, KID3, KID4, BULLY2, KEMAL];
function cafeScene(ctx, cx, cy, z, f, opt = {}) {
  cafeteria(ctx, cx, cy, z);
  // back table row
  [[260, KID1], [470, KID3], [1340, KID4], [1560, KID2]].forEach(([x, P], i) => { drawPerson(ctx, x, 1560, 0.6, P, { seed: 40 + i, mouth: opt.mouth || 'flat', blink: 0, lookY: opt.down ? 1 : 0, lookX: opt.lookX || 0 }, f); });
  tableC(ctx, 400, 1380, 520); tableC(ctx, 1450, 1380, 520);
}


const BOY2 = BOYB;
const OGRT = Object.assign({}, GOREVLI, { topCol: '#4a5a6a', hairCol: '#3a3a3a' });
function jug(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, -120); ctx.lineTo(60, -120); ctx.lineTo(80, 60); ctx.quadraticCurveTo(0, 90, -80, 60); ctx.closePath(); fs(ctx, '#9ab0c0', 6); ctx.beginPath(); ctx.moveTo(-60, -120); ctx.lineTo(-90, -140); fs(ctx, null, 8, '#5a6a78'); ctx.beginPath(); ctx.arc(80, -20, 40, -1.4, 1.4); fs(ctx, null, 10, '#5a6a78'); ctx.restore(); }
function mattress(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -320, -60, 640, 120, 30); fs(ctx, '#e8e2d4', 7); ctx.beginPath(); for (let i = 1; i < 6; i++) { ctx.moveTo(-320 + i * 107, -56); ctx.lineTo(-320 + i * 107, 56); } fs(ctx, null, 3, '#bdb6a6'); stain(ctx, 40, 0, 0.9); ctx.restore(); }
function stain(ctx, x, y, s, a = 1) { ctx.save(); ctx.globalAlpha = 0.75 * a; ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); for (let i = 0; i <= 14; i++) { const t = i / 14 * Math.PI * 2, r = 1 + 0.18 * Math.sin(t * 5); ctx.lineTo(Math.cos(t) * 150 * r, Math.sin(t) * 60 * r); } ctx.closePath(); ctx.fillStyle = '#6e6c5c'; ctx.fill(); ctx.restore(); }
function wetBed(ctx, x, y, s, a) { bed(ctx, x, y, s); ell(ctx, x - 230 * s, y - 80 * s, 100 * s, 45 * s); fs(ctx, '#f4f1ea', 6); rr(ctx, x - 140 * s, y - 100 * s, 430 * s, 50 * s, 16 * s); fs(ctx, '#7a7a8a', 5); stain(ctx, x + 60 * s, y - 70 * s, 1.0 * s, a); }

function fallenBully(ctx, f, x = 820, y = 1880, s = 0.95) { ctx.save(); ell(ctx, x - 230 * s, y + 6, 300 * s, 26 * s); fs(ctx, 'rgba(0,0,0,0.18)', 0); ctx.translate(x, y); ctx.rotate(-1.5); drawPerson(ctx, 0, -40 * s, s, BULLY, { seed: 22, mouth: 'o', open: 0.4, brows: 'worry', blink: 0, lookX: 0.3, armL: [-200, -300], armR: [200, -260] }, f); ctx.restore(); }
function goal(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const dx of [-160, 160]) { ell(ctx, dx, 0, 40, 26); fs(ctx, '#8a8a86', 5); } ctx.restore(); }
function yardL(ctx, cx, cy, z, f, skyTop = '#9fb0c2', skyBot = '#dfe6ec') { sky(ctx, skyTop, skyBot); cam(ctx, cx, cy, z, 0, 0.6); ctx.translate(-200, 260); ctx.scale(1.5, 1.5);
  school(ctx, 60, 600, 1000, 380, { windows: [[200, 780], [380, 780], [700, 780], [880, 780]], sign: [540, 650, 640], signSize: 34 });
  ctx.beginPath(); ctx.moveTo(40, 604); ctx.quadraticCurveTo(560, 560, 1080, 604); ctx.lineTo(1080, 630); ctx.quadraticCurveTo(560, 600, 40, 630); ctx.closePath(); fs(ctx, '#ffffff', 5);
  cam(ctx, cx, cy, z, 0); snowGround(ctx, 1720); }
function fieldScene(ctx, cx, cy, z, f, skyBot = '#e5ebf0') { yardL(ctx, cx, cy, z, f, '#9fb2c8', skyBot); }
function hospital(ctx, cx, cy, z) { cam(ctx, cx, cy, z, 0, 0.9); ctx.beginPath(); ctx.rect(-800, -400, 2800, 2200); fs(ctx, '#d8e2dc', 0); ctx.beginPath(); ctx.rect(-800, 1100, 2800, 200); fs(ctx, '#9fc0b4', 6);
  for (const dx of [200, 1300]) { rr(ctx, dx, 560, 260, 740, 6); fs(ctx, '#e8efe9', 6); rr(ctx, dx + 60, 620, 140, 120, 6); fs(ctx, '#bcd3e6', 5); } rr(ctx, 650, 640, 420, 90, 8); fs(ctx, '#c8323a', 5); ctx.fillStyle = '#fff'; ctx.font = 'bold 56px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('ACİL', 860, 705);
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-800, 1300, 2800, 1000); fs(ctx, '#bfc7c2', 6); rr(ctx, 200, 1640, 900, 40, 8); fs(ctx, '#6a7a8a', 5); for (const lx of [260, 1040]) { rr(ctx, lx, 1680, 20, 140, 4); fs(ctx, '#4a5a6a', 3); } }
function bigMud(ctx) { }


const OLDM = Object.assign({}, BABA, { hairCol: '#d4d4d4', mustache: '#d8d8d8', glasses: true, browCol: '#bdbdbd', topCol: '#6a5a4a' });
const MUHTAR = Object.assign({}, GOREVLI, { glasses: false, topCol: '#5a6a4a', hairCol: '#5a5a5a' });
const KASETCI = Object.assign({}, BABA, { topCol: '#a04a3a', mustache: '#2a1a10' });
const FIRINCI = Object.assign({}, BABA, { topCol: '#f2efe6', mustache: '#3a2a20' });
function T(ctx, txt, x, y, size, col = '#fff') { ctx.save(); ctx.fillStyle = col; ctx.font = `bold ${size}px "DejaVu Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y); ctx.restore(); }
function pencils(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -150, -40, 300, 120, 8); fs(ctx, '#2f5a9a', 6); const C = ['#e33', '#f80', '#fd0', '#7c3', '#2a8', '#3bd', '#36c', '#73c', '#c39', '#a52', '#555', '#111'];
  C.forEach((c, i) => { rr(ctx, -138 + i * 23, -120, 18, 110, 3); fs(ctx, c, 3); ctx.beginPath(); ctx.moveTo(-138 + i * 23, -120); ctx.lineTo(-129 + i * 23, -146); ctx.lineTo(-120 + i * 23, -120); ctx.closePath(); fs(ctx, '#f2d6a8', 3); }); T(ctx, '12 RENK', 0, 30, 36); ctx.restore(); }
function cassette(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -80, -50, 160, 100, 8); fs(ctx, col, 5); rr(ctx, -60, -30, 120, 40, 6); fs(ctx, '#f4ead0', 3); for (const dx of [-30, 30]) { circ(ctx, dx, -10, 12); fs(ctx, '#333', 3); } ctx.restore(); }
function note(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 0, 18, 13); fs(ctx, '#3a2a1e', 0); ctx.fillStyle = '#3a2a1e'; ctx.fillRect(14, -70, 6, 70); ctx.fillRect(14, -70, 30, 8); ctx.restore(); }
function shop(ctx, x, name, col, kind, f) { rr(ctx, x, 880, 520, 860, 6); fs(ctx, col, 7); rr(ctx, x + 40, 920, 440, 100, 8); fs(ctx, '#2a2a34', 5); T(ctx, name, x + 260, 972, 56);
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.rect(x + 30 + i * 77, 1040, 77, 50); fs(ctx, i % 2 ? '#f4efe6' : (kind === 'ptt' ? '#e8c22a' : '#c8423a'), 4); }
  rr(ctx, x + 40, 1110, 280, 400, 6); fs(ctx, '#bcd3e6', 6); rr(ctx, x + 350, 1200, 130, 540, 6); fs(ctx, '#7a5030', 6); circ(ctx, x + 455, 1480, 8); fs(ctx, '#e8c22a', 2);
  if (kind === 'kirtasiye') { pencils(ctx, x + 180, 1400, 0.75); notebook(ctx, x + 120, 1230, 0.25, 0.1); }
  if (kind === 'oyuncak') { ball(ctx, x + 180, 1300, 70, 0); ctx.beginPath(); ctx.moveTo(x + 180, 1230); ctx.lineTo(x + 180, 1130); fs(ctx, null, 3); rr(ctx, x + 210, 1180, 90, 50, 4); fs(ctx, '#fff8d0', 3); T(ctx, '₺', x + 255, 1206, 30, '#c33'); }
  if (kind === 'kaset') { cassette(ctx, x + 120, 1250, 0.7, '#c8423a'); cassette(ctx, x + 240, 1250, 0.7, '#2f5a9a'); cassette(ctx, x + 120, 1380, 0.7, '#e8a83a'); cassette(ctx, x + 240, 1380, 0.7, '#3a8a5a'); }
  if (kind === 'firin') { for (let i = 0; i < 6; i++) simit(ctx, x + 100 + (i % 3) * 80, 1260 + Math.floor(i / 3) * 110, 0.55); }
  if (kind === 'ptt') { T(ctx, 'POSTA', x + 180, 1300, 40, '#2a2a34'); } }
function payphone(ctx, x, y, s, hung = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -90, -260, 180, 300, 14); fs(ctx, '#e0812a', 6); rr(ctx, -70, -240, 140, 40, 6); fs(ctx, '#2a2a34', 3); T(ctx, 'PTT', 0, -219, 26, '#e8c22a');
  circ(ctx, 0, -110, 50); fs(ctx, '#f4efe6', 5); for (let i = 0; i < 10; i++) { const a = i * 0.55 - 2.2; circ(ctx, Math.cos(a) * 32, -110 + Math.sin(a) * 32, 7); fs(ctx, '#333', 2); }
  rr(ctx, 40, -40, 30, 8, 3); fs(ctx, '#333', 2); if (hung) { rr(ctx, -120, -200, 34, 170, 14); fs(ctx, '#2a2a34', 5); } ctx.restore(); }
function handset(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -20, -110, 40, 220, 16); fs(ctx, '#2a2a34', 5); ell(ctx, 0, -110, 34, 22); fs(ctx, '#2a2a34', 4); ell(ctx, 0, 110, 34, 22); fs(ctx, '#2a2a34', 4); ctx.restore(); }
function jetonP(ctx, x, y, r) { ctx.save(); circ(ctx, x, y, r); fs(ctx, '#d9a63a', 6); circ(ctx, x, y, r * 0.75); fs(ctx, null, 3, '#a07020'); rr(ctx, x - r * 0.5, y - r * 0.1, r, r * 0.2, 3); fs(ctx, '#8a5a14', 0); ctx.restore(); }
function clipper(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -90, -18, 180, 36, 14); fs(ctx, '#9aa0a8', 5); rr(ctx, -70, -46, 150, 22, 10); fs(ctx, '#b8bcc4', 4); circ(ctx, 60, 0, 10); fs(ctx, '#6a7078', 2); ctx.restore(); }
function town(ctx, cx, cy, z, f, skyTop = '#9fc0de', skyBot = '#eef0e8') { sky(ctx, skyTop, skyBot); cam(ctx, cx, cy, z, 0, 0.5); for (let i = 0; i < 8; i++) { rr(ctx, -600 + i * 520, 620 - (i % 3) * 60, 420, 600, 6); fs(ctx, ['#c9b89a', '#b8a98c', '#d2c3a6'][i % 3], 5); } 
  cam(ctx, cx, cy, z, 0); shop(ctx, -520, 'MANAV', '#d6c7a8', '', f); shop(ctx, 0, 'KIRTASİYE', '#e2d3b2', 'kirtasiye', f); shop(ctx, 560, 'OYUNCAK', '#cfdac0', 'oyuncak', f); shop(ctx, 1120, 'KASET', '#e0c8c0', 'kaset', f); shop(ctx, 1680, 'FIRIN', '#e8dcc0', 'firin', f); shop(ctx, 2240, 'PTT', '#f0e6b8', 'ptt', f);
  ctx.beginPath(); ctx.rect(-1200, 1740, 4600, 900); fs(ctx, '#9a948a', 6); ctx.save(); ctx.globalAlpha = 0.25; for (let i = 0; i < 40; i++) { rr(ctx, -1200 + i * 120, 1800 + (i % 3) * 60, 90, 30, 6); fs(ctx, '#6a645a', 0); } ctx.restore(); }
function clockTower(ctx, x, y, s, hh, mm) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -120, -700, 240, 700, 6); fs(ctx, '#cdbb98', 7); ctx.beginPath(); ctx.moveTo(-150, -700); ctx.lineTo(0, -860); ctx.lineTo(150, -700); ctx.closePath(); fs(ctx, '#a0503a', 6);
  circ(ctx, 0, -540, 95); fs(ctx, '#f8f2e0', 6); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; rr(ctx, Math.sin(a) * 78 - 4, -540 - Math.cos(a) * 78 - 4, 8, 8, 2); fs(ctx, '#333', 0); }
  const ah = ((hh % 12) + mm / 60) / 12 * Math.PI * 2, am = mm / 60 * Math.PI * 2; ctx.lineCap = 'round'; ctx.strokeStyle = '#222'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -540); ctx.lineTo(Math.sin(ah) * 48, -540 - Math.cos(ah) * 48); ctx.stroke(); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, -540); ctx.lineTo(Math.sin(am) * 76, -540 - Math.cos(am) * 76); ctx.stroke(); ctx.restore(); }
function gate(ctx, cx, cy, z, f, open = 0) { yardL(ctx, cx, cy, z, f, '#a9c4dc', '#eef2f4'); cam(ctx, cx, cy, z, 0);
  for (const px of [180, 1740]) { rr(ctx, px - 40, 1100, 80, 760, 6); fs(ctx, '#8a8a86', 6); }
  for (const side of [-1, 1]) { const w = 780 * (1 - open * 0.85), x0 = side < 0 ? 220 : 1700 - w; ctx.save(); ctx.strokeStyle = '#2a2a30'; ctx.lineWidth = 14; ctx.strokeRect(x0, 1220, w, 560); for (let i = 1; i < 10; i++) { const bx = x0 + w * i / 10; ctx.beginPath(); ctx.moveTo(bx, 1220); ctx.lineTo(bx, 1780); ctx.lineWidth = 9; ctx.stroke(); } ctx.restore(); } }
function stall(ctx, cx, cy, z, f) { town(ctx, cx + 600, cy, z, f); cam(ctx, cx, cy, z, 0); rr(ctx, 420, 1560, 1100, 70, 8); fs(ctx, '#8a6440', 6); rr(ctx, 440, 1630, 1060, 260, 6); fs(ctx, '#6a4a2e', 6);
  for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.rect(400 + i * 142, 1180, 142, 70); fs(ctx, i % 2 ? '#f4efe6' : '#2f6a9a', 4); } for (const px of [420, 1500]) { rr(ctx, px - 12, 1180, 24, 400, 6); fs(ctx, '#5a3e24', 4); }
  clipper(ctx, 760, 1545, 0.5, 0.1); for (let i = 0; i < 4; i++) { rr(ctx, 900 + i * 70, 1500, 40, 60, 6); fs(ctx, ['#c84', '#48c', '#c48', '#8c4'][i], 4); } spoon(ctx, 1250, 1545, 0.8); }
function phoneWall(ctx, cx, cy, z, f) { town(ctx, cx, cy, z, f); cam(ctx, cx, cy, z, 0); payphone(ctx, 2140, 1500, 1.1, true); }
function simitHalf(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 60, Math.PI * 0.05, Math.PI * 0.95); ctx.arc(0, 0, 28, Math.PI * 0.95, Math.PI * 0.05, true); ctx.closePath(); fs(ctx, '#b86a2a', 6); for (let i = 0; i < 10; i++) { circ(ctx, Math.cos(0.3 + i * 0.25) * 44, Math.sin(0.3 + i * 0.25) * 44, 3); fs(ctx, '#f4e6c0', 0); } ctx.restore(); }
function thinkBubble(ctx, k, x, y, draw) { screen(ctx); bubble(ctx, x, y, 320, 220, ramp(k, 6, 16, back), [-80, 140], draw); }
function walkRoad(ctx, cx, cy, z, f, skyTop = '#a9c4dc', skyBot = '#f2ecdc') { sky(ctx, skyTop, skyBot); cam(ctx, cx, cy, z, 0, 0.4);
  for (let i = 0; i < 7; i++) { ell(ctx, -800 + i * 700, 1500, 560, 260); fs(ctx, ['#a8b88a', '#98aa7c', '#b4c294'][i % 3], 5); }
  for (let i = 0; i < 6; i++) { rr(ctx, 2600 + i * 120, 1180 - (i % 3) * 70, 100, 280 + (i % 3) * 70, 4); fs(ctx, '#b8ab94', 4); }
  cam(ctx, cx, cy, z, 0, 0.75); for (let i = 0; i < 14; i++) { const x = -900 + i * 330; rr(ctx, x - 8, 1420, 16, 300, 4); fs(ctx, '#6a4a2e', 3); ell(ctx, x, 1360, 50, 150); fs(ctx, '#7a9a5a', 5); }
  cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-1500, 1700, 5000, 900); fs(ctx, '#c9b089', 6); ctx.beginPath(); ctx.rect(-1500, 1690, 5000, 30); fs(ctx, '#9aaa7a', 0);
  ctx.save(); ctx.globalAlpha = 0.3; for (let i = 0; i < 60; i++) { ell(ctx, -1400 + (i * 397) % 4800, 1780 + (i * 131) % 400, 14, 6); fs(ctx, '#8a7050', 0); } ctx.restore(); }

const OWNER = Object.assign({}, BABA, { topCol: '#4a4038', mustache: '#1a1210', hairCol: '#2a2420' });
const SCR = ['#2ad1ff', '#ff3b6b', '#7bff4a', '#ffd23a', '#b04aff'];
function TX(ctx, t, x, y, sz, col) { ctx.save(); ctx.font = `bold ${sz}px "DejaVu Sans", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(t, x, y); ctx.restore(); }
function screenArt(ctx, x, y, w, h, kind, f) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = '#0a0e24'; ctx.fillRect(x, y, w, h);
  if (kind === 0) { ctx.fillStyle = '#3a2a5a'; ctx.fillRect(x, y + h * 0.75, w, h * 0.25); const ph = Math.sin(f * 0.3); rr(ctx, x + w * 0.3 + ph * 12, y + h * 0.35, w * 0.12, h * 0.4, 4); fs(ctx, '#ff3b3b', 0); rr(ctx, x + w * 0.58 - ph * 12, y + h * 0.35, w * 0.12, h * 0.4, 4); fs(ctx, '#3bb0ff', 0); rr(ctx, x + 8, y + 8, w * 0.38, 10, 3); fs(ctx, '#ffd23a', 0); rr(ctx, x + w * 0.58, y + 8, w * 0.38 - 8, 10, 3); fs(ctx, '#ffd23a', 0); }
  else if (kind === 1) { ctx.fillStyle = '#2a8a3a'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#555'; ctx.fillRect(x + w * 0.25, y, w * 0.5, h); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#fff'; ctx.fillRect(x + w * 0.49, y + ((i * h / 4 + f * 9) % h), 6, h / 10); } rr(ctx, x + w * 0.42 + Math.sin(f * 0.15) * w * 0.12, y + h * 0.7, w * 0.16, h * 0.2, 4); fs(ctx, '#ff3b3b', 0); }
  else { for (let i = 0; i < 18; i++) { ctx.fillStyle = '#fff'; ctx.fillRect(x + (i * 53) % w, y + ((i * 37 + f * 4) % h), 3, 3); } ctx.beginPath(); const sx = x + w / 2 + Math.sin(f * 0.1) * w * 0.25; ctx.moveTo(sx, y + h * 0.7); ctx.lineTo(sx - 16, y + h * 0.85); ctx.lineTo(sx + 16, y + h * 0.85); ctx.closePath(); fs(ctx, '#7bff4a', 0); for (let i = 0; i < 4; i++) { rr(ctx, x + w * 0.15 + i * w * 0.2, y + h * 0.2 + Math.sin(f * 0.1 + i) * 8, 22, 14, 3); fs(ctx, '#ff3bd0', 0); } }
  ctx.restore(); }
function cabinet(ctx, x, y, s, kind, f, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -120, -620, 240, 620, 10); fs(ctx, col, 7); rr(ctx, -110, -600, 220, 70, 6); fs(ctx, SCR[(kind + 2) % 5], 4);
  rr(ctx, -95, -510, 190, 160, 6); fs(ctx, '#111', 5); screenArt(ctx, -85, -500, 170, 140, kind, f); rr(ctx, -120, -330, 240, 70, 6); fs(ctx, '#2a2a34', 5); circ(ctx, -60, -300, 14); fs(ctx, '#e33', 3); rr(ctx, -66, -340, 12, 40, 4); fs(ctx, '#222', 2); circ(ctx, 30, -300, 12); fs(ctx, '#3c3', 3); circ(ctx, 70, -300, 12); fs(ctx, '#33f', 3);
  rr(ctx, -30, -200, 60, 40, 4); fs(ctx, '#d9a63a', 4); rr(ctx, -4, -190, 8, 20, 2); fs(ctx, '#222', 0); ctx.restore(); }
function interiorShort(ctx, cx, cy, z, f) { plain(ctx, '#0d0a18', 1); cam(ctx, cx, cy, z, 0); ctx.beginPath(); ctx.rect(-600, 1900, 2400, 600); fs(ctx, '#1a1426', 0);
  const kinds = [0, 1, 2, 0, 1]; [-200, 160, 520, 880, 1240].forEach((x, i) => { cabinet(ctx, x, 1940, 1.0, kinds[i], f + i * 13, ['#7a1a2a', '#1a3a7a', '#2a6a2a', '#6a2a7a', '#7a5a1a'][i]); const g = ctx.createRadialGradient(x, 1500, 10, x, 1500, 380); g.addColorStop(0, SCR[i] + '55'); g.addColorStop(1, SCR[i] + '00'); ctx.fillStyle = g; ctx.fillRect(x - 380, 1120, 760, 760); }); }
function facadeV(ctx, cx, cy, z, f, inside = true) { sky(ctx, '#1e2440', '#4a4a6a'); cam(ctx, cx, cy, z, 0); rr(ctx, -500, 560, 2100, 1600, 4); fs(ctx, '#6a5a50', 7); ctx.save(); ctx.globalAlpha = 0.15; for (let i = 0; i < 14; i++) { rr(ctx, -500, 600 + i * 110, 2100, 6, 2); fs(ctx, '#2a2018', 0); } ctx.restore();
  rr(ctx, 60, 700, 980, 210, 14); fs(ctx, '#1a1426', 7); const on = i => !(i === 3 && Math.floor(f / 7) % 3 === 0); const word = 'ATARİ SALONU'; ctx.save(); ctx.font = 'bold 120px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = '#ff3b6b'; ctx.shadowBlur = 30; ctx.fillStyle = on(3) ? '#ff5a86' : '#5a2a3a'; ctx.fillText(word, 550, 806); ctx.restore();
  for (let i = 0; i < 12; i++) { circ(ctx, 100 + i * 82, 690, 12); fs(ctx, (Math.floor(f / 5) + i) % 2 ? '#ffd23a' : '#7a6a2a', 2); circ(ctx, 100 + i * 82, 922, 12); fs(ctx, (Math.floor(f / 5) + i + 1) % 2 ? '#ffd23a' : '#7a6a2a', 2); }
  rr(ctx, 40, 1000, 860, 900, 8); fs(ctx, '#2a2a34', 8); ctx.save(); ctx.beginPath(); ctx.rect(56, 1016, 828, 868); ctx.clip(); ctx.fillStyle = '#0d0a18'; ctx.fillRect(56, 1016, 828, 868);
  if (inside) { [180, 470, 760].forEach((x, i) => { cabinet(ctx, x, 1900, 0.75, i, f + i * 11, ['#7a1a2a', '#1a3a7a', '#2a6a2a'][i]); const g = ctx.createRadialGradient(x, 1560, 10, x, 1560, 260); g.addColorStop(0, SCR[i] + '66'); g.addColorStop(1, SCR[i] + '00'); ctx.fillStyle = g; ctx.fillRect(x - 260, 1300, 520, 520); }); }
  ctx.fillStyle = 'rgba(200,220,255,0.10)'; ctx.fillRect(56, 1016, 828, 868); ctx.restore();
  rr(ctx, 940, 1100, 300, 800, 6); fs(ctx, '#4a2e1e', 7); ctx.beginPath(); ctx.rect(-600, 1900, 2400, 600); fs(ctx, '#3a3a42', 6); ctx.beginPath(); ctx.rect(-600, 1900, 2400, 26); fs(ctx, '#55555f', 0); }

function plain(ctx, col) { screen(ctx); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); }
function darkRoom(ctx, a) { screen(ctx); ctx.fillStyle = `rgba(6,6,16,${a})`; ctx.fillRect(0, 0, W, H); }
const HALUK = Object.assign({}, KID2, { topCol: '#2f5fc0' });
function SG(ctx, c, x, y, r, a) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 5, x, y, r); g.addColorStop(0, c + Math.round(a * 255).toString(16).padStart(2, '0')); g.addColorStop(1, c + '00'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
function haze(ctx, f, a = 0.12) { screen(ctx); ctx.save(); for (let i = 0; i < 7; i++) { const x = ((i * 397 + f * (0.6 + i * 0.1)) % (W + 600)) - 300, y = 150 + (i * 131) % 600; ctx.globalAlpha = a; ell(ctx, x, y, 420, 120); fs(ctx, '#c8c0d8', 0); } ctx.restore(); }
function arcade(ctx, cx, cy, z, f) { plain(ctx, '#0d0a18', 1); cam(ctx, cx, cy, z, 0);
  ctx.beginPath(); ctx.rect(-1500, 700, 5000, 1200); fs(ctx, '#1c1626', 0); ctx.beginPath(); ctx.rect(-1500, 1900, 5000, 900); fs(ctx, '#15111e', 0);
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.globalAlpha = 0.12; rr(ctx, -1400 + i * 420, 1910, 200, 900, 0); fs(ctx, '#2a2238', 0); ctx.restore(); }
  rr(ctx, -1400, 820, 4600, 14, 6); fs(ctx, '#ff3b6b', 0); SG(ctx, '#ff3b6b', 900, 828, 900, 0.18);
  const xs = [-900, -560, -220, 120, 460, 800, 1140, 1480, 1820, 2160, 2500];
  xs.forEach((x, i) => { cabinet(ctx, x, 1940, 1.05, i % 3, f + i * 13, ['#7a1a2a', '#1a3a7a', '#2a6a2a', '#6a2a7a', '#7a5a1a'][i % 5]); SG(ctx, SCR[i % 5], x, 1440, 420, 0.28); }); }
function counter(ctx, cx, cy, z, f, owner = true, o = {}) { arcade(ctx, cx, cy, z, f); cam(ctx, cx, cy, z, 0);
  if (owner) drawPerson(ctx, 2600, 1960, 1.0, OWNER, Object.assign({ seed: 90, mouth: 'flat', brows: 'angry', blink: blinkAt(f, 90), lookX: -0.5 }, o), f);
  rr(ctx, 2200, 1720, 900, 70, 8); fs(ctx, '#6a4a2e', 7); rr(ctx, 2220, 1790, 860, 300, 6); fs(ctx, '#4a3220', 7);
  rr(ctx, 2260, 1620, 200, 100, 10); fs(ctx, '#9aa0a8', 6); rr(ctx, 2260, 1600, 200, 30, 8); fs(ctx, '#7a8088', 5); for (let i = 0; i < 3; i++) { const t = ((f * 0.8 + i * 30) % 90) / 90; ctx.save(); ctx.globalAlpha = 0.35 * Math.sin(t * Math.PI); ell(ctx, 2360 + Math.sin(t * 5 + i) * 30, 1580 - t * 220, 30 + t * 30, 20); fs(ctx, '#ffffff', 0); ctx.restore(); }
  for (let i = 0; i < 4; i++) { rr(ctx, 2800 + i * 60, 1600, 40, 120, 10); fs(ctx, ['#e8a020', '#c83a2a', '#e8a020', '#3a8a3a'][i], 5); }
  rr(ctx, 2500, 1680, 140, 40, 6); fs(ctx, '#d9a63a', 4); }
function toast(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -70, -40, 140, 80, 14); fs(ctx, '#d89a52', 6); rr(ctx, -60, -30, 120, 60, 10); fs(ctx, '#f0c070', 0); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(-60, i * 14); ctx.lineTo(60, i * 14 + 6); ctx.lineWidth = 5; ctx.strokeStyle = '#a8642a'; ctx.stroke(); } rr(ctx, -66, -8, 132, 12, 4); fs(ctx, '#ffe9a0', 0); ctx.restore(); }
function screenBig(ctx, kind, f, over = null, z = 1) { cam(ctx, 960, 540, z, 0); ctx.fillStyle = '#1a1426'; ctx.fillRect(-500, -500, 3000, 2000); rr(ctx, 260, 90, 1400, 900, 30); fs(ctx, '#111', 10); screenArt(ctx, 300, 130, 1320, 820, kind, f);
  ctx.save(); ctx.globalAlpha = 0.08; for (let y = 130; y < 950; y += 6) { ctx.fillStyle = '#000'; ctx.fillRect(300, y, 1320, 3); } ctx.restore();
  if (over) { ctx.save(); ctx.font = 'bold 140px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ff3b3b'; ctx.fillText(over, 960, 540); ctx.restore(); } }
function facadeL(ctx, cx, cy, z, f, paper = 0, door = 0) { facadeV(ctx, cx, cy, z, f, true); cam(ctx, cx, cy, z, 0);
  if (door > 0) { ctx.save(); ctx.globalAlpha = door; rr(ctx, 940, 1100, 300, 800, 6); fs(ctx, '#0d0a18', 0); SG(ctx, '#ff6a92', 1090, 1500, 500, 0.25 * door); ctx.restore(); }
  if (paper > 0) { const h = 868 * paper; rr(ctx, 56, 1016, 828, h, 0); fs(ctx, '#d8d0bc', 0); ctx.save(); ctx.beginPath(); ctx.rect(56, 1016, 828, h); ctx.clip(); for (let y = 1060; y < 1880; y += 34) { ctx.fillStyle = 'rgba(60,60,60,0.35)'; ctx.fillRect(90, y, 360, 10); ctx.fillRect(490, y, 360, 10); } ctx.fillStyle = 'rgba(40,40,40,0.6)'; ctx.fillRect(90, 1040, 760, 50); ctx.restore(); for (const [x, y] of [[70, 1030], [850, 1030]]) { rr(ctx, x - 20, y - 10, 60, 24, 4); fs(ctx, 'rgba(240,230,200,0.8)', 0); } } }
function inBlur(ctx, fn, px = 8) { blurLayer(ctx, fn, px); }
function hp(ctx, a, b) { screen(ctx); rr(ctx, 360, 160, 520, 40, 8); fs(ctx, '#3a0a0a', 4); rr(ctx, 360, 160, 520 * a, 40, 8); fs(ctx, '#ffd23a', 0); rr(ctx, 1040, 160, 520, 40, 8); fs(ctx, '#3a0a0a', 4); rr(ctx, 1040 + 520 * (1 - b), 160, 520 * b, 40, 8); fs(ctx, '#ffd23a', 0); }
function pocketsOut(ctx, f, k = 0) { cam(ctx, 960, 540, 1.0 + k * 0.0007, 0); ctx.fillStyle = '#3a3c48'; ctx.fillRect(-500, -500, 3000, 2000); for (const x of [620, 1300]) { ctx.beginPath(); ctx.moveTo(x - 110, 420); ctx.quadraticCurveTo(x - 120, 640 + Math.sin(f * 0.1 + x) * 8, x, 680); ctx.quadraticCurveTo(x + 120, 640, x + 110, 420); ctx.closePath(); fs(ctx, '#e8e2d4', 6); ell(ctx, x - 20, 560, 18, 10); fs(ctx, 'rgba(120,110,100,0.4)', 0); } }
function koliBox(ctx, f, k) { cam(ctx, 960, 540, 1.0 + k * 0.0006, 0); ctx.fillStyle = '#6a5a6a'; ctx.fillRect(-500, -500, 3000, 2000); rr(ctx, 520, 380, 880, 520, 10); fs(ctx, '#b88a52', 7); rr(ctx, 520, 300, 880, 100, 6); fs(ctx, '#a07a48', 6);
  const t = ramp(k, 10, 60, sm); for (let i = 0; i < 4; i++) { rr(ctx, 580 + i * 150, lerp(560, 330, t) - (i % 2) * 20, 120, 60, 8); fs(ctx, ['#5a2a1a', '#c83a3a', '#3a5aa8', '#5a2a1a'][i], 5); } sockFlat(ctx, 1240, lerp(620, 380, t), 1.0, 0.2, '#d8d8e0', false); banknote(ctx, 1120, lerp(600, 300, ramp(k, 40, 80, sm)), 0.9, -0.2); banknote(ctx, 1180, lerp(610, 320, ramp(k, 46, 86, sm)), 0.9, 0.15); }
function collar(ctx, x, y, s) { screen(ctx); }
const KIDS4 = [[KID1, 61], [KID3, 63], [KID4, 64], [KID2, 62]];

// ================= 1980'de Yatılı Olmak — Bölüm 1: Bir Gün =================
const BEL = Object.assign({}, GOREVLI, { topCol: '#4a4a52', hairCol: '#2a2a2a' });
const ASCI = Object.assign({}, BABA, { topCol: '#f2efe6', mustache: '#2a1a10', hairCol: '#3a3a3a' });
function wp(ctx, x, y) { const m = ctx.getTransform(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; }
function lampDark(ctx, pts, dark = 0.82) { // pts in screen coords: [[x,y,r],...]
  screen(ctx); const c = document.createElement('canvas'); c.width = W / 4; c.height = H / 4; const g = c.getContext('2d');
  g.fillStyle = `rgba(6,5,12,${dark})`; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-out';
  for (const [x, y, r] of pts) { const q = g.createRadialGradient(x / 4, y / 4, 2, x / 4, y / 4, r / 4); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(0.55, 'rgba(0,0,0,0.6)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, c.width, c.height); }
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(c, 0, 0, W, H); ctx.restore();
  for (const [x, y, r] of pts) SG(ctx, '#ffb24a', x, y, r * 0.8, 0.28);
}
function gasLamp(ctx, x, y, s, f, lit = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(ctx, 0, 0, 70, 18); fs(ctx, '#8a6a3a', 5); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(-75, -70, -30, -95); ctx.lineTo(30, -95); ctx.quadraticCurveTo(75, -70, 60, 0); ctx.closePath(); fs(ctx, '#b88a3a', 6);
  rr(ctx, -36, -120, 72, 26, 6); fs(ctx, '#9a7a3a', 5); rr(ctx, 36, -112, 26, 10, 3); fs(ctx, '#7a5a2a', 3);
  ctx.beginPath(); ctx.moveTo(-28, -120); ctx.quadraticCurveTo(-58, -170, -26, -230); ctx.lineTo(-18, -300); ctx.lineTo(18, -300); ctx.lineTo(26, -230); ctx.quadraticCurveTo(58, -170, 28, -120); ctx.closePath(); ctx.fillStyle = 'rgba(230,240,245,0.35)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(60,50,40,0.8)'; ctx.stroke();
  if (lit) { const fl = 1 + Math.sin(f * 0.7) * 0.05 + Math.sin(f * 1.9) * 0.03; ctx.beginPath(); ctx.moveTo(-12, -128); ctx.quadraticCurveTo(-16, -160 * fl, 0, -195 * fl); ctx.quadraticCurveTo(16, -160 * fl, 12, -128); ctx.closePath(); ctx.fillStyle = '#ffd27a'; ctx.fill(); ell(ctx, 0, -146, 6, 12); ctx.fillStyle = '#fff6d8'; ctx.fill(); }
  ctx.restore(); }
function tvSet(ctx, x, y, s, f, mode, k = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -330, -260, 660, 500, 30); fs(ctx, '#6a4a2e', 8); rr(ctx, -290, -220, 450, 380, 60); fs(ctx, '#151515', 6);
  ctx.save(); ctx.beginPath(); rr(ctx, -270, -200, 410, 340, 54); ctx.clip();
  if (mode === 'show') { ctx.fillStyle = '#7a7a7a'; ctx.fillRect(-280, -210, 430, 360); for (let i = 0; i < 6; i++) { ctx.fillStyle = `rgba(${150 + i * 15},${150 + i * 15},${150 + i * 15},0.8)`; circ(ctx, -160 + i * 60, 40 + Math.sin(f * 0.2 + i) * 30, 30); ctx.fill(); } rr(ctx, -270, 60, 410, 80, 0); fs(ctx, '#5a5a5a', 0); }
  else if (mode === 'dot') { ctx.fillStyle = '#0c0c0c'; ctx.fillRect(-280, -210, 430, 360); const r = Math.max(0, 40 * (1 - k)); if (r > 0) { SG(ctx, '#ffffff', -65, -30, r * 3, 0.5); circ(ctx, -65, -30, r * 0.5); ctx.fillStyle = '#fff'; ctx.fill(); } }
  else if (mode === 'static') { for (let i = 0; i < 260; i++) { const v = Math.floor(((i * 7919 + f * 104729) % 255)); ctx.fillStyle = `rgb(${v},${v},${v})`; ctx.fillRect(-280 + (i * 37 + f * 13) % 430, -210 + ((i * 53 + f * 29) % 360), 26, 14); } }
  else if (mode === 'flag') { ctx.fillStyle = '#5a5a5a'; ctx.fillRect(-280, -210, 430, 360); ctx.beginPath(); for (let i = 0; i <= 20; i++) { const xx = -220 + i * 15; ctx.lineTo(xx, -120 + Math.sin(f * 0.15 + i * 0.5) * 14 * i / 20); } for (let i = 20; i >= 0; i--) { const xx = -220 + i * 15; ctx.lineTo(xx, 60 + Math.sin(f * 0.15 + i * 0.5) * 14 * i / 20); } ctx.closePath(); ctx.fillStyle = '#d8d8d8'; ctx.fill();
    ctx.fillStyle = '#5a5a5a'; circ(ctx, -130, -30 + Math.sin(f * 0.15 + 6 * 0.5) * 4, 46); ctx.fill(); ctx.fillStyle = '#d8d8d8'; circ(ctx, -112, -30 + Math.sin(f * 0.15 + 6 * 0.5) * 4, 38); ctx.fill(); ctx.fillStyle = '#5a5a5a'; ctx.beginPath(); const sx = -55, sy = -30 + Math.sin(f * 0.15 + 11 * 0.5) * 6; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 9 : 22; ctx.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } ctx.fill(); rr(ctx, -226, -130, 8, 200, 2); fs(ctx, '#3a3a3a', 0); }
  else { ctx.fillStyle = '#0c0c0c'; ctx.fillRect(-280, -210, 430, 360); }
  ctx.restore(); ctx.save(); ctx.globalAlpha = 0.12; ell(ctx, -120, -120, 120, 50, -0.4); fs(ctx, '#fff', 0); ctx.restore();
  for (let i = 0; i < 2; i++) { circ(ctx, 245, -140 + i * 90, 30); fs(ctx, '#d8c8a8', 5); } for (let i = 0; i < 5; i++) { rr(ctx, 205, 40 + i * 22, 80, 8, 3); fs(ctx, '#3a2a1a', 0); }
  rr(ctx, -280, 240, 40, 80, 6); fs(ctx, '#4a3420', 5); rr(ctx, 240, 240, 40, 80, 6); fs(ctx, '#4a3420', 5); ctx.restore(); }
function tvRoomBG(ctx, cx, cy, z) { cam(ctx, cx, cy, z, 0); ctx.fillStyle = '#4a4440'; ctx.fillRect(-1200, -200, 3600, 2600); ctx.fillStyle = '#5a524a'; ctx.fillRect(-1200, 1300, 3600, 1200); for (let i = 0; i < 12; i++) { rr(ctx, -1100 + i * 300, 1300, 6, 1200, 0); fs(ctx, 'rgba(0,0,0,0.15)', 0); } }
function audience(ctx, f, look = -0.5, opt = {}) { const rows = [[1850, 0.7, [KID1, KID3, BOYB, KEMAL, KID4, HALUK]], [2050, 0.82, [KID2, KID4, KID1, KID3, KID2]]]; rows.forEach(([y, s, ps], r) => ps.forEach((P, i) => { const x = 240 + i * (r ? 300 : 260) + (r ? 140 : 0); drawPerson(ctx, x, y, s, P, Object.assign({ seed: 61 + i + r * 7, mouth: 'o', open: 0.25, blink: blinkAt(f, i + r * 9), lookY: -0.3, lookX: look * (x < 900 ? -1 : 1) * 0.6 }, opt), f); })); }
function frostWin(ctx, f, frost = 1, snow = 1, night = 0) { cam(ctx, 960, 540, 1, 0); ctx.fillStyle = night ? '#1a1a2a' : '#7a7468'; ctx.fillRect(-100, -100, 2200, 1300); rr(ctx, 460, 90, 1000, 900, 10); fs(ctx, night ? '#1e2a44' : '#9fb0c6', 0); screen(ctx);
  ctx.save(); ctx.beginPath(); ctx.rect(460, 90, 1000, 900); ctx.clip(); if (snow) snowfall(ctx, f, 90, 0.6, 0.85);
  if (frost) { const g = ctx.createRadialGradient(960, 540, 200, 960, 540, 700); g.addColorStop(0, 'rgba(235,242,250,0)'); g.addColorStop(1, `rgba(235,242,250,${0.85 * frost})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = `rgba(255,255,255,${0.5 * frost})`; ctx.lineWidth = 3; for (let i = 0; i < 26; i++) { const a = i * 2.4, x = 460 + (i * 173) % 1000, y = i % 2 ? 90 : 990; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 160, y + (i % 2 ? 1 : -1) * (120 + i % 5 * 30)); ctx.stroke(); } }
  ctx.restore(); ctx.lineWidth = 34; ctx.strokeStyle = '#d8d0c0'; ctx.strokeRect(460, 90, 1000, 900); ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(960, 90); ctx.lineTo(960, 990); ctx.moveTo(460, 540); ctx.lineTo(1460, 540); ctx.stroke(); }
function teaGlass(ctx, x, y, s, f, steam = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 6, 70, 16); fs(ctx, '#e8e2d4', 4);
  ctx.beginPath(); ctx.moveTo(-34, -150); ctx.quadraticCurveTo(-20, -80, -26, -40); ctx.quadraticCurveTo(-34, -6, -26, 0); ctx.lineTo(26, 0); ctx.quadraticCurveTo(34, -6, 26, -40); ctx.quadraticCurveTo(20, -80, 34, -150); ctx.closePath(); ctx.fillStyle = 'rgba(214,150,70,0.75)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(70,50,30,0.8)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-24, -140, 8, 120); if (steam) { ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 6; for (let i = 0; i < 2; i++) { ctx.beginPath(); for (let j = 0; j < 10; j++) ctx.lineTo(-10 + i * 20 + Math.sin(f * 0.08 + j * 0.8 + i) * 10, -170 - j * 14); ctx.stroke(); } } ctx.restore(); }
function eraser(ctx, x, y, s, rot = 0, half = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const w = half ? 70 : 140; rr(ctx, -w / 2, -30, w, 60, 8); fs(ctx, '#f0d8d0', 5); rr(ctx, -w / 2, -30, w * 0.45, 60, 8); fs(ctx, '#5a7ac8', 0); ctx.restore(); }
function paste(ctx, x, y, s, cut = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (!cut) { ctx.beginPath(); ctx.moveTo(-200, -40); ctx.lineTo(160, -40); ctx.lineTo(200, -20); ctx.lineTo(200, 20); ctx.lineTo(160, 40); ctx.lineTo(-200, 40); ctx.lineTo(-210, 0); ctx.closePath(); fs(ctx, '#e8e8f0', 5); ctx.beginPath(); ctx.moveTo(-200, -40); ctx.lineTo(-120, -10); ctx.lineTo(-200, 10); ctx.lineTo(-120, 30); ctx.lineTo(-200, 40); fs(ctx, null, 3, '#9a9aa8'); rr(ctx, 200, -16, 40, 32, 6); fs(ctx, '#d33', 4); rr(ctx, -60, -26, 160, 52, 6); fs(ctx, '#3a6ac8', 0); }
  else { for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 120, 0); ctx.rotate(sd * 0.15); rr(ctx, -100, -40, 200, 80, 6); fs(ctx, '#e8e8f0', 5); ell(ctx, sd * -100, 0, 18, 38); fs(ctx, '#f4f4f8', 3); ctx.restore(); } } ctx.restore(); }
function ladle(ctx, x, y, s, rot, fill = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -10, -360, 20, 320, 8); fs(ctx, '#9aa0a8', 4); ctx.beginPath(); ctx.arc(0, -20, 70, 0, Math.PI); fs(ctx, '#b8bcc4', 5); if (fill) { ell(ctx, 0, -18, 66, 14); fs(ctx, '#a0522a', 0); for (let i = 0; i < 6; i++) { ell(ctx, -40 + i * 16, -20 + (i % 2) * 4, 9, 6); fs(ctx, '#f2ead8', 2); } } ctx.restore(); }
function fasulye(ctx, x, y, s, amt = 1, clean = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 0, 260, 90); fs(ctx, '#f2f2ee', 6); ell(ctx, 0, -6, 200, 64); fs(ctx, '#e6e4dc', 0);
  if (amt > 0) { ell(ctx, -30, -8, 150 * amt, 46 * amt); fs(ctx, '#b0582a', 0); for (let i = 0; i < Math.round(16 * amt); i++) { ell(ctx, -30 - 110 * amt + (i * 47) % (220 * amt), -20 + (i * 13) % 30, 13, 8); fs(ctx, '#f4ecda', 2); } ell(ctx, 100, -6, 70, 34); fs(ctx, '#fbf8ef', 3); }
  if (clean) { ctx.save(); ctx.globalAlpha = clean; SG(ctx, '#ffffff', -60, -20, 140, 0.6); ctx.restore(); } ctx.restore(); }
function sockLine(ctx, f, n = 6) { cam(ctx, 960, 540, 1, 0); ctx.fillStyle = '#5a5248'; ctx.fillRect(-100, -100, 2200, 1300); rr(ctx, 100, 300, 1720, 26, 8); fs(ctx, '#7a7f88', 6); for (const x of [100, 1800]) { rr(ctx, x, 300, 26, 900, 8); fs(ctx, '#7a7f88', 6); }
  for (let i = 0; i < n; i++) { const x = 260 + i * 260; ctx.save(); ctx.translate(x, 320); ctx.rotate(Math.sin(f * 0.03 + i) * 0.03); sockFlat(ctx, 0, 220, 0.85, Math.PI / 2, ['#8b8790', '#6a6a7a', '#9a8a7a', '#7a8a9a'][i % 4], i % 2 === 0); ctx.restore(); ell(ctx, x, 620 + (f * 3 + i * 40) % 300, 6, 10); fs(ctx, 'rgba(180,200,230,0.6)', 0); } }
function nbText(ctx, lines, reveal, x = 960, y = 470) { screen(ctx); ctx.save(); ctx.font = 'italic 44px "DejaVu Serif", serif'; ctx.fillStyle = '#2a3a6a'; ctx.textAlign = 'left'; let left = reveal; lines.forEach((l, i) => { const n = Math.floor(clamp(left) * l.length); left = (left * lines.length - 1) / Math.max(1, lines.length - 1) ; ctx.fillText(l.slice(0, n), x - 380, y + i * 80); }); ctx.restore(); }
function writeLines(ctx, lines, k, cps = 0.9, x = 600, y = 420) { screen(ctx); ctx.save(); ctx.font = 'italic 58px "DejaVu Serif", serif'; ctx.fillStyle = '#23336a'; let c = k * cps; lines.forEach((l, i) => { const n = clamp(c / l.length) * l.length; ctx.fillText(l.slice(0, Math.floor(n)), x, y + i * 96); c -= l.length; }); ctx.restore(); }
function bigDate(ctx, txt, a, size = 260) { screen(ctx); ctx.save(); ctx.globalAlpha = a; ctx.font = `bold ${size}px "DejaVu Serif", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f2e4c0'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillText(txt, W / 2, H / 2); ctx.restore(); }
function nightSchool(ctx, cx, cy, z, f, windows = 0) { yardL(ctx, cx, cy, z, f, '#0e1424', '#2a3048'); screen(ctx); snowfall(ctx, f, 120, 0.5, 0.8); if (windows) for (const [x, y] of [[700, 520], [1180, 540]]) SG(ctx, '#ffb24a', x, y, 90, 0.35); }
function dormS(ctx, cx, cy, z, f, dk = 0) { dorm(ctx, cx, cy, z, f); for (const [x, m] of [[160, 1], [700, 0], [1240, 1], [1780, 0]]) bunk(ctx, x, 1960, 1.0, m); if (dk) dark(ctx, dk); }
function face(ctx, P, sd, S, f, p, cx = 960, sc = 1.0) { cam(ctx, cx, lerp(1460, 1440, p), lerp(2.3, 2.45, p), 0); drawPerson(ctx, cx, 1990, sc, P, Object.assign({ seed: sd, blink: blinkAt(f, sd) }, S), f); }
function grainLayer() { if (grainLayer.c) return grainLayer.c; const arr = []; for (let q = 0; q < 6; q++) { const c = document.createElement('canvas'); c.width = 480; c.height = 270; const g = c.getContext('2d'); const im = g.createImageData(480, 270); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); arr.push(c); } return (grainLayer.c = arr); }
function vintage(ctx, f) { screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = 'rgba(170,130,80,0.42)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(200,160,90,0.22)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.10; ctx.drawImage(grainLayer()[f % 6], 0, 0, W, H); ctx.restore();
  const fl = 0.035 + 0.02 * Math.sin(f * 1.7) * Math.sin(f * 0.37); ctx.fillStyle = `rgba(20,14,6,${fl})`; ctx.fillRect(0, 0, W, H);
  const gg = ctx.createRadialGradient(960, 540, 420, 960, 540, 1150); gg.addColorStop(0, 'rgba(30,20,10,0)'); gg.addColorStop(1, 'rgba(30,20,10,0.55)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
  if ((f * 7) % 53 < 3) { const x = (f * 397) % W; ctx.fillStyle = 'rgba(240,230,200,0.18)'; ctx.fillRect(x, 0, 2, H); }
  for (let i = 0; i < 3; i++) { if (((f + i * 11) * 13) % 37 < 2) { const x = (f * 131 + i * 577) % W, y = (f * 251 + i * 311) % H; circ(ctx, x, y, 2 + i); ctx.fillStyle = 'rgba(30,20,10,0.45)'; ctx.fill(); } } }

// ================= KAR TATİLİ — helpers (realistic environments) =================
const V = (ctx, z = 1, cx = 960, cy = 540) => cam(ctx, cx, cy, z, 0);
const DEDE = Object.assign({}, OLDM, { glasses: false, cap: '#4a4a44', topCol: '#5a4e40', botCol: '#3e3a34' });
const NINE = Object.assign({}, MOMH, { scarf: '#efece4', topCol: '#5a3e4a', botCol: '#4a3a40', hairCol: '#9a9a9a', skin: '#d29a6a' });
const BABAK = Object.assign({}, BABAM, { cap: '#3a3a36', topCol: '#4a4236' });
const KARDES = Object.assign({}, SIBB, {});
const SOFOR = Object.assign({}, BABA, { cap: '#2a2a2a', topCol: '#3a3a3a' });
function noiseC() { if (noiseC.c) return noiseC.c; const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d'); const im = g.createImageData(512, 512); for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (Math.random() - 0.5) * 120; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); return (noiseC.c = c); }
function texture(ctx, x, y, w, h, a = 0.08, mode = 'overlay') { ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = mode; const p = ctx.createPattern(noiseC(), 'repeat'); ctx.fillStyle = p; ctx.fillRect(x, y, w, h); ctx.restore(); }
function grad(ctx, x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function glow(ctx, x, y, r, col, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }
function ridge(ctx, y, amp, seed, col, top = 0) { ctx.beginPath(); ctx.moveTo(-400, 1400); for (let x = -400; x <= 2400; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.0021 + seed) * amp + Math.sin(x * 0.0067 + seed * 2) * amp * 0.35 + Math.sin(x * 0.017 + seed * 3) * amp * 0.08); ctx.lineTo(2400, 1400); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
function snowLayer(ctx, f, n, sz, sp, wind, a, seed = 0) { ctx.save(); ctx.fillStyle = `rgba(255,255,255,${a})`; for (let i = 0; i < n; i++) { const h1 = hsh(i + seed), h2 = hsh(i * 3 + 7 + seed); const x = ((h1 * 2400 + f * wind * (0.6 + h2)) % 2400 + 2400) % 2400 - 240; const y = ((h2 * 1300 + f * sp * (0.7 + h1 * 0.6)) % 1300) - 110; const r = sz * (0.6 + h2 * 0.8); ctx.beginPath(); ctx.ellipse(x, y, r * (1 + Math.abs(wind) * 0.15), r, Math.atan2(sp, wind), 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
function blizzard(ctx, f, k = 1) { screen(ctx); snowLayer(ctx, f, 160 * k, 2.2, 5, 9, 0.55, 1); snowLayer(ctx, f, 90 * k, 4, 8, 14, 0.7, 50); snowLayer(ctx, f, 26 * k, 8, 13, 22, 0.55, 99); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 2; for (let i = 0; i < 40 * k; i++) { const y = (hsh(i) * 1080 + f * 3) % 1080, x = ((hsh(i + 9) * 2200 + f * 40) % 2400) - 300; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 180, y + 30); ctx.stroke(); } ctx.restore(); }
function gentleSnow(ctx, f, k = 1) { screen(ctx); snowLayer(ctx, f, 120 * k, 2, 2.2, 1.5, 0.6, 3); snowLayer(ctx, f, 50 * k, 4, 3.5, 2, 0.75, 70); }
// ---- snowy dusk road with telephone poles ----
function snowRoad(ctx, f, o = {}) { const dk = o.dark ?? 0.3, scroll = o.scroll ?? 0, hor = o.hor ?? 470; screen(ctx);
  ctx.fillStyle = grad(ctx, 0, 0, 0, hor, [[0, `rgb(${70 - dk * 50},${82 - dk * 55},${108 - dk * 60})`], [0.7, `rgb(${150 - dk * 90},${150 - dk * 90},${168 - dk * 90})`], [1, `rgb(${196 - dk * 110},${186 - dk * 105},${186 - dk * 100})`]]); ctx.fillRect(0, 0, W, hor + 10);
  ridge(ctx, hor - 60, 50, 1.3, `rgba(${120 - dk * 70},${128 - dk * 74},${150 - dk * 80},0.9)`); ridge(ctx, hor - 15, 30, 4.1, `rgba(${170 - dk * 100},${172 - dk * 100},${186 - dk * 100},0.95)`);
  ctx.fillStyle = grad(ctx, 0, hor, 0, H, [[0, `rgb(${200 - dk * 110},${204 - dk * 110},${214 - dk * 105})`], [1, `rgb(${236 - dk * 120},${240 - dk * 120},${246 - dk * 115})`]]); ctx.fillRect(0, hor, W, H - hor);
  // drifts
  for (let i = 0; i < 9; i++) { const y = hor + 30 + i * i * 9, x = ((hsh(i) * 2400 - scroll * (0.3 + i * 0.12)) % 2600 + 2600) % 2600 - 300; ctx.fillStyle = `rgba(${150 - dk * 80},${160 - dk * 80},${185 - dk * 80},0.28)`; ctx.beginPath(); ctx.ellipse(x, y, 260 + i * 60, 12 + i * 3, 0, 0, Math.PI * 2); ctx.fill(); }
  // road track (faint)
  ctx.fillStyle = `rgba(${140 - dk * 80},${148 - dk * 80},${170 - dk * 80},0.22)`; ctx.beginPath(); ctx.moveTo(o.vx ?? 1100, hor); ctx.lineTo((o.vx ?? 1100) + 30, hor); ctx.lineTo(1500, H); ctx.lineTo(500, H); ctx.closePath(); ctx.fill();
  // poles receding
  const vx = o.px ?? 1250; const ph = ((scroll * 0.004) % 1 + 1) % 1; const tops = [];
  for (let i = 7; i >= 0; i--) { const t = Math.pow(0.62, i + ph); const x = vx + (o.pside ?? 520) * t * 1.6, yb = hor + (H - hor) * t * 1.25, h = 520 * t * 1.6; if (yb > H + 400) continue; const w = Math.max(2, 18 * t * 1.6); ctx.fillStyle = `rgba(${60 - dk * 30},${50 - dk * 25},${44 - dk * 20},${0.35 + t * 0.65})`; ctx.fillRect(x - w / 2, yb - h, w, h); ctx.fillRect(x - w * 4, yb - h + w * 2, w * 8, w * 0.8); tops.push([x, yb - h + w * 2.4, w]); ctx.fillStyle = `rgba(255,255,255,${0.5 * t})`; ctx.fillRect(x - w * 4, yb - h + w * 1.6, w * 8, w * 0.5); }
  ctx.strokeStyle = `rgba(${40 - dk * 20},${40 - dk * 20},${44 - dk * 20},0.45)`; ctx.lineWidth = 1.5; for (const dy of [-1, 1]) { ctx.beginPath(); tops.forEach(([x, y, w], i) => { const xx = x + dy * w * 3; if (i === 0) ctx.moveTo(xx, y); else { const [px, py] = tops[i - 1]; ctx.quadraticCurveTo((px + xx) / 2, (py + y) / 2 + 12 * w / 10, xx, y); } }); ctx.stroke(); }
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(60,80,140,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore(); texture(ctx, 0, 0, W, H, 0.06);
  if (o.fog !== 0) { ctx.fillStyle = grad(ctx, 0, hor - 120, 0, hor + 160, [[0, 'rgba(200,205,220,0)'], [0.5, `rgba(${190 - dk * 100},${195 - dk * 100},${210 - dk * 100},0.45)`], [1, 'rgba(200,205,220,0)']]); ctx.fillRect(0, hor - 120, W, 280); }
}
function nightTint(ctx, a) { screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(70,80,130,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
// ---- 1980 minibüs, side view, anchor bottom-centre ----
function minibus(ctx, x, y, s, f, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  ctx.fillStyle = 'rgba(20,24,40,0.25)'; ctx.beginPath(); ctx.ellipse(0, 0, 560, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-520, -60); ctx.lineTo(-520, -420); ctx.quadraticCurveTo(-515, -470, -460, -475); ctx.lineTo(330, -475); ctx.quadraticCurveTo(400, -470, 440, -400); ctx.lineTo(520, -280); ctx.quadraticCurveTo(545, -250, 545, -200); ctx.lineTo(545, -60); ctx.closePath(); ctx.fillStyle = grad(ctx, 0, -475, 0, -60, [[0, '#f4efe2'], [0.6, '#e6dcc6'], [1, '#c8bca4']]); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#2a2a30'; ctx.stroke();
  rr(ctx, -520, -250, 1065, 40, 0); ctx.fillStyle = '#b8402e'; ctx.fill(); rr(ctx, -520, -205, 1065, 12, 0); ctx.fillStyle = '#d8a040'; ctx.fill();
  for (let i = 0; i < 5; i++) { const wx = -490 + i * 150; rr(ctx, wx, -440, 130, 160, 10); ctx.fillStyle = o.lit ? grad(ctx, 0, -440, 0, -280, [[0, '#ffe2a6'], [1, '#c89a5a']]) : grad(ctx, 0, -440, 0, -280, [[0, '#7a8aa4'], [1, '#4a566e']]); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2a2a30'; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(wx + 10, -430, 20, 140); }
  ctx.beginPath(); ctx.moveTo(280, -440); ctx.lineTo(390, -440); ctx.lineTo(480, -300); ctx.lineTo(280, -300); ctx.closePath(); ctx.fillStyle = o.lit ? '#d8b070' : '#5a6882'; ctx.fill(); ctx.stroke();
  if (o.door) { rr(ctx, 120, -440, 140, 380, 6); ctx.fillStyle = o.lit ? '#e8c88a' : '#3a3a44'; ctx.fill(); ctx.stroke(); }
  else { rr(ctx, 120, -440, 140, 380, 6); ctx.lineWidth = 4; ctx.stroke(); }
  for (const wx of [-330, 360]) { ctx.fillStyle = '#1e1e22'; ctx.beginPath(); ctx.arc(wx, -60, 92, Math.PI, 0); ctx.fill(); circ(ctx, wx, -40, 78); ctx.fillStyle = '#1a1a1e'; ctx.fill(); circ(ctx, wx, -40, 38); ctx.fillStyle = '#8a8a90'; ctx.fill(); ctx.save(); ctx.translate(wx, -40); ctx.rotate((o.roll ?? 0)); ctx.fillStyle = '#5a5a60'; for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.fillRect(-4, -34, 8, 22); } ctx.restore(); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(wx, -118, 95, 14, 0, 0, Math.PI * 2); ctx.fill(); }
  rr(ctx, 520, -190, 30, 40, 6); ctx.fillStyle = o.lights ? '#fff4c8' : '#d8d0b0'; ctx.fill(); rr(ctx, -528, -190, 14, 46, 4); ctx.fillStyle = o.brake ? '#ff3020' : '#8a2a20'; ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-80, -478, 470, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (o.lights) { screen(ctx); const m = 1; ctx.save(); ctx.globalCompositeOperation = 'screen'; const hx = x + (o.flip ? -545 : 545) * s, hy = y - 170 * s; const g = ctx.createRadialGradient(hx, hy, 5, hx, hy, 700 * s); g.addColorStop(0, 'rgba(255,240,200,0.7)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(hx, hy - 20 * s); ctx.lineTo(hx + (o.flip ? -1 : 1) * 900 * s, hy - 160 * s); ctx.lineTo(hx + (o.flip ? -1 : 1) * 900 * s, hy + 200 * s); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (o.brake) { screen(ctx); glow(ctx, x - (o.flip ? -528 : 528) * s, y - 170 * s, 120 * s, 'rgba(255,60,30,A)', 0.6); }
}
// ---- hand lantern (gemici feneri) ----
function lantern(ctx, x, y, s, f, lit = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -210, 70, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  rr(ctx, -55, -200, 110, 26, 8); ctx.fillStyle = '#9a2a20'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-45, -175); ctx.quadraticCurveTo(-75, -100, -45, -30); ctx.lineTo(45, -30); ctx.quadraticCurveTo(75, -100, 45, -175); ctx.closePath(); ctx.fillStyle = lit ? 'rgba(255,226,150,0.85)' : 'rgba(200,210,220,0.4)'; ctx.fill(); ctx.stroke();
  for (const dx of [-50, 0, 50]) { ctx.beginPath(); ctx.moveTo(dx * 0.9, -175); ctx.quadraticCurveTo(dx * 1.4, -100, dx * 0.9, -30); ctx.stroke(); }
  rr(ctx, -60, -32, 120, 34, 8); ctx.fillStyle = '#9a2a20'; ctx.fill(); ctx.stroke();
  if (lit) { const fl = 1 + Math.sin(f * 0.9) * 0.06; ctx.beginPath(); ctx.ellipse(0, -95, 12, 28 * fl, 0, 0, Math.PI * 2); ctx.fillStyle = '#fff3c8'; ctx.fill(); }
  ctx.restore(); if (lit) { const m = ctx.getTransform(); const X = m.a * x + m.e, Y = m.d * (y - 95 * s) + m.f; screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, X, Y, 360 * s * m.a, 'rgba(255,190,90,A)', 0.55); ctx.restore(); }
}
// ---- dog Karabaş ----
function dog(ctx, x, y, s, f, run = 1, dir = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const ph = f * 0.5 * run;
  ctx.fillStyle = 'rgba(30,30,50,0.2)'; ctx.beginPath(); ctx.ellipse(0, 0, 160, 18, 0, 0, Math.PI * 2); ctx.fill();
  const legs = [[-90, 0], [-60, Math.PI], [70, Math.PI * 0.5], [100, Math.PI * 1.5]];
  for (const [lx, o] of legs) { const sw = Math.sin(ph + o) * 28 * run; ctx.save(); ctx.translate(lx, -110); ctx.rotate(sw * 0.012); rr(ctx, -12, 0, 24, 112, 10); ctx.fillStyle = '#1e1a18'; ctx.fill(); rr(ctx, -14, 92, 32, 20, 8); ctx.fillStyle = '#b8864a'; ctx.fill(); ctx.restore(); }
  const by = -150 + Math.abs(Math.sin(ph)) * -10 * run; ctx.beginPath(); ctx.ellipse(0, by, 135, 60, 0, 0, Math.PI * 2); ctx.fillStyle = '#221e1c'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-120, by - 10); ctx.quadraticCurveTo(-200, by - 70 - Math.sin(ph * 2) * 20, -230, by - 40); ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.strokeStyle = '#221e1c'; ctx.stroke();
  ctx.save(); ctx.translate(120, by - 50); ctx.beginPath(); ctx.ellipse(0, 0, 62, 54, 0, 0, Math.PI * 2); ctx.fillStyle = '#221e1c'; ctx.fill(); ctx.beginPath(); ctx.ellipse(55, 16, 46, 28, 0.2, 0, Math.PI * 2); ctx.fillStyle = '#b8864a'; ctx.fill(); circ(ctx, 96, 10, 10); ctx.fillStyle = '#111'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-30, -40); ctx.lineTo(-10, -86); ctx.lineTo(10, -40); ctx.fillStyle = '#1a1614'; ctx.fill(); circ(ctx, 24, -12, 7); ctx.fillStyle = '#f4e8c8'; ctx.fill(); circ(ctx, 26, -12, 4); ctx.fillStyle = '#111'; ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(0, by - 50, 100, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore(); }
// ---- village of flat earth roofs ----
function earthHouse(ctx, x, y, w, h, o = {}) { const lit = o.lit ?? 0, snow = o.snow ?? 1;
  ctx.fillStyle = grad(ctx, 0, y - h, 0, y, [[0, o.wall ?? '#a8865e'], [1, shade(o.wall ?? '#a8865e', 0.78)]]); ctx.fillRect(x, y - h, w, h);
  texture(ctx, x, y - h, w, h, 0.18);
  ctx.fillStyle = '#6a5038'; ctx.fillRect(x - 10, y - h - 14, w + 20, 16); for (let i = 0; i < w / 40; i++) { ctx.fillRect(x + 6 + i * 40, y - h + 2, 10, 12); }
  if (snow) { ctx.fillStyle = '#f2f4f8'; ctx.beginPath(); ctx.moveTo(x - 16, y - h - 12); for (let i = 0; i <= 10; i++) ctx.lineTo(x - 16 + (w + 32) * i / 10, y - h - 30 - Math.sin(i * 1.7 + x) * 6); ctx.lineTo(x + w + 16, y - h - 8); ctx.closePath(); ctx.fill(); }
  const nw = o.wins ?? Math.max(1, Math.floor(w / 140)); for (let i = 0; i < nw; i++) { const wx = x + (w / (nw + 1)) * (i + 1) - 24; rr(ctx, wx, y - h * 0.68, 48, 56, 4); ctx.fillStyle = lit ? '#ffcf7a' : '#3a3440'; ctx.fill(); ctx.fillStyle = '#5a4030'; ctx.fillRect(wx - 6, y - h * 0.68 + 56, 60, 8); ctx.fillRect(wx + 22, y - h * 0.68, 4, 56); if (lit) glow(ctx, wx + 24, y - h * 0.68 + 28, 110, 'rgba(255,180,80,A)', 0.35 * lit); }
  if (o.door) { rr(ctx, x + w * 0.7, y - 150, 80, 150, 4); ctx.fillStyle = '#4a3020'; ctx.fill(); }
  if (o.chimney) { const cx = x + w * 0.25; ctx.fillStyle = '#7a6048'; ctx.fillRect(cx, y - h - 70, 34, 60); ctx.fillStyle = '#f2f4f8'; ctx.fillRect(cx - 4, y - h - 78, 42, 10); }
}
function smoke(ctx, x, y, f, a = 0.35, s = 1) { ctx.save(); for (let i = 0; i < 9; i++) { const t = ((f * 0.008 + i / 9) % 1); const r = (14 + t * 60) * s; ctx.fillStyle = `rgba(200,200,210,${a * (1 - t)})`; ctx.beginPath(); ctx.arc(x + Math.sin(t * 6 + i) * 20 * s + t * 120 * s, y - t * 300 * s, r, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
function villageScene(ctx, f, o = {}) { const dk = o.dark ?? 0.6; screen(ctx);
  ctx.fillStyle = grad(ctx, 0, 0, 0, 600, [[0, `rgb(${40 + (1 - dk) * 100},${46 + (1 - dk) * 110},${76 + (1 - dk) * 120})`], [1, `rgb(${110 + (1 - dk) * 100},${110 + (1 - dk) * 100},${130 + (1 - dk) * 100})`]]); ctx.fillRect(0, 0, W, H);
  ridge(ctx, 380, 70, 2.2, `rgba(${90 + (1 - dk) * 100},${96 + (1 - dk) * 100},${120 + (1 - dk) * 100},1)`); ridge(ctx, 470, 40, 5.3, `rgba(${170 + (1 - dk) * 60},${176 + (1 - dk) * 60},${196 + (1 - dk) * 50},1)`);
  ctx.fillStyle = `rgb(${200 + (1 - dk) * 40},${206 + (1 - dk) * 40},${222 + (1 - dk) * 30})`; ctx.fillRect(0, 560, W, 600);
  const rows = [[560, 0.55], [680, 0.75], [830, 1.0]]; rows.forEach(([gy, sc], r) => { for (let i = 0; i < 7; i++) { const w = (180 + hsh(i + r * 9) * 140) * sc, h = (110 + hsh(i * 2 + r) * 50) * sc, x = -100 + i * 300 + r * 90 + hsh(i + r) * 60; earthHouse(ctx, x, gy, w, h, { lit: o.lit ?? 1, chimney: hsh(i + r * 3) > 0.35, wall: r === 2 ? '#a07e58' : '#9a8468' }); if (hsh(i + r * 3) > 0.35) smoke(ctx, x + w * 0.25 + 17, gy - h - 80, f + i * 40, 0.3, sc); } ctx.fillStyle = `rgba(230,234,244,${0.95})`; ctx.fillRect(0, gy, W, 30 * sc); });
  for (let i = 0; i < 5; i++) { const tx = 200 + i * 420 + hsh(i + 30) * 100; poplar(ctx, tx, 560 + hsh(i) * 40, 0.6 + hsh(i + 4) * 0.3); }
  texture(ctx, 0, 0, W, H, 0.05);
}
function poplar(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = 'rgba(70,60,56,0.85)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -420); ctx.stroke(); ctx.lineWidth = 3; for (let i = 0; i < 26; i++) { const yy = -60 - i * 14; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo((i % 2 ? 1 : -1) * (30 - i * 0.6), yy - 50); ctx.stroke(); } ctx.restore(); }
// ---- interior: mud-plaster room with ocak ----
function room(ctx, f, o = {}) { const fire = o.fire ?? 1, lamp = o.lamp ?? 1; screen(ctx);
  ctx.fillStyle = grad(ctx, 0, 0, 0, 760, [[0, '#8a6a4c'], [1, '#b08a62']]); ctx.fillRect(0, 0, W, 760); texture(ctx, 0, 0, W, 760, 0.22);
  ctx.fillStyle = '#4a3424'; for (let i = 0; i < 6; i++) { ctx.fillRect(-40 + i * 400, 0, 60, 34); } ctx.fillStyle = '#5a4030'; ctx.fillRect(0, 30, W, 18);
  ctx.fillStyle = grad(ctx, 0, 760, 0, H, [[0, '#7a5638'], [1, '#5a3e28']]); ctx.fillRect(0, 760, W, H - 760);
  // kilim
  ctx.save(); ctx.translate(960, 900); ctx.fillStyle = '#8a2a22'; ctx.fillRect(-640, -90, 1280, 260); ctx.strokeStyle = '#d8a84a'; ctx.lineWidth = 8; ctx.strokeRect(-620, -76, 1240, 232); for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(-520 + i * 130, 40); ctx.rotate(Math.PI / 4); ctx.fillStyle = i % 2 ? '#2a3a5a' : '#d8a84a'; ctx.fillRect(-26, -26, 52, 52); ctx.restore(); } ctx.restore(); texture(ctx, 320, 810, 1280, 260, 0.15);
  // minder along wall
  ctx.fillStyle = '#5a6a3a'; rr(ctx, 1240, 640, 680, 130, 20); ctx.fill(); ctx.fillStyle = '#6a7a4a'; for (let i = 0; i < 4; i++) { rr(ctx, 1260 + i * 165, 560, 150, 110, 24); ctx.fill(); }
  // window
  rr(ctx, 1440, 170, 230, 250, 6); ctx.fillStyle = grad(ctx, 0, 170, 0, 420, [[0, o.day ? '#b8c8dc' : '#1e2840'], [1, o.day ? '#e8eef4' : '#2e3a58']]); ctx.fill(); ctx.strokeStyle = '#4a3424'; ctx.lineWidth = 14; ctx.strokeRect(1440, 170, 230, 250); ctx.beginPath(); ctx.moveTo(1555, 170); ctx.lineTo(1555, 420); ctx.moveTo(1440, 295); ctx.lineTo(1670, 295); ctx.lineWidth = 8; ctx.stroke(); ctx.fillStyle = '#f2f4f8'; ctx.fillRect(1440, 400, 230, 20);
  // shelf + radio
  ctx.fillStyle = '#5a4030'; ctx.fillRect(560, 250, 360, 18); if (!o.noRadio) radio(ctx, 740, 250, 0.55, f, o.radioOn ?? 0); for (const [x, c] of [[600, '#b87a3a'], [860, '#c88a4a']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, 230, 28, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(x - 14, 196, 28, 20); }
  // ocak (hearth) in wall
  ocak(ctx, 260, 760, 1.0, f, fire);
  // niche lamp
  if (lamp) { ctx.fillStyle = '#5a4030'; rr(ctx, 1080, 300, 120, 150, 50); ctx.fill(); gasLamp(ctx, 1140, 445, 0.42, f, 1); }
  // warm light pass
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(60,40,40,${o.dim ?? 0.35})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; const fl = 0.9 + Math.sin(f * 0.45) * 0.06 + Math.sin(f * 1.3) * 0.04; if (fire) glow(ctx, 260, 640, 900, 'rgba(255,140,50,A)', 0.32 * fire * fl); if (lamp) glow(ctx, 1140, 380, 600, 'rgba(255,200,110,A)', 0.22); ctx.restore();
}
function ocak(ctx, x, y, s, f, fire = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#c8b090'; ctx.beginPath(); ctx.moveTo(-200, 0); ctx.lineTo(-200, -380); ctx.quadraticCurveTo(0, -470, 200, -380); ctx.lineTo(200, 0); ctx.closePath(); ctx.fill(); texture(ctx, -200, -470, 400, 470, 0.2);
  ctx.fillStyle = '#2a1a12'; ctx.beginPath(); ctx.moveTo(-130, 0); ctx.lineTo(-130, -200); ctx.quadraticCurveTo(0, -300, 130, -200); ctx.lineTo(130, 0); ctx.closePath(); ctx.fill();
  if (fire) { for (let i = 0; i < 5; i++) { ell(ctx, -70 + i * 35, -22, 34, 18); ctx.fillStyle = '#5a3a24'; ctx.fill(); }
    for (let i = 0; i < 7; i++) { const h = (90 + Math.sin(f * 0.5 + i * 1.7) * 30 + hsh(i) * 40) * fire, xx = -80 + i * 27; ctx.beginPath(); ctx.moveTo(xx - 22, -26); ctx.quadraticCurveTo(xx - 18, -26 - h * 0.6, xx + Math.sin(f * 0.3 + i) * 8, -26 - h); ctx.quadraticCurveTo(xx + 18, -26 - h * 0.6, xx + 22, -26); ctx.closePath(); ctx.fillStyle = i % 2 ? 'rgba(255,170,60,0.9)' : 'rgba(255,220,120,0.85)'; ctx.fill(); }
    for (let i = 0; i < 5; i++) { const t = ((f * 0.02 + hsh(i)) % 1); circ(ctx, -60 + hsh(i + 3) * 120 + Math.sin(t * 9) * 10, -60 - t * 200, 3); ctx.fillStyle = `rgba(255,200,90,${1 - t})`; ctx.fill(); } }
  ctx.fillStyle = '#8a6a4a'; ctx.fillRect(-220, -390, 440, 22); ctx.restore(); }
function radio(ctx, x, y, s, f, on = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -230, -230, 460, 230, 26); ctx.fillStyle = grad(ctx, 0, -230, 0, 0, [[0, '#8a5a32'], [1, '#5a3a20']]); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#2a1a10'; ctx.stroke();
  rr(ctx, -200, -200, 230, 170, 14); ctx.fillStyle = '#c8b08a'; ctx.fill(); ctx.strokeStyle = 'rgba(90,70,40,0.5)'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(-200, -190 + i * 14); ctx.lineTo(30, -190 + i * 14); ctx.stroke(); }
  rr(ctx, 60, -200, 140, 50, 8); ctx.fillStyle = on ? '#ffe6a0' : '#d8c8a0'; ctx.fill(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(70 + i * 15, -190); ctx.lineTo(70 + i * 15, -180); ctx.stroke(); } ctx.fillStyle = '#c82a1a'; ctx.fillRect(110 + (on ? Math.sin(f * 0.05) * 6 : 0), -198, 3, 46);
  for (const dx of [90, 170]) { circ(ctx, dx, -80, 30); ctx.fillStyle = '#e8dcc0'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2a1a10'; ctx.stroke(); }
  ctx.restore(); if (on) { const m = ctx.getTransform(); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, m.a * (x + 130 * s) + m.e, m.d * (y - 175 * s) + m.f, 80 * m.a, 'rgba(255,220,130,A)', 0.5 * on); ctx.restore(); } }
// sini sofra with food
function sini(ctx, x, y, s, f, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(0, 16, 470, 110, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 0, 460, 100, 0, 0, Math.PI * 2); ctx.fillStyle = grad(ctx, -460, 0, 460, 0, [[0, '#a8682e'], [0.5, '#e8a85a'], [1, '#a8682e']]); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#6a3a18'; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -4, 420, 84, 0, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,230,160,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  // big çorba bowl
  ctx.beginPath(); ctx.ellipse(0, -30, 120, 34, 0, 0, Math.PI * 2); ctx.fillStyle = '#b8682e'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-120, -30); ctx.quadraticCurveTo(-110, 30, 0, 34); ctx.quadraticCurveTo(110, 30, 120, -30); ctx.fillStyle = '#c87a3a'; ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -30, 106, 26, 0, 0, Math.PI * 2); ctx.fillStyle = '#d0702a'; ctx.fill(); for (let i = 0; i < 8; i++) { circ(ctx, -70 + i * 20, -30 + Math.sin(i) * 8, 4); ctx.fillStyle = '#8a3a14'; ctx.fill(); }
  // bread
  ctx.save(); ctx.translate(-280, -10); ctx.beginPath(); ctx.ellipse(0, 0, 120, 40, 0.1, 0, Math.PI * 2); ctx.fillStyle = '#d8a45a'; ctx.fill(); for (let i = 0; i < 6; i++) { circ(ctx, -70 + i * 28, -4 + Math.sin(i * 2) * 10, 7); ctx.fillStyle = '#9a6030'; ctx.fill(); } ctx.restore();
  // yogurt + pickles
  ctx.beginPath(); ctx.ellipse(250, -26, 70, 22, 0, 0, Math.PI * 2); ctx.fillStyle = '#f4f2ea'; ctx.fill(); ctx.strokeStyle = '#8a7a6a'; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.ellipse(330, 36, 60, 18, 0, 0, Math.PI * 2); ctx.fillStyle = '#f2ead8'; ctx.fill(); ctx.stroke(); for (let i = 0; i < 4; i++) { ell(ctx, 300 + i * 18, 32, 14, 7); ctx.fillStyle = '#7a8a3a'; ctx.fill(); }
  // small bowls + spoons
  for (const [bx, by] of [[-160, 50], [120, 56], [-30, 64]]) { ctx.beginPath(); ctx.ellipse(bx, by, 46, 14, 0, 0, Math.PI * 2); ctx.fillStyle = '#c8783a'; ctx.fill(); ctx.beginPath(); ctx.ellipse(bx, by - 2, 38, 10, 0, 0, Math.PI * 2); ctx.fillStyle = '#d0702a'; ctx.fill(); }
  ctx.restore();
  if (o.steam !== 0) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 8 * s; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j < 12; j++) ctx.lineTo(x + (-40 + i * 40 + Math.sin(f * 0.06 + j * 0.7 + i) * 14) * s, y + (-60 - j * 20) * s); ctx.stroke(); } ctx.restore(); }
}
function floorFront(ctx, y) { screen(ctx); ctx.fillStyle = grad(ctx, 0, y, 0, H, [[0, '#6a4a30'], [1, '#4a3220']]); ctx.fillRect(0, y, W, H - y); texture(ctx, 0, y, W, H - y, 0.15); }
// person helper in screen space
function PP(ctx, x, y, s, P, S, f) { drawPerson(ctx, x, y, s, P, S, f); }
// ---- cow ----
function cow(ctx, x, y, s, f, dir = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  for (const lx of [-170, -120, 120, 170]) { rr(ctx, lx - 16, -170, 32, 170, 10); ctx.fillStyle = '#5a3a26'; ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(0, -250, 230, 120, 0, 0, Math.PI * 2); ctx.fillStyle = '#7a4e32'; ctx.fill(); ctx.beginPath(); ctx.ellipse(-60, -280, 80, 50, 0.3, 0, Math.PI * 2); ctx.fillStyle = '#f0e8dc'; ctx.fill();
  ctx.save(); ctx.translate(230, -280 + Math.sin(f * 0.05) * 6); ctx.rotate(0.3); ctx.beginPath(); ctx.ellipse(0, 0, 70, 95, 0, 0, Math.PI * 2); ctx.fillStyle = '#7a4e32'; ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 70, 56, 40, 0, 0, Math.PI * 2); ctx.fillStyle = '#c8a08a'; ctx.fill(); circ(ctx, -18, 80, 7); circ(ctx, 18, 80, 7); ctx.fillStyle = '#3a2a24'; ctx.fill(); circ(ctx, -34, -20, 9); circ(ctx, 34, -20, 9); ctx.fillStyle = '#111'; ctx.fill(); ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.moveTo(-40, -80); ctx.quadraticCurveTo(-90, -110, -80, -140); ctx.lineTo(-60, -90); ctx.fill(); ctx.beginPath(); ctx.moveTo(40, -80); ctx.quadraticCurveTo(90, -110, 80, -140); ctx.lineTo(60, -90); ctx.fill(); ctx.restore();
  ctx.strokeStyle = '#5a3a26'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-225, -280); ctx.quadraticCurveTo(-270, -200 + Math.sin(f * 0.07) * 20, -250, -130); ctx.stroke(); ctx.restore(); }
function barn(ctx, f, o = {}) { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#2a221c'], [1, '#3e3226']]); ctx.fillRect(0, 0, W, H);
  for (let r = 0; r < 9; r++) for (let c = 0; c < 14; c++) { const x = c * 150 + (r % 2) * 75 - 60, y = r * 90; ctx.fillStyle = `rgba(${80 + hsh(r * 14 + c) * 30},${66 + hsh(r * 14 + c) * 24},${52 + hsh(r * 14 + c) * 18},0.6)`; rr(ctx, x, y, 140, 80, 14); ctx.fill(); }
  texture(ctx, 0, 0, W, H, 0.2);
  ctx.fillStyle = '#3a2a1c'; for (const x of [380, 1240]) ctx.fillRect(x, 0, 50, 820); ctx.fillRect(0, 60, W, 46);
  ctx.fillStyle = grad(ctx, 0, 780, 0, H, [[0, '#5a4630'], [1, '#3e3020']]); ctx.fillRect(0, 780, W, H - 780);
  for (let i = 0; i < 60; i++) { ctx.strokeStyle = `rgba(210,180,100,${0.4 + hsh(i) * 0.4})`; ctx.lineWidth = 3; const x = hsh(i + 1) * W, y = 800 + hsh(i + 2) * 280; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 40 - hsh(i) * 80, y - 10); ctx.stroke(); }
  // window beam
  rr(ctx, 1500, 150, 140, 100, 6); ctx.fillStyle = '#c8d4e4'; ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = grad(ctx, 1500, 200, 1100, 900, [[0, 'rgba(220,230,255,0.28)'], [1, 'rgba(220,230,255,0)']]); ctx.beginPath(); ctx.moveTo(1500, 150); ctx.lineTo(1640, 250); ctx.lineTo(1300, 1000); ctx.lineTo(950, 1000); ctx.closePath(); ctx.fill(); ctx.restore();
  // dust motes
  for (let i = 0; i < 30; i++) { const t = (f * 0.003 + hsh(i)) % 1; circ(ctx, 1100 + hsh(i + 5) * 400 + Math.sin(t * 8 + i) * 20, 300 + t * 600, 2); ctx.fillStyle = 'rgba(255,255,240,0.5)'; ctx.fill(); }
}
function steamPuff(ctx, x, y, f, s = 1, period = 70) { const t = (f % period) / period; if (t > 0.7) return; const a = Math.sin(t / 0.7 * Math.PI); ctx.save(); ctx.fillStyle = `rgba(240,240,245,${0.35 * a})`; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(x + t * 80 * s + i * 14 * s, y - t * 40 * s - i * 6, (16 + t * 40 + i * 6) * s, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); }
// ---- village fountain ----
function cesme(ctx, x, y, s, f, broken = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = grad(ctx, 0, -520, 0, 0, [[0, '#b8ac98'], [1, '#8a806e']]); rr(ctx, -260, -520, 520, 400, 10); ctx.fill(); texture(ctx, -260, -520, 520, 400, 0.25); ctx.strokeStyle = 'rgba(60,50,40,0.4)'; ctx.lineWidth = 3; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-260, -520 + i * 80); ctx.lineTo(260, -520 + i * 80); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-200, -520); ctx.quadraticCurveTo(0, -640, 200, -520); ctx.fillStyle = '#9a8e7a'; ctx.fill(); ctx.fillStyle = '#f2f4f8'; ctx.beginPath(); ctx.moveTo(-270, -520); ctx.quadraticCurveTo(0, -660, 270, -520); ctx.lineTo(260, -505); ctx.quadraticCurveTo(0, -620, -260, -505); ctx.fill();
  ctx.fillStyle = grad(ctx, 0, -150, 0, 0, [[0, '#9a8e7a'], [1, '#6a604e']]); rr(ctx, -330, -150, 660, 150, 8); ctx.fill(); ctx.fillStyle = broken ? '#5a6a7a' : '#dfe8f0'; rr(ctx, -310, -150, 620, 30, 6); ctx.fill();
  rr(ctx, -16, -330, 32, 60, 6); ctx.fillStyle = '#6a6a6a'; ctx.fill();
  if (!broken) { ctx.fillStyle = 'rgba(230,240,250,0.95)'; ctx.beginPath(); ctx.moveTo(-16, -272); ctx.lineTo(16, -272); ctx.lineTo(4, -190); ctx.lineTo(-4, -190); ctx.fill(); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-230 + i * 90, -122); ctx.lineTo(-218 + i * 90, -122); ctx.lineTo(-224 + i * 90, -60 - hsh(i) * 30); ctx.fill(); } }
  else { const t = (f % 20) / 20; ctx.strokeStyle = 'rgba(200,220,240,0.85)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -272); ctx.quadraticCurveTo(10, -230, 6, -150); ctx.stroke(); }
  ctx.restore(); }
function gugum(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.quadraticCurveTo(-110, -110, -50, -170); ctx.lineTo(-30, -240); ctx.lineTo(30, -240); ctx.lineTo(50, -170); ctx.quadraticCurveTo(110, -110, 60, 0); ctx.closePath(); ctx.fillStyle = grad(ctx, -100, 0, 100, 0, [[0, '#8a4a22'], [0.45, '#e09050'], [1, '#7a3a1a']]); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#4a2410'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(50, -170); ctx.quadraticCurveTo(140, -190, 100, -80); ctx.lineWidth = 10; ctx.stroke(); ctx.beginPath(); ctx.moveTo(30, -230); ctx.lineTo(90, -260); ctx.lineWidth = 12; ctx.strokeStyle = '#a85a2a'; ctx.stroke(); ctx.restore(); }
// ---- roller stone (loğ taşı) ----
function logTasi(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.save(); ctx.rotate(0); ctx.fillStyle = grad(ctx, 0, -110, 0, 0, [[0, '#a8a090'], [1, '#6a6458']]); rr(ctx, -150, -110, 300, 110, 50); ctx.fill(); texture(ctx, -150, -110, 300, 110, 0.3); ctx.strokeStyle = 'rgba(40,36,30,0.6)'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { const xx = -140 + ((i * 80 + rot * 60) % 300 + 300) % 300; ctx.beginPath(); ctx.moveTo(xx, -105); ctx.quadraticCurveTo(xx + 8, -55, xx, -5); ctx.stroke(); } ctx.restore();
  ctx.strokeStyle = '#5a3e24'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-160, -55); ctx.lineTo(-260, -230); ctx.moveTo(160, -55); ctx.lineTo(100, -240); ctx.moveTo(-260, -230); ctx.lineTo(100, -240); ctx.stroke(); ctx.restore(); }
function roofScene(ctx, f, o = {}) { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, 500, [[0, '#8fb0d4'], [1, '#e8eef4']]); ctx.fillRect(0, 0, W, H); ridge(ctx, 330, 70, 1.7, '#c8d0dc'); ridge(ctx, 420, 40, 3.9, '#e4e8f0');
  for (let i = 0; i < 8; i++) { const x = -150 + i * 280 + hsh(i + 50) * 60, w = 240 + hsh(i) * 80, top = 520 + hsh(i + 7) * 60; earthHouse(ctx, x, top + 120, w, 120, { lit: 0, chimney: hsh(i) > 0.4, wall: '#a08468' }); if (o.people && i % 2) { PP(ctx, x + w * 0.5, top - 4, 0.16, BABAK, { seed: 200 + i, blink: 0, mouth: 'flat' }, f); } if (hsh(i) > 0.4) smoke(ctx, x + w * 0.25 + 17, top - 80, f + i * 50, 0.25, 0.6); }
  // foreground roof
  ctx.fillStyle = '#f4f6fa'; ctx.fillRect(0, 760, W, H - 760); ctx.fillStyle = 'rgba(140,150,175,0.25)'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(hsh(i + 70) * W, 820 + hsh(i) * 200, 260, 14, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#6a5038'; ctx.fillRect(0, 752, W, 14); texture(ctx, 0, 0, W, H, 0.05); }
// ---- sled hill ----
function hill(ctx, f, o = {}) { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, 600, [[0, '#9ab8d8'], [1, '#eef2f6']]); ctx.fillRect(0, 0, W, H); ridge(ctx, 300, 60, 0.7, '#cad2de'); for (let i = 0; i < 6; i++) earthHouse(ctx, 980 + i * 160, 520 + i * 6, 140, 70, { wins: 1, lit: 0 }); ctx.fillStyle = '#f6f8fb'; ctx.beginPath(); ctx.moveTo(-100, 280); ctx.quadraticCurveTo(700, 360, 1300, 800); ctx.lineTo(2100, 1000); ctx.lineTo(2100, 1200); ctx.lineTo(-100, 1200); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(150,165,190,0.5)'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, 300 + i * 20); ctx.quadraticCurveTo(700, 380 + i * 20, 1400, 860 + i * 16); ctx.stroke(); } texture(ctx, 0, 0, W, H, 0.05); }
function sled(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = '#3a3a40'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(160, 0); ctx.quadraticCurveTo(200, 0, 200, -40); ctx.stroke(); ctx.fillStyle = '#9a6a3a'; for (let i = 0; i < 2; i++) { rr(ctx, -170, -60 - i * 4, 340, 26, 4); ctx.fill(); } ctx.fillStyle = '#7a4a24'; for (const xx of [-120, 110]) ctx.fillRect(xx, -40, 16, 40); ctx.restore(); }
function sack(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -180, -50, 360, 60, 14); ctx.fillStyle = '#f0ede2'; ctx.fill(); ctx.strokeStyle = '#8a8a80'; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = '#2a6a3a'; ctx.font = 'bold 34px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('GÜBRE', 0, -8); ctx.restore(); }
// ---- banknotes in handkerchief / knitted socks ----
function woolSock(ctx, x, y, s, rot = 0, col = '#c8c0b0', done = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.save(); ctx.beginPath(); ctx.rect(-80, -10, 400, 420 * done); ctx.clip(); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(60, 230); ctx.quadraticCurveTo(64, 300, 160, 300); ctx.quadraticCurveTo(220, 310, 210, 370); ctx.lineTo(-30, 370); ctx.quadraticCurveTo(-66, 350, -60, 280); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#5a5248'; ctx.stroke(); ctx.strokeStyle = 'rgba(90,80,70,0.35)'; ctx.lineWidth = 3; for (let yy = 20; yy < 360; yy += 22) for (let xx = -56; xx < 200; xx += 22) { if (yy < 240 && xx > 56) continue; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 11, yy + 10); ctx.lineTo(xx + 22, yy); ctx.stroke(); } ctx.fillStyle = '#a8322a'; ctx.fillRect(-60, 30, 120, 18); ctx.fillRect(-60, 70, 120, 10); ctx.restore(); ctx.restore(); }
function needles(ctx, x, y, s, f) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const a = Math.sin(f * 0.4) * 0.12; ctx.strokeStyle = '#c8ccd4'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.save(); ctx.rotate(-0.5 + a); ctx.beginPath(); ctx.moveTo(-160, 0); ctx.lineTo(160, 0); ctx.stroke(); ctx.restore(); ctx.save(); ctx.rotate(0.5 - a); ctx.beginPath(); ctx.moveTo(-160, 0); ctx.lineTo(160, 0); ctx.stroke(); ctx.restore(); ctx.restore(); }
function bowlSnow(ctx, x, y, s, pek = 0, f = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-200, -40); ctx.quadraticCurveTo(-190, 90, 0, 100); ctx.quadraticCurveTo(190, 90, 200, -40); ctx.closePath(); ctx.fillStyle = grad(ctx, -200, 0, 200, 0, [[0, '#a85a24'], [0.5, '#e0904a'], [1, '#a85a24']]); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#5a2a10'; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -40, 200, 46, 0, 0, Math.PI * 2); ctx.fillStyle = '#c8783a'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -60, 180, 60, 0, Math.PI, 0); ctx.ellipse(0, -46, 180, 34, 0, 0, Math.PI); ctx.fillStyle = '#fbfcff'; ctx.fill();
  if (pek > 0) { ctx.save(); ctx.globalAlpha = 0.92; ctx.fillStyle = '#4a1a10'; ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = (40 + Math.sin(i * 3) * 18) * pek * 2.2; ctx.lineTo(Math.cos(a) * r * 1.6, -80 + Math.sin(a) * r * 0.5); } ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,200,150,0.4)'; ctx.beginPath(); ctx.ellipse(-30, -88, 30 * pek, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  ctx.restore(); }
function film7(ctx, f) { screen(ctx);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(210,170,110,0.18)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.07; ctx.drawImage(grainLayer()[f % 6], 0, 0, W, H); ctx.restore();
  const gg = ctx.createRadialGradient(960, 540, 520, 960, 540, 1180); gg.addColorStop(0, 'rgba(20,14,10,0)'); gg.addColorStop(1, 'rgba(20,14,10,0.42)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = `rgba(20,14,6,${0.015 + 0.012 * Math.sin(f * 1.3) * Math.sin(f * 0.31)})`; ctx.fillRect(0, 0, W, H); }
function txtC(ctx, t, x, y, size, col, a = 1, font = '"DejaVu Serif", serif') { screen(ctx); ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `bold ${size}px ${font}`; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 24; ctx.fillStyle = col; ctx.fillText(t, x, y); ctx.restore(); }
const FC = (ctx, x, fy, s, z, dy = 0) => V(ctx, z, x, fy - 420 * s + dy);
function coatOn(ctx, x, fy, s) { ctx.save(); ctx.translate(x, fy); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-215, -290); ctx.quadraticCurveTo(0, -330, 215, -290); ctx.lineTo(250, -40); ctx.lineTo(-250, -40); ctx.closePath(); ctx.fillStyle = '#4a3a2a'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-70, -310); ctx.lineTo(0, -190); ctx.lineTo(70, -310); ctx.lineWidth = 5; ctx.stroke(); ctx.fillStyle = '#f2f4f8'; ctx.beginPath(); ctx.ellipse(-130, -300, 60, 12, -0.2, 0, Math.PI * 2); ctx.ellipse(130, -300, 60, 12, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
function bag(ctx, x, y, s, f) { ctx.save(); ctx.translate(x, y + Math.sin(f * 0.3) * 4); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-110, -200); ctx.lineTo(110, -200); ctx.lineTo(130, 0); ctx.lineTo(-130, 0); ctx.closePath(); ctx.fillStyle = 'rgba(230,236,240,0.55)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(90,100,110,0.8)'; ctx.stroke(); rr(ctx, -90, -150, 120, 150, 4); ctx.fillStyle = 'rgba(60,90,160,0.7)'; ctx.fill(); rr(ctx, -40, -170, 120, 170, 4); ctx.fillStyle = 'rgba(200,60,50,0.7)'; ctx.fill(); rr(ctx, 30, -120, 80, 120, 4); ctx.fillStyle = 'rgba(220,200,120,0.75)'; ctx.fill(); ctx.strokeStyle = 'rgba(90,100,110,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(-50, -200, 34, Math.PI, 0); ctx.arc(50, -200, 34, Math.PI, 0); ctx.stroke(); ctx.restore(); }
function feetSnow(ctx, f, k, p) { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#7a8296'], [1, '#c4cad8']]); ctx.fillRect(0, 0, W, H); V(ctx, 1.9, 960, 860); const ph = k * 0.18; for (const [dx, o] of [[-110, 0], [110, Math.PI]]) { const lift = Math.max(0, Math.sin(ph + o)) * 120, fx = 960 + dx + Math.sin(ph + o) * 40; rr(ctx, fx - 46, 560 - lift, 92, 300, 30); ctx.fillStyle = '#4a4a56'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); lastik(ctx, fx, 900 - lift, 0.9); }
  screen(ctx); ctx.fillStyle = grad(ctx, 0, 800, 0, H, [[0, 'rgba(236,240,246,0.97)'], [1, '#f4f6fa']]); ctx.beginPath(); ctx.moveTo(0, 820); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 800 + Math.sin(x * 0.01 + k * 0.03) * 18); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill(); texture(ctx, 0, 780, W, 300, 0.06); for (let i = 0; i < 14; i++) { const t = ((k * 0.05 + hsh(i)) % 1); circ(ctx, 800 + hsh(i + 2) * 320, 820 - t * 160, 6); ctx.fillStyle = `rgba(255,255,255,${1 - t})`; ctx.fill(); } }
// ================= Yol Kapandı — yeni karakterler ve sahne yardımcıları =================
function floorW(ctx) { ctx.fillStyle = '#6a4a30'; ctx.fillRect(-400, 860, 2800, 800); ctx.fillStyle = '#8a2a22'; ctx.fillRect(160, 860, 1640, 300); ctx.strokeStyle = '#d8a84a'; ctx.lineWidth = 8; ctx.strokeRect(180, 876, 1600, 268); }
const MUHTR = Object.assign({}, SOFOR, { cap: '#5a4a3a', topCol: '#2e3a4a' });
const RIZA = Object.assign({}, BABAK, { cap: '#2a2a2a', topCol: '#5a3a2a' });
const OMER = Object.assign({}, DEDE, { cap: '#e8e4da', topCol: '#4a4a52' });
const KOY1 = Object.assign({}, BABAK, { cap: '#4a3a2a', topCol: '#3a4a3a' });
const KOY2 = Object.assign({}, SOFOR, { cap: '#3a3a4a', topCol: '#6a5a3a' });
const KOY3 = Object.assign({}, DEDE, { cap: '#2a2a2a', topCol: '#3a3a44' });
const KIDV = Object.assign({}, KARDES, { topCol: '#5a6a8a' });
const KIDW = Object.assign({}, KARDES, { topCol: '#7a4a3a' });
const famRow = (ctx, f, o = {}) => { PP(ctx, 560, 1000, 0.62, DEDE, { seed: 140, blink: blinkAt(f, 140), mouth: 'flat', lookX: 0.3, lookY: 0.4 }, f); PP(ctx, 800, 990, 0.6, BABAK, { seed: 90, blink: blinkAt(f, 90), mouth: 'flat', lookY: 0.5, lookX: o.babaLook ?? 0 }, f); PP(ctx, 1080, 1000, 0.46, BOYB, { seed: 1, blink: blinkAt(f, 1), mouth: o.boy ?? 'flat', lookY: 0.5, lookX: o.boyLook ?? -0.2 }, f); PP(ctx, 1260, 1000, 0.38, KARDES, { seed: 160, blink: o.sick ? 0.5 : blinkAt(f, 160), mouth: 'flat', lookY: 0.4, lookX: -0.4, blush: o.sick ? 1 : 0 }, f); PP(ctx, 1440, 1000, 0.6, NINE, { seed: 150, blink: blinkAt(f, 150), mouth: 'flat', lookX: -0.5, lookY: 0.4 }, f); };
function kase(ctx, x, y, s, kind = 'bulgur') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 0, 170, 52); fs(ctx, kind === 'fasulye' ? '#b8482a' : '#d8b25a', 5); const n = 60; for (let i = 0; i < n; i++) { const a = hsh(i) * 6.28, r = Math.sqrt(hsh(i + 7)) * 150; ell(ctx, Math.cos(a) * r, Math.sin(a) * r * 0.3, kind === 'fasulye' ? 13 : 6, kind === 'fasulye' ? 8 : 4); fs(ctx, kind === 'fasulye' ? '#f2ead8' : '#b88a3a', 0); } ctx.beginPath(); ctx.moveTo(-180, 0); ctx.quadraticCurveTo(-150, 140, 0, 150); ctx.quadraticCurveTo(150, 140, 180, 0); fs(ctx, '#e8e2d4', 5); ctx.restore(); }
function bread(ctx, x, y, r, rot = 0, half = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); if (half) { ctx.arc(0, 0, r, Math.PI * 0.5, Math.PI * 1.5); ctx.lineTo(8, -r * 0.6); ctx.lineTo(-6, -r * 0.1); ctx.lineTo(10, r * 0.4); ctx.closePath(); } else ctx.arc(0, 0, r, 0, 7); fs(ctx, '#d9a85a', 5); for (let i = 0; i < 9; i++) { const a = hsh(i + 3) * 6.28, rr2 = hsh(i + 11) * r * 0.7; if (half && Math.cos(a) > 0) continue; ell(ctx, Math.cos(a) * rr2, Math.sin(a) * rr2, r * 0.09, r * 0.06); fs(ctx, '#8a5a24', 0); } ctx.restore(); }
function tin(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -90, -220, 180, 220, 8); fs(ctx, '#a8acb0', 5); for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-90, -220 + i * 55); ctx.lineTo(90, -220 + i * 55); ctx.lineWidth = 3; ctx.strokeStyle = '#7a7e84'; ctx.stroke(); } ctx.restore(); }
function battery(ctx, x, y, s, rot = 0, hot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -40, -110, 80, 220, 10); fs(ctx, '#2a2a30', 5); rr(ctx, -40, -110, 80, 90, 10); fs(ctx, '#c8302a', 0); rr(ctx, -16, -128, 32, 20, 4); fs(ctx, '#b8b8b8', 4); ctx.fillStyle = '#fff'; ctx.font = 'bold 34px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('1,5V', 0, 50); if (hot) { ctx.globalAlpha = hot * 0.5; ell(ctx, 0, 0, 60, 130); fs(ctx, 'rgba(255,140,60,0.5)', 0); } ctx.restore(); }
function newspaper(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -360, -250, 720, 500, 4); fs(ctx, '#ece6d6', 5); ctx.fillStyle = '#1a1a1a'; ctx.font = 'bold 64px "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.fillText('GÜNDEM', 0, -170); ctx.fillRect(-330, -150, 660, 6); ctx.font = 'bold 50px "DejaVu Sans", sans-serif'; ctx.fillText('DERBİDE NEFESLER', 0, -80); ctx.fillText('KESİLDİ', 0, -25); ctx.fillStyle = '#9a9488'; rr(ctx, -330, 20, 300, 200, 4); ctx.fill(); for (let i = 0; i < 8; i++) { ctx.fillStyle = '#6a665e'; ctx.fillRect(0, 30 + i * 24, 330 - (i % 3) * 40, 9); } ctx.restore(); }
function wolf(ctx, x, y, s, f, dir = 1, walk = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const ph = f * 0.35 * walk; ctx.fillStyle = '#1c1e26';
  for (const [lx, o] of [[-110, 0], [-80, Math.PI], [90, Math.PI], [120, 0]]) { ctx.save(); ctx.translate(lx, -70); ctx.rotate(Math.sin(ph + o) * 0.35 * walk); ctx.fillRect(-9, 0, 18, 80); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(0, -110, 150, 55, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(110, -140); ctx.lineTo(200, -170); ctx.lineTo(250, -140); ctx.lineTo(205, -105); ctx.lineTo(120, -90); ctx.fill(); ctx.beginPath(); ctx.moveTo(190, -165); ctx.lineTo(205, -205); ctx.lineTo(220, -160); ctx.fill(); ctx.beginPath(); ctx.moveTo(-140, -125); ctx.quadraticCurveTo(-230, -110, -250, -40); ctx.lineTo(-225, -45); ctx.quadraticCurveTo(-200, -95, -140, -95); ctx.fill();
  circ(ctx, 214, -150, 6); ctx.fillStyle = '#ffd86a'; ctx.fill(); ctx.restore(); const m = ctx.getTransform(); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, m.a * (x + 214 * s * dir) + m.e, m.d * (y - 150 * s) + m.f, 22 * m.a * s * 4, 'rgba(255,220,110,A)', 0.5); ctx.restore(); }
function paws(ctx, x0, y0, x1, y1, n, s = 1) { for (let i = 0; i < n; i++) { const t = i / (n - 1), x = lerp(x0, x1, t) + (i % 2 ? 22 : -22) * s, y = lerp(y0, y1, t); ctx.fillStyle = 'rgba(110,120,140,0.75)'; ell(ctx, x, y, 22 * s, 16 * s); ctx.fill(); for (let j = 0; j < 4; j++) { ell(ctx, x - 18 * s + j * 12 * s, y - 22 * s - (j === 1 || j === 2 ? 6 * s : 0), 6 * s, 7 * s); ctx.fill(); } } }
function greyder(ctx, x, y, s, f, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip ? -1 : 1), s); const Y = '#e8b820';
  for (const wx of [-380, 300, 420]) { circ(ctx, wx, -80, 85); fs(ctx, '#1e1e22', 6); circ(ctx, wx, -80, 34); fs(ctx, '#6a6a6a', 4); }
  rr(ctx, -470, -260, 980, 90, 12); fs(ctx, Y, 6); rr(ctx, 160, -520, 300, 270, 14); fs(ctx, Y, 6); rr(ctx, 190, -490, 240, 140, 8); fs(ctx, o.cab ? '#e8d8a8' : '#5a6a7a', 4);
  rr(ctx, -200, -330, 300, 80, 10); fs(ctx, '#c89a18', 5); ctx.beginPath(); ctx.moveTo(-560, -10); ctx.quadraticCurveTo(-600, -120, -560, -220); ctx.lineTo(-520, -220); ctx.lineTo(-520, -10); ctx.closePath(); fs(ctx, '#8a8a90', 6);
  ctx.fillStyle = '#1a1a1a'; ctx.font = 'bold 40px "DejaVu Sans", sans-serif'; ctx.fillText('K.G.M.', -150, -200); rr(ctx, 300, -560, 30, 40, 4); fs(ctx, '#e86a20', 3);
  ctx.restore(); if (o.lights !== 0) { const m = ctx.getTransform(); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; for (const hx of [-470, -470]) { glow(ctx, m.a * (x + hx * s * (o.flip ? -1 : 1)) + m.e, m.d * (y - 230 * s) + m.f, 260 * m.a * s * 2, 'rgba(255,236,170,A)', 0.8 * (o.lights ?? 1)); } ctx.restore(); } }
function mule(ctx, x, y, s, f, dir = 1, walk = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const ph = f * 0.25 * walk; ctx.fillStyle = '#5a4434'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  for (const [lx, o] of [[-120, 0], [-90, Math.PI], [100, Math.PI], [130, 0]]) { ctx.save(); ctx.translate(lx, -180); ctx.rotate(Math.sin(ph + o) * 0.3 * walk); rr(ctx, -12, 0, 24, 180, 8); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(0, -230, 180, 80, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(130, -270); ctx.lineTo(200, -400); ctx.lineTo(290, -360); ctx.lineTo(300, -300); ctx.lineTo(160, -190); ctx.closePath(); ctx.fill(); ctx.stroke(); for (const ex of [205, 225]) { ctx.beginPath(); ctx.ellipse(ex, -430, 12, 40, 0.2, 0, 7); ctx.fill(); ctx.stroke(); } circ(ctx, 250, -360, 6); ctx.fillStyle = '#111'; ctx.fill(); rr(ctx, -120, -320, 200, 60, 10); ctx.fillStyle = '#8a2a22'; ctx.fill(); ctx.restore(); }
function snowDoor(ctx, f, k, o = {}) { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#4a3424'], [1, '#2e2016']]); ctx.fillRect(0, 0, W, H); texture(ctx, 0, 0, W, H, 0.2); V(ctx, o.z ?? 1, 960, o.cy ?? 540);
  const op = clamp(o.open ?? 1); rr(ctx, 660, 120, 600, 900, 6); ctx.fillStyle = '#cfd8e4'; ctx.fill(); const sy = o.snowY ?? 520; ctx.beginPath(); ctx.moveTo(660, sy + 30); for (let xx = 660; xx <= 1260; xx += 40) ctx.lineTo(xx, sy + Math.sin(xx * 0.03) * 18 + (o.dug ? Math.max(0, 1 - Math.abs(xx - 960) / 220) * (1020 - sy) * clamp(o.dug) : 0)); ctx.lineTo(1260, 1020); ctx.lineTo(660, 1020); ctx.closePath(); ctx.fillStyle = grad(ctx, 0, sy, 0, 1020, [[0, '#ffffff'], [1, '#dfe6ee']]); ctx.fill(); ctx.strokeStyle = 'rgba(160,175,195,0.6)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(680, sy + 80 + i * 70); ctx.lineTo(1240, sy + 70 + i * 72); ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.moveTo(660, 120); ctx.lineTo(660 - 420 * op, 60); ctx.lineTo(660 - 420 * op, 1080); ctx.lineTo(660, 1020); ctx.closePath(); ctx.fillStyle = '#5a3a22'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); ctx.lineWidth = 14; ctx.strokeStyle = '#3a2618'; ctx.strokeRect(660, 120, 600, 900); }
function shovelP(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -8, -300, 16, 300, 6); fs(ctx, '#8a6a3a', 4); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(50, 110); ctx.quadraticCurveTo(0, 130, -50, 110); ctx.closePath(); fs(ctx, '#7a7e86', 4); ctx.restore(); }
function sackOpen(ctx, x, y, s, lvl) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 0, 330, 220); fs(ctx, '#e8dcc0', 7); ell(ctx, 0, 10, 280, 180); fs(ctx, '#3a2c20', 0); ell(ctx, 0, 60 - lvl * 40, 120 + lvl * 140, 70 + lvl * 90); fs(ctx, '#f6f3ec', 0); ctx.strokeStyle = 'rgba(200,190,170,0.6)'; ctx.lineWidth = 3; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 300, Math.sin(a) * 200); ctx.lineTo(Math.cos(a) * 330, Math.sin(a) * 220); ctx.stroke(); } ctx.restore(); }
function lace(ctx, x, y, w) { ctx.save(); ctx.fillStyle = '#f4f0e6'; rr(ctx, x - w / 2, y - 20, w, 40, 6); ctx.fill(); for (let i = 0; i < w / 40; i++) { circ(ctx, x - w / 2 + 20 + i * 40, y + 26, 14); ctx.fill(); } ctx.fillStyle = 'rgba(200,190,170,0.7)'; for (let i = 0; i < w / 40; i++) { circ(ctx, x - w / 2 + 20 + i * 40, y, 6); ctx.fill(); } ctx.restore(); }
function tally(ctx, x, y, n, s = 1) { ctx.save(); ctx.strokeStyle = '#1a1410'; ctx.lineCap = 'round'; ctx.lineWidth = 9 * s; for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), j = i % 5, gx = x + g * 120 * s; ctx.beginPath(); if (j < 4) { ctx.moveTo(gx + j * 22 * s, y); ctx.lineTo(gx + j * 22 * s + 4, y + 110 * s); } else { ctx.moveTo(gx - 10 * s, y + 90 * s); ctx.lineTo(gx + 80 * s, y + 20 * s); } ctx.stroke(); } ctx.restore(); }
function waves(ctx, x, y, f, a = 1, big = 1) { ctx.save(); ctx.strokeStyle = `rgba(255,230,160,${0.6 * a})`; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { const r = 60 + ((f * 2 * big + i * 40) % 120) * big; ctx.globalAlpha = a * (1 - ((f * 2 * big + i * 40) % 120) / 120); ctx.beginPath(); ctx.arc(x, y, r, -0.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r, Math.PI - 0.6, Math.PI + 0.6); ctx.stroke(); } ctx.restore(); }
function bundle(ctx, x, y, s, f, P = KARDES, S = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 0, 260, 110); fs(ctx, '#8a3a4a', 6); ctx.strokeStyle = '#d8a84a'; ctx.lineWidth = 6; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 80, -100); ctx.lineTo(i * 80 + 30, 100); ctx.stroke(); } ctx.restore(); }
function windowView(ctx, f, k, o = {}) { screen(ctx); ctx.fillStyle = '#0e1220'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.beginPath(); ctx.rect(360, 100, 1200, 880); ctx.clip(); sky(ctx, '#0a1024', '#2a3a5a'); ctx.fillStyle = '#c8d4e8'; ctx.beginPath(); ctx.moveTo(360, 760); ctx.quadraticCurveTo(900, 520, 1560, 640); ctx.lineTo(1560, 980); ctx.lineTo(360, 980); ctx.closePath(); ctx.fill(); circ(ctx, 1330, 260, 60); ctx.fillStyle = '#f2f0e0'; ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 1330, 260, 260, 'rgba(220,230,255,A)', 0.4); ctx.restore(); if (o.wolves) { for (const [wx, wy, ws, d] of [[760, 650, 0.32, 1], [960, 610, 0.36, 1], [1140, 600, 0.3, -1]]) wolf(ctx, wx + (o.wolves === 2 ? -k * 0.8 : Math.sin(f * 0.05 + wx) * 20), wy, ws, f, d, 0.6); screen(ctx); } ctx.restore(); if (o.wipe !== undefined && o.wipe < 1) { ctx.save(); ctx.fillStyle = 'rgba(196,202,214,0.82)'; ctx.beginPath(); ctx.rect(360, 100, 1200, 880); ctx.arc(960, 560, 60 + o.wipe * 640, 0, 7, true); ctx.fill('evenodd'); ctx.restore(); } ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 40; ctx.strokeRect(360, 100, 1200, 880); ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(960, 100); ctx.lineTo(960, 980); ctx.moveTo(360, 540); ctx.lineTo(1560, 540); ctx.stroke(); }
// muhtar odası: erkekler ve ortada radyo
const MEN = [[MUHTR, 240, 210], [KOY1, 470, 220], [OMER, 700, 230], [BABAK, 1220, 90], [RIZA, 1450, 240], [KOY2, 1680, 250]];
function oda(ctx, f, o = {}) { room(ctx, f, { noRadio: 1, dim: o.dim ?? 0.34, fire: 1 }); V(ctx, o.z ?? 1, o.cx ?? 960, o.cy ?? 540); const lean = o.lean ?? 0, react = o.react ?? 0;
  MEN.forEach(([P, x, seed], i) => { if (o.skip && o.skip.includes(i)) return; const up = react && i % 2 === (react > 0 ? 0 : 1) ? Math.abs(Math.sin(f * 0.25)) * 30 : 0; PP(ctx, x + lean * (960 - x) * 0.06, 990 - up, 0.6, P, { seed, blink: o.freeze ? 0 : blinkAt(f, seed), mouth: o.mouth ? o.mouth(i) : 'flat', open: 0.5, lookX: (960 - x) / 900, lookY: 0.5, brows: o.brows ?? null, armR: up ? [160, -420] : undefined }, f); });
  if (o.kids) [[KIDV, 1880], [BOYB, 1790], [KIDW, 1700]].forEach(([P, x], i) => PP(ctx, x, 1000, 0.42, P, { seed: 300 + i, blink: blinkAt(f, 300 + i), mouth: 'flat', lookX: -0.8, lookY: 0.4 }, f));
  if (o.fans) { ctx.save(); for (const [x, c1, c2] of [[470, '#f2d22a', '#2a3a8a'], [1450, '#f2d22a', '#c8202a']]) { for (let j = 0; j < 6; j++) { ctx.fillStyle = j % 2 ? c1 : c2; ctx.fillRect(x - 90 + j * 30, 830, 30, 26); } } ctx.restore(); }
  floorW(ctx); lace(ctx, 960, 960, 420); radio(ctx, 960, 960, o.rs ?? 0.55, f, o.on ?? 1); }
// greyder/kafile sahnesi
function convoy(ctx, f, k, o = {}) { snowRoad(ctx, f, { dark: o.dark ?? 0.85, px: 1400, scroll: o.scroll ?? k * 1.2 }); V(ctx, o.z ?? 1, o.cx ?? 960, o.cy ?? 540); const w = (o.walk ?? 1);
  const x0 = o.x0 ?? 300; [[KOY1, 0], [RIZA, 110], [KOY2, 220], [KOY3, 330]].forEach(([P, dx], i) => { const sw = Math.sin(f * 0.18 + i) * 0.5; PP(ctx, x0 + 900 + dx * 0.9, 1010, 0.36, P, { seed: 200 + i, walk: f * 0.15 * w, blink: 0, mouth: 'flat', lookX: 0.8, lookY: 0.3, armR: [150, -150 + sw * 120], armL: [60, -160 + sw * 120] }, f); });
  mule(ctx, x0 + 600, 1020, 0.42, f, 1, w); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 + 520, 930); ctx.lineTo(x0 + 420, 990); ctx.stroke(); sled(ctx, x0 + 330, 1030, 0.6, 0); bundle(ctx, x0 + 330, 985, 0.4, f);
  PP(ctx, x0 + 250, 1020, 0.36, BABAK, { seed: 90, walk: f * 0.15 * w, blink: 0, mouth: 'flat', lookX: 0.6, lookY: 0.4 }, f); PP(ctx, x0 + 420, 1035, 0.3, BOYB, { seed: 1, walk: f * 0.15 * w, blink: 0, mouth: 'flat', lookX: -0.4, lookY: 0.5, armR: [120, -200] }, f); lantern(ctx, x0 + 475, 1000, 0.22, f, 1); }
function hookHouse(ctx, f, o = {}) { villageScene(ctx, f, { dark: o.dark ?? 0.85, lit: 1 }); }
// ================= Kuma — karakterler ve yardımcılar =================
const ANNE = Object.assign({}, MOMH, { skin: '#d6a47a', topCol: '#7a4c6a', scarf: '#e8dcc0' });
const ANNES = Object.assign({}, ANNE, { skin: '#cfae8e' });
const KUMA = Object.assign({}, MOMH, { skin: '#e2ae80', topCol: '#3e6a5a', botCol: '#2e4a52', scarf: '#b8484a', hairCol: '#2a1a12' });
const CU = (ctx, f, p, P, seed, S, bg, x = 960, z0 = 2.2, z1 = 2.35) => { bg(); FC(ctx, x, 1100, 1, lerp(z0, z1, p)); PP(ctx, x, 1100, 1.0, P, Object.assign({ seed, blink: blinkAt(f, seed), mouth: 'flat' }, S), f); };
const talkM = (f, on = 1) => on && Math.sin(f * 0.5) > -0.2 ? 'talk' : 'flat';
const RM = (ctx, f, d = 0.34, o = {}) => room(ctx, f, Object.assign({ dim: d, noRadio: 1 }, o));
function guz(ctx, a = 1) { screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = `rgba(230,140,50,${0.55 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(255,236,200,${0.25 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function tekne(ctx, x, y, s, f, knead = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-300, -60); ctx.lineTo(300, -60); ctx.lineTo(250, 60); ctx.lineTo(-250, 60); ctx.closePath(); fs(ctx, '#8a5a30', 7); ctx.fillStyle = '#6a4220'; ctx.fillRect(-280, -60, 560, 16); const sq = knead ? Math.sin(f * 0.25) * 12 : 0; ell(ctx, 0, -70 + sq * 0.3, 190 - sq, 60 + sq * 0.5); fs(ctx, '#f2e6cc', 5); ctx.restore(); }
function tandir(ctx, x, y, s, f, fire = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 0, 260, 70); fs(ctx, '#a8744a', 7); ell(ctx, 0, -6, 190, 46); fs(ctx, '#2a1408', 0); if (fire) { ell(ctx, 0, -2, 150, 32); ctx.fillStyle = `rgba(255,${120 + 40 * Math.sin(f * 0.4)},40,0.9)`; ctx.fill(); } ctx.restore(); if (fire) { const m = ctx.getTransform(); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, m.a * x + m.e, m.d * (y - 60 * s) + m.f, 340 * m.a * s, 'rgba(255,140,50,A)', 0.55); ctx.restore(); } }
function bowlA(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 0, 110, 32); fs(ctx, '#f4f2ea', 5); ctx.beginPath(); ctx.moveTo(-115, 0); ctx.quadraticCurveTo(-95, 100, 0, 104); ctx.quadraticCurveTo(95, 100, 115, 0); fs(ctx, '#3a6aa0', 5); ctx.restore(); }
function cup(ctx, x, y, s, steam, f) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-40, -90); ctx.lineTo(40, -90); ctx.lineTo(30, 0); ctx.lineTo(-30, 0); ctx.closePath(); ctx.fillStyle = 'rgba(220,230,240,0.55)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-36, -60); ctx.lineTo(36, -60); ctx.lineTo(30, 0); ctx.lineTo(-30, 0); ctx.closePath(); ctx.fillStyle = 'rgba(200,140,40,0.85)'; ctx.fill(); ctx.restore(); if (steam) steamPuff(ctx, x, y - 110 * s, f, s * 1.2, 30); }
function nightSky(ctx, f) { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#070b1c'], [0.7, '#18223e'], [1, '#2a3452']]); ctx.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { const x = hsh(i) * W, y = hsh(i + 50) * H * 0.75, r = 0.8 + hsh(i + 9) * 2.4, tw = 0.5 + 0.5 * Math.sin(f * 0.05 + i); ctx.fillStyle = `rgba(255,255,240,${0.4 + 0.6 * tw * hsh(i + 3)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(160,170,220,0.06)'; ctx.beginPath(); ctx.ellipse(1200, 250, 900, 160, -0.35, 0, 7); ctx.fill(); ctx.restore(); }
function damScene(ctx, f, z = 1, cx = 960, cy = 540, o = {}) { nightSky(ctx, f); V(ctx, z, cx, cy); ctx.fillStyle = '#0e1222'; ctx.beginPath(); ctx.moveTo(-400, 760); ctx.quadraticCurveTo(500, 600, 1100, 720); ctx.quadraticCurveTo(1700, 820, 2400, 700); ctx.lineTo(2400, 1500); ctx.lineTo(-400, 1500); ctx.fill(); for (const [x, y] of [[240, 760], [520, 720], [1500, 780], [1760, 760]]) { earthHouse(ctx, x, y, 200, 110, { lit: 0.6, snow: 1, dark: 0.85 }); }
  PP(ctx, 820, 1120, 0.85, BABAK, { seed: 90, blink: o.blinkB ?? blinkAt(f, 90), mouth: o.babaTalk ? talkM(f) : 'flat', brows: 'worry', lookX: o.babaLook ?? 0.3, lookY: -0.2 }, f); PP(ctx, 1160, 1140, 0.62, BOYB, { seed: 1, blink: blinkAt(f, 1), mouth: 'flat', brows: o.boyBrow ?? 'worry', lookX: o.boyLook ?? -0.5, lookY: -0.2 }, f);
  ctx.fillStyle = '#3a2a1e'; ctx.fillRect(-400, 1010, 2800, 600); ctx.fillStyle = '#e8eef6'; ctx.beginPath(); ctx.moveTo(-400, 1015); for (let x = -400; x <= 2400; x += 60) ctx.lineTo(x, 1000 + Math.sin(x * 0.02) * 8); ctx.lineTo(2400, 1050); ctx.lineTo(-400, 1050); ctx.fill(); screen(ctx); nightTint(ctx, 0.25); }
function doorway(ctx, f, z = 1, o = {}) { snowDoor(ctx, f, 0, { z, snowY: 880, cy: o.cy ?? 540 }); screen(ctx); ctx.fillStyle = 'rgba(20,14,10,0.25)'; ctx.fillRect(0, 0, W, H); V(ctx, z, 960, o.cy ?? 540); PP(ctx, 960, 1060, 0.62, BOYB, Object.assign({ seed: 1, blink: blinkAt(f, 1), mouth: 'flat', lookY: 0.4, armR: [120, -200] }, o.S || {}), f); bundle(ctx, 1060, 960, 0.35, f); }
function kneadScene(ctx, f, z = 1, cx = 960, cy = 600, o = {}) { RM(ctx, f, 0.32); V(ctx, z, cx, cy); const sq = Math.sin(f * 0.25); PP(ctx, 960, 1060, 0.62, KUMA, Object.assign({ seed: 400, blink: blinkAt(f, 400), mouth: 'flat', lookY: 0.7, armR: [140, -200 + sq * 30], armL: [-140, -200 - sq * 30] }, o.S || {}), f); floorW(ctx); tekne(ctx, 960, 1010, 0.62, f, 1); }
function bedRoom(ctx, f, o = {}) { RM(ctx, f, o.dim ?? 0.4, { fire: o.fire ?? 0.5 }); V(ctx, o.z ?? 1.6, o.cx ?? 960, o.cy ?? 760); lying(ctx, 900, 960, 0.8, o.P ?? ANNES, Object.assign({ seed: 300, blink: blinkAt(f, 300), mouth: 'flat', lookY: -0.3 }, o.S || {}), f, '#6a3a4a'); }
const FAM = (ctx, f, o = {}) => { PP(ctx, 560, 1000, 0.6, NINE, { seed: 150, blink: blinkAt(f, 150), mouth: 'flat', lookX: 0.4, lookY: 0.4 }, f); PP(ctx, 780, 990, 0.6, BABAK, { seed: 90, blink: o.babaDown ? 1 : blinkAt(f, 90), mouth: 'flat', lookY: o.babaDown ? 0.9 : 0.4 }, f); PP(ctx, 1000, 1000, 0.46, BOYB, { seed: 1, blink: blinkAt(f, 1), mouth: 'flat', brows: 'worry', lookX: o.boyLook ?? 0.6, lookY: 0.3 }, f); PP(ctx, 1160, 1000, 0.36, KARDES, { seed: 160, blink: blinkAt(f, 160), mouth: o.sibTalk ? talkM(f) : 'smile', lookX: 0.5, lookY: 0.2 }, f); PP(ctx, 1380, 1000, 0.6, KUMA, { seed: 400, blink: blinkAt(f, 400), mouth: 'flat', lookX: -0.4, lookY: 0.6, armL: o.serve ? [-260, -160] : undefined }, f); };
// ================= Kuma 5 =================
function bottle(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -30, -110, 60, 110, 12); ctx.fillStyle = 'rgba(120,70,30,0.9)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); rr(ctx, -14, -150, 28, 42, 6); fs(ctx, '#d8d0c0', 4); ctx.restore(); }
function crack(ctx, f, z, cx, cy, inner, gapX = 960, gapW = 220) { inner(); screen(ctx); ctx.save(); ctx.fillStyle = '#0a0705'; ctx.fillRect(0, 0, gapX - gapW / 2, H); ctx.fillRect(gapX + gapW / 2, 0, W, H); ctx.fillStyle = '#3a2618'; ctx.fillRect(gapX - gapW / 2 - 60, 0, 60, H); ctx.fillRect(gapX + gapW / 2, 0, 60, H); ctx.restore(); }
const BOYG = Object.assign({}, BOYB, { top: 'shirt', topCol: '#d9d3c4' });           // kazaksız, ince gömlek
const KIDS3 = Object.assign({}, KIDW, { top: 'sweater', topCol: '#c8323a', top2Col: '#3f8f4a', top3Col: '#3b6fb5' }); // abisinin kazağıyla
const KIDY = Object.assign({}, KIDW, { shoes: null });
// ---- props ----
function fireBG(ctx, f, a = 1) { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#1a0e08'], [1, '#2a160a']]); ctx.fillRect(0, 0, W, H); ocak(ctx, 960, 1180, 2.4, f, 1); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 960, 760, 700, 'rgba(255,140,50,A)', 0.35 * a + Math.sin(f * 0.7) * 0.04); ctx.restore(); }
let _oc = null;
function burnDraw(ctx, b, draw, bx, by, bw, bh) { if (!_oc) { _oc = document.createElement('canvas'); } _oc.width = W; _oc.height = H; const o = _oc.getContext('2d'); o.setTransform(ctx.getTransform()); draw(o); if (b > 0) { o.globalCompositeOperation = 'source-atop'; const yb = by + bh / 2, yt = yb - bh * Math.min(1.3, b) * 1.1; const g = o.createLinearGradient(0, yb, 0, yt); g.addColorStop(0, 'rgba(18,8,4,1)'); g.addColorStop(0.82, 'rgba(40,16,6,0.97)'); g.addColorStop(0.9, 'rgba(255,150,40,1)'); g.addColorStop(0.95, 'rgba(120,70,30,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = g; o.fillRect(bx - bw, yt - 40, bw * 2, yb - yt + bh); } ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(_oc, 0, 0); ctx.restore(); }
function flames(ctx, x, y, w, f, s = 1) { ctx.save(); ctx.globalCompositeOperation = 'screen'; for (let i = 0; i < 9; i++) { const fx = x - w / 2 + (i + 0.5) * w / 9, h = (90 + 60 * Math.sin(f * 0.5 + i * 1.7)) * s; ctx.beginPath(); ctx.moveTo(fx - 26 * s, y); ctx.quadraticCurveTo(fx - 20 * s, y - h * 0.6, fx + Math.sin(f * 0.3 + i) * 12, y - h); ctx.quadraticCurveTo(fx + 20 * s, y - h * 0.6, fx + 26 * s, y); ctx.fillStyle = i % 2 ? 'rgba(255,170,60,0.75)' : 'rgba(255,110,30,0.7)'; ctx.fill(); } ctx.restore(); }
function kitap(ctx, x, y, s, rot = 0, title = 'OKUMA KİTABI', burn = 0, open = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (open) { rr(ctx, -330, -200, 660, 400, 10); fs(ctx, '#8a3a2a', 6); rr(ctx, -310, -186, 300, 372, 4); fs(ctx, '#f6efdc', 3); rr(ctx, 10, -186, 300, 372, 4); fs(ctx, '#f6efdc', 3); ctx.fillStyle = '#2a2a50'; ctx.font = 'bold 230px "DejaVu Serif", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A', -160, 10); ctx.font = 'bold 70px "DejaVu Serif", serif'; ctx.fillText('a  A  a', 160, -60); ctx.fillText('A  a  A', 160, 60); }
  else { rr(ctx, -200, -270, 400, 540, 10); fs(ctx, '#3f6aa8', 6); rr(ctx, -170, -230, 340, 140, 6); fs(ctx, '#f2e6c0', 3); ctx.fillStyle = '#2a2a50'; ctx.font = 'bold 44px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; title.split(' ').forEach((l, i) => ctx.fillText(l, 0, -186 + i * 50)); circ(ctx, 0, 90, 90); fs(ctx, '#f2c64a', 4); ctx.fillStyle = '#c8323a'; ctx.fillRect(-150, 210, 300, 26); }
  ctx.restore(); }
function naylonWin(ctx, x, y, w, h, f, wind = 1) { ctx.save(); rr(ctx, x - w / 2 - 22, y - h / 2 - 22, w + 44, h + 44, 4); fs(ctx, '#4a3424', 6); ctx.fillStyle = '#1a2236'; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.beginPath(); const b = Math.sin(f * 0.9) * 26 * wind + Math.sin(f * 2.3) * 8 * wind; ctx.moveTo(x - w / 2, y - h / 2); ctx.quadraticCurveTo(x + b, y - h / 2 + 10, x + w / 2, y - h / 2); ctx.quadraticCurveTo(x + w / 2 - 10 + b * 0.6, y, x + w / 2, y + h / 2); ctx.quadraticCurveTo(x + b, y + h / 2 - 10, x - w / 2, y + h / 2); ctx.quadraticCurveTo(x - w / 2 + 10 + b * 0.6, y, x - w / 2, y - h / 2); ctx.fillStyle = 'rgba(210,225,235,0.42)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - w / 3 + b * 0.4, y - h / 2 + 20); ctx.lineTo(x - w / 6 + b * 0.5, y + h / 2 - 30); ctx.moveTo(x + w / 5 + b * 0.4, y - h / 2 + 40); ctx.lineTo(x + w / 3 + b * 0.3, y + h / 3); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke();
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(x, y - h / 2); ctx.lineTo(x, y + h / 2); ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#c9d4de'; ctx.beginPath(); ctx.moveTo(x - w / 2 + 6, y - h / 2 + 6); ctx.lineTo(x - w / 2 + 70, y - h / 2 + 40); ctx.lineTo(x - w / 2 + 30, y - h / 2 + 90); ctx.stroke(); ctx.restore(); }
function coldRoom(ctx, f, o = {}) { RM(ctx, f, o.dim ?? 0.55, { fire: 0, lamp: o.lamp ?? 0.4 }); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(150,170,200,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore(); V(ctx, o.z ?? 1.3, o.cx ?? 960, o.cy ?? 640); naylonWin(ctx, 1380, 520, 300, 260, f, o.wind ?? 1); ctx.save(); ctx.globalAlpha = 0.5; stainW(ctx, 520, 360, 1.1); stainW(ctx, 300, 760, 0.8); ctx.restore(); }
function stainW(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s * 1.6); ctx.beginPath(); for (let i = 0; i <= 14; i++) { const t = i / 14 * 6.28, r = 1 + 0.2 * Math.sin(t * 5); ctx.lineTo(Math.cos(t) * 90 * r, Math.sin(t) * 60 * r); } ctx.closePath(); ctx.fillStyle = '#5a5a4c'; ctx.fill(); ctx.restore(); }
function door(ctx, x, y, w, h, open = 0, bolt = 0, out = 0) { ctx.save(); ctx.fillStyle = out ? '#9aa8bc' : '#120c08'; ctx.fillRect(x - w / 2, y - h, w, h); const ww = w * (1 - open * 0.85); rr(ctx, x - w / 2, y - h, ww, h, 4); fs(ctx, '#5a3a22', 6); for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + ww * i / 4, y - h + 10); ctx.lineTo(x - w / 2 + ww * i / 4, y - 10); fs(ctx, null, 3, '#3a2414'); } if (bolt) { rr(ctx, x - w / 2 + ww - 140, y - h * 0.55, 160, 26, 6); fs(ctx, '#3a3a3e', 5); rr(ctx, x - w / 2 + ww - 60, y - h * 0.55 - 20, 24, 66, 6); fs(ctx, '#2a2a2e', 4); } ctx.restore(); }
function pot(ctx, x, y, s, f, empty = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, -150, 230, 60); fs(ctx, '#2a2a2c', 6); ell(ctx, 0, -150, 205, 48); fs(ctx, empty ? '#45403a' : '#d8a850', 0); if (empty) { ctx.fillStyle = '#c89a4a'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(-120 + hsh(i) * 240, -150 + (hsh(i + 9) - 0.5) * 50, 6, 0, 7); ctx.fill(); } } ctx.beginPath(); ctx.moveTo(-230, -150); ctx.lineTo(-210, 40); ctx.quadraticCurveTo(0, 90, 210, 40); ctx.lineTo(230, -150); fs(ctx, '#6a6a70', 6); ctx.restore(); }
function spill(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s * t, s); ctx.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * 6.28, r = 1 + 0.25 * Math.sin(a * 4); ctx.lineTo(Math.cos(a) * 220 * r, Math.sin(a) * 50 * r); } ctx.closePath(); ctx.fillStyle = '#f6f2e8'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#cfc8b8'; ctx.stroke(); ctx.restore(); }
function hay(ctx, x, y, w, h, f) { ctx.save(); ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x - w / 3, y - h, x, y - h * 1.05); ctx.quadraticCurveTo(x + w / 3, y - h, x + w / 2, y); ctx.closePath(); fs(ctx, '#c9a85a', 6); ctx.strokeStyle = 'rgba(120,90,30,0.6)'; ctx.lineWidth = 3; for (let i = 0; i < 40; i++) { const px = x - w / 2.4 + hsh(i) * w / 1.2, py = y - hsh(i + 3) * h * 0.8; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 30 * (hsh(i + 7) - 0.5), py - 20); ctx.stroke(); } ctx.restore(); }
function barnN(ctx, f, o = {}) { barn(ctx, f); screen(ctx); ctx.fillStyle = `rgba(6,8,18,${(o.dark ?? 0.62) * 0.8})`; ctx.fillRect(0, 0, W, H); }
function lanternGlow(ctx, x, y, a = 0.5) { screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, x, y, 700, 'rgba(255,180,90,A)', a); ctx.restore(); }
function snowyDoorOut(ctx, f, z = 1.3) { villageScene(ctx, f, { dark: 0.15, lit: 0 }); V(ctx, z, 960, 700); earthHouse(ctx, 960, 1010, 900, 420, { snow: 1, door: 1 }); }
const BOYP = Object.assign({}, BOYG, { topCol: '#4a4038' });   // babasının paltosu
const YASLI = Object.assign({}, NINE, { scarf: '#3a3434', topCol: '#3a2e2a', botCol: '#2e2626' });
const DOKTOR = Object.assign({}, GOREVLI, { topCol: '#f2f2ee', hairCol: '#4a4a4a' });
function clinic(ctx, f, z = 1, cx = 960, cy = 600) { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#cfdcd4'], [0.72, '#b8c8bf'], [0.72, '#8a9a90'], [1, '#6e7e74']]); ctx.fillRect(0, 0, W, H); texture(ctx, 0, 0, W, H, 0.15); V(ctx, z, cx, cy); rr(ctx, 1300, 220, 300, 260, 6); fs(ctx, '#e8efe9', 6); ctx.fillStyle = '#c8323a'; ctx.fillRect(1430, 270, 40, 160); ctx.fillRect(1370, 330, 160, 40); rr(ctx, 260, 180, 260, 240, 4); fs(ctx, '#2a3448', 6); ctx.fillStyle = 'rgba(200,215,235,0.5)'; ctx.fillRect(270, 190, 240, 220); gentleSnowBox(ctx, f, 270, 190, 240, 220); }
function gentleSnowBox(ctx, f, x, y, w, h) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = '#fff'; for (let i = 0; i < 30; i++) { const px = x + ((hsh(i) * w + f * 0.6 * (hsh(i + 3) - 0.3)) % w + w) % w, py = y + ((hsh(i + 7) * h + f * (1 + hsh(i + 2) * 2)) % h); ctx.beginPath(); ctx.arc(px, py, 3, 0, 7); ctx.fill(); } ctx.restore(); }
function sandik(ctx, x, y, s, open = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -260, -200, 520, 200, 8); fs(ctx, '#7a4a28', 6); ctx.fillStyle = '#c8a050'; for (const dx of [-200, 180]) ctx.fillRect(dx, -200, 20, 200); if (open) { ctx.fillStyle = '#1a0e08'; ctx.fillRect(-250, -200, 500, 30); ctx.beginPath(); ctx.moveTo(-260, -200); ctx.lineTo(-240, -380); ctx.lineTo(280, -380); ctx.lineTo(260, -200); ctx.closePath(); fs(ctx, '#8a5a30', 6); } else { rr(ctx, -270, -240, 540, 50, 10); fs(ctx, '#8a5a30', 6); rr(ctx, -20, -210, 40, 50, 6); fs(ctx, '#c8a050', 4); } ctx.restore(); }
function kaseCrack(ctx, x, y, s, c) { kase(ctx, x, y, s, 'bulgur'); if (c > 0) { ctx.save(); ctx.strokeStyle = '#1a1208'; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.moveTo(x - 20 * s, y - 30 * s); ctx.lineTo(x - 10 * s, y + 10 * s); ctx.lineTo(x + 20 * s, y + 30 * s * c); ctx.lineTo(x + 5 * s, y + 70 * s * c); ctx.stroke(); ctx.restore(); } }
function telefon(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -120, -60, 240, 120, 30); fs(ctx, '#2a2a2e', 6); circ(ctx, 0, 0, 44); fs(ctx, '#e8e4da', 4); for (let i = 0; i < 10; i++) { const a = -2.2 + i * 0.44; circ(ctx, Math.cos(a) * 30, Math.sin(a) * 30, 6); fs(ctx, '#2a2a2e', 0); } rr(ctx, -140, -110, 280, 50, 25); fs(ctx, '#2a2a2e', 6); ctx.restore(); }
function wallBehind(ctx, x0) { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, W, 0, [[0, '#6a5a48'], [1, '#4a3e32']]); ctx.fillRect(x0, 0, W - x0, H); texture(ctx, x0, 0, W - x0, H, 0.3); ctx.strokeStyle = 'rgba(30,20,12,0.5)'; ctx.lineWidth = 4; for (let y = 60; y < H; y += 110) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.fillStyle = '#2a2016'; ctx.fillRect(x0 - 20, 0, 24, H); }
function cesmeScene(ctx, f, z = 1.3, cx = 960, cy = 700) { villageScene(ctx, f, { dark: 0.05, lit: 0 }); V(ctx, z, cx, cy); cesme(ctx, 820, 1010, 1.0, f); }
function warmRoom(ctx, f, o = {}) { RM(ctx, f, o.dim ?? 0.34, { fire: 1 }); V(ctx, o.z ?? 1.4, o.cx ?? 960, o.cy ?? 720); }
function mattressR(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -320, -50, 640, 100, 30); fs(ctx, '#7a6a5a', 6); ctx.beginPath(); for (let i = 1; i < 6; i++) { ctx.moveTo(-320 + i * 107, -46); ctx.lineTo(-320 + i * 107, 46); } fs(ctx, null, 3, '#5a4a3a'); ctx.restore(); }
function raisedHandS(ctx, f, k) { screen(ctx); ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = 'rgba(8,6,4,0.95)'; ctx.translate(1350, 1150 - ramp(k, 0, 18, sm) * 380); ctx.rotate(-0.25); rr(ctx, -90, 0, 180, 900, 40); ctx.fill(); ell(ctx, 0, -40, 140, 170); ctx.fill(); for (let i = 0; i < 4; i++) { rr(ctx, -110 + i * 62, -260, 50, 200, 24); ctx.fill(); } ctx.restore(); }
function flashTone(ctx) { screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,0.6)'; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(230,210,180,0.5)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function yukluk(ctx, x, y, w, h, f, tip = 0, peek = 0) { ctx.save(); rr(ctx, x - w / 2 - 16, y - h - 16, w + 32, h + 16, 6); fs(ctx, '#4a3020', 6); const sw = Math.sin(f * 0.05) * 6; ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x + w / 2, y - h); for (let i = 0; i <= 8; i++) ctx.lineTo(x + w / 2 - i * w / 8 + (i % 2 ? sw : 0), y - 8 + (i % 2 ? 10 : 0)); ctx.closePath(); fs(ctx, '#8a3a3a', 6); ctx.strokeStyle = 'rgba(40,10,10,0.35)'; ctx.lineWidth = 5; for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + i * w / 8, y - h + 10); ctx.lineTo(x - w / 2 + i * w / 8 + (i % 2 ? sw : 0), y - 12); ctx.stroke(); } ctx.fillStyle = '#d8b050'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x - w / 2 + 40 + i * (w - 80) / 4, y - h + 60, 14, 0, 7); ctx.fill(); }
  if (tip) { rr(ctx, x + w / 4 - 16, y - 14, 32, 50, 10); fs(ctx, '#9a6a38', 5); }
  if (peek) { ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2 - 60, y - h, 80, h); ctx.clip(); PP(ctx, x - w / 2 + 10, y + 10, 0.55, NINE, { seed: 150, blink: 0, mouth: 'flat', brows: 'worry', lookX: -0.8, lookY: 0.4 }, f); ctx.restore(); } ctx.restore(); }
function kidsQuilt(ctx, x, y, s, f) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-320, 0); ctx.quadraticCurveTo(-300, -200, -80, -220); ctx.quadraticCurveTo(120, -260, 300, -180); ctx.quadraticCurveTo(360, -80, 320, 0); ctx.closePath(); fs(ctx, '#6a3a5a', 7); ctx.restore(); }
function stick(ctx, x1, y1, x2, y2) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.strokeStyle = '#7a5434'; ctx.lineWidth = 16; ctx.stroke(); ctx.restore(); }
function roomBed(ctx, f, o = {}) { RM(ctx, f, o.dim ?? 0.34, { fire: o.fire ?? 1 }); V(ctx, o.z ?? 1.4, o.cx ?? 960, o.cy ?? 720); if (o.yuk) yukluk(ctx, 1500, 1000, 360, 560, f, o.tip, o.peek); bed(ctx, 820, 1000, 0.85, '#6a3a4a'); if (!o.noM) lying(ctx, 800, 960, 0.62, ANNES, Object.assign({ seed: 300, blink: blinkAt(f, 300), mouth: 'flat', brows: 'worry', lookX: 0.6 }, o.S || {}), f, '#6a3a4a'); }
function underBed(ctx, f, item = 0, hand = null) { screen(ctx); ctx.fillStyle = '#1a1008'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#6a3a4a'; ctx.fillRect(0, 0, W, 200); ctx.fillStyle = '#d8d0c0'; ctx.fillRect(0, 200, W, 60); ctx.fillStyle = '#3a2416'; ctx.fillRect(0, 260, W, 30); ctx.fillStyle = '#2a1a10'; ctx.fillRect(200, 260, 40, 820); ctx.fillRect(1680, 260, 40, 820); ctx.fillStyle = grad(ctx, 0, 600, 0, H, [[0, '#4a3220'], [1, '#6a4a30']]); ctx.fillRect(0, 700, W, H); texture(ctx, 0, 700, W, 380, 0.3); if (item) mendil(ctx, item.x, item.y, 0.9, 0.2, 1); if (hand) hand_(ctx, hand); }
function hand_(ctx, h) { hand(ctx, h.x, h.y, h.s ?? 1.6, h.r ?? 0, h.col ?? KUMA.topCol, h.skin ?? KUMA.skin); }
const T5 = (k) => TL[k];
// ================= 00 — Yatağın altı boş =================
at(0, 'lamp', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.5, cy: 760 }); const u = ramp(k, 0, 30, sm); PP(ctx, 1120, 1000, 0.66, BABAK, { seed: 90, blink: 0, mouth: 'flat', brows: 'angry', lookX: -0.8, lookY: 0.7, armL: [-260, lerp(-40, -260, u)], armR: [-120, lerp(-40, -240, u)] }, f); });
at(ST('00', 1), 'lamp', (ctx, f, k, p) => { underBed(ctx, f); V(ctx, lerp(1.0, 1.1, p)); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 960, 900, 500, 'rgba(255,170,90,A)', 0.2 * ramp(k, 0, 20)); ctx.restore(); });
at(ST('00', 2), 'lamp', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.2, cy: 700 }); PP(ctx, 1180, 1000, 0.66, BABAK, { seed: 90, blink: 0, mouth: 'flat', brows: 'angry', lookX: -0.3, lookY: 0.4 }, f); PP(ctx, 1420, 1000, 0.6, KUMA, { seed: 400, blink: blinkAt(f, 400), mouth: 'flat', lookX: -0.6 }, f); PP(ctx, 520, 1000, 0.46, BOYB, { seed: 1, blink: 0, mouth: 'o', open: 0.2, brows: 'worry', lookX: 0.8 }, f); PP(ctx, 300, 1000, 0.56, NINE, { seed: 150, blink: blinkAt(f, 150), mouth: 'flat', brows: 'worry', lookX: 0.8 }, f); });
at(ST('00', 3), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, KUMA, 400, { blink: blinkAt(f, 400), mouth: k > 30 ? talkM(f) : 'o', open: 0.3, brows: 'worry', lookX: -0.5, lookY: 0.4 }, () => RM(ctx, f, 0.36), 960, 2.3, 2.45));
at(ST('00', 5), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, BOYB, 1, { blink: 0, mouth: 'o', open: 0.3, brows: 'worry', lookX: 0.4, lookY: 0.5 }, () => RM(ctx, f, 0.38), 960, 2.3, 2.5));
at(ST('00', 6), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, BOYB, 1, { blink: 0, mouth: 'flat', brows: 'worry', wet: true, lookX: 0.6, lookY: 0.2 }, () => RM(ctx, f, 0.42), 960, 2.5, 2.7));
at(TL['00'].end + 0.3, 'title', (ctx, f, k, p) => { villageScene(ctx, f, { dark: 0.6, lit: 1 }); screen(ctx); gentleSnow(ctx, f, 0.5); nightTint(ctx, 0.25); film7(ctx, f); const a = clamp(k / 20) * clamp((FR(TL['01'].t0) - 8 - f) / 20); txtC(ctx, 'KAZAKLI ÇOCUK', 960, 400, 64, '#ffd75a', a); txtC(ctx, 'KUMA', 960, 580, 200, '#f6f2ea', a); });
// ================= 01 — İki gün önce (flashback) =================
at(ST('01', 0), 'lamp', (ctx, f, k, p) => { RM(ctx, f, 0.3); V(ctx, 1.5, 960, 740); PP(ctx, 1100, 1000, 0.6, NINE, { seed: 150, blink: blinkAt(f, 150), mouth: 'flat', lookX: -0.6, lookY: 0.4 }, f); PP(ctx, 800, 1000, 0.46, BOYB, { seed: 1, blink: blinkAt(f, 1), mouth: talkM(f), brows: 'worry', lookX: 0.7, lookY: -0.4 }, f); flashTone(ctx); });
at(ST('01', 1), 'lamp', (ctx, f, k, p) => { CU(ctx, f, p, NINE, 150, { blink: blinkAt(f, 150), mouth: k > 30 ? talkM(f) : 'flat', lookX: -0.4, lookY: 0.4 }, () => RM(ctx, f, 0.3), 960, 2.3, 2.45); flashTone(ctx); });
at(ST('01', 3), 'lamp', (ctx, f, k, p) => { CU(ctx, f, p, BOYB, 1, { blink: 0.5, mouth: 'flat', brows: 'worry', lookX: 0.2, lookY: 0.8 }, () => RM(ctx, f, 0.3), 960, 2.3, 2.4); flashTone(ctx); });
at(ST('01', 4), 'lamp', (ctx, f, k, p) => { CU(ctx, f, p, BOYB, 1, { blink: blinkAt(f, 1), mouth: talkM(f), brows: 'angry', lookX: 0.5, lookY: -0.3 }, () => RM(ctx, f, 0.3), 960, 2.4, 2.6); flashTone(ctx); });
// ================= 02 — Perdenin altındaki değnek =================
at(ST('02', 0), 'night', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.3, cy: 720, dim: 0.75, fire: 0.15, yuk: 1, S: { blink: 1 } }); const t = ramp(k, 10, 80, sm); PP(ctx, lerp(1250, 1360, t), 1000, 0.56, NINE, { seed: 150, walk: t < 1 ? f * 0.15 : 0, blink: 0, mouth: 'flat', brows: 'worry', lookX: 0.8 }, f); flashTone(ctx); });
at(ST('02', 1), 'night', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.3, cy: 720, dim: 0.75, fire: 0.15, yuk: 1, tip: 1, S: { blink: 1 } }); door(ctx, 260, 1000, 300, 640, ramp(k, 0, 30, sm), 0); flashTone(ctx); });
at(ST('02', 2), 'night', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.3, cy: 720, dim: 0.75, fire: 0.15, yuk: 1, tip: 1, S: { blink: 1 } }); door(ctx, 260, 1000, 300, 640, 1, 0); const t = ramp(k, 0, 60, sm); PP(ctx, lerp(260, 560, t), 1000, 0.6, KUMA, { seed: 400, walk: t < 1 ? f * 0.15 : 0, blink: 0, mouth: 'flat', brows: 'angry', lookX: 0.7, lookY: 0.3 }, f); flashTone(ctx); });
at(ST('02', 3), 'night', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.6, cx: 900, cy: 760, dim: 0.75, fire: 0.15, yuk: 1, tip: 1, S: { blink: 1 } }); PP(ctx, 600, 1000 + ramp(k, 0, 20, sm) * 30, 0.6, KUMA, { seed: 400, blink: 0, mouth: 'flat', brows: 'angry', lookX: 0.9, lookY: 0.3 }, f); flashTone(ctx); });
at(ST('02', 4), 'night', (ctx, f, k, p) => { RM(ctx, f, 0.75, { fire: 0.15 }); V(ctx, lerp(2.6, 3.0, p), 1590, 920); yukluk(ctx, 1500, 1000, 360, 560, f, 1, 0); flashTone(ctx); });
at(ST('02', 5), 'night', (ctx, f, k, p) => { CU(ctx, f, p, KUMA, 400, { blink: 0, mouth: 'flat', lookX: 0.8, lookY: 0.5 }, () => RM(ctx, f, 0.75, { fire: 0.15 }), 960, 2.5, 2.6); flashTone(ctx); });
at(ST('02', 6), 'night', (ctx, f, k, p) => { const u = ramp(k, 10, 40, sm); CU(ctx, f, p, KUMA, 400, { blink: 0, mouth: u > 0.5 ? 'smile' : 'flat', brows: 'angry', lookX: 0.8, lookY: 0.4 }, () => RM(ctx, f, 0.75, { fire: 0.15 }), 960, lerp(2.6, 3.0, p), lerp(2.6, 3.0, p)); flashTone(ctx); });
// ================= 03 — Ters tuzak =================
at(ST('03', 0), 'night', (ctx, f, k, p) => { const t = ramp(k, 10, 80, sm); underBed(ctx, f, { x: lerp(500, 900, t), y: 900 }, { x: lerp(330, 730, t), y: 920, r: -0.2 }); V(ctx, 1.0); flashTone(ctx); });
at(ST('03', 1), 'night', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.3, cy: 720, dim: 0.75, fire: 0.15, yuk: 1, tip: 1, S: { blink: 1 } }); door(ctx, 260, 1000, 300, 640, 1, 0); const t = ramp(k, 0, 50, sm); PP(ctx, lerp(560, 260, t), 1000, 0.6, KUMA, { seed: 400, walk: f * 0.15, blink: 0, mouth: 'smile', lookX: -0.7 }, f); flashTone(ctx); });
at(ST('03', 2), 'night', (ctx, f, k, p) => { villageScene(ctx, f, { dark: 0.85, lit: 0 }); V(ctx, 1.2); nightSky(ctx, f); screen(ctx); ctx.save(); ctx.globalAlpha = 0.6; txtC(ctx, '', 960, 300, 10, '#fff', 0); ctx.restore(); });
at(ST('03', 2) + 1.6, 'night', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.4, cx: 760, cy: 740, dim: 0.85, fire: 0.05, S: { blink: 1 } }); const t = ramp(k, 0, 50, sm); PP(ctx, lerp(260, 560, t), 1000, 0.6, KUMA, { seed: 400, walk: t < 1 ? f * 0.12 : 0, blink: 0, mouth: 'flat', brows: 'angry', lookX: 0.7, lookY: 0.4 }, f); });
at(ST('03', 3), 'night', (ctx, f, k, p) => { const t = ramp(k, 10, 50, sm); underBed(ctx, f, { x: lerp(900, 420, t), y: 900 }, { x: lerp(1060, 580, t), y: 900, r: Math.PI + 0.2 }); V(ctx, 1.0); });
at(ST('03', 4), 'night', (ctx, f, k, p) => { screen(ctx); ctx.fillStyle = '#1a1008'; ctx.fillRect(0, 0, W, H); texture(ctx, 0, 0, W, H, 0.2); V(ctx, lerp(1.1, 1.18, p), 960, 560); bohca(ctx, 960, 760, 1.4, 1); kitap(ctx, 960, 540, 0.55, 0.05, '', 0, 1); const t = ramp(k, 20, 80, sm); mendil(ctx, lerp(1400, 980, t), lerp(300, 520, t), 0.6, 0.2, 1); hand(ctx, lerp(1560, 1140, t), lerp(300, 520, t), 1.4, Math.PI + 0.4, KUMA.topCol, KUMA.skin); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 960, 500, 600, 'rgba(160,180,255,A)', 0.12); ctx.restore(); });
// ================= 04 — Nene konuşuyor =================
at(ST('04', 0), 'lamp', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.3, cy: 720 }); const t = ramp(k, 0, 40, sm); PP(ctx, lerp(300, 460, t), 1000, 0.58, NINE, { seed: 150, walk: t < 1 ? f * 0.2 : 0, blink: 0, mouth: talkM(f), brows: 'angry', lookX: 0.8, armR: [260, -340] }, f); PP(ctx, 1200, 1000, 0.66, BABAK, { seed: 90, blink: blinkAt(f, 90), mouth: 'flat', brows: 'angry', lookX: -0.8 }, f); PP(ctx, 1450, 1000, 0.6, KUMA, { seed: 400, blink: blinkAt(f, 400), mouth: 'flat', lookX: -0.8 }, f); });
at(ST('04', 3), 'lamp', (ctx, f, k, p) => { underBed(ctx, f); V(ctx, lerp(1.1, 1.2, p)); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 960, 900, 500, 'rgba(255,170,90,A)', 0.2); ctx.restore(); });
at(ST('04', 4), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, KUMA, 400, { blink: blinkAt(f, 400), mouth: k > 35 ? talkM(f) : 'smile', brows: 'worry', lookX: -0.6, lookY: 0.2 }, () => RM(ctx, f, 0.36), 960, 2.3, 2.5));
at(ST('04', 7), 'lamp', (ctx, f, k, p) => { const u = ramp(k, 0, 30, sm); CU(ctx, f, p, NINE, 150, { blink: blinkAt(f, 150), mouth: 'flat', brows: 'worry', lookX: lerp(0.6, -0.8, u), lookY: 0.3 }, () => RM(ctx, f, 0.36), 960, 2.3, 2.45); });
at(ST('04', 8), 'lamp', (ctx, f, k, p) => { RM(ctx, f, 0.4); V(ctx, lerp(1.2, 1.5, p), 960, 760); PP(ctx, 960, 1000, 0.46, BOYB, { seed: 1, blink: 0, mouth: 'flat', brows: 'worry', lookX: 0, lookY: -0.2 }, f); PP(ctx, 600, 1000, 0.58, NINE, { seed: 150, blink: 0, mouth: 'flat', lookX: 0.8 }, f); PP(ctx, 1280, 1000, 0.66, BABAK, { seed: 90, blink: 0, mouth: 'flat', brows: 'angry', lookX: -0.8 }, f); PP(ctx, 1500, 1000, 0.6, KUMA, { seed: 400, blink: 0, mouth: 'flat', lookX: -0.8 }, f); });
// ================= 05 — Bohça =================
at(ST('05', 0), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, KUMA, 400, { blink: 0.7, wet: true, mouth: talkM(f), brows: 'worry', lookX: 0.5, lookY: 0.1 }, () => RM(ctx, f, 0.38), 960, 2.3, 2.45));
at(ST('05', 2), 'lamp', (ctx, f, k, p) => { RM(ctx, f, 0.38); V(ctx, 1.4, 960, 720); bohca(ctx, 600, 1000, 0.5, 0); const t = ramp(k, 0, 80, sm); PP(ctx, lerp(1400, 780, t), 1000, 0.66, BABAK, { seed: 90, walk: t < 1 ? f * 0.2 : 0, blink: 0, mouth: 'flat', brows: 'angry', lookX: -0.8, lookY: 0.4 }, f); PP(ctx, 1600, 1000, 0.46, BOYB, { seed: 1, blink: 0, mouth: 'o', open: 0.2, brows: 'worry', lookX: -0.8 }, f); });
at(ST('05', 3), 'lamp', (ctx, f, k, p) => { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#4a3424'], [1, '#2e2016']]); ctx.fillRect(0, 0, W, H); texture(ctx, 0, 0, W, H, 0.2); V(ctx, 1.1, 960, 560); bohca(ctx, 960, 700, 1.6, ramp(k, 10, 30) > 0.5 ? 1 : 0); const w = Math.sin(k * 0.4) * 20; hand(ctx, 720 + w, 520, 1.6, -0.3, BABAK.topCol, BABAK.skin); hand(ctx, 1200 - w, 520, 1.6, Math.PI + 0.3, BABAK.topCol, BABAK.skin); });
at(ST('05', 4), 'lamp', (ctx, f, k, p) => { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#4a3424'], [1, '#2e2016']]); ctx.fillRect(0, 0, W, H); texture(ctx, 0, 0, W, H, 0.2); V(ctx, lerp(1.0, 1.08, p), 960, 540); kitap(ctx, 960, 520, 0.9, -0.05, 'HAYAT BİLGİSİ'); hand(ctx, 700, 700, 1.6, -0.4, BABAK.topCol, BABAK.skin); hand(ctx, 1220, 700, 1.6, Math.PI + 0.4, BABAK.topCol, BABAK.skin); });
at(ST('05', 5), 'lamp', (ctx, f, k, p) => { screen(ctx); ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#4a3424'], [1, '#2e2016']]); ctx.fillRect(0, 0, W, H); texture(ctx, 0, 0, W, H, 0.2); V(ctx, 1.0, 960, 540); kitap(ctx, 960, 300, 0.9, 0.0, '', 0, 1); const t = ramp(k, 4, 26); mendil(ctx, 960 + t * 60, lerp(420, 900, t * t), 1.0, t * 1.4, 1); if (t >= 1) { banknote(ctx, 1150, 960, 1.0, 0.5); banknote(ctx, 820, 950, 1.0, -0.3); } });
// ================= 06 — Yalancı =================
at(ST('06', 0), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, BOYB, 1, { blink: 0, mouth: talkM(f), open: 0.6, brows: 'worry', wet: true, lookX: 0.4, lookY: -0.5 }, () => RM(ctx, f, 0.38), 960 + Math.sin(f * 2.2) * 4, 2.4, 2.65));
at(ST('06', 3), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, BABAK, 90, { blink: 0, mouth: 'flat', brows: 'angry', lookX: -0.4, lookY: 0.5 }, () => RM(ctx, f, 0.4), 960, 2.3, 2.45));
at(ST('06', 4), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, BABAK, 90, { blink: blinkAt(f, 90), mouth: talkM(f), brows: 'angry', lookX: -0.4, lookY: 0.5 }, () => RM(ctx, f, 0.42), 960, 2.45, 2.7));
// ================= 07 — Anne suçlanıyor =================
at(ST('07', 0), 'lamp', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.45, cy: 740, S: { blink: blinkAt(f, 300), lookX: 0.7 } }); PP(ctx, 1200, 1000, 0.62, KUMA, { seed: 400, blink: blinkAt(f, 400), mouth: 'flat', brows: 'angry', lookX: -0.8, lookY: 0.4, armR: [-280, -300] }, f); PP(ctx, 1450, 1000, 0.66, BABAK, { seed: 90, blink: blinkAt(f, 90), mouth: 'flat', brows: 'angry', lookX: -0.8, lookY: 0.3 }, f); });
at(ST('07', 1), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, KUMA, 400, { mouth: talkM(f), brows: 'angry', lookX: -0.6, lookY: 0.5 }, () => RM(ctx, f, 0.38), 960, 2.3, 2.55));
at(ST('07', 3), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, BABAK, 90, { blink: blinkAt(f, 90), mouth: k > 25 ? talkM(f) : 'flat', brows: 'angry', lookX: -0.6, lookY: 0.5 }, () => RM(ctx, f, 0.4), 960, 2.35, 2.5));
at(ST('07', 5), 'lamp', (ctx, f, k, p) => { const c = Math.sin(f * 1.1) > 0.2; CU(ctx, f, p, ANNES, 300, { blink: 0.6, mouth: c ? 'o' : 'flat', open: 0.5, brows: 'worry', wet: true, lookX: 0.5, lookY: -0.3 }, () => RM(ctx, f, 0.4), 960 + (c ? Math.sin(f * 3) * 4 : 0), 2.4, 2.6); });
// ================= 08 — Sopa =================
at(ST('08', 0), 'lamp', (ctx, f, k, p) => { RM(ctx, f, 0.4, { fire: 1 }); V(ctx, lerp(2.0, 2.2, p), 600, 820); const t = ramp(k, 15, 45, sm); stick(ctx, 760, lerp(1000, 760, t), lerp(800, 900, t), lerp(620, 420, t)); hand(ctx, lerp(900, 840, t), lerp(560, 640, t), 1.0, Math.PI + 0.6, BABAK.topCol, BABAK.skin); });
at(ST('08', 1), 'lamp', (ctx, f, k, p) => { RM(ctx, f, 0.4); V(ctx, 1.35, 960, 720); door(ctx, 1550, 1000, 320, 660, 1, 0, 1); const t = ramp(k, 0, 110); PP(ctx, lerp(700, 1400, t), 1000, 0.66, BABAK, { seed: 90, walk: f * 0.25, blink: 0, mouth: 'flat', brows: 'angry', lookX: 0.8, armR: [-220, -120] }, f); PP(ctx, lerp(520, 1220, t), 1000 + Math.sin(f * 0.6) * 4, 0.46, BOYB, { seed: 1, walk: f * 0.3, blink: 0, mouth: 'flat', brows: 'worry', wet: true, lookX: 0.7, lookY: -0.4, armR: [200, -300] }, f); stick(ctx, lerp(820, 1520, t), 640, lerp(880, 1580, t), 900); });
at(ST('08', 2), 'lamp', (ctx, f, k, p) => { RM(ctx, f, 0.45); V(ctx, 2.0, 960, 760); const u = ramp(k, 0, 25, sm); PP(ctx, 960, 1000, 0.6, NINE, { seed: 150, blink: u > 0.5 ? 1 : 0, mouth: 'flat', brows: 'worry', wet: true, lookX: lerp(0.3, -1, u), lookY: 0.5 }, f); });
at(ST('08', 3), 'lamp', (ctx, f, k, p) => { RM(ctx, f, 0.45); V(ctx, 1.9, 960, 860); PP(ctx, 860, 1020, 0.4, KARDES, { seed: 160, blink: 0, mouth: 'flat', brows: 'worry', wet: true, lookX: 0.6 }, f); PP(ctx, 1060, 1030, 0.36, KIDW, { seed: 161, blink: 0, mouth: 'flat', brows: 'worry', wet: true, lookX: 0.6 }, f); kidsQuilt(ctx, 960, 1120, 1.0, f); });
at(ST('08', 4), 'lamp', (ctx, f, k, p) => { roomBed(ctx, f, { z: 1.6, cy: 780, S: { blink: 0, mouth: 'o', open: 0.3, brows: 'worry', wet: true, lookX: 0.8, lookY: -0.5 - 0.2 * Math.sin(f * 0.2) } }); });
at(ST('08', 5), 'night', (ctx, f, k, p) => { villageScene(ctx, f, { dark: 0.6, lit: 1 }); V(ctx, lerp(1.3, 1.45, p), 960, 680); gentleSnow(ctx, f, 0.4); nightTint(ctx, 0.25); });
at(ST('08', 6), 'night', (ctx, f, k, p) => CU(ctx, f, p, BOYB, 1, { blink: 0, mouth: 'flat', brows: 'angry', wet: true, lookX: 0.1, lookY: 0.4 }, () => { villageScene(ctx, f, { dark: 0.75, lit: 0.6 }); nightTint(ctx, 0.3); }, 960 + Math.sin(f * 2.4) * 3, 2.4, 2.6));
// ================= 09 — Kitap ocağa, kapanan kapı =================
at(ST('09', 0), 'lamp', (ctx, f, k, p) => { fireBG(ctx, f, 1.2); V(ctx, lerp(1.0, 1.1, p), 960, 760); const b = ramp(k, 10, 120); burnDraw(ctx, b * 1.1, o => kitap(o, 960, 700, 0.75, -0.2, 'HAYAT BİLGİSİ'), 960, 700, 300, 460); flames(ctx, 960, 1000, 800, f, 1.5); });
at(ST('09', 1), 'lamp', (ctx, f, k, p) => CU(ctx, f, p, BABAK, 90, { mouth: talkM(f), brows: 'angry', lookX: 0.5, lookY: 0.5 }, () => RM(ctx, f, 0.45), 960, 2.4, 2.6));
at(ST('09', 3), 'night', (ctx, f, k, p) => { RM(ctx, f, 0.82, { fire: 0.05 }); V(ctx, 1.4, 960, 720); door(ctx, 1000, 1000, 300, 640, 0.12, 0); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 1150, 700, 120, 'rgba(255,190,110,A)', 0.4); ctx.restore(); const t = ramp(k, 0, 180); PP(ctx, lerp(400, 1600, t), 1000, 0.46, BOYB, { seed: 1, walk: f * 0.15, blink: 0.4, mouth: 'flat', brows: 'worry', wet: true, lookX: 0.8, lookY: 0.7 }, f); });
// ================= 10 — Ahırda =================
at(ST('10', 0), 'night', (ctx, f, k, p) => { barnN(ctx, f, { dark: 0.8 }); V(ctx, lerp(1.6, 1.75, p), 960, 860); hay(ctx, 960, 1080, 900, 200, f); lying(ctx, 960, 980, 0.6, BOYB, { seed: 1, blink: 0.3, mouth: 'flat', brows: 'worry', wet: true, lookY: -0.3 }, f, '#5a4a36'); });
at(ST('10', 1), 'night', (ctx, f, k, p) => CU(ctx, f, p, BOYB, 1, { blink: Math.sin(f * 0.15) > 0.6 ? 1 : 0.3, mouth: 'flat', brows: 'worry', wet: true, lookX: 0.2, lookY: 0.2 }, () => barnN(ctx, f, { dark: 0.85 }), 960, 2.4, 2.5));
at(ST('10', 2), 'night', (ctx, f, k, p) => { barnN(ctx, f, { dark: 0.85 }); V(ctx, 1.3, 960, 700); const a = ramp(k, 0, 30); lanternGlow(ctx, 1500, 760, 0.5 * a); door(ctx, 1500, 1000, 320, 660, 1, 0); ctx.save(); ctx.globalAlpha = a; lantern(ctx, 1500, 860, 0.3, f, 1); ctx.restore(); });
at(ST('10', 3), 'night', (ctx, f, k, p) => { barnN(ctx, f, { dark: 0.85 }); V(ctx, 1.6, 1400, 760); lanternGlow(ctx, 1460, 760, 0.55); PP(ctx, 1400, 1000, 0.62, KUMA, { seed: 400, blink: 0, mouth: 'flat', brows: 'angry', lookX: -0.7, lookY: 0.6, armR: [160, -260] }, f); lantern(ctx, 1520, 880, 0.3, f, 1); });
at(ST('10', 4), 'night', (ctx, f, k, p) => { CU(ctx, f, p, KUMA, 400, { blink: 0, mouth: k > 25 ? talkM(f) : 'flat', brows: 'angry', lookX: -0.3, lookY: 0.7 }, () => barnN(ctx, f, { dark: 0.85 }), 960, 2.5, 2.8); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 960, 1080, 700, 'rgba(255,170,80,A)', 0.45); ctx.restore(); });
at(ST('10', 7), 'night', (ctx, f, k, p) => { CU(ctx, f, p, KUMA, 400, { blink: 0, mouth: talkM(f), brows: 'angry', lookX: 0, lookY: 0.4 }, () => barnN(ctx, f, { dark: 0.85 }), 960, 2.9, 3.2); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 960, 1080, 700, 'rgba(255,170,80,A)', 0.5); ctx.restore(); });
at(ST('10', 8), 'night', (ctx, f, k, p) => { barnN(ctx, f, { dark: 0.85 }); V(ctx, 1.3, 960, 700); const a = 1 - ramp(k, 0, 50); lanternGlow(ctx, 1500 + k * 3, 760, 0.5 * a); door(ctx, 1500, 1000, 320, 660, 1 - ramp(k, 30, 60, sm), 0); });
at(ST('10', 9), 'night', (ctx, f, k, p) => { barnN(ctx, f, { dark: 0.95 }); V(ctx, 1.4, 960, 860); hay(ctx, 960, 1080, 900, 200, f); lying(ctx, 960, 980, 0.6, BOYB, { seed: 1, blink: 0, mouth: 'flat', brows: 'worry', wet: true, lookY: -0.3 }, f, '#5a4a36'); screen(ctx); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 0, W, H); });
// ================= 11 — Karanlıkta =================
at(ST('11', 0), 'night', (ctx, f, k, p) => { CU(ctx, f, p, BOYB, 1, { blink: 0, mouth: 'flat', brows: 'worry', lookX: 0.1, lookY: -0.2 }, () => barnN(ctx, f, { dark: 0.95 }), 960, 2.4, 2.7); screen(ctx); ctx.fillStyle = 'rgba(0,0,10,0.35)'; ctx.fillRect(0, 0, W, H); });
at(ST('11', 1), 'night', (ctx, f, k, p) => { CU(ctx, f, p, BOYB, 1, { blink: 0, mouth: 'flat', brows: 'worry', wet: true, lookX: 0.6, lookY: -0.3 }, () => barnN(ctx, f, { dark: 0.95 }), 960, 2.7, 2.8); screen(ctx); ctx.fillStyle = 'rgba(0,0,10,0.35)'; ctx.fillRect(0, 0, W, H); });
at(ST('11', 2), 'night', (ctx, f, k, p) => { villageScene(ctx, f, { dark: 0.85, lit: 0 }); V(ctx, lerp(1.2, 1.9, p), 1500, 640); screen(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 1500 + (960 - 1500) * 0, 600, 140, 'rgba(255,210,120,A)', 0.6 * ramp(k, 20, 60)); ctx.restore(); gentleSnow(ctx, f, 0.4); nightTint(ctx, 0.3); });
// ================= 12 — Kapanış =================
at(TL['12'].t0 - 0.3, 'title', (ctx, f, k, p) => { villageScene(ctx, f, { dark: 0.8, lit: 1 }); gentleSnow(ctx, f, 0.6); nightTint(ctx, 0.25); screen(ctx); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(0, 0, W, H); film7(ctx, f); const a = clamp(k / 20); txtC(ctx, 'Sizce Kazaklı Çocuk', 960, 360, 58, '#ffd75a', a); txtC(ctx, 'kimden yardım isteyecek?', 960, 445, 58, '#ffd75a', a); txtC(ctx, 'Yorumlarda yazın', 960, 590, 48, '#f6ecd4', clamp((k - 30) / 20)); txtC(ctx, 'DEVAMI GELECEK…', 960, 770, 76, '#ffffff', clamp((k - 60) / 20)); });
SH.sort((a, b) => a[0] - b[0]);

// ---------- grade per tone ----------
function gradeL(ctx, tone) {
  screen(ctx);
  if (tone === 'sepia') { sepia(ctx, 0.62); }
  const ov = { white: ['soft-light', 'rgba(220,230,240,0.2)'], sun: ['soft-light', 'rgba(255,215,150,0.24)'], night: ['multiply', 'rgba(110,120,175,0.6)'], dawn: ['multiply', 'rgba(150,160,200,0.45)'], eve: ['soft-light', 'rgba(255,170,90,0.3)'], lamp: ['soft-light', 'rgba(255,190,110,0.32)'], cold: ['soft-light', 'rgba(140,165,200,0.3)'], snow: ['soft-light', 'rgba(170,190,215,0.22)'], warm: ['soft-light', 'rgba(255,190,120,0.3)'], summer: ['soft-light', 'rgba(255,215,150,0.28)'], dusk: ['soft-light', 'rgba(255,170,130,0.3)'], day: ['soft-light', 'rgba(200,195,185,0.2)'] }[tone];
  ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,0.18)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  if (ov) { ctx.save(); ctx.globalCompositeOperation = ov[0]; ctx.fillStyle = ov[1]; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  const gg = ctx.createRadialGradient(960, 520, 560, 960, 540, 1300); gg.addColorStop(0, 'rgba(20,18,26,0)'); gg.addColorStop(1, 'rgba(20,18,26,0.38)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
}
// section dips to black between parts
const SECS = Object.keys(TL).filter(k => k !== 'total').map(k => [FR(TL[k].t0), FR(TL[k].end)]);
function dipAlpha(f) { let a = 0; for (let i = 0; i < SECS.length - 1; i++) { const [s, e] = SECS[i]; const nx = i + 1 < SECS.length ? SECS[i + 1][0] : N; if (f >= e && f < nx) { const mid = (e + nx) / 2; a = Math.max(a, 1 - Math.abs(f - mid) / ((nx - e) / 2 + 0.01)); } }
  a = Math.max(a, clamp((f - (N - 40)) / 40)); return clamp(a * 1.4); }
function drawAt(ctx, f) {
  let i = 0; while (i + 1 < SH.length && SH[i + 1][0] <= f) i++;
  const a = SH[i][0], b = i + 1 < SH.length ? SH[i + 1][0] : N, k = f - a, p = (f - a) / Math.max(1, b - a);
  ctx.save(); SH[i][1](ctx, f, k, p); ctx.restore(); ctx.globalAlpha = 1;
  if (SH[i][2] !== 'title') gradeL(ctx, SH[i][2]);
  const d = dipAlpha(f); if (d > 0 && SH[i][2] !== 'title') dark(ctx, d);
  if (SH[i][2] !== 'title') film7(ctx, f);
}

let can, ctx, bcan, bctx;
function initCanvas(c) { can = c; ctx = c.getContext('2d'); bcan = document.createElement('canvas'); bcan.width = W / 3; bcan.height = H / 3; bctx = bcan.getContext('2d'); }
function renderFrame(f) {
  f = clamp(Math.round(f), 0, N - 1);
  screen(ctx); ctx.clearRect(0, 0, W, H); ctx.filter = 'none'; ctx.globalAlpha = 1;
  drawAt(ctx, f);
}
window.KAZAK = { initCanvas, renderFrame, N, FPS };
