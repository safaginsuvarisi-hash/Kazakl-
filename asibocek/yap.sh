set -e
F=$1 python3 r.py v .5 0 360 a$1.mp4 21 & F=$1 python3 r.py v .5 360 9999 b$1.mp4 21 & wait
printf "file a$1.mp4\nfile b$1.mp4\n" > l$1.txt
ffmpeg -v error -y -f concat -i l$1.txt -i mix$1.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest $2
ffprobe -v error -show_entries stream=codec_name,duration -of csv $2
