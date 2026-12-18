import numpy as np, json, wave
from scipy.signal import lfilter, fftconvolve, butter, sosfilt
sr = 48000
d = json.load(open('timings.json')); END = d['duration']
T = [0] + [s['start'] for s in d['sentences']]
N = int(END * sr) + sr
rng = np.random.default_rng(7)
L = np.zeros(N); R = np.zeros(N); XL = np.zeros(N); XR = np.zeros(N)  # müzik / efekt
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
BPM = 96; B = 60 / BPM

def put(sig, t0, amp=1.0, pan=0.0, sfx=False):
    i0 = int(t0 * sr)
    if i0 >= N: return
    n = min(len(sig), N - i0)
    if i0 < 0: sig = sig[-i0:]; n = min(len(sig), N); i0 = 0
    l = np.cos((pan + 1) * np.pi / 4) * amp; r = np.sin((pan + 1) * np.pi / 4) * amp
    if sfx: XL[i0:i0 + n] += sig[:n] * l; XR[i0:i0 + n] += sig[:n] * r
    else: L[i0:i0 + n] += sig[:n] * l; R[i0:i0 + n] += sig[:n] * r

def env(n, a, rel, dur):
    t = np.arange(n) / sr
    return np.minimum(1, t / max(a, 1e-4)) * np.clip((dur - t) / max(rel, 1e-4), 0, 1)

def lp(x, fc):
    sos = butter(2, fc / (sr / 2), 'low', output='sos'); return sosfilt(sos, x)
def hp(x, fc):
    sos = butter(2, fc / (sr / 2), 'high', output='sos'); return sosfilt(sos, x)
def bp(x, f1, f2):
    sos = butter(2, [f1 / (sr / 2), f2 / (sr / 2)], 'band', output='sos'); return sosfilt(sos, x)

# --- çalgılar ---
def strings(f, dur, a=0.6, rel=0.8, bright=10):
    n = int((dur + rel) * sr); t = np.arange(n) / sr; s = np.zeros(n)
    for det in (0.997, 1.0, 1.0031):
        vib = 1 + 0.0035 * np.sin(2 * np.pi * (5.1 + det) * t + det * 9)
        ph = 2 * np.pi * f * det * np.cumsum(vib) / sr
        for h in range(1, bright + 1): s += np.sin(h * ph + h * det) / h ** 1.15
    return s / 6 * env(n, a, rel, dur + rel)
def choir(f, dur, a=1.0, rel=1.2, vowel='a'):
    n = int((dur + rel) * sr); t = np.arange(n) / sr; s = np.zeros(n)
    F = {'a': [(800, 1.0, 90), (1150, 0.5, 110), (2900, 0.12, 160)], 'o': [(450, 1.0, 80), (800, 0.45, 90), (2830, 0.08, 150)]}[vowel]
    for det in (0.995, 1.0, 1.004, 1.008):
        vib = 1 + 0.005 * np.sin(2 * np.pi * (5.4 + det * 2) * t + det * 30)
        ph = 2 * np.pi * f * det * np.cumsum(vib) / sr
        for h in range(1, int(3600 / f)):
            fh = f * h; amp = sum(g * np.exp(-((fh - fc) / bw) ** 2 / 2) for fc, g, bw in F) + 0.02 / h
            s += amp * np.sin(h * ph)
    return s / 4 * env(n, a, rel, dur + rel)
def brass(f, dur, a=0.08, rel=0.35):
    n = int((dur + rel) * sr); t = np.arange(n) / sr; s = np.zeros(n)
    br = np.minimum(1, t / 0.12) * (0.75 + 0.25 * np.exp(-t * 2))
    vib = 1 + 0.004 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.4)
    for det in (0.998, 1.002):
        ph = 2 * np.pi * f * det * np.cumsum(vib) / sr
        for h in range(1, 16): s += np.sin(h * ph) / h * np.clip(br * 14 - h + 1, 0, 1)
    return s / 3 * env(n, a, rel, dur + rel)
