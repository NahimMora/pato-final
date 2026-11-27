#!/bin/bash
# grilla.sh OUT src1 src2 ... (src = alias/file, desde public/img) -> montage con grilla cada 10%
OUT=$1; shift; T=$(mktemp -d); i=0
for s in "$@"; do
  f="public/img/$s.webp"; W=$(magick identify -format %w "$f"); H=$(magick identify -format %h "$f")
  S=$(( W>H ? W : H )); D=""
  for k in 1 2 3 4 5 6 7 8 9; do x=$((W*k/10)); y=$((H*k/10)); D="$D line $x,0 $x,$H line 0,$y $W,$y"; done
  L=""; for k in 1 2 3 4 5 6 7 8 9; do x=$((W*k/10)); y=$((H*k/10)); L="$L text $((x+3)),$((S/40+2)) '$((k*10))' text 3,$((y-3)) '$((k*10))'"; done
  magick "$f" -stroke '#00ffff' -strokewidth $((S/500+1)) -fill none -draw "$D" -stroke none -fill '#00ffff' -pointsize $((S/30)) -draw "$L" -resize 560x560 "$T/$i.png"; i=$((i+1))
done
magick montage $(for j in $(seq 0 $((i-1))); do echo "$T/$j.png"; done) -tile 3x -geometry +4+4 -label '' "_extract/_sheets/$OUT"
for j in $(seq 0 $((i-1))); do :; done; rm -rf "$T"
