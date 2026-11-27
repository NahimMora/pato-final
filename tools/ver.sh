#!/bin/bash
# ver.sh OUT.jpg size dir/file dir/file ...
OUT=$1; S=$2; shift 2; A=()
for f in "$@"; do A+=("_extract/$f[0]"); done
magick montage "${A[@]}" -thumbnail ${S}x${S} -geometry +4+4 -tile 4x -pointsize 14 -set label '%d/%t' -background white "_extract/_sheets/$OUT" 2>/dev/null
