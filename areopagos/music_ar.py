exec(open('mlib.py').read())
ST = d['sentences']; TE = [0] + [s['end'] for s in ST]
D = lambda i: (T[i + 1] if i + 1 < len(T) else END) - T[i]
BPM = 84; B = 60 / BPM
DOR = [0, 2, 3, 5, 7, 9, 10]; PHR = [0, 1, 3, 5, 7, 8, 10]
def md(deg, base=D4, mode=DOR): o, k = divmod(deg, 7); return base + 12 * o + mode[k]
def drone(a, b, m, v, pan=0, br=5): put(strings(hz(m), b - a, a=min(1.5, (b - a) / 3), rel=0.6, bright=br), a, v, pan)
def pad(a, b, ch, v, vowel='a', sv=1.0):
    for j, m in enumerate(ch): put(choir(hz(m), b - a, a=min(1.2, (b - a) / 3), rel=0.8, vowel=vowel), a, v, j * 0.4 - 0.4); put(strings(hz(m - 12), b - a, a=min(1.2, (b - a) / 3), rel=0.8, bright=8), a, v * sv, 0.4 - j * 0.4)
def hit(t, k=1.0, ch=(D3, D3 + 7, D3 + 12), g=True):
    put(impact(k), t - 0.02, 0.9 * k); put(taiko(1.6 + k), t - 0.02, 0.9)
    if g: put(gong(5, 82), t, 0.3 * k)
    for m in ch: put(brass(hz(m), 1.2), t, 0.16 * k)
def cut(a, b):
    i, j = int(a * sr), int(b * sr); f = int(0.03 * sr)
    for A in (L, R): A[max(0, i - f):i] *= np.linspace(1, 0, min(f, i)); A[i:j] = 0
def lyre(a, b, degs, v=0.14, step=B / 2, base=D4, mode=DOR, pan=0.3):
    t = a; i = 0
    while t < b - 0.05: put(pluck(hz(md(degs[i % len(degs)], base, mode)), 1.6, 1, 0.55), t, v, pan); t += step; i += 1
def aulos(notes, t0, amp=0.22, pan=-0.15):
    tot = max(s + dd for _, s, dd in notes) + 0.6; n = int(tot * sr); tt = np.arange(n) / sr
    f = np.full(n, hz(notes[0][0])); a = np.zeros(n)
    for m, s0, dd in notes:
        i0, i1 = int(s0 * sr), int((s0 + dd) * sr); f[i0:] = hz(m)
        a[i0:i1] = np.maximum(a[i0:i1], np.minimum(1, (tt[i0:i1] - s0) / 0.05) * np.clip((s0 + dd - tt[i0:i1]) / 0.12, 0, 1))
    f = lfilter([0.006], [1, -0.994], f) / (0.006 / 0.006)
    vib = 1 + 0.006 * np.sin(2 * np.pi * 5.6 * tt) * np.minimum(1, tt / 0.6)
    ph = 2 * np.pi * np.cumsum(f * vib) / sr
    tone = sum(np.sin(h * ph) * (1 / h if h % 2 else 0.55 / h) for h in range(1, 12))
    tone = bp(tone, 300, 4500) + bp(rng.standard_normal(n), 1500, 5000) * 0.08
    put(tone * a * amp, t0, 1, pan)
def fdrum(a, b, v=1.0, pat=((0, 'd'), (1, 't'), (1.5, 't'), (2, 'd'), (3, 't'))):
    t = a
    while t < b - 0.05:
        for bb, kd in pat:
            tt = t + bb * B
            if tt < b - 0.05: put(dum() if kd == 'd' else tek(0.7), tt, (0.4 if kd == 'd' else 0.18) * v, -0.2 if kd == 'd' else 0.25)
        t += 4 * B
def taikoP(a, b, v=0.4, patn=((0, 1), (1.5, 0.5), (2, 0.8), (3, 0.5), (3.5, 0.6)), big=0.9):
    t = a
    while t < b - 0.1:
        for bb, w in patn:
            if t + bb * B < b - 0.1: put(taiko(big), t + bb * B, v * w)
        t += 4 * B
def osti(a, b, v=0.15, base=D3, seq=(0, 2, 4, 2, 0, 2, 5, 4), mode=DOR):
    t = a; i = 0
    while t < b - 0.05: put(strings(hz(md(seq[i % len(seq)], base, mode)), 0.18, a=0.01, rel=0.06, bright=10), t, v, 0.4 * ((i % 2) * 2 - 1)); t += B / 4; i += 1
