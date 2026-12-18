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

