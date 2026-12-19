exec(open('mlib.py').read())
BPM = 96; B = 60 / BPM
def drone(a, b, m, v, pan=0, br=5): put(strings(hz(m), b - a, a=min(0.6, (b - a) / 3), rel=0.4, bright=br), a, v, pan)
def hit(t, k=1.0, ch=(D3, D3 + 1, D3 + 6)):
    put(impact(k), t - 0.02, 0.9 * k); put(taiko(1.6 + k), t - 0.02, 0.9); put(gong(3, 82), t, 0.25 * k)
    for m in ch: put(brass(hz(m), 0.8), t, 0.15 * k)
def glass(a, b, v=0.07):
    t = a; i = 0
    while t < b - 0.05:
        f = hz(D4 + 12 + [0, 3, 7, 10, 14, 10, 7, 3][i % 8]); n = int(1.5 * sr); tt = np.arange(n) / sr
        put((np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 6)) * np.exp(-tt * 2.4), t, v, 0.5 * np.sin(i)); t += B / 2; i += 1
# sürekli nabız
t = T[2]
while t < T[9] - 0.1:
    put(taiko(0.7), t, 0.32); put(tek(0.6), t + B / 2, 0.12, 0.3); t += B
drone(0, T[9], D2 + 1, 0.38, 0, 6); drone(0, T[9], D2, 0.3, 0.2, 6); glass(0, T[2], 0.07)
put(choir(hz(D3 + 1), T[9], a=1.5, rel=0.3, vowel='o'), 0, 0.12)
hit(0.12, 1.1)
for i in range(2, 9): hit(T[i], 0.75 if i not in (6, 8) else 1.0)
osti_t = T[5]; i = 0
while osti_t < T[9] - 0.05: put(strings(hz(D3 - 12 + [0, 1, 0, 1, 5, 1, 0, 1][i % 8]), 0.16, a=0.01, rel=0.05, bright=10), osti_t, 0.13, 0.3 * ((i % 2) * 2 - 1)); osti_t += B / 4; i += 1
put(riser(1.0), T[8] - 1.0, 0.25)
tw = d['sentences'][7]['words']; tq = tw[min(4, len(tw) - 1)]['f0'] / 30
hit(tq + 1.05, 1.4, (D3 - 2, D3 - 1, D3 + 4))
i0 = int((T[9] - 0.05) * sr)
for A in (L, R): A[i0:] *= 0
hit(T[9], 1.3, (D3, D3 + 7, D3 + 12)); put(choir(hz(D3 + 7), END - T[9], a=0.1, rel=0.4), T[9], 0.16)
for sh in T[2:9]: put(whoosh(0.3), sh - 0.18, 0.1, 0, True)
exec(open('mtail.py').read())