def heart(a, n, gap=0.75, v=0.6):
    for k in range(n):
        tb = a + k * gap; m = int(0.3 * sr); tt = np.arange(m) / sr; hb = np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 18); put(hb, tb, v); put(hb, tb + 0.18, v * 0.7)
def glass(a, b, v=0.08):  # ağ motifi: cam gibi yüksek arpej
    t = a; i = 0; seq = [0, 4, 7, 11, 14, 11, 7, 4]
    while t < b - 0.05:
        f = hz(D4 + 12 + [0, 3, 7, 10, 14, 10, 7, 3][i % 8]); n = int(1.8 * sr); tt = np.arange(n) / sr
        put((np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 2.2), t, v, 0.5 * np.sin(i)); t += B / 2; i += 1
WEBTHEME = [(md(4), 0, 0.8), (md(3), 0.8, 0.4), (md(2), 1.2, 0.4), (md(1), 1.6, 0.6), (md(0), 2.2, 1.6)]
HERO = [(md(0, D3), 0, 0.6), (md(2, D3), 0.6, 0.6), (md(4, D3), 1.2, 1.2), (md(5, D3), 2.4, 0.6), (md(4, D3), 3.0, 0.6), (md(7, D3), 3.6, 1.8)]
def brassLine(notes, t0, v=0.18, tr=0):
    for m, s0, dd in notes: put(brass(hz(m + tr), dd), t0 + s0, v, -0.1); put(brass(hz(m + 12 + tr), dd), t0 + s0, v * 0.35, 0.1)

def noise(a, b, v, f1, f2, sfx=True, pan=0):
    n = int((b - a) * sr); x = bp(rng.standard_normal(n), f1, f2); e = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.4 * sr)); put(x * e, a, v, pan, sfx)

