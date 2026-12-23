"""Sesini klonla: out/lNN.mp3 (Edge TTS) dosyalarının ses rengini ref/ses.* kaydına çevirir -> out_ses/lNN.mp3
# "Masalcı C" = kullanıcının klon sesi: ref/ses.mp3 + ref/base.conf (Ahmet -2Hz -10%, TAU 0.9) -> out_ses/, birleştirme: SOFT=1 python3 merge.py script.txt out_ses
OpenVoice V2 tone color converter (MIT lisansı). Ayar: TAU (0.0-1.0, düşük = sana daha çok benzer, yüksek = daha temiz/stabil)."""
import glob, os, subprocess, tempfile, time
from huggingface_hub import snapshot_download
from openvoice.api import ToneColorConverter, OpenVoiceBaseClass

class TCC(ToneColorConverter):  # filigransız (wavmark gerekmez)
    def __init__(self, cfg, device='cpu'):
        OpenVoiceBaseClass.__init__(self, cfg, device=device)
        self.watermark_model = None
        self.version = getattr(self.hps, '_version_', 'v1')

TAU = float(os.environ.get('TAU', '0.3'))
SR = 22050

def sh(*a):
    subprocess.run(list(a), check=True)

tmp = tempfile.mkdtemp()
ref = sorted(glob.glob('ref/ses.*'))[0]
print('referans:', ref)

# Referans: mono wav, sessizlikler kırpılmış, ~8 sn parçalara bölünmüş (gömme vektörü parçaların ortalaması)
sh('ffmpeg', '-v', 'error', '-y', '-i', ref, '-ac', '1', '-ar', str(SR),
   '-af', 'highpass=f=70,silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.4:stop_threshold=-45dB',
   f'{tmp}/ref.wav')
sh('ffmpeg', '-v', 'error', '-y', '-i', f'{tmp}/ref.wav', '-f', 'segment', '-segment_time', '8', f'{tmp}/refpart_%02d.wav')
ref_parts = sorted(glob.glob(f'{tmp}/refpart_*.wav'))

ck = snapshot_download('myshell-ai/OpenVoiceV2', allow_patterns=['converter/*'])
conv = TCC(f'{ck}/converter/config.json', device='cpu')
conv.load_ckpt(f'{ck}/converter/checkpoint.pth')

tgt_se = conv.extract_se(ref_parts)

# Temel ses: ref/base.conf (VOICE PITCH RATE) varsa metin o sesle yeniden okunur; yoksa out/ kullanılır.
# Metin: ref/metin.txt varsa o (deneme için), yoksa script.txt.
srcs = sorted(glob.glob('out/l*.mp3'))
if os.path.exists('ref/base.conf'):
    voice, pitch, rate = open('ref/base.conf').read().split()[:3]
    txt = 'ref/metin.txt' if os.path.exists('ref/metin.txt') else 'script.txt'
    lines = [l.strip() for l in open(txt, encoding='utf-8') if l.strip()]
    lines = [l.split('|', 1)[1] if l.startswith('@') and '|' in l else l for l in lines]
    srcs = []
    for i, l in enumerate(lines, 1):
        m = f'{tmp}/l{i:02d}.mp3'
        for k in range(5):
            if subprocess.run(['edge-tts', '--voice', voice, f'--pitch={pitch}', f'--rate={rate}', '--text', l, '--write-media', m]).returncode == 0: break
            time.sleep(3 * (k + 1))
        srcs.append(m)
        print('base', i, l[:40])
wavs = []
for s in srcs:
    w = f'{tmp}/{os.path.basename(s)[:-4]}.wav'
    sh('ffmpeg', '-v', 'error', '-y', '-i', s, '-ac', '1', '-ar', str(SR), w)
    wavs.append(w)
cal = []
if os.path.exists('ref/base.conf') and os.path.exists('ref/kalibrasyon.txt'):
    for j, l in enumerate([l.strip() for l in open('ref/kalibrasyon.txt', encoding='utf-8') if l.strip()]):
        m = f'{tmp}/cal{j:02d}.mp3'; w = m[:-4] + '.wav'
        for k in range(5):
            if subprocess.run(['edge-tts', '--voice', voice, f'--pitch={pitch}', f'--rate={rate}', '--text', l, '--write-media', m]).returncode == 0: break
            time.sleep(3 * (k + 1))
        sh('ffmpeg', '-v', 'error', '-y', '-i', m, '-ac', '1', '-ar', str(SR), w); cal.append(w)
src_se = conv.extract_se(wavs + cal)

# TAU: base.conf 4. alan; deneme için ref/taus.txt (ör. 0.5 0.7 0.9) -> out_ses_05/ ...
if os.path.exists('ref/base.conf') and len(open('ref/base.conf').read().split()) > 3:
    TAU = float(open('ref/base.conf').read().split()[3])
targets = [('out_ses', TAU)]
if os.path.exists('ref/taus.txt'):
    targets = [(f'out_ses_{t.replace(".", "")[:2]}', float(t)) for t in open('ref/taus.txt').read().split()]
for d in glob.glob('out_ses*'):
    for f in glob.glob(f'{d}/*'): os.remove(f)
for d, tau in targets:
    os.makedirs(d, exist_ok=True)
    SH,NS=int(os.environ.get('SHARD','0')),int(os.environ.get('SHARDS','1'))  # paralel parçalar; renk vektörü hepsinde aynı
    for w in wavs[SH::NS]:
        name = os.path.basename(w)[:-4]
        o = f'{tmp}/{name}_ses.wav'
        conv.convert(audio_src_path=w, src_se=src_se, tgt_se=tgt_se, output_path=o, tau=tau)
        sh('ffmpeg', '-v', 'error', '-y', '-i', o, '-ar', '24000', '-b:a', '192k', f'{d}/{name}.mp3')
    print('ok', d, tau)
