#!/bin/bash

# Extract exactly 80 frames from a video file
# Usage: ./scripts/extract-frames-from-video.sh your-video.mp4

if [ -z "$1" ]; then
    echo "❌ Error: No video file specified"
    echo ""
    echo "Usage: ./scripts/extract-frames-from-video.sh your-video.mp4"
    echo ""
    echo "Example:"
    echo "  ./scripts/extract-frames-from-video.sh pendant-animation.mp4"
    exit 1
fi

VIDEO_FILE="$1"

if [ ! -f "$VIDEO_FILE" ]; then
    echo "❌ Error: Video file '$VIDEO_FILE' not found"
    exit 1
fi

echo "🎬 Extracting 80 frames from: $VIDEO_FILE"
echo ""

# Create sequence directory
mkdir -p public/sequence

# Extract exactly 80 evenly-spaced frames
ffmpeg -i "$VIDEO_FILE" \
    -vf "select='not(mod(n\,ceil(n_frames/80)))',scale=1920:-1:flags=lanczos" \
    -vsync 0 \
    -frames:v 80 \
    public/sequence/frame-%04d.png

echo ""
echo "✅ Extracted 80 frames to public/sequence/"
echo ""
echo "📊 Converting to WebP for better performance..."

# Convert PNG to WebP (optional but recommended)
cd public/sequence
count=0
for f in *.png; do
    if [ -f "$f" ]; then
        cwebp "$f" -q 90 -o "${f%.png}.webp" 2>/dev/null
        if [ $? -eq 0 ]; then
            rm "$f"  # Remove PNG after successful conversion
            count=$((count+1))
        fi
    fi
done

echo "✅ Converted $count frames to WebP"
echo ""
echo "🎉 Done! Your scroll animation is ready at http://localhost:3000"