def ney(notes, t0, amp=0.5, pan=0.15):
    # notes: [(midi, start_rel, dur)] — portamentolu nefesli
    tot = max(s + d for _, s, d in notes) + 0.6; n = int(tot * sr); t = np.arange(n) / sr
    f = np.full(n, hz(notes[0][0])); a = np.zeros(n)
    for m, s, dd in notes:
        i0, i1 = int(s * sr), int((s + dd) * sr); f[i0:] = hz(m)
        a[i0:i1] = np.maximum(a[i0:i1], np.minimum(1, (t[i0:i1] - s) / 0.09) * np.clip((s + dd - t[i0:i1]) / 0.18, 0, 1))
    f = lfilter([0.004], [1, -0.996], f) / (0.004 / (1 - 0.996))  # portamento
    vib = 1 + 0.008 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.8)
    ph = 2 * np.pi * np.cumsum(f * vib) / sr
    tone = np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    breath = bp(rng.standard_normal(n), 900, 4000) * 0.25
    put((tone + breath) * a * amp, t0, 1, pan)
def pluck(f, dur=1.6, amp=1.0, bright=0.5):
    Ld = int(sr / f); n = int(dur * sr)
    exc = np.zeros(n); burst = rng.standard_normal(Ld); burst = lfilter([bright], [1, bright - 1], burst); exc[:Ld] = burst
    a = np.zeros(Ld + 2); a[0] = 1; a[Ld] = -0.496; a[Ld + 1] = -0.496
    y = lfilter([1], a, exc)
    return y / (np.abs(y).max() + 1e-9) * amp * np.exp(-np.arange(n) / sr * 1.2)
def taiko(big=1.0):
    n = int(1.6 * sr); t = np.arange(n) / sr
    f = 48 + 85 * np.exp(-t * 18); ph = 2 * np.pi * np.cumsum(f) / sr
    s = np.sin(ph) * np.exp(-t * (6 / big)) * 1.0
    s += lp(rng.standard_normal(n), 900) * np.exp(-t * 30) * 0.6
    s += lp(rng.standard_normal(n), 200) * np.exp(-t * 5) * 0.35 * big
    return s
def dum():
    n = int(0.5 * sr); t = np.arange(n) / sr; f = 80 + 60 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 9) + lp(rng.standard_normal(n), 400) * np.exp(-t * 40) * 0.3
def tek(v=1.0):
    n = int(0.18 * sr); t = np.arange(n) / sr
    return (hp(rng.standard_normal(n), 2500) * np.exp(-t * 60) * 0.6 + np.sin(2 * np.pi * 620 * t) * np.exp(-t * 35) * 0.5) * v
def shaker():
    n = int(0.12 * sr); t = np.arange(n) / sr; return hp(rng.standard_normal(n), 5000) * np.minimum(1, t / 0.02) * np.exp(-t * 35)
def gong(dur=6, f0=110):
    n = int(dur * sr); t = np.arange(n) / sr; s = np.zeros(n)
    for r, a, dcy in ((1, 1, 0.9), (1.47, 0.6, 1.1), (2.09, 0.5, 1.4), (2.56, 0.35, 1.8), (3.1, 0.3, 2.2), (4.2, 0.2, 3)):
        s += a * np.sin(2 * np.pi * f0 * r * t + np.sin(2 * np.pi * 0.7 * t) * 0.6) * np.exp(-t * dcy)
    s *= np.minimum(1, t / 0.15)
    return s / 2 + lp(rng.standard_normal(n), 3000) * np.exp(-t * 8) * 0.15
def impact(k=1.0):
    n = int(3 * sr); t = np.arange(n) / sr; f = 30 + 70 * np.exp(-t * 6)
    return (np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 1.6) * 1.2 + lp(rng.standard_normal(n), 1500) * np.exp(-t * 7) * 0.7) * k
