// Belagatli Köylü — çizim motoru (1080x1920, 30 fps)
const W = 1920, H = 1080, FPS = 30, WH = 1920;
const PI = Math.PI;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const ei = t => Math.pow(clamp(t), 3);
function mkC(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
let SEED = 1; const srand = s => { SEED = s; }; const rnd = () => { SEED = (SEED * 16807) % 2147483647; return (SEED - 1) / 2147483646; };
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; if (f < 1) { r *= f; g *= f; b *= f; } else { r += (255 - r) * (f - 1); g += (255 - g) * (f - 1); b += (255 - b) * (f - 1); } return `rgb(${r | 0},${g | 0},${b | 0})`; }
const INK = '#24140b';
const LONG = k => k.body === 'kaftan' || k.body === 'robe' || k.body === 'cloak' || k.body === 'dress' || k.body === 'himation';

// ---------- karakterler ----------
const KINDS = {
  koylu: { skin: '#94593a', cloth: '#b39466', hair: 'curly', body: 'tunic' },
  nemti: { skin: '#b07a52', cloth: '#efe6d2', hair: 'wig', body: 'rich' },
  rensi: { skin: '#a46d48', cloth: '#f1e9d8', hair: 'bald', body: 'robe', old: 1 },
  memur: { skin: '#a8724c', cloth: '#ece2cc', hair: 'bald', body: 'kilt' },
  memur2: { skin: '#8f5a3a', cloth: '#e6dac0', hair: 'bald', body: 'kilt' },
  katip: { skin: '#a06a45', cloth: '#eee5d0', hair: 'bald', body: 'kilt' },
  firavun: { skin: '#9c6340', cloth: '#f3ead6', hair: 'nemes', body: 'pharaoh' },
  solon: { skin: '#c08a62', cloth: '#efe6d2', hair: 'curly', hairCol: '#3a3028', beard: 'full', beardCol: '#4a3e34', body: 'himation', border: '#8a3a2a' },
  solonY: { skin: '#c08a62', cloth: '#efe6d2', hair: 'curly', hairCol: '#2a2018', beard: 'full', beardCol: '#2e241c', body: 'himation', border: '#8a3a2a' },
  solonO: { skin: '#bf8a64', cloth: '#efe6d2', hair: 'curly', hairCol: '#e8e2d6', beard: 'full', beardCol: '#ece6da', body: 'himation', border: '#8a3a2a', old: 1 },
  anak: { skin: '#cfa27a', cloth: '#9a3324', hair: 'bashlyk', hoodCol: '#7a2a1e', beard: 'full', beardCol: '#6a4024', hairCol: '#6a4024', body: 'scythian', pants: '#3a4a6a', sleeve: '#9a3324' },
  saulios: { skin: '#c49a72', cloth: '#2e2a26', hair: 'bashlyk', hoodCol: '#4a1e14', beard: 'full', beardCol: '#2a1a10', hairCol: '#2a1a10', body: 'scythian', pants: '#4a3a24', sleeve: '#2e2a26' },
  iskit: { skin: '#c49a72', cloth: '#5a5a3a', hair: 'bashlyk', hoodCol: '#4a4a2e', beard: 'short', beardCol: '#3a2a1a', hairCol: '#3a2a1a', body: 'scythian', pants: '#6a5434', sleeve: '#5a5a3a' },
  peis: { skin: '#b98258', cloth: '#7a2a44', hair: 'curly', hairCol: '#1a120c', beard: 'short', beardCol: '#1a120c', body: 'himation', border: '#d9a72e' },
  zengin: { skin: '#c48e66', cloth: '#355a8a', hair: 'curly', hairCol: '#2a1e16', beard: 'full', beardCol: '#2a1e16', body: 'himation', border: '#d9a72e' },
  borclu: { skin: '#9e6644', cloth: '#9a8460', hair: 'curly', hairCol: '#1e140e', beard: 'short', beardCol: '#2a1c12', body: 'tunic' },
  kadinG: { skin: '#b98258', cloth: '#b89a6a', hair: 'bun', hairCol: '#2a1a10', body: 'dress', fem: 1, greek: 1 },
  cocukG: { skin: '#a8704a', cloth: '#cdb894', hair: 'curly', body: 'tunic', clean: 1 },
  sopali: { skin: '#a46c46', cloth: '#8a5a3a', hair: 'curly', hairCol: '#1a120c', beard: 'short', body: 'tunic', clean: 1 },
  yunan1: { skin: '#b88058', cloth: '#d8cdb4', hair: 'curly', hairCol: '#2a1e16', beard: 'short', body: 'himation', border: '#6a5a8a' },
  yunan2: { skin: '#a8704a', cloth: '#a8946a', hair: 'curly', hairCol: '#1a120c', beard: 'full', body: 'himation', border: '#3a6a5a' },
  yunan3: { skin: '#c48e66', cloth: '#7a6a5a', hair: 'curly', hairCol: '#4a3a2a', body: 'tunic', clean: 1 },
  yunan4: { skin: '#b07a52', cloth: '#6a7a4a', hair: 'curly', hairCol: '#2a1a10', beard: 'full', body: 'himation', border: '#d9c48a' },
  yunan5: { skin: '#c49670', cloth: '#c8a050', hair: 'curly', hairCol: '#3a2a1a', beard: 'short', body: 'tunic', clean: 1 },
  yunan6: { skin: '#9e6644', cloth: '#8a4a3a', hair: 'curly', hairCol: '#1a120c', body: 'himation', border: '#e6d8b8' },
  heykel: { skin: '#cfc6b4', cloth: '#ddd4c2', hair: 'bun', hairCol: '#bdb4a2', body: 'dress', fem: 1, greek: 1 },
  plutark: { skin: '#c49670', cloth: '#e6dcc4', hair: 'curly', hairCol: '#d8d2c6', beard: 'full', beardCol: '#e2dcd0', body: 'himation', border: '#5a4a8a', old: 1 },
  kari: { skin: '#9a6242', cloth: '#ece0c4', hair: 'long', body: 'dress', fem: 1 },
  cocuk: { skin: '#9a5e3c', cloth: '#e0d2b0', hair: 'short', body: 'kilt' },
  cocuk2: { skin: '#8e5636', cloth: '#d8c8a2', hair: 'curly', body: 'tunic' },
  muhafiz: { skin: '#87512f', cloth: '#e6d8b8', hair: 'short', body: 'kilt' },
  hizmetci: { skin: '#8a5636', cloth: '#3b3442', hair: 'hood', body: 'cloak' },
  adam: { skin: '#8d5536', cloth: '#cdb894', hair: 'short', body: 'kilt' },
};

function tp(x1, y1, x2, y2, w1, w2) {
  const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a), P = new Path2D();
  P.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2); P.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2);
  P.arc(x2, y2, w2 / 2, a + PI / 2, a - PI / 2, true); P.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2);
  P.arc(x1, y1, w1 / 2, a - PI / 2, a + PI / 2, true); P.closePath(); return P;
}
function taper(g, x1, y1, x2, y2, w1, w2, col) { const P = tp(x1, y1, x2, y2, w1, w2); g.fillStyle = col; g.fill(P); g.stroke(P); }
function limbs(g, paths, col) { const lw = g.lineWidth; g.lineWidth = lw * 2; for (const p of paths) g.stroke(p); g.lineWidth = lw; g.fillStyle = col; for (const p of paths) g.fill(p); }
const pt = (x, y, a, L) => [x + Math.sin(a) * L, y + Math.cos(a) * L];

