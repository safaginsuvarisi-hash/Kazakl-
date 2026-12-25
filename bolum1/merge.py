"""Sıcak Masalcı: out/lNN.mp3 dosyalarını kırpar, boşluklarla birleştirir, zamanlamaları yazar, ses işleme zincirini uygular.
Kullanım: python3 merge.py [script.txt] [out_klasörü] [çıktı_adı]
Çıktılar: ham.wav, voice.mp3, timings.json (cümle ve kelime zamanları, 30 fps kare)."""
import json, subprocess, sys, glob, os
import numpy as np

SR = 48000
SCRIPT = sys.argv[1] if len(sys.argv) > 1 else 'script.txt'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'out'
NAME = sys.argv[3] if len(sys.argv) > 3 else 'voice'
HEAD, SENT_GAP, PARA_GAP, TAIL = 2.6, 0.3, 0.6, 6.5
FPS = 30
EXTRA = {1:.3,2:.2,3:.9,4:4.6,9:1.3,12:.7,15:.4,17:.8,18:.4,20:.5,21:.8,27:1.4,28:1.0,30:.7,31:2.6,33:.6,36:.3,38:.4,39:1.2,45:1.0,47:.5,49:.5,50:.5,51:1.4,53:1.0,56:1.2,58:.4,61:.6,62:.4,64:.7,65:.8,66:.9,67:1.6,69:.3,71:1.0}

def decode(p):
    n=int(os.path.basename(p)[1:-4]); L0=lines[n-1]; sp=specs[n-1]
    AT='atempo=1.12' if not sp else 'atempo=1.05'
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', AT, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def trim(x):
    thr = np.abs(x).max() * 0.03
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx): return x
    a = max(0, idx[0] - int(0.02 * SR)); b = min(len(x), idx[-1] + int(0.06 * SR))
    return x[a:b]

# script.txt: her cümle bir satır, paragraflar boş satırla ayrılır (synth.sh boş satırları atlar)
lines, para_end, specs = [], [], []
for block in open(SCRIPT, encoding='utf-8').read().strip().split('\n\n'):
    ls = [l.strip() for l in block.split('\n') if l.strip()]
    for k, l in enumerate(ls): specs.append(l.split('|')[0] if l[0]=='@' else ''); lines.append(l.split('|', 1)[1] if l.startswith('@') and '|' in l else l); para_end.append(k == len(ls) - 1)

files = sorted(glob.glob(os.path.join(OUT, 'l*.mp3')), key=lambda p: int(os.path.basename(p)[1:-4]))
assert len(files) == len(lines), f'{len(files)} ses dosyası, {len(lines)} cümle — eşleşmiyor'

parts = [np.zeros(int(HEAD * SR))]; t = HEAD; timings = []
for i, (f, line) in enumerate(zip(files, lines)):
    x = trim(decode(f)); d = len(x) / SR
    if '-20Hz' in specs[i] or '-18Hz' in specs[i]:
        y=x.copy()
        for dl,gn in ((.045,.22),(.083,.17),(.14,.12),(.21,.08),(.31,.05)):
            k=int(dl*SR); y[k:]+=gn*x[:-k]
        x=y*.92
    words = line.split(); chars = [len(w) for w in words]; tot = sum(chars) or 1; acc = 0; wt = []
    for w, c in zip(words, chars):
        w0 = t + d * acc / tot; acc += c; w1 = t + d * acc / tot
        wt.append({'w': w, 'f0': round(w0 * FPS), 'f1': round(w1 * FPS)})
    timings.append({'i': i + 1, 'text': line, 'start': round(t, 3), 'end': round(t + d, 3), 'f0': round(t * FPS), 'f1': round((t + d) * FPS), 'para_end': para_end[i], 'words': wt})
    parts.append(x); t += d
    gap = TAIL if i == len(lines) - 1 else (PARA_GAP if para_end[i] else SENT_GAP)
    gap += EXTRA.get(i, 0)
    parts.append(np.zeros(int(gap * SR))); t += gap

ham = np.concatenate(parts)
d16 = (np.clip(ham, -1, 1) * 32767).astype(np.int16)
import wave
with wave.open('ham.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d16.tobytes())
json.dump({'fps': FPS, 'duration': round(len(ham) / SR, 3), 'sentences': timings}, open('timings.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

AF = ('aresample=48000:resampler=soxr,equalizer=f=200:t=h:w=200:g=2,equalizer=f=3000:t=q:w=1.2:g=1,'
      'aexciter=amount=0.6:drive=4:blend=0:freq=8000:ceil=18000,aecho=0.9:0.6:24|41:0.12|0.07,highpass=f=70,'
      'deesser=i=0.3:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.3:attack=8:release=140:makeup=2,alimiter=limit=0.89')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', 'ham.wav', '-af', AF, '-ar', '44100', '-b:a', '256k', f'{NAME}.mp3'], check=True)
print(f'{len(lines)} cümle, {len(ham) / SR:.1f} sn -> ham.wav, {NAME}.mp3, timings.json')