def riser(dur):
    n = int(dur * sr); t = np.arange(n) / sr; x = rng.standard_normal(n); out = np.zeros(n)
    seg = 2400
    for i in range(0, n, seg):
        fc = 300 + 7000 * (i / n) ** 2; out[i:i + seg] = bp(x[i:i + seg + 0], max(100, fc * 0.6), min(20000, fc * 1.4))[:len(out[i:i + seg])]
    sweep = np.sin(2 * np.pi * np.cumsum(200 + 900 * (t / dur) ** 2) / sr) * 0.25
    return (out + sweep) * (t / dur) ** 2
def whoosh(dur=0.6, rev=False):
    n = int(dur * sr); t = np.arange(n) / sr; e = np.sin(np.pi * t / dur) ** 2
    s = bp(rng.standard_normal(n), 400, 3000) * e
    return s[::-1] if rev else s

# D hicaz: D Eb F# G A Bb C
D2, D3, D4 = 38, 50, 62
HJ = [0, 1, 4, 5, 7, 8, 10, 12]
def hj(deg, base=D4): o, k = divmod(deg, 7); return base + 12 * o + HJ[k]

# ===== A: kanca (0 - T3) =====
put(impact(0.8), 0.25, 0.9)
put(strings(hz(D2), T[3] - 0.2, a=2.0, rel=1.0, bright=6), 0.2, 0.55, -0.2)
put(strings(hz(D2 + 7), T[3] - 0.2, a=2.5, rel=1.0, bright=6), 0.4, 0.35, 0.2)
put(choir(hz(D3), T[2] - 0.6, a=2.2, rel=0.8, vowel='o'), 0.6, 0.20, -0.3)
put(choir(hz(D3 + 7), T[2] - 0.6, a=2.2, rel=0.8, vowel='o'), 0.6, 0.16, 0.3)
ney([(hj(4), 0, 0.9), (hj(5), 0.9, 0.35), (hj(4), 1.25, 0.35), (hj(2), 1.6, 0.4), (hj(1), 2.0, 0.4), (hj(0), 2.4, 1.6)], 1.0, 0.33)
# Firavun vuruşu
put(taiko(1.6), T[2] - 0.02, 1.0); put(gong(5, 98), T[2], 0.35)
for m in (D3, D3 + 7, D3 + 12): put(brass(hz(m), 1.5), T[2], 0.22, 0)
put(choir(hz(D3 + 12), 2.0, a=0.15, rel=1.0), T[2], 0.18)
put(whoosh(0.7, True), T[3] - 0.7, 0.35, 0, True)

# ===== B: yolculuk (T3 - T6) =====
t = T[3]; bar = 4 * B
pat = [hj(0, D3), hj(1, D3), hj(2, D3), hj(1, D3), hj(0, D3), hj(4, D3 - 12), hj(5, D3 - 12), hj(4, D3 - 12)]
k = 0
while t < T[6] - 0.05:
    for j in range(8):
        tt = t + j * B / 2
        if tt >= T[6] - 0.05: break
        put(pluck(hz(pat[(j + k * 3) % 8] + 12), 1.0, 1.0, 0.6), tt, 0.20, 0.35)
    # darbuka: düm tek tek düm tek
    for b, kind in ((0, 'd'), (0.5, 't'), (1, 't'), (1.5, 'd'), (2, 't'), (2.75, 't'), (3, 'd'), (3.5, 't')):
        tt = t + b * B
        if tt < T[6] - 0.05: put(dum() if kind == 'd' else tek(0.8), tt, 0.5 if kind == 'd' else 0.28, -0.25 if kind == 'd' else 0.25)
    for b in range(8):
        tt = t + b * B / 2 + 0.01
        if tt < T[6] - 0.05: put(shaker(), tt, 0.06 + 0.04 * (b % 2), 0.5)
    t += bar; k += 1
