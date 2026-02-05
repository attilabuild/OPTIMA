#!/bin/bash

# Simple script to generate placeholder frames using ImageMagick
# Install: brew install imagemagick

mkdir -p public/sequence

for i in $(seq -f "%04g" 1 80); do
  angle=$(echo "scale=2; ($i / 80) * 360" | bc)
  
  convert -size 1920x1080 xc:black \
    -fill white -font Arial-Bold -pointsize 72 \
    -gravity center -annotate +0-100 "OPTIMA" \
    -fill "#0070f3" -pointsize 48 \
    -annotate +0+0 "Frame $i / 80" \
    -fill "rgba(0,112,243,0.3)" \
    -draw "circle 960,540 960,400" \
    -fill white \
    -draw "rotate $angle circle 960,540 960,400" \
    public/sequence/frame-$i.png
  
  echo "Generated frame-$i.png"
done

echo "✅ Generated 80 placeholder frames!"
echo "Convert to WebP for better performance:"
echo "cd public/sequence && for f in *.png; do cwebp \$f -q 90 -o \${f%.png}.webp; done"
