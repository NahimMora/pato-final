#!/bin/bash
# usage: sheets.sh DIR  -> contact sheets of 30 imgs
D=$1; N=$(basename "$D"); cd "_extract/$D"
ls | grep -Ei '\.(png|jpe?g|gif|bmp|tiff?|jfif)$' > /tmp/l_$N.txt
split -l 30 -d /tmp/l_$N.txt /tmp/chunk_${N}_
for c in /tmp/chunk_${N}_*; do
  i=${c##*_}
  magick montage $(cat $c | sed 's/$/[0]/') -thumbnail 230x200 -geometry +3+3 -tile 6x -pointsize 13 -set label '%t' -background white "../_sheets/${N}_$i.jpg" 2>/dev/null
done
rm -f /tmp/chunk_${N}_* 