put(strings(hz(D2), T[6] - T[3], a=1.0, rel=0.1, bright=5), T[3], 0.35)
put(strings(hz(D2 + 1), T[6] - T[4], a=1.5, rel=0.1, bright=5), T[4], 0.22, 0.3)   # Nemtinaht: Eb gerilim
put(strings(hz(D3 + 1), T[6] - T[4] - 1, a=2.0, rel=0.1, bright=7), T[4] + 1, 0.12, -0.3)
ney([(hj(2), 0, 0.5), (hj(3), 0.5, 0.25), (hj(4), 0.75, 0.9), (hj(5), 1.65, 0.3), (hj(4), 1.95, 0.3), (hj(3), 2.25, 0.3), (hj(2), 2.55, 0.8)], T[3] + 0.6, 0.18, -0.2)
put(riser(1.2), T[6] - 1.2, 0.35)

# ===== C: "Bahane hazırdı" (T6 - T8) =====
put(impact(1.2), T[6] - 0.02, 1.0); put(taiko(2.0), T[6] - 0.02, 1.0); put(gong(4, 82), T[6], 0.3)
for m in (D3, D3 + 1, D3 + 6): put(brass(hz(m), 0.9), T[6], 0.25)
t = T[6] + 0.6
while t < T[8] - 0.1:
    for b in range(8):
        tt = t + b * B / 2
        if tt < T[8] - 0.1: put(taiko(0.6), tt, 0.45 if b % 4 == 0 else 0.25, -0.1 if b % 2 else 0.1)
    t += 4 * B
for i, m in enumerate([D3, D3 + 1, D3, D3 + 1, D3 + 4, D3 + 1, D3, D3 - 1]):
    tt = T[6] + 0.6 + i * B / 2
    while tt < T[8] - 0.1: put(strings(hz(m - 12), 0.22, a=0.01, rel=0.08, bright=12), tt, 0.35); tt += 4 * B
put(strings(hz(D2), T[8] - T[6], a=0.2, rel=0.5, bright=6), T[6], 0.4)
put(brass(hz(D3), 0.9), T[7], 0.25); put(brass(hz(D3 + 1), 0.9), T[7] + 0.02, 0.2)

# ===== D: mahkeme (T8 - T11) =====
put(strings(hz(D2), T[11] - T[8], a=0.8, rel=0.3, bright=5), T[8], 0.3)
put(strings(hz(D2 + 7), T[11] - T[8], a=1.5, rel=0.3, bright=5), T[8], 0.2)
t = T[8]
while t < T[11] - 0.1:
    put(dum(), t, 0.35, -0.2); put(tek(0.5), t + 1.5 * B, 0.15, 0.3); put(tek(0.5), t + 2.5 * B, 0.15, 0.3)
    for j, dg in enumerate([0, 4, 7, 4]):
        put(pluck(hz(hj(dg, D3)), 1.4, 1.0, 0.4), t + j * B, 0.14, -0.3)
    t += 4 * B
put(choir(hz(D3 + 1), T[11] - T[10], a=1.0, rel=0.5, vowel='o'), T[10], 0.13)  # memurların alayı

# ===== E: yükseliş (T11 - T12) =====
seg = T[12] - T[11]
for m, a in ((D3, 0.22), (D3 + 4, 0.17), (D3 + 7, 0.16), (D3 + 12, 0.12)): put(choir(hz(m), seg, a=1.5, rel=0.05), T[11], a)
put(strings(hz(D2), seg, a=0.5, rel=0.05, bright=8), T[11], 0.45)
for i in range(int(seg / (B / 2))):
    tt = T[11] + i * B / 2
    if i * B / 2 > seg - 0.6: break
    put(taiko(0.5), tt, 0.12 + 0.35 * (i * B / 2 / seg), 0)
put(riser(seg), T[11], 0.5)
put(strings(hz(D4), seg - 0.5, a=seg - 0.5, rel=0.05, bright=10), T[11] + 0.3, 0.12)