function leg(g, hx, hy, a, bend, skin, o) {
  const [kx, ky] = pt(hx, hy, a, 255), sa = a - bend, [ax, ay] = pt(kx, ky, sa, 250);
  const F = new Path2D(); F.ellipse(ax + 26, ay + 14, 46, 17, 0, 0, PI * 2);
  limbs(g, [tp(hx, hy, kx, ky, 98, 72), tp(kx, ky, ax, ay, 70, 46), F], skin);
  g.beginPath(); g.ellipse(ax + 26, ay + 30, 50, 7, 0, 0, PI * 2); g.fillStyle = '#6b4a2a'; g.fill();
  return [kx, ky, ax, ay];
}
function handPath(kind) {
  const P = new Path2D();
  if (kind === 'fist') {
    P.addPath(rr(-27, -8, 54, 60, 18)); P.addPath(rr(-25, 34, 50, 34, 15)); P.addPath(tp(19, 6, 24, 44, 17, 14));
  } else if (kind === 'point') {
    P.addPath(rr(-24, -8, 48, 58, 16)); P.addPath(tp(14, 44, 15, 112, 14, 11));
    for (let i = 0; i < 3; i++) P.addPath(rr(-22 + i * 12, 40, 12, 26, 6)); P.addPath(tp(20, 8, 30, 42, 16, 12));
  } else {
    P.addPath(rr(-24, -8, 48, 60, 16));
    const L = [50, 60, 57, 46]; for (let i = 0; i < 4; i++) { const x = -18 + i * 12; P.addPath(tp(x, 46, x + (i - 1.5) * 3.5, 46 + L[i], 13.5, 11)); }
    P.addPath(tp(20, 8, 38, 50, 16, 12));
  }
  return P;
}
function rr(x, y, w, h, r) { const P = new Path2D(); P.roundRect(x, y, w, h, r); return P; }
function placed(P, x, y, phi, sc = 1) { const Q = new Path2D(); Q.addPath(P, new DOMMatrix().translate(x, y).rotate(-phi * 180 / PI).scale(sc, sc)); return Q; }
function hand(g, x, y, phi, sc, col, kind = 'open') { const P = placed(handPath(kind), x, y, phi, sc); g.fillStyle = col; g.fill(P); g.stroke(P); }
function arm(g, sx, sy, a, e, skin, o = {}) {
  const [ex, ey] = pt(sx, sy, a, 228), [hx, hy] = pt(ex, ey, a + e, 190);
  const Hd = placed(handPath(o.hand || 'open'), hx, hy, a + e, 0.95);
  if (o.sleeve) { limbs(g, [tp(sx, sy, ex, ey, 74, 56), tp(ex, ey, hx, hy, 56, 44)], o.sleeve); limbs(g, [Hd], skin); }
  else limbs(g, [tp(sx, sy, ex, ey, 68, 50), tp(ex, ey, hx, hy, 50, 36), Hd], skin);
  if (o.band) { g.save(); g.lineWidth = 12; g.strokeStyle = '#d9a72e'; const [bx, by] = pt(sx, sy, a, 120); g.beginPath(); g.moveTo(bx - 26, by); g.lineTo(bx + 26, by); g.stroke(); g.restore(); }
  const [gx, gy] = pt(hx, hy, a + e, 30);
  return [gx, gy];
}