S0 = lambda k: T[k + 1]; S1 = lambda k: TE[k + 1]
WT = lambda k, n: ST[k]['words'][min(n, len(ST[k]['words']) - 1)]['f0'] / 30
def M(deg, mode=PHR, base=D4): return md(deg, base, mode)
TH = [(M(0), 0, 0.5), (M(1), 0.5, 0.5), (M(2), 1.0, 1.0), (M(4), 2.0, 0.5), (M(3), 2.5, 0.5), (M(2), 3.0, 0.5), (M(1), 3.5, 0.5), (M(0), 4.0, 1.8)]
TH2 = [(M(4, DOR), 0, 0.6), (M(5, DOR), 0.6, 0.6), (M(4, DOR), 1.2, 0.6), (M(2, DOR), 1.8, 1.2), (M(1, DOR), 3.0, 0.6), (M(0, DOR), 3.6, 2.0)]
def sc(n, k): return [(a, s * k, dd * k) for a, s, dd in n]
def scream(t, v=0.5): n = int(1.2 * sr); tt = np.arange(n) / sr; f = 900 + 500 * np.exp(-tt * 2); x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-tt * 2.5); x = bp(x + 0.3 * rng.standard_normal(n), 600, 3000); put(x * 0.5, t, v, 0, True)
def stone(t, v=0.35): n = int(0.25 * sr); tt = np.arange(n) / sr; x = bp(rng.standard_normal(n), 1500, 6000) * np.exp(-tt * 40) + np.sin(2 * np.pi * 380 * tt) * np.exp(-tt * 30) * 0.5; put(x, t, v, 0.2, True)
def thunder(t, v=0.6): n = int(3 * sr); tt = np.arange(n) / sr; x = lfilter([0.02], [1, -0.98], rng.standard_normal(n)) * np.exp(-tt * 1.2) * (1 + 2 * np.exp(-tt * 8)); put(x * 2.5, t, v, 0, True)
# KANCA
drone(0, S0(5), D2 + 1, 0.32, 0, 4); stone(1.38, 0.8); put(impact(0.9), 1.4, 0.7); heart(1.6, 4, 0.8, 0.5)
hit(S0(1), 0.9, (D3, D3 + 1, D3 + 7)); pad(S0(1), S0(3), (D3, D3 + 1, D3 + 5), 0.1, 'o')
taikoP(WT(1, 6), S0(3), 0.42); osti(WT(1, 6), S0(3), 0.13, D3, (0, 1, 0, 1, 3, 1), PHR)
hit(S0(3), 0.8); lyre(S0(3), S0(5), [0, 1, 2, 4, 2, 1], 0.11, B / 2, D4, PHR)
stone(S0(4) + 1.3, 0.6); hit(WT(4, 4), 1.2, (D3, D3 + 7, D3 + 12)); pad(WT(4, 4), S0(5) + 0.5, (D4, D4 + 3, D4 + 7), 0.1)
# KURBAN
noise(S0(5), S0(9), 0.05, 200, 700); drone(S0(5), S0(9), D2, 0.3, 0, 4)
aulos(sc(TH, B), S0(5) + 0.3, 0.2); fdrum(S0(6), S0(8), 0.6)
hit(S0(7), 0.6, (D3, D3 + 1, D3 + 5), False); pad(S0(8), S1(8), (D3, D3 + 1, D3 + 5), 0.12, 'o'); scream(S1(8) + 0.1, 0.35); hit(S1(8) + 0.1, 1.0)
noise(S0(9), S0(10), 0.18, 400, 3000); taikoP(S0(9), S0(10), 0.4); osti(S0(9), S0(10), 0.14, D3, (0, 2, 4, 2), DOR); hit(S0(9), 0.9, (D3, D3 + 7, D3 + 12))
drone(S0(10), S0(11), D3, 0.25, 0, 3); aulos([(M(2), 0, 0.8), (M(1), 0.8, 1.6)], S0(10) + 0.3, 0.18)
# AĞ
lyre(S0(11), WT(11, 5), [0, 2, 4, 2], 0.08, B)
for i in range(6): put(gong(2, 90), S0(11) + i * 0.5, 0.08)
fdrum(WT(11, 5), S0(13), 0.9)
for m0, s0, dd in sc(TH2, B): put(brass(hz(m0 - 12), dd), WT(11, 5) + s0, 0.16)
drone(S0(13), S0(16), D2 + 1, 0.33, 0, 5); osti(S0(13), S1(14), 0.13, D3, (0, 1, 0, 1), PHR); heart(S0(14), 3, 0.7, 0.45)
cut(S1(14) + 0.05, S1(14) + 0.5); scream(S1(14) + 0.1, 0.5); hit(S1(14) + 0.1, 1.2, (D3, D3 + 1, D3 + 6))
pad(S0(15), S0(17), (D3, D3 + 1, D3 + 5), 0.11, 'o')
# DÖNÜŞ
drone(S0(17), S0(21), D3, 0.22, 0, 3); lyre(S0(17), S0(18), [4, 2, 1, 0], 0.08, B, D4, PHR)
pad(S0(18), S0(19), (D4, D4 + 4, D4 + 7), 0.08); aulos(sc(TH2, B * 0.8), S0(18) + 0.3, 0.18)
hit(S0(19), 0.8); taikoP(S0(19), S0(20), 0.35)
noise(S0(20), S1(20), 0.05, 100, 400); heart(S0(20), int((S1(20) - S0(20)) / 0.7), 0.7, 0.45); put(riser(2.0), WT(20, 6), 0.15)
cut(S1(20), S1(20) + 0.3); put(impact(0.6), S1(20) + 0.3, 0.5)
# EN AĞIR AN
drone(S0(21), S1(23), D2 + 1, 0.34, 0, 5); pad(S0(21), S1(23), (D3, D3 + 1, D3 + 5), 0.1, 'o')
heart(S0(22), 4, 0.6, 0.55); hit(S0(23), 0.7, (D3, D3 + 1, D3 + 6), False)
cut(S1(23) + 0.1, S0(24)); stone(S1(23) + 0.6, 0.7); put(impact(1.2), S1(23) + 0.6, 0.6)
pad(S0(24), S0(25), (D3, D3 + 1, D3 + 5), 0.12, 'o')
hit(S0(25), 1.0, (D3, D3 + 1, D3 + 6)); osti(S0(25), S0(27), 0.14, D3, (0, 1, 0, 1, 3, 1), PHR); taikoP(S0(26), S0(27), 0.4)
# KAÇIŞ
hit(S0(27), 1.0); thunder(S0(27) + 1.0, 0.4); taikoP(S0(27), S0(28), 0.45); osti(S0(27), S0(28), 0.14, D3, (0, 1, 3, 1), PHR)
drone(S0(28), S0(30), D3, 0.22, 0, 3); lyre(S0(28), S0(29), [0, 2, 4, 5], 0.08, B, D4, DOR)
pad(S0(29), S0(30), (D3, D3 + 1, D3 + 6), 0.1, 'o'); noise(S0(29), S0(30), 0.06, 1500, 5000)
hit(S0(30), 1.1); thunder(S0(30), 0.5); put(riser(1.0), S0(30) + 0.2, 0.2)
hit(S0(30) + 1.2, 0.9, (D4, D4 + 4, D4 + 7)); pad(S0(30) + 1.2, S0(32), (D4, D4 + 4, D4 + 7), 0.1)
# İLK JÜRİ
for m0, s0, dd in sc(TH2, B): put(brass(hz(m0), dd), S0(31) + 0.5 + s0, 0.16)
fdrum(S0(32), S0(36), 0.7); lyre(S0(32), S0(36), [0, 2, 4, 2, 5, 4, 2, 1], 0.09, B / 2, D4, DOR); drone(S0(32), S0(36), D3, 0.2, 0, 4)
hit(S0(33), 0.8); stone(S0(33) + 0.9, 0.7)
hit(S0(34), 0.7, (D3, D3 + 1, D3 + 6), False); hit(S0(35), 0.7, (D3, D3 + 4, D3 + 7), False)
# OYLAR
cut(S0(36) - 0.1, S0(36)); drone(S0(36), S0(39), D2 + 1, 0.3, 0, 4); heart(S0(36), int((S0(39) - S0(36)) / 0.75), 0.75, 0.5)
for k in range(6): stone(S0(36) + 0.9 + k * 1.0, 0.4)
for k in range(12): stone(S0(37) + k * 0.2, 0.3)
cut(S0(38) - 0.05, S0(38)); hit(S1(38), 1.1, (D3, D3 + 1, D3 + 6))
hit(S0(39), 0.8); hit(WT(39, 8), 1.4, (D4, D4 + 4, D4 + 7)); pad(WT(39, 8), S0(41), (D4, D4 + 4, D4 + 7), 0.12)
aulos(sc(TH2, B), S0(40), 0.16)
# ÖFKE
hit(S0(41), 1.2, (D3, D3 + 1, D3 + 6)); thunder(S0(41) + 0.5, 0.6); thunder(S0(41) + 4.0, 0.5); taikoP(S0(41), S0(43), 0.48); osti(S0(41), S0(43), 0.15, D3, (0, 1, 0, 1, 3, 1, 4, 1), PHR); pad(S0(41), S0(43), (D3, D3 + 1, D3 + 6), 0.12, 'o')
# KANIN SUSTUĞU AN
cut(S0(43) - 0.1, S0(43)); drone(S0(43), S0(46), D3, 0.22, 0, 4)
lyre(S0(43) + 1.0, S0(44), [0, 2, 4, 5, 4, 2], 0.08, B, D4, DOR); pad(S0(43) + 3, S0(44), (D3 + 12, D3 + 15, D3 + 19), 0.08)
hit(S0(44), 0.7, (D3, D3 + 4, D3 + 7), False); pad(S0(44), S0(46), (D4, D4 + 4, D4 + 7), 0.11)
fdrum(S0(45), S0(46), 0.8)
for m0, s0, dd in sc(TH2, B): put(brass(hz(m0), dd), S0(45) + 0.3 + s0, 0.17); put(choir(hz(m0), dd, a=0.1, rel=0.4), S0(45) + 0.3 + s0, 0.1)
hit(WT(45, 4), 1.1, (D3, D3 + 4, D3 + 7))
# KAPANIŞ
drone(S0(46), END, D2, 0.24, 0, 4); lyre(S0(46), S0(48), [0, 2, 4, 2, 1, 0], 0.08, B, D4, DOR); pad(S0(46), S0(48), (D3, D3 + 4, D3 + 7), 0.08)
hit(WT(47, 7), 0.8, (D3, D3 + 4, D3 + 7), False)
aulos(sc(TH, B * 1.1), S0(48), 0.18); pad(S0(48), END, (D3, D3 + 7, D3 + 12), 0.1); stone(END - 4.2, 0.7); hit(END - 4.2, 0.9)
exec(open('mtail.py').read())