# ===== F: kesik — sessizlik + kalp atışı (T12 - T13) =====
CUT1 = T[12] - 0.04
def gap_cut(a, b):
    i, j = int(a * sr), int(b * sr); f = int(0.02 * sr)
    for A in (L, R):
        A[i - f:i] *= np.linspace(1, 0, f); A[i:j] = 0
gap_cut(CUT1, T[13] - 0.05)
for k in range(2):
    tb = T[12] + 0.25 + k * 0.62
    n = int(0.3 * sr); tt = np.arange(n) / sr; hb = np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 18)
    put(hb, tb, 0.7); put(hb, tb + 0.18, 0.5)
n = int((T[13] - T[12]) * sr); put(lp(rng.standard_normal(n), 80) * np.linspace(0, 1, n), T[12], 0.6)

# ===== G: destan (T13 - T14), gece (T14 - T15) =====
put(impact(1.5), T[13] - 0.03, 1.0); put(taiko(2.5), T[13] - 0.03, 1.0); put(gong(7, 73), T[13], 0.45)
seg = T[14] - T[13]
for m, a in ((D3, 0.24), (D3 + 7, 0.18), (D3 + 12, 0.16), (D3 + 16, 0.1)): put(choir(hz(m), seg, a=0.3, rel=0.6), T[13], a, (m - D3) / 24 - 0.3)
put(strings(hz(D2), seg, a=0.1, rel=0.6, bright=8), T[13], 0.5)
# 16'lık yaylı ostinato
osti = [0, 1, 2, 1, 0, 1, 2, 3]
t = T[13]; i = 0
while t < T[14] - 0.05:
    put(strings(hz(hj(osti[i % 8], D3)), 0.16, a=0.01, rel=0.06, bright=10), t, 0.22, 0.4 * ((i % 2) * 2 - 1))
    t += B / 4; i += 1
t = T[13]
while t < T[14] - 0.1:
    for b, v in ((0, 0.6), (1, 0.3), (1.5, 0.3), (2, 0.5), (3, 0.3), (3.5, 0.45)): put(taiko(0.9), t + b * B, v, 0)
    t += 4 * B
mel = [(hj(4, D3), 0, 0.9), (hj(5, D3), 0.9, 0.45), (hj(4, D3), 1.35, 0.45), (hj(2, D3), 1.8, 0.9), (hj(1, D3), 2.7, 0.45), (hj(2, D3), 3.15, 0.45), (hj(0, D3), 3.6, 1.6)]
for m, s, dd in mel: put(brass(hz(m), dd), T[13] + 0.6 + s, 0.20, -0.1); put(brass(hz(m + 12), dd), T[13] + 0.6 + s, 0.08, 0.1)
# gece: gizemli
seg = T[15] - T[14]
put(strings(hz(D2), seg, a=0.6, rel=0.3, bright=4), T[14], 0.3)
put(choir(hz(D3 + 7), seg, a=1.0, rel=0.4, vowel='o'), T[14], 0.12)
for j in range(int(seg / (B / 2))): put(pluck(hz(hj([0, 4, 7, 9, 7, 4][j % 6], D4)), 1.5, 1, 0.3), T[14] + j * B / 2, 0.12, 0.4 * np.sin(j))
ney([(hj(7), 0, 0.6), (hj(6), 0.6, 0.3), (hj(5), 0.9, 0.3), (hj(4), 1.2, 1.2)], T[14] + 0.4, 0.16, 0.2)

# ===== H: dokuz kez (T15 - T17) =====
dd = (T[17] - 0.15 - T[15]) / 9
for k in range(9):
    tk = T[15] + k * dd
    put(taiko(1.2 + k * 0.08), tk - 0.01, 0.55 + k * 0.04, 0); put(tek(1), tk, 0.2, 0.3)
    put(brass(hz(hj(k % 7, D3)), dd * 0.9), tk, 0.12 + k * 0.01, -0.2)