// baş: merkez (0,0), sağa bakar
function head(g, k, o) {
  const skin = k.skin, talk = o.talk || 0, ex = o.expr || 'n';
  if (window.headBack) headBack(g, k, o);
  // arka saç / peruk / nemes arka kısmı
  if (k.hair === 'wig') {
    g.beginPath(); g.moveTo(46, -38); g.quadraticCurveTo(30, -92, -28, -86); g.quadraticCurveTo(-90, -62, -84, 10);
    g.lineTo(-80, 112); g.lineTo(-4, 112); g.lineTo(-6, 40); g.closePath(); g.fillStyle = '#16110d'; g.fill(); g.stroke();
  }
  if (k.hair === 'long') {
    g.beginPath(); g.moveTo(44, -40); g.quadraticCurveTo(30, -94, -28, -88); g.quadraticCurveTo(-96, -64, -92, 20);
    g.lineTo(-88, 190); g.quadraticCurveTo(-40, 205, 0, 190); g.lineTo(-4, 50); g.closePath(); g.fillStyle = '#120c09'; g.fill(); g.stroke();
  }
  if (k.hair === 'nemes') {
    g.beginPath(); g.moveTo(40, -46); g.quadraticCurveTo(8, -108, -44, -92); g.lineTo(-104, 16); g.lineTo(-88, 132); g.lineTo(-18, 112); g.lineTo(-10, 40); g.closePath();
    nemesFill(g); g.stroke();
  }
  if (k.hair === 'hood') {
    g.beginPath(); g.moveTo(56, -40); g.quadraticCurveTo(40, -112, -30, -104); g.quadraticCurveTo(-110, -80, -100, 40); g.lineTo(-90, 150); g.lineTo(20, 150); g.lineTo(30, 80); g.closePath();
    g.fillStyle = shade(k.cloth, 0.8); g.fill(); g.stroke();
  }
  if (k.hair === 'bashlyk') { g.beginPath(); g.moveTo(52, -36); g.quadraticCurveTo(60, -120, 10, -150); g.quadraticCurveTo(40, -190, 70, -186); g.quadraticCurveTo(20, -200, -40, -140); g.quadraticCurveTo(-100, -90, -98, 20); g.lineTo(-104, 150); g.lineTo(-10, 160); g.lineTo(0, 90); g.closePath(); g.fillStyle = shade(k.hoodCol || '#7a3a22', 0.85); g.fill(); g.stroke(); }
  // kafa + yüz (önce kalın kontur, sonra dolgu)
  const P = new Path2D();
  P.ellipse(-8, -10, 66, 70, 0, 0, PI * 2);
  const F = new Path2D();
  const m = talk * 9;
  F.moveTo(26, -60); F.quadraticCurveTo(58, -44, 60, -16); F.lineTo(58, -6); F.quadraticCurveTo(72, 6, 77, 16); F.quadraticCurveTo(71, 23, 60, 23);
  F.lineTo(61, 31); F.quadraticCurveTo(64, 35, 59, 38); F.lineTo(58, 38 + m); F.quadraticCurveTo(63, 43 + m, 59, 49 + m);
  F.quadraticCurveTo(53, 53 + m, 56, 61 + m); F.quadraticCurveTo(52, 73 + m, 30, 72 + m * 0.6); F.quadraticCurveTo(-10, 68, -32, 40); F.lineTo(-8, -10); F.closePath();
  const lw = g.lineWidth; g.lineWidth = lw * 2;
  g.stroke(P); g.stroke(F); g.lineWidth = lw;
  const grd = g.createLinearGradient(70, 0, -70, 0); grd.addColorStop(0, shade(skin, 1.12)); grd.addColorStop(1, shade(skin, 0.82));
  g.fillStyle = grd; g.fill(P); g.fill(F);
  if (talk > 0.05) { g.beginPath(); g.ellipse(57, 41 + m / 2, 5, m / 2 + 1.5, 0, 0, PI * 2); g.fillStyle = '#3a1410'; g.fill(); }
  // kel parlaklık
  if (k.hair === 'bald' || k.hair === 'nemes' && false) { g.beginPath(); g.ellipse(-4, -54, 34, 13, -0.2, 0, PI * 2); g.fillStyle = 'rgba(255,240,210,0.22)'; g.fill(); }
  // kulak
  if (k.hair !== 'wig' && k.hair !== 'nemes' && k.hair !== 'hood' && k.hair !== 'long' && k.hair !== 'bashlyk') {
    g.beginPath(); g.ellipse(-14, 2, 10, 16, 0.1, 0, PI * 2); g.fillStyle = shade(skin, 0.95); g.fill(); g.stroke();
    g.beginPath(); g.arc(-12, 2, 6, -1.2, 1.4); g.stroke();
  }
  // göz
  const bl = o.blink ? 1 : 0, ey = -8;
  g.save();
  g.beginPath(); g.moveTo(28, ey); g.quadraticCurveTo(39, ey - 9 + bl * 9, 50, ey - 1); g.quadraticCurveTo(39, ey + 6, 28, ey); g.closePath();
  g.fillStyle = '#f4ead8'; g.fill();
  if (!bl) { g.save(); g.clip(); g.beginPath(); g.arc(44 + (o.lookX || 0), ey - 1, 6.5, 0, PI * 2); g.fillStyle = '#1d0f08'; g.fill();
    g.beginPath(); g.arc(46, ey - 3, 1.8, 0, PI * 2); g.fillStyle = '#fff'; g.fill(); g.restore(); }
  g.lineWidth = lw * 1.3; g.beginPath(); g.moveTo(22, ey + 1); g.quadraticCurveTo(39, ey - 10 + bl * 9, 52, ey - 1); g.stroke(); // sürme
  g.lineWidth = lw; g.beginPath(); g.moveTo(28, ey); g.lineTo(14, ey - 3); g.stroke();
  g.restore();
  // kaş
  const bA = ex === 'angry' ? 0.35 : ex === 'sad' ? -0.3 : ex === 'smirk' ? 0.12 : ex === 'det' ? 0.18 : 0;
  g.save(); g.lineWidth = lw * 1.8; g.lineCap = 'round'; g.beginPath();
  g.moveTo(22, -24 - bA * 10); g.quadraticCurveTo(38, -30, 54, -22 + bA * 14); g.strokeStyle = k.hair === 'curly' ? '#120a06' : '#3a2416'; g.stroke(); g.restore();
  // ağız ifadesi
  g.save(); g.lineCap = 'round';
  if (ex === 'smirk') { g.beginPath(); g.moveTo(58, 39); g.quadraticCurveTo(48, 40, 42, 32); g.stroke(); }
  else if (ex === 'sad') { g.beginPath(); g.moveTo(58, 39); g.quadraticCurveTo(50, 40, 46, 45); g.stroke(); }
  else if (talk < 0.05) { g.beginPath(); g.moveTo(58, 39); g.lineTo(49, 39); g.stroke(); }
  g.restore();
  if (k.old) { g.save(); g.globalAlpha = 0.5; g.beginPath(); g.moveTo(10, -46); g.quadraticCurveTo(28, -50, 44, -44); g.moveTo(14, -38); g.quadraticCurveTo(28, -41, 40, -37); g.moveTo(52, 26); g.quadraticCurveTo(44, 34, 46, 44); g.stroke(); g.restore(); }
  // ön saç / şapkalar
  if (k.hair === 'curly') {
    g.beginPath(); g.moveTo(40, -44); g.quadraticCurveTo(22, -86, -22, -82); g.quadraticCurveTo(-80, -64, -76, -6); g.quadraticCurveTo(-72, 30, -50, 42);
    g.lineTo(-32, 30); g.quadraticCurveTo(-34, -12, -6, -24); g.quadraticCurveTo(16, -36, 40, -44); g.fillStyle = k.hairCol || '#140c08'; g.fill();
    srand(7); for (let i = 0; i < 16; i++) { const a = -0.7 - i * 0.16, r = 72 + rnd() * 6; g.beginPath(); g.arc(-10 + Math.cos(a) * r * 0.95, -14 + Math.sin(a) * r * 0.92, 13 + rnd() * 5, 0, PI * 2); g.fill(); }
    if (!k.beard) { g.beginPath(); g.moveTo(-26, 36); g.quadraticCurveTo(-6, 62, 30, 70); g.quadraticCurveTo(52, 70, 56, 58); g.quadraticCurveTo(54, 48, 58, 44); g.quadraticCurveTo(30, 46, 6, 30); g.closePath();
    g.fillStyle = 'rgba(20,10,6,0.26)'; g.fill(); }
  }
  if (k.beard) beard(g, k, o);
  if (k.hair === 'bashlyk') hoodFront(g, k);
  if (k.hair === 'bun') { g.beginPath(); g.moveTo(46, -38); g.quadraticCurveTo(30, -92, -28, -86); g.quadraticCurveTo(-80, -62, -72, 0); g.lineTo(-40, 6); g.quadraticCurveTo(-30, -30, 46, -38); g.fillStyle = k.hairCol || '#1a100a'; g.fill(); g.save(); g.strokeStyle = '#b8352a'; g.lineWidth = 8; g.beginPath(); g.moveTo(44, -44); g.quadraticCurveTo(0, -62, -66, -36); g.stroke(); g.restore(); }
  if (k.hair === 'long') {
    g.beginPath(); g.moveTo(50, -34); g.quadraticCurveTo(34, -92, -26, -88); g.quadraticCurveTo(-62, -82, -66, -40); g.lineTo(-40, -32); g.quadraticCurveTo(0, -44, 50, -34); g.fillStyle = '#120c09'; g.fill();
    g.save(); g.strokeStyle = '#d9a72e'; g.lineWidth = 9; g.beginPath(); g.moveTo(48, -40); g.quadraticCurveTo(0, -58, -70, -40); g.stroke(); g.restore();
    g.beginPath(); g.ellipse(58, 41, 6, 4, 0, 0, PI * 2); g.fillStyle = '#7a3028'; g.fill();
  }
  if (k.hair === 'short') { g.beginPath(); g.moveTo(40, -46); g.quadraticCurveTo(10, -88, -36, -76); g.quadraticCurveTo(-78, -50, -66, 10); g.lineTo(-36, 18); g.quadraticCurveTo(-30, -20, 40, -46); g.fillStyle = '#1a110b'; g.fill(); }
  if (k.hair === 'wig') {
    g.beginPath(); g.moveTo(48, -36); g.quadraticCurveTo(34, -90, -26, -86); g.quadraticCurveTo(-60, -80, -64, -40); g.lineTo(-40, -30); g.quadraticCurveTo(0, -40, 48, -36); g.fillStyle = '#16110d'; g.fill();
    g.save(); g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-80 + i * 3, -30 + i * 24); g.lineTo(-8, -20 + i * 24); g.stroke(); } g.restore();
  }
  if (k.hair === 'nemes') {
    // alın bandı + kobra + takma sakal
    g.beginPath(); g.moveTo(46, -50); g.quadraticCurveTo(10, -60, -20, -50); g.lineTo(-20, -40); g.quadraticCurveTo(10, -48, 44, -38); g.closePath(); g.fillStyle = '#e0b23a'; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(44, -50); g.quadraticCurveTo(58, -66, 52, -80); g.quadraticCurveTo(44, -70, 40, -52); g.fillStyle = '#f0c548'; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(48, 58); g.lineTo(62, 58); g.lineTo(66, 128); g.lineTo(52, 132); g.closePath(); g.fillStyle = '#2a1e5a'; g.fill(); g.stroke();
    g.save(); g.strokeStyle = '#e0b23a'; g.lineWidth = 3; for (let y = 70; y < 128; y += 12) { g.beginPath(); g.moveTo(50, y); g.lineTo(64, y + 2); g.stroke(); } g.restore();
    // ön lappet
    g.beginPath(); g.moveTo(-14, 44); g.lineTo(18, 50); g.lineTo(26, 220); g.lineTo(-6, 220); g.closePath(); nemesFill(g); g.stroke();
  }
  if (k.hair === 'hood') { g.beginPath(); g.moveTo(58, -40); g.quadraticCurveTo(40, -100, -30, -98); g.lineTo(-30, -60); g.quadraticCurveTo(20, -70, 58, -40); g.fillStyle = shade(k.cloth, 0.7); g.fill(); }
  if (window.headFront) headFront(g, k, o);
}
function beard(g, k, o) {
  const m = (o.talk || 0) * 9, col = k.beardCol || k.hairCol || '#1a100a', L = k.beard === 'full' ? 118 : 86;
  g.beginPath(); g.moveTo(-22, 20); g.quadraticCurveTo(-30, 60, 0, L - 20); g.quadraticCurveTo(30, L + 6, 52, L - 26); g.quadraticCurveTo(64, 70 + m, 60, 50 + m); g.lineTo(46, 52 + m); g.quadraticCurveTo(30, 58 + m, 14, 40); g.quadraticCurveTo(-4, 26, -22, 20); g.closePath();
  g.fillStyle = col; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(40, 30); g.quadraticCurveTo(58, 24, 66, 34); g.quadraticCurveTo(56, 38, 40, 36); g.closePath(); g.fill();
  g.save(); g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-10 + i * 12, 40 + i * 4); g.quadraticCurveTo(-6 + i * 12, L - 30, 4 + i * 10, L - 14); g.stroke(); } g.restore();
}
function hoodFront(g, k) { const c = k.hoodCol || '#7a3a22'; g.beginPath(); g.moveTo(58, -30); g.quadraticCurveTo(64, -110, 14, -146); g.quadraticCurveTo(46, -184, 74, -182); g.quadraticCurveTo(30, -196, -36, -138); g.quadraticCurveTo(-70, -110, -70, -40); g.lineTo(-44, -30); g.quadraticCurveTo(-30, -70, 10, -66); g.quadraticCurveTo(46, -62, 58, -30); g.closePath(); g.fillStyle = c; g.fill(); g.stroke(); g.save(); g.strokeStyle = '#d9a72e'; g.lineWidth = 7; g.beginPath(); g.moveTo(58, -32); g.quadraticCurveTo(20, -64, -44, -32); g.stroke(); g.restore(); }
function drape(g, k, shY, hipY, ph) { const c = shade(k.cloth, 0.86), sw = ph != null ? 10 * Math.sin(ph) : 0; g.beginPath(); g.moveTo(-60, shY + 4); g.lineTo(-10, shY - 4); g.lineTo(76, hipY + 60); g.lineTo(86 + sw, hipY + 240); g.lineTo(40 + sw, hipY + 250); g.lineTo(-62, shY + 80); g.closePath(); g.fillStyle = c; g.fill(); g.stroke(); if (k.border) { g.save(); g.strokeStyle = k.border; g.lineWidth = 10; g.beginPath(); g.moveTo(-10, shY - 2); g.lineTo(76, hipY + 62); g.lineTo(86 + sw, hipY + 236); g.stroke(); g.restore(); } if (k.border) { g.save(); g.strokeStyle = k.border; g.lineWidth = 10; g.beginPath(); g.moveTo(-84 + sw * 0.5, -46); g.lineTo(84 + sw, -46); g.stroke(); g.restore(); } }
function nemesFill(g) {
  g.save(); g.clip(); g.fillStyle = '#e3b437'; g.fillRect(-200, -200, 400, 500);
  g.fillStyle = '#23336e'; for (let y = -200; y < 300; y += 26) { g.save(); g.translate(0, y); g.rotate(0.25); g.fillRect(-300, 0, 600, 12); g.restore(); }
  g.restore();
}

