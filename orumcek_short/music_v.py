exec(open('mlib.py').read())
BPM = 84; B = 60 / BPM
DOR = [0, 2, 3, 5, 7, 9, 10]; PHR = [0, 1, 3, 5, 7, 8, 10]
def md(deg, base=D4, mode=DOR): o, k = divmod(deg, 7); return base + 12 * o + mode[k]
def drone(a, b, m, v, pan=0, br=5): put(strings(hz(m), b - a, a=min(1.0, (b - a) / 3), rel=0.5, bright=br), a, v, pan)
def hit(t, k=1.0, ch=(D3, D3 + 7, D3 + 12)):
    put(impact(k), t - 0.02, 0.9 * k); put(taiko(1.6 + k), t - 0.02, 0.9); put(gong(4, 82), t, 0.3 * k)
    for m in ch: put(brass(hz(m), 1.0), t, 0.16 * k)
def glass(a, b, v=0.08):
    t = a; i = 0
    while t < b - 0.05:
        f = hz(D4 + 12 + [0, 3, 7, 10, 14, 10, 7, 3][i % 8]); n = int(1.8 * sr); tt = np.arange(n) / sr
        put((np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 2.2), t, v, 0.5 * np.sin(i)); t += B / 2; i += 1
def lyre(a, b, degs, v=0.13, step=B / 2, base=D4, mode=DOR):
    t = a; i = 0
    while t < b - 0.05: put(pluck(hz(md(degs[i % len(degs)], base, mode)), 1.6, 1, 0.55), t, v, 0.3); t += step; i += 1
def taikoP(a, b, v, patn, big=0.8):
    t = a
    while t < b - 0.1:
        for bb, w in patn:
            if t + bb * B < b - 0.1: put(taiko(big), t + bb * B, v * w)
        t += 4 * B
hit(0.15, 0.8, (D3, D3 + 1, D3 + 7)); glass(0.2, T[4], 0.08); drone(0.2, T[4], D2, 0.35, 0, 4)
put(pluck(hz(D4 + 1), 2, 1, 0.5), 1.0, 0.2); put(pluck(hz(D4 + 1), 2, 1, 0.5), T[2] + 1.0, 0.18); put(pluck(hz(D4 + 6), 2, 1, 0.5), T[2] + 1.3, 0.18)
put(riser(T[4] - T[3]), T[3], 0.25); hit(T[4], 1.0)
lyre(T[4], T[6], [0, 4, 2, 4, 5, 4, 2, 4], 0.12); drone(T[4], T[6], D2, 0.3); taikoP(T[4], T[6], 0.25, ((0, 1), (2, 0.6)), 1.0)
put(taiko(1.4), T[5], 0.4)
drone(T[6], T[8], D2 + 1, 0.38, 0.2, 6); taikoP(T[6], T[7], 0.42, ((0, 1), (0.5, 0.5), (1, 0.7), (1.5, 0.5), (2, 0.9), (2.5, 0.5), (3, 0.7), (3.5, 0.5)), 0.6)
put(riser(0.8), T[7] - 0.8, 0.25); hit(T[7] + 0.4, 1.3, (D3, D3 + 1, D3 + 6)); glass(T[7], T[8], 0.06)
i0 = int((T[8] - 0.03) * sr)
for A in (L, R): A[i0:] *= 0
glass(T[8], END - 0.5, 0.06); drone(T[8], END, D2, 0.3, 0, 4); hit(T[8] + 1.0, 0.9); put(choir(hz(D3 + 7), END - T[8] - 1.0, a=0.3, rel=0.4, vowel='o'), T[8] + 1.0, 0.14)
for sh in (T[4], T[5], T[6], T[8]): put(whoosh(0.4), sh - 0.22, 0.1, 0, True)
exec(open('mtail.py').read())