put(strings(hz(D2), T[17] - T[15], a=0.2, rel=0.1, bright=8), T[15], 0.45)
for k in range(9): put(strings(hz(D3 + k), dd, a=0.02, rel=0.05, bright=10), T[15] + k * dd, 0.16, 0.2)
for m in (D3, D3 + 7): put(choir(hz(m), T[17] - T[15], a=1.5, rel=0.05), T[15], 0.18)
put(riser(1.0), T[17] - 1.0, 0.4)

# ===== I: zafer (T17 - T20) =====
put(impact(1.3), T[17] - 0.02, 0.9); put(taiko(2.2), T[17] - 0.02, 0.9); put(gong(6, 98), T[17], 0.35)
seg = T[20] - T[17]
prog = [(T[17], [D3, D3 + 4, D3 + 7]), (T[18], [D3 - 2, D3 + 2, D3 + 5]), (T[18] + 1.4, [D3 - 5, D3 - 1, D3 + 2]), (T[19], [D3 - 7, D3 - 3, D3]), (T[19] + 2.5, [D3, D3 + 4, D3 + 7])]
for i, (t0, ch) in enumerate(prog):
    t1 = prog[i + 1][0] if i + 1 < len(prog) else T[20]
    for j, m in enumerate(ch):
        put(choir(hz(m), t1 - t0, a=0.25, rel=0.5), t0, 0.15, j * 0.3 - 0.3)
        put(strings(hz(m - 12), t1 - t0, a=0.2, rel=0.5, bright=9), t0, 0.16, 0.3 - j * 0.3)
    put(strings(hz(ch[0] - 24), t1 - t0, a=0.1, rel=0.5, bright=6), t0, 0.3)
t = T[17]
while t < T[20] - 0.3:
    for b, v in ((0, 0.55), (1.5, 0.3), (2, 0.45), (3, 0.3), (3.5, 0.3)): put(taiko(1.0), t + b * B, v, 0)
    t += 4 * B
put(impact(0.9), T[18] - 0.02, 0.7); put(gong(5, 110), T[18], 0.3)
win = [(66, 0, 0.6), (69, 0.6, 0.6), (74, 1.2, 1.2), (72, 2.4, 0.6), (71, 3.0, 0.6), (69, 3.6, 1.2), (67, 4.8, 0.6), (66, 5.4, 0.6), (64, 6.0, 0.6), (62, 6.6, 2.0)]
for m, s, dd2 in win: put(brass(hz(m - 12), dd2), T[18] + s, 0.22, -0.1); put(brass(hz(m), dd2), T[18] + s, 0.07, 0.15)
ney([(74, 0, 1.0), (76, 1.0, 0.5), (74, 1.5, 0.5), (73, 2.0, 1.4)], T[19] + 0.5, 0.15, 0.3)

# ===== J: soru + son (T20 - END) =====
gap_cut(T[20] - 0.05, T[20] - 0.04)
put(strings(hz(D2), END - T[20], a=0.3, rel=0.2, bright=4), T[20], 0.3)
put(choir(hz(D3 + 7), END - T[20], a=1.0, rel=0.3, vowel='o'), T[20], 0.13)
ney([(hj(4), 0, 0.8), (hj(5), 0.8, 0.3), (hj(4), 1.1, 0.3), (hj(1), 1.4, 0.5), (hj(0), 1.9, 2.0)], T[20] + 0.2, 0.25, 0)
tc = END - 2.4
put(impact(1.0), tc, 0.9); put(taiko(2.5), tc, 0.9); put(gong(5, 73), tc, 0.45)
for m in (D3, D3 + 7, D3 + 12): put(brass(hz(m), 1.8), tc, 0.16); put(choir(hz(m), 1.8, a=0.1, rel=0.6), tc, 0.15)