function collar(g, x, y, r, rich) {
  const cols = rich ? ['#2c6fa8', '#d9a72e', '#b8402c', '#d9a72e', '#2c9a8a'] : ['#d9a72e', '#2c6fa8', '#d9a72e'];
  for (let i = cols.length - 1; i >= 0; i--) { g.beginPath(); g.ellipse(x, y, r * 0.55 + i * 13, r * 0.42 + i * 12, 0, 0, PI); g.lineTo(x - r, y); g.fillStyle = cols[i]; g.fill(); }
  g.beginPath(); g.ellipse(x, y, r * 0.55 + cols.length * 13, r * 0.42 + cols.length * 12, 0, 0, PI); g.stroke();
}

// figure: ayak tabanı (x,y), boy px = s*1000
function fig(g, x, y, s, kind, o = {}) {
  const k = KINDS[kind], skin = k.skin, dark = shade(skin, 0.78);
  g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s);
  g.lineWidth = (2.2 + 2.6 * Math.sqrt(s)) / s; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK;
  if (o.alpha != null) g.globalAlpha = o.alpha;
  // gölge
  if (!o.noShadow) { g.save(); g.globalAlpha *= 0.35; g.fillStyle = '#2a1608'; g.beginPath(); g.ellipse(20, 8, 190, 26, 0, 0, PI * 2); g.fill(); g.restore(); }
  let hipY = -548, bob = 0, aF = 0.06, aB = -0.06, bF = 0.06, bB = 0.06;
  const ph = o.walk;
  if (ph != null) { aF = (LONG(k) ? 0.2 : 0.42) * Math.sin(ph); aB = -aF; bF = 0.1 + 0.55 * Math.max(0, -Math.cos(ph)); bB = 0.1 + 0.55 * Math.max(0, Math.cos(ph)); bob = -14 * Math.abs(Math.cos(ph)); }
  if (ph != null && LONG(k)) { bF = 0.05 + bF * 0.25; bB = 0.05 + bB * 0.25; }
  if (o.sit === 'chair') { hipY = -300; aF = aB = PI / 2 - 0.05; bF = bB = PI / 2 - 0.05; }
  if (o.sit === 'kneel') { hipY = -330; aF = aB = 0.2; bF = bB = PI / 2 + 0.2; }
  g.translate(0, bob);
  const cross = o.sit === 'cross';
  if (cross) hipY = -150;
  // arka bacak
  if (!cross && !LONG(k)) leg(g, -8, hipY, aB, bB, k.pants ? shade(k.pants, 0.8) : dark);
  if (!cross && LONG(k) && o.sit !== 'chair') { g.save(); g.beginPath(); g.rect(-400, -110, 800, 300); g.clip(); leg(g, -8, hipY, aB, bB, dark); leg(g, 8, hipY, aF, bF, skin); g.restore(); }
  const lean = o.lean || 0;
  // gövde (kalça etrafında eğilme)
  g.save(); g.translate(0, hipY); g.rotate(lean); g.translate(0, -hipY);
  const shY = hipY - 262, sx = 4, sy = shY + 22;
  // arka kol
  const aBk = o.armB || [-0.15, 0.25];
  { const hb_ = arm(g, sx - 8, sy, aBk[0], aBk[1], dark, { band: k.body === 'rich' || k.body === 'pharaoh', hand: o.holdB ? 'fist' : o.handB, sleeve: k.sleeve ? shade(k.sleeve, 0.8) : null }); if (o.holdB) o.holdB(g, hb_[0], hb_[1]); }
  g.restore();
  // ön bacak
  if (cross) {
    g.beginPath(); g.moveTo(-90, hipY + 40); g.quadraticCurveTo(-110, -10, -40, 0); g.lineTo(190, 0); g.quadraticCurveTo(230, -60, 150, -110); g.quadraticCurveTo(40, -150, -60, hipY + 10); g.closePath();
    g.fillStyle = k.cloth; g.fill(); g.stroke();
    g.beginPath(); g.ellipse(196, -18, 40, 16, 0, 0, PI * 2); g.fillStyle = skin; g.fill(); g.stroke();
  } else if (!LONG(k)) leg(g, 8, hipY, aF, bF, k.pants || skin);
  else if (o.sit === 'chair') { leg(g, -4, hipY, aB, bB, dark); }
  g.save(); g.translate(0, hipY); g.rotate(lean); g.translate(0, -hipY);
  // giysi alt kısmı
  const hemY = { tunic: hipY + 235, rich: hipY + 380, kilt: hipY + 230, robe: -40, pharaoh: hipY + 250, cloak: -30, dress: -30, himation: -34, kaftan: -36, scythian: hipY + 165 }[k.body];
  const fl = o.sit === 'chair' ? 1 : 0;
  g.beginPath();
  if (fl) { const lg = k.body === 'robe'; g.moveTo(-62, shY + 6); g.lineTo(62, shY + 6); g.lineTo(66, hipY - 50); g.lineTo(270, hipY - 52); g.quadraticCurveTo(300, hipY - 30, 292, hipY + 30); g.lineTo(lg ? 300 : 290, lg ? -60 : hipY + 120); g.lineTo(lg ? 200 : 205, lg ? -60 : hipY + 120); g.lineTo(200, hipY + 46); g.lineTo(-64, hipY + 50); g.closePath(); }
  else if (k.body === 'tunic' || k.body === 'scythian' || LONG(k)) {
    const sw = (ph != null ? 18 * Math.sin(ph) : 0);
    g.moveTo(-62, shY + 6); g.lineTo(62, shY + 6); g.lineTo(70, hipY - 20); g.lineTo(84 + sw, hemY);
    if (k.body === 'tunic' && !k.clean) for (let i = 0; i <= 8; i++) g.lineTo(84 + sw - i * 21, hemY + (i % 2 ? -14 : 4)); else g.lineTo(-84 + sw, hemY);
    g.lineTo(-84 + sw, hemY); g.lineTo(-66, hipY - 20); g.closePath();
  } else { // kilt
    const sw = (ph != null ? 14 * Math.sin(ph) : 0);
    g.moveTo(-50, hipY - 40); g.lineTo(52, hipY - 40); g.lineTo(80 + sw, hemY); g.lineTo(-62 + sw, hemY); g.closePath();
  }
  if (!cross) { g.fillStyle = k.body === 'pharaoh' ? '#f2e8d0' : k.cloth; g.fill(); g.stroke(); }
  if (k.body === 'tunic' && !fl && !k.clean) { g.save(); g.globalAlpha = 0.18; g.fillStyle = '#4a3420'; g.fillRect(-60, hipY + 120, 140, 80); g.restore(); }
  if (k.body === 'pharaoh' || k.body === 'rich') { // pileler + kuşak
    g.save(); g.globalAlpha = 0.35; g.strokeStyle = '#9c8a64'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-30 + i * 16, hipY - 30); g.lineTo(-40 + i * 24, hemY - 6); g.stroke(); } g.restore();
    g.beginPath(); g.moveTo(10, hipY - 30); g.lineTo(40, hipY - 30); g.lineTo(46, hemY - 10); g.lineTo(18, hemY - 10); g.closePath(); g.fillStyle = k.body === 'pharaoh' ? '#e3b437' : '#c9b48a'; g.fill(); g.stroke();
  }
  // gövde üst
  const belly = k.body === 'rich' ? 46 : 0;
  if (k.body === 'kilt' || k.body === 'rich' || k.body === 'pharaoh') {
    g.beginPath(); g.moveTo(-58, shY + 8); g.quadraticCurveTo(0, shY - 16, 60, shY + 8); g.quadraticCurveTo(76, shY + 120, 52 + belly, hipY - 90);
    g.quadraticCurveTo(54 + belly, hipY - 30, 36, hipY - 36); g.lineTo(-46, hipY - 36); g.quadraticCurveTo(-70, shY + 130, -58, shY + 8);
    const gg = g.createLinearGradient(60, 0, -60, 0); gg.addColorStop(0, shade(skin, 1.08)); gg.addColorStop(1, shade(skin, 0.8)); g.fillStyle = gg; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-46, hipY - 40); g.lineTo(54 + belly * 0.6, hipY - 40); g.lineTo(54 + belly * 0.6, hipY - 18); g.lineTo(-48, hipY - 18); g.closePath(); g.fillStyle = k.body === 'pharaoh' ? '#e3b437' : shade(k.cloth, 0.9); g.fill(); g.stroke();
  }
  if (k.body === 'scythian') { g.save(); g.lineWidth *= 4; g.strokeStyle = '#c9962e'; g.beginPath(); g.moveTo(-60, hipY - 22); g.lineTo(70, hipY - 22); g.stroke(); g.restore(); g.save(); g.strokeStyle = 'rgba(240,200,120,0.6)'; g.lineWidth = 7; g.beginPath(); g.moveTo(-84, hemY - 12); g.lineTo(84, hemY - 12); g.moveTo(8, shY + 10); g.lineTo(14, hemY); g.stroke(); g.restore(); }
  if (k.body === 'himation') drape(g, k, shY, hipY, ph);
  if (k.body === 'kaftan' && window.kaftanDeco) kaftanDeco(g, k, shY, hipY, hemY, ph);
  if (k.body === 'tunic') { g.beginPath(); g.moveTo(-54, hipY - 22); g.lineTo(62, hipY - 22); g.stroke(); g.save(); g.lineWidth *= 3; g.strokeStyle = '#6e5232'; g.stroke(); g.restore(); }
  if (k.body === 'robe') { g.beginPath(); g.moveTo(-50, hipY - 30); g.lineTo(60, hipY - 30); g.lineTo(60, hipY - 6); g.lineTo(-50, hipY - 6); g.closePath(); g.fillStyle = '#d9a72e'; g.fill(); g.stroke(); }
  // boyun
  g.save(); g.translate(0, shY); g.rotate(o.headTilt || 0); g.translate(0, -shY);
  taper(g, 6, shY + 10, 12, shY - 70, 60, 54, skin);
  g.restore();
  if (k.body === 'dress' && !k.greek) collar(g, 6, shY - 6, 64, false);
  if (k.body === 'rich' || k.body === 'pharaoh' || k.body === 'robe') collar(g, 6, shY - 6, 92, k.body !== 'robe' || true);
  else if (k.body === 'kilt' && kind !== 'adam') collar(g, 6, shY - 6, 70, false);
  // baş
  g.save(); g.translate(0, shY); g.rotate(o.headTilt || 0); g.translate(12, -128); g.scale(1.18, 1.18); head(g, k, o); g.restore();
  // ön kol
  const aFr = o.armF || [0.1, 0.2];
  const hp_ = arm(g, sx + 6, sy, aFr[0], aFr[1], skin, { band: k.body === 'rich' || k.body === 'pharaoh', hand: o.hold ? 'fist' : (o.handF || 'open'), sleeve: k.sleeve });
  if (o.hold) o.hold(g, hp_[0], hp_[1]);
  g.restore();
  g.restore();
}

