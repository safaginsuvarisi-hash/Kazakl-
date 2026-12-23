set -e
CF=$(python -c "import edge_tts,os;print(os.path.dirname(edge_tts.__file__))")/communicate.py
sed -i "s/audio-24khz-48kbitrate-mono-mp3/audio-24khz-96kbitrate-mono-mp3/" $CF
tts(){ for k in 1 2 3 4 5; do edge-tts "$@" && return 0; echo retry $k; sleep $((k*3)); done; return 1; }
rm -rf out; mkdir -p out
# voice.conf varsa varsayılan sesi değiştirir (ör. DV=tr-TR-AhmetNeural DP=-4Hz DR=-10%)
[ -f voice.conf ] && . ./voice.conf
i=0
while IFS= read -r line; do
  [ -z "$line" ] && continue
  i=$((i+1)); n=$(printf "%02d" $i)
  voice=${DV:-tr-TR-EmelNeural}; pitch=${DP:--7Hz}; rate=${DR:--10%}
  # isteğe bağlı karakter sesi: "@ahmet:-4Hz:-8%|metin" ya da tam ad "@en-US-ChristopherNeural:-6Hz:-12%|text" (önek yoksa Sıcak Masalcı ayarları)
  if [ "${line:0:1}" = "@" ]; then spec="${line%%|*}"; line="${line#*|}"; IFS=: read -r v pitch rate <<< "${spec#@}"; if [[ "$v" == *-* ]]; then voice=$v; else voice=tr-TR-${v^}Neural; fi; fi
  tts --voice $voice --pitch=$pitch --rate=$rate --text "$line" --write-media out/l$n.mp3
done < script.txt