# ===== efektler =====
put(whoosh(0.5), T[4] + 1.3, 0.5, -0.4, True)                     # kumaş
n = int(1.6 * sr); put(bp(rng.standard_normal(n), 300, 1500) * np.exp(-np.arange(n) / sr * 1.5) * 0.4, T[4] + 1.55, 0.6, 0.2, True)
for k in range(6):                                                  # çiğneme
    n = int(0.12 * sr); put(bp(rng.standard_normal(n), 800, 3000) * np.exp(-np.arange(n) / sr * 30), T[5] + 3.7 + k * 0.33, 0.5, 0.1, True)
for k in range(2):                                                  # sopa (gösterilmez, sesi)
    n = int(0.4 * sr); tt = np.arange(n) / sr; put((np.sin(2 * np.pi * 75 * tt) + lp(rng.standard_normal(n), 600)) * np.exp(-tt * 16), T[7] + 1.2 + k * 0.32, 0.9, -0.2, True)
for k in range(int((T[8] - T[7]) / 0.31)):                          # toynak
    n = int(0.07 * sr); put(bp(rng.standard_normal(n), 300, 1600) * np.exp(-np.arange(n) / sr * 50), T[7] + k * 0.31, 0.35, 0.3, True)
for sh in (T[3], T[4], T[5], T[8], T[9], T[11], T[13] + 3.3, T[14], T[15], T[17], T[18], T[19], T[20]): put(whoosh(0.45), sh - 0.25, 0.28, 0, True)
n = int((T[14] - (T[13] + 3.3)) * sr); tt = np.arange(n) / sr           # papirüs kalem
put(bp(rng.standard_normal(n), 2000, 7000) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * tt))) * 0.25, T[13] + 3.3, 0.5, 0.2, True)
n = int((T[15] - T[14]) * sr); tt = np.arange(n) / sr                   # cırcır böcekleri
cr = np.sin(2 * np.pi * 4300 * tt) * (np.sin(2 * np.pi * 28 * tt) > 0.6) * (np.sin(2 * np.pi * 1.3 * tt) > 0)
put(cr * 0.12, T[14], 0.5, 0.5, True); put(np.roll(cr, 9000) * 0.1, T[14], 0.5, -0.5, True)
for a, b in ((T[2], T[3]), (T[11] + 2.2, T[12]), (T[13], T[13] + 3.3), (T[17], T[18])):   # ateş çıtırtısı
    n = int((b - a) * sr); c = np.zeros(n)
    for _ in range(int(40 * (b - a))): p = rng.integers(0, max(1, n - 2000)); l = rng.integers(200, 1500); c[p:p + l] += rng.standard_normal(l) * np.exp(-np.arange(l) / 200) * rng.uniform(0.1, 0.4)
    put(c * 0.4 + lp(rng.standard_normal(n), 300) * 0.12, a, 0.5, 0.4, True)
n = int((T[4] - T[3]) * sr); put(lp(rng.standard_normal(n), 500) * 0.15, T[3], 0.6, 0, True)  # nehir/rüzgar

# ===== reverb + çıkış =====
def ir(seed, dur=2.6):
    r = np.random.default_rng(seed); n = int(dur * sr); t = np.arange(n) / sr
    x = r.standard_normal(n) * np.exp(-t * 2.6); x = lp(x, 6000); x[:int(0.02 * sr)] *= np.linspace(0, 1, int(0.02 * sr)); return x / np.sqrt((x ** 2).sum())
wl = fftconvolve(L, ir(1))[:N]; wr = fftconvolve(R, ir(2))[:N]
Lm = L + wl * 0.55; Rm = R + wr * 0.55
Xl = XL + fftconvolve(XL, ir(3, 1.2))[:N] * 0.25; Xr = XR + fftconvolve(XR, ir(4, 1.2))[:N] * 0.25
def save(name, l, r):
    m = np.stack([l, r], 1); m = m / (np.abs(m).max() + 1e-9) * 0.9
    with wave.open(name, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((m * 32767).astype(np.int16).tobytes())
save('music.wav', Lm, Rm); save('sfx.wav', Xl, Xr)
print('ok', END)