// eşek: ayak tabanı merkezi (x,y), s ölçek (1 => ~1000 birim uzunluk)
function donkey(g, x, y, s, o = {}) {
  const c = o.col || '#8b7f72', d = shade(c, 0.75), belly = '#d8cfc2';
  g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s);
  g.lineWidth = (2.2 + 2.6 * Math.sqrt(s)) / s; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = INK;
  g.save(); g.globalAlpha = 0.33; g.fillStyle = '#2a1608'; g.beginPath(); g.ellipse(0, 8, 380, 30, 0, 0, PI * 2); g.fill(); g.restore();
  const ph = o.walk, bob = ph != null ? -10 * Math.abs(Math.sin(ph)) : 0;
  g.translate(0, bob);
  const legs = [[-230, 0], [215, PI], [-170, PI], [270, 0]];
  const L = (lx, off, col) => { const a = ph != null ? 0.35 * Math.sin(ph + off) : 0, b = ph != null ? 0.4 * Math.max(0, Math.sin(ph + off + 1.2)) : 0; const [kx, ky] = pt(lx, -470, a, 240), [ax, ay] = pt(kx, ky, a - b * (lx < 0 ? -1 : 1), 225); taper(g, lx, -470, kx, ky, 84, 50, col); taper(g, kx, ky, ax, ay, 48, 38, col); g.beginPath(); g.ellipse(ax + 6, ay + 4, 22, 12, 0, 0, PI * 2); g.fillStyle = '#2a2018'; g.fill(); };
  L(legs[2][0], legs[2][1], d); L(legs[1][0], legs[1][1], d);
  // kuyruk
  const tw = Math.sin((o.t || 0) * 3) * 0.2;
  g.save(); g.translate(-330, -560); g.rotate(0.25 + tw); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-30, 120, -10, 230); g.lineWidth *= 3; g.stroke(); g.beginPath(); g.ellipse(-10, 250, 16, 34, 0, 0, PI * 2); g.fillStyle = '#2a2018'; g.fill(); g.restore();
  // gövde
  g.beginPath(); g.ellipse(0, -545, 345, 165, 0, 0, PI * 2); const gg = g.createLinearGradient(0, -710, 0, -380); gg.addColorStop(0, shade(c, 1.1)); gg.addColorStop(1, d); g.fillStyle = gg; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(20, -440, 250, 55, 0, 0, PI); g.fillStyle = belly; g.globalAlpha = 0.55; g.fill(); g.globalAlpha = 1;
  g.save(); g.strokeStyle = '#3a2c20'; g.lineWidth *= 2.5; g.beginPath(); g.moveTo(-300, -640); g.quadraticCurveTo(0, -720, 250, -660); g.stroke(); g.restore();
  L(legs[0][0], legs[0][1], c); L(legs[3][0], legs[3][1], c);
  // yük
  if (o.load) {
    g.beginPath(); g.ellipse(-20, -720, 200, 70, 0, 0, PI * 2); g.fillStyle = '#c9a86a'; g.fill(); g.stroke();
    g.beginPath(); g.ellipse(60, -770, 120, 55, 0.1, 0, PI * 2); g.fillStyle = '#b89558'; g.fill(); g.stroke();
    g.beginPath(); g.roundRect(-150, -640, 290, 220, 60); const bg = g.createLinearGradient(0, -640, 0, -420); bg.addColorStop(0, '#c49a55'); bg.addColorStop(1, '#8e6a34'); g.fillStyle = bg; g.fill(); g.stroke();
    g.save(); g.clip(); g.strokeStyle = 'rgba(70,45,20,0.6)'; g.lineWidth = 6; for (let i = -150; i < 160; i += 26) { g.beginPath(); g.moveTo(i, -640); g.lineTo(i + 40, -420); g.stroke(); g.beginPath(); g.moveTo(i + 40, -640); g.lineTo(i, -420); g.stroke(); } g.restore();
    g.beginPath(); g.moveTo(-60, -780); g.lineTo(-40, -420); g.lineWidth *= 2; g.strokeStyle = '#5a3e22'; g.stroke(); g.lineWidth /= 2; g.strokeStyle = INK;
  }
  // boyun + baş
  const hd = o.headDown || 0;
  g.save(); g.translate(240, -600); g.rotate(hd * 1.05);
  g.beginPath(); g.moveTo(-40, -60); g.quadraticCurveTo(80, -200, 170, -230); g.lineTo(230, -150); g.quadraticCurveTo(120, -40, 60, 90); g.closePath(); g.fillStyle = c; g.fill(); g.stroke();
  g.save(); g.strokeStyle = '#2a2018'; g.lineWidth *= 4; g.beginPath(); g.moveTo(-30, -70); g.quadraticCurveTo(70, -190, 165, -232); g.stroke(); g.restore();
  // kulaklar
  const ew = Math.sin((o.t || 0) * 2.3) * 0.08;
  for (const [ox, rot, col] of [[150, -0.5 + ew, d], [185, -0.25 - ew, c]]) { g.save(); g.translate(ox, -240); g.rotate(rot); g.beginPath(); g.ellipse(0, -95, 30, 100, 0, 0, PI * 2); g.fillStyle = col; g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, -90, 13, 70, 0, 0, PI * 2); g.fillStyle = '#5c4a3c'; g.fill(); g.restore(); }
  g.save(); g.translate(250, -180); g.rotate(0.95);
  g.beginPath(); g.ellipse(70, 0, 160, 72, 0, 0, PI * 2); g.fillStyle = c; g.fill(); g.stroke();
  const chew = o.chew ? Math.abs(Math.sin((o.t || 0) * 9)) * 10 : 0;
  g.beginPath(); g.ellipse(190, 6 + chew * 0.3, 56, 60, 0, 0, PI * 2); g.fillStyle = belly; g.fill(); g.stroke();
  g.beginPath(); g.ellipse(212, -18, 9, 13, 0.4, 0, PI * 2); g.fillStyle = '#2a1d14'; g.fill();
  g.beginPath(); g.moveTo(205, 44 + chew); g.quadraticCurveTo(180, 50 + chew, 160, 40); g.stroke();
  if (o.stalk) { g.save(); g.strokeStyle = '#c9a23a'; g.lineWidth = 7; g.beginPath(); g.moveTo(210, 40); g.quadraticCurveTo(250 * o.stalk + 200, 90, 220 + 140 * o.stalk, 150 * o.stalk + 40); g.stroke(); g.fillStyle = '#e0bb4a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(220 + 140 * o.stalk - i * 6, 150 * o.stalk + 40 - i * 16, 7, 14, 0.3, 0, PI * 2); g.fill(); } g.restore(); }
  g.beginPath(); g.ellipse(40, -40, 14, 12, 0, 0, PI * 2); g.fillStyle = '#140c08'; g.fill(); g.beginPath(); g.arc(44, -44, 4, 0, PI * 2); g.fillStyle = '#fff'; g.fill();
  if (o.rope) { g.save(); g.strokeStyle = '#6b4a2a'; g.lineWidth *= 2.2; g.beginPath(); g.ellipse(120, 0, 30, 76, 0, 0, PI * 2); g.stroke(); g.restore(); }
  g.restore();
  g.restore();
  g.restore();
}

// ---------- doğa / mimari ----------
function palm(g, x, y, h, col = '#3d4a22', lean = 0.08, sw = 0) {
  g.save(); g.translate(x, y);
  const tx = Math.sin(lean) * h, ty = -h;
  g.strokeStyle = '#4a3420'; g.lineCap = 'round';
  for (let i = 0; i < 14; i++) { const t0 = i / 14, t1 = (i + 1) / 14; const w = lerp(h * 0.06, h * 0.035, t0); g.lineWidth = w; g.beginPath(); g.moveTo(tx * t0 * t0, ty * t0); g.lineTo(tx * t1 * t1, ty * t1); g.strokeStyle = i % 2 ? '#5b4128' : '#4a3420'; g.stroke(); }
  for (let i = 0; i < 11; i++) {
    const a = -PI / 2 + (i - 5) * 0.33 + Math.sin(sw + i) * 0.04, L = h * (0.42 + 0.08 * Math.cos(i * 1.7));
    g.save(); g.translate(tx, ty); g.rotate(a);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.5, -L * 0.18, L, L * 0.35 * Math.abs(Math.cos(a)) + L * 0.15);
    g.quadraticCurveTo(L * 0.5, -L * 0.02, 0, 0); g.fillStyle = i % 2 ? col : shade(col, 0.82); g.fill();
    g.strokeStyle = shade(col, 0.6); g.lineWidth = h * 0.006; g.stroke();
    g.restore();
  }
  g.restore();
}
function house(g, x, y, w, h, col) {
  g.fillStyle = col; g.fillRect(x, y - h, w, h);
  g.fillStyle = shade(col, 0.8); g.fillRect(x + w * 0.7, y - h, w * 0.3, h);
  g.fillStyle = 'rgba(40,20,10,0.55)'; g.fillRect(x + w * 0.25, y - h * 0.55, w * 0.14, h * 0.22); g.fillRect(x + w * 0.5, y - h * 0.4, w * 0.12, h * 0.4);
  g.fillStyle = shade(col, 1.1); g.fillRect(x - 4, y - h - 8, w + 8, 10);
}
function reeds(g, x0, x1, y, h, col, seed) { srand(seed); g.strokeStyle = col; for (let x = x0; x < x1; x += 7) { const hh = h * (0.5 + rnd() * 0.7), lw = 2 + rnd() * 2; g.lineWidth = lw; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - hh * 0.6, x + (rnd() - 0.3) * 20, y - hh); g.stroke(); if (rnd() < 0.18) { g.fillStyle = shade(col, 0.6); g.beginPath(); g.ellipse(x + 4, y - hh, 4, 12, 0, 0, PI * 2); g.fill(); } } }

// Nil arka planı (geniş, katmanlı)
let NILE = null;
function nileBG() {
  if (NILE) return NILE;
  const WW = 3200;
  const far = mkC(WW, WH), fg = far.getContext('2d');
  let gr = fg.createLinearGradient(0, 0, 0, 860); gr.addColorStop(0, '#e9c98e'); gr.addColorStop(0.55, '#f4dcaa'); gr.addColorStop(1, '#f6e4bc');
  fg.fillStyle = gr; fg.fillRect(0, 0, WW, 900);
  // uzak kayalıklar
  srand(3); fg.fillStyle = '#d8b582'; fg.beginPath(); fg.moveTo(0, 820); for (let x = 0; x <= WW; x += 60) fg.lineTo(x, 735 + Math.sin(x * 0.004) * 25 + rnd() * 18); fg.lineTo(WW, 860); fg.lineTo(0, 860); fg.fill();
  fg.fillStyle = '#cfa56e'; fg.beginPath(); fg.moveTo(0, 840); for (let x = 0; x <= WW; x += 50) fg.lineTo(x, 790 + Math.sin(x * 0.007 + 1) * 14 + rnd() * 10); fg.lineTo(WW, 870); fg.lineTo(0, 870); fg.fill();
  // karşı kıyı: evler + palmiyeler (pus)
  srand(11);
  for (let i = 0; i < 26; i++) { const x = rnd() * WW, w = 60 + rnd() * 90, h = 50 + rnd() * 70; house(fg, x, 880, w, h, ['#c99c66', '#bf9058', '#d2a874'][i % 3]); }
  for (let i = 0; i < 34; i++) palm(fg, rnd() * WW, 885, 140 + rnd() * 140, '#6f7a45', (rnd() - 0.5) * 0.3, i);
  fg.fillStyle = '#7d8a4a'; fg.fillRect(0, 870, WW, 22);
  fg.fillStyle = 'rgba(244,224,184,0.35)'; fg.fillRect(0, 600, WW, 300);
  // nehir
  gr = fg.createLinearGradient(0, 890, 0, 1200); gr.addColorStop(0, '#8fa39b'); gr.addColorStop(0.4, '#6f8c88'); gr.addColorStop(1, '#4e6b66');
  fg.fillStyle = gr; fg.fillRect(0, 890, WW, 330);
  srand(5); for (let i = 0; i < 260; i++) { const y = 900 + Math.pow(rnd(), 1.3) * 300, w = 20 + rnd() * 120 * (y - 880) / 300; fg.fillStyle = `rgba(255,238,200,${0.08 + rnd() * 0.22})`; fg.fillRect(rnd() * WW, y, w, 2 + (y - 890) / 120); }
  // yakın kıyı sazları
  reeds(fg, 0, WW, 1235, 110, '#6d7a3a', 9);
  fg.fillStyle = '#8d7a4a'; fg.fillRect(0, 1215, WW, 30);
  // yol + tarla (yakın katman)
  const near = mkC(WW, WH), ng = near.getContext('2d');
  gr = ng.createLinearGradient(0, 1230, 0, 1560); gr.addColorStop(0, '#c9a97a'); gr.addColorStop(1, '#dcbf8e');
  ng.fillStyle = gr; ng.fillRect(0, 1230, WW, 340);
  srand(21); for (let i = 0; i < 900; i++) { ng.fillStyle = `rgba(${rnd() < 0.5 ? '120,90,55' : '245,225,190'},${0.1 + rnd() * 0.2})`; ng.beginPath(); ng.ellipse(rnd() * WW, 1240 + rnd() * 320, 2 + rnd() * 6, 1 + rnd() * 2, 0, 0, PI * 2); ng.fill(); }
  ng.strokeStyle = 'rgba(110,80,45,0.25)'; ng.lineWidth = 4; for (let k = 0; k < 3; k++) { ng.beginPath(); ng.moveTo(0, 1330 + k * 70); for (let x = 0; x <= WW; x += 80) ng.lineTo(x, 1330 + k * 70 + Math.sin(x * 0.01 + k) * 6); ng.stroke(); }
  NILE = { far, near, WW };
  return NILE;
}
// arpa tarlası (ön plan, canlı sallanır)
function barley(g, x0, x1, yTop, t, seed = 4, dense = 1) {
  const gr = g.createLinearGradient(0, yTop, 0, H); gr.addColorStop(0, '#c8a447'); gr.addColorStop(1, '#8a6a22');
  g.fillStyle = gr; g.fillRect(x0, yTop + 40, x1 - x0, H - yTop);
  srand(seed);
  for (let row = 0; row < 5; row++) {
    const y = yTop + 40 + row * 90, sc = 0.7 + row * 0.25;
    for (let x = x0 - 20; x < x1 + 20; x += 18 / dense / sc) {
      const h = (110 + rnd() * 60) * sc, sway = Math.sin(t * 1.6 + x * 0.012 + row) * 10 * sc, cx = x + rnd() * 10;
      g.strokeStyle = row % 2 ? '#b08e38' : '#c49f42'; g.lineWidth = 2.5 * sc; g.beginPath(); g.moveTo(cx, y + 40); g.quadraticCurveTo(cx + sway * 0.3, y - h * 0.5, cx + sway, y - h); g.stroke();
      g.fillStyle = row % 2 ? '#e3c25e' : '#d4b04c'; g.beginPath(); g.ellipse(cx + sway, y - h - 14 * sc, 6 * sc, 20 * sc, sway * 0.02, 0, PI * 2); g.fill();
    }
  }
}

// sütunlu avlu (Rensi)
let COL = null;
function colonnadeBG() {
  if (COL) return COL;
  const WW = 2800, c = mkC(WW, WH), g = c.getContext('2d');
  const n = nileBG();
  g.drawImage(n.far, 300, 0, WW, WH, 0, -80, WW, WH);
  g.fillStyle = 'rgba(250,228,186,0.25)'; g.fillRect(0, 0, WW, WH);
  // zemin taşları
  let gr = g.createLinearGradient(0, 1330, 0, WH); gr.addColorStop(0, '#cfae7c'); gr.addColorStop(1, '#a8855a');
  g.fillStyle = gr; g.fillRect(0, 1330, WW, WH);
  g.strokeStyle = 'rgba(90,60,30,0.3)'; g.lineWidth = 3;
  for (let y = 1330, k = 0; y < WH; y += 40 + k * 14, k++) { g.beginPath(); g.moveTo(0, y); g.lineTo(WW, y); g.stroke(); for (let x = (k % 2) * 90; x < WW; x += 180 + k * 30) { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 10, y + 40 + k * 14); g.stroke(); } }
  // hasır
  g.save(); g.translate(1050, 1640); g.fillStyle = '#b8955a'; g.beginPath(); g.ellipse(0, 0, 380, 70, 0, 0, PI * 2); g.fill(); g.strokeStyle = 'rgba(90,60,25,0.5)'; for (let i = -360; i < 360; i += 18) { g.beginPath(); g.moveTo(i, -60); g.lineTo(i + 20, 60); g.stroke(); } g.restore();
  // sütunlar
  for (const x of [120, 760, 1400, 2040, 2680]) column(g, x, 230, 1360, 150);
  // arşitrav
  gr = g.createLinearGradient(0, 120, 0, 250); gr.addColorStop(0, '#e2c592'); gr.addColorStop(1, '#b89462');
  g.fillStyle = gr; g.fillRect(0, 110, WW, 130); g.fillStyle = '#d8b884'; g.fillRect(0, 80, WW, 40);
  g.fillStyle = 'rgba(80,50,20,0.35)'; g.fillRect(0, 236, WW, 12);
  srand(31); for (let x = 30; x < WW; x += 70) glyph(g, ((rnd() * 8) | 0), x, 175, 26, 'rgba(110,70,30,0.6)');
  // testiler
  jar(g, 1560, 1600, 1.0); jar(g, 1630, 1630, 0.8); jar(g, 60, 1700, 1.1); jar(g, 2300, 1620, 1.0); jar(g, 2380, 1650, 0.85);
  COL = { c, WW };
  return COL;
}
function column(g, x, y0, y1, w) {
  const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, '#9c7a4e'); gr.addColorStop(0.35, '#e6cb98'); gr.addColorStop(0.7, '#d1b07c'); gr.addColorStop(1, '#8c6a40');
  g.fillStyle = gr; g.fillRect(x - w / 2, y0 + 120, w, y1 - y0 - 160);
  g.strokeStyle = 'rgba(90,60,30,0.25)'; g.lineWidth = 3; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(x - w / 2 + i * w / 6, y0 + 130); g.lineTo(x - w / 2 + i * w / 6, y1 - 50); g.stroke(); }
  // bantlar
  for (const yy of [y0 + 180, y0 + 200, y1 - 200]) { g.fillStyle = 'rgba(100,65,30,0.4)'; g.fillRect(x - w / 2, yy, w, 8); }
  // başlık (papirüs)
  g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, y0 + 125); g.quadraticCurveTo(x - w * 0.9, y0 + 40, x - w * 0.75, y0); g.lineTo(x + w * 0.75, y0); g.quadraticCurveTo(x + w * 0.9, y0 + 40, x + w / 2, y0 + 125); g.fill();
  g.strokeStyle = 'rgba(90,60,30,0.35)'; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(x + i * w * 0.08, y0 + 120); g.quadraticCurveTo(x + i * w * 0.2, y0 + 50, x + i * w * 0.24, y0 + 4); g.stroke(); }
  g.fillStyle = '#b8945f'; g.fillRect(x - w * 0.8, y0 - 10, w * 1.6, 20);
  g.fillStyle = '#a07e50'; g.fillRect(x - w * 0.62, y1 - 40, w * 1.24, 40);
}
function jar(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-22, -150); g.lineTo(22, -150); g.quadraticCurveTo(70, -110, 55, -40); g.quadraticCurveTo(40, 0, 0, 0); g.quadraticCurveTo(-40, 0, -55, -40); g.quadraticCurveTo(-70, -110, -22, -150); const gr = g.createLinearGradient(-60, 0, 60, 0); gr.addColorStop(0, '#7a4a2a'); gr.addColorStop(0.4, '#b5764a'); gr.addColorStop(1, '#6a3e22'); g.fillStyle = gr; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = '#5a3420'; g.fillRect(-26, -160, 52, 14); g.restore(); }

// hiyeroglifler
function glyph(g, k, x, y, s, col) {
  g.save(); g.translate(x, y); g.scale(s / 30, s / 30); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  switch (k % 9) {
    case 0: g.moveTo(-14, 0); g.quadraticCurveTo(0, -12, 14, 0); g.quadraticCurveTo(0, 10, -14, 0); g.moveTo(3, 0); g.arc(0, 0, 4, 0, PI * 2); g.moveTo(-4, 6); g.lineTo(-8, 18); g.stroke(); break; // göz
    case 1: g.ellipse(0, -14, 7, 10, 0, 0, PI * 2); g.moveTo(-12, -2); g.lineTo(12, -2); g.moveTo(0, -4); g.lineTo(0, 22); g.stroke(); break; // ankh
    case 2: for (let i = 0; i < 3; i++) { g.moveTo(-15, -10 + i * 9); for (let j = 0; j < 6; j++) g.lineTo(-15 + (j + 1) * 5, -10 + i * 9 + (j % 2 ? -4 : 4)); } g.stroke(); break; // su
    case 3: g.arc(0, 0, 12, 0, PI * 2); g.stroke(); g.beginPath(); g.arc(0, 0, 3, 0, PI * 2); g.fill(); break; // güneş
    case 4: g.moveTo(-14, 12); g.quadraticCurveTo(-4, -6, 10, -8); g.lineTo(16, -14); g.moveTo(10, -8); g.quadraticCurveTo(4, 8, -6, 10); g.moveTo(-2, 10); g.lineTo(-4, 20); g.moveTo(4, 8); g.lineTo(6, 20); g.stroke(); break; // kuş
    case 5: g.moveTo(0, 20); g.lineTo(0, -16); g.quadraticCurveTo(10, -16, 6, -6); g.moveTo(0, -16); g.quadraticCurveTo(-10, -18, -6, -6); g.stroke(); break; // saz
    case 6: g.moveTo(-16, 10); g.quadraticCurveTo(0, -16, 16, 10); g.stroke(); break; // ekmek
    case 7: g.moveTo(-14, -12); g.lineTo(14, -12); g.lineTo(14, 12); g.lineTo(-14, 12); g.closePath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.stroke(); break;
    case 8: g.moveTo(-16, 8); g.quadraticCurveTo(-6, -4, 0, 4); g.quadraticCurveTo(6, 12, 16, 0); g.moveTo(10, 2); g.lineTo(14, -10); g.stroke(); break; // yılan
  }
  g.restore();
}

// taht salonu
let THR = null;
function throneBG() {
  if (THR) return THR;
  const c = mkC(2400, WH), g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, WH); gr.addColorStop(0, '#2a170c'); gr.addColorStop(0.5, '#4a2a14'); gr.addColorStop(1, '#1e1008');
  g.fillStyle = gr; g.fillRect(0, 0, 2400, WH);
  // duvar frizi
  g.fillStyle = '#6a4220'; g.fillRect(0, 560, 2400, 520);
  for (let i = 0; i < 4; i++) { g.fillStyle = ['#8a5a2a', '#2c4a7a', '#8a5a2a', '#7a2a1e'][i]; g.fillRect(0, 560 + i * 16, 2400, 10); }
  srand(41); for (let x = 50; x < 2400; x += 90) for (let r = 0; r < 4; r++) glyph(g, (rnd() * 9) | 0, x + (r % 2) * 40, 680 + r * 100, 40, 'rgba(230,190,110,0.35)');
  // sütunlar (koyu)
  for (const x of [90, 700, 1700, 2310]) { g.save(); g.globalAlpha = 0.95; column(g, x, 200, 1600, 220); g.restore(); g.fillStyle = 'rgba(20,10,5,0.45)'; g.fillRect(x - 120, 180, 240, 1440); }
  // basamaklar
  for (let i = 0; i < 4; i++) { const y = 1440 + i * 60; g.fillStyle = i % 2 ? '#7a5634' : '#8e6840'; g.fillRect(0, y, 2400, 60); g.fillStyle = 'rgba(255,220,150,0.12)'; g.fillRect(0, y, 2400, 6); }
  gr = g.createLinearGradient(0, 1680, 0, WH); gr.addColorStop(0, '#4a301a'); gr.addColorStop(1, '#1a0e06'); g.fillStyle = gr; g.fillRect(0, 1680, 2400, 300);
  THR = { c };
  return THR;
}
function throne(g, x, y, s) { // taht (figürün arkasında)
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 4 / s * s;
  const gold = g.createLinearGradient(-200, 0, 200, 0); gold.addColorStop(0, '#8a6418'); gold.addColorStop(0.5, '#f2cc5a'); gold.addColorStop(1, '#8a6418');
  g.fillStyle = gold; g.beginPath(); g.roundRect(-170, -880, 70, 880, 20); g.fill(); g.stroke();
  g.fillStyle = '#23336e'; g.fillRect(-160, -840, 50, 700); g.fillStyle = gold; for (let yy = -820; yy < -160; yy += 60) g.fillRect(-160, yy, 50, 20);
  g.fillStyle = gold; g.beginPath(); g.roundRect(-150, -460, 420, 60, 14); g.fill(); g.stroke();
  // aslan ayakları
  for (const lx of [-120, 220]) { g.beginPath(); g.moveTo(lx, -400); g.lineTo(lx + 30, -400); g.lineTo(lx + 36, -40); g.lineTo(lx + 60, -10); g.lineTo(lx - 10, 0); g.lineTo(lx - 4, -40); g.closePath(); g.fillStyle = gold; g.fill(); g.stroke(); }
  g.restore();
}
function brazier(g, x, y, s, t, seed) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#3a2410'; g.fillRect(-12, -300, 24, 300); g.beginPath(); g.moveTo(-80, -300); g.lineTo(80, -300); g.lineTo(50, -230); g.lineTo(-50, -230); g.closePath(); g.fillStyle = '#9a6a2a'; g.fill();
  g.globalCompositeOperation = 'lighter';
  const gl = g.createRadialGradient(0, -360, 10, 0, -360, 420); gl.addColorStop(0, 'rgba(255,170,60,0.45)'); gl.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = gl; g.fillRect(-450, -800, 900, 900);
  for (let i = 0; i < 14; i++) { const ph = (t * 1.6 + hash(i + seed) ) % 1, fx = (hash(i * 3 + seed) - 0.5) * 80 * (1 - ph) + Math.sin(t * 7 + i) * 8, fy = -300 - ph * 190, r = (1 - ph) * 38 + 6;
    g.fillStyle = `rgba(255,${(150 + 90 * (1 - ph)) | 0},60,${0.5 * (1 - ph)})`; g.beginPath(); g.arc(fx, fy, r, 0, PI * 2); g.fill(); }
  g.restore();
}

// gece kulübe
let NIGHT = null;
function nightBG() {
  if (NIGHT) return NIGHT;
  const c = mkC(2400, WH), g = c.getContext('2d');
  let gr = g.createLinearGradient(0, 0, 0, 1300); gr.addColorStop(0, '#0b1024'); gr.addColorStop(1, '#1d2a4a'); g.fillStyle = gr; g.fillRect(0, 0, 2400, WH);
  srand(51); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,250,230,${rnd() * 0.8})`; g.beginPath(); g.arc(rnd() * 2400, rnd() * 1100, rnd() * 2.2, 0, PI * 2); g.fill(); }
  const mg = g.createRadialGradient(980, 330, 40, 980, 330, 300); mg.addColorStop(0, 'rgba(230,235,255,0.35)'); mg.addColorStop(1, 'rgba(200,210,255,0)'); g.fillStyle = mg; g.fillRect(600, 0, 700, 700);
  g.fillStyle = '#eef0ff'; g.beginPath(); g.arc(980, 330, 70, 0, PI * 2); g.fill();
  palm(g, 150, 1350, 760, '#0e1a18', -0.1); palm(g, 1180, 1380, 620, '#0e1a18', 0.12); palm(g, 1700, 1360, 700, '#0e1a18', -0.05); palm(g, 2150, 1380, 560, '#0e1a18', 0.1);
  g.fillStyle = '#18213a'; g.fillRect(0, 1340, 2400, WH);
  // kulübe
  g.fillStyle = '#3a3448'; g.fillRect(300, 820, 700, 560); g.fillStyle = '#2c2838'; g.fillRect(820, 820, 180, 560);
  g.fillStyle = '#4a4258'; g.fillRect(280, 800, 740, 34);
  g.fillStyle = '#120c08'; g.beginPath(); g.moveTo(480, 1380); g.lineTo(480, 1070); g.quadraticCurveTo(570, 1000, 660, 1070); g.lineTo(660, 1380); g.fill();
  const dl = g.createRadialGradient(570, 1250, 10, 570, 1250, 260); dl.addColorStop(0, 'rgba(255,150,60,0.55)'); dl.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = dl; g.fillRect(300, 1000, 540, 400);
  g.fillStyle = 'rgba(255,170,80,0.25)'; g.fillRect(500, 1090, 140, 290);
  NIGHT = { c };
  return NIGHT;
}

// papirüs
let PAP = null;
function papyrusTex() {
  if (PAP) return PAP;
  const c = mkC(1300, 1300), g = c.getContext('2d');
  g.fillStyle = '#e2cc98'; g.fillRect(0, 0, 1300, 1300);
  srand(61); for (let i = 0; i < 500; i++) { const v = rnd() < 0.5; g.strokeStyle = `rgba(${v ? '150,110,60' : '255,240,200'},${0.05 + rnd() * 0.12})`; g.lineWidth = 2 + rnd() * 8; g.beginPath(); if (i % 2) { const y = rnd() * 1300; g.moveTo(0, y); g.lineTo(1300, y + (rnd() - 0.5) * 20); } else { const x = rnd() * 1300; g.moveTo(x, 0); g.lineTo(x + (rnd() - 0.5) * 20, 1300); } g.stroke(); }
  PAP = c; return c;
}

// ---------- son işlem ----------
let GRAIN = null, VIG = null;
function post(g, t, warm = 1, vig = 1) {
  if (!GRAIN) { GRAIN = []; for (let k = 0; k < 4; k++) { const c = mkC(640, 360), x = c.getContext('2d'), im = x.createImageData(640, 360); for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } x.putImageData(im, 0, 0); GRAIN.push(c); }
    VIG = mkC(W, H); const v = VIG.getContext('2d'), rg = v.createRadialGradient(W / 2, H * 0.5, H * 0.38, W / 2, H * 0.5, W * 0.6); rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(10,4,0,0.75)'); v.fillStyle = rg; v.fillRect(0, 0, W, H); }
  if (warm) { g.save(); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.35 * warm; g.fillStyle = '#ffb35a'; g.fillRect(0, 0, W, H); g.restore(); }
  g.save(); g.globalAlpha = vig; g.drawImage(VIG, 0, 0); g.restore();
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = 0.08; g.drawImage(GRAIN[Math.floor(t * 30) % 4], 0, 0, W, H); g.restore();
}
function motes(g, t, n = 40, col = '255,230,170', seed = 1) {
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = (hash(i + seed) * W + t * (12 + hash(i * 2) * 20) + Math.sin(t + i) * 20) % W, y = (hash(i * 5 + seed) * H - t * (8 + hash(i * 7) * 14) + H * 4) % H, r = 1.5 + hash(i * 9) * 3.5;
    g.fillStyle = `rgba(${col},${0.25 + 0.35 * Math.sin(t * 2 + i) ** 2})`; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill(); }
  g.restore();
}
function sunGlow(g, x, y, r, a = 0.6, col = '255,214,140') { g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${col},${a})`); rg.addColorStop(1, `rgba(${col},0)`); g.fillStyle = rg; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }
function rays(g, x, y, t, a = 0.18, n = 9, spread = 0.9) { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const ang = PI / 2 + (i - n / 2) * spread / n + Math.sin(t * 0.4 + i) * 0.02; const L = 2600; g.fillStyle = `rgba(255,220,150,${a * (0.5 + 0.5 * Math.sin(t * 0.7 + i * 1.3) ** 2)})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ang - 0.03) * L, y + Math.sin(ang - 0.03) * L); g.lineTo(x + Math.cos(ang + 0.03) * L, y + Math.sin(ang + 0.03) * L); g.fill(); } g.restore(); }
function dust(g, x, y, t, k = 1, seed = 1) { g.save(); for (let i = 0; i < 18; i++) { const ph = (t * 1.2 + hash(i + seed)) % 1; g.fillStyle = `rgba(200,170,120,${0.35 * (1 - ph) * k})`; g.beginPath(); g.arc(x + (hash(i * 3 + seed) - 0.5) * 160 - ph * 90, y - ph * 60 * hash(i), 14 + ph * 50, 0, PI * 2); g.fill(); } g.restore(); }
