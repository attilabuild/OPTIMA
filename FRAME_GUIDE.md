# How to Create 80 Frames for the Scroll Animation

## Quick Start: From Video to 80 Frames

### Step 1: Create Your Video

Use any of these AI video generators:
- **Runway ML** (https://runwayml.com) - Gen-3 Alpha Turbo
- **Pika Labs** (https://pika.art) - Great for product videos
- **Luma Dream Machine** (https://lumalabs.ai) - High quality AI video
- **Stable Video Diffusion** - Open source option

**Prompt example:**
```
A sleek white AI pendant called OPTIMA rotating 360 degrees on black background, 
premium product photography, soft blue glow, minimalist design, 4K quality
```

**Video specs:**
- Duration: 3-5 seconds
- Quality: Highest available
- Format: MP4, MOV, or GIF
- Background: Black or transparent

---

### Step 2: Extract 80 Frames from Your Video

#### Option A: Automatic Script (Easiest)

```bash
# Make script executable (first time only)
chmod +x scripts/extract-frames-from-video.sh

# Extract frames from your video
./scripts/extract-frames-from-video.sh path/to/your-video.mp4
```

#### Option B: Manual FFmpeg Command

```bash
# Install FFmpeg if you don't have it
brew install ffmpeg

# Extract exactly 80 frames
ffmpeg -i your-video.mp4 \
  -vf "select='not(mod(n\,ceil(n_frames/80)))',scale=1920:-1:flags=lanczos" \
  -vsync 0 \
  -frames:v 80 \
  public/sequence/frame-%04d.png
```

#### Option C: From GIF

```bash
# Convert GIF to 80 frames
ffmpeg -i your-animation.gif \
  -vf "select='not(mod(n\,ceil(n_frames/80)))',scale=1920:-1" \
  -vsync 0 \
  -frames:v 80 \
  public/sequence/frame-%04d.png
```

---

### Step 3: Optimize Images (Optional but Recommended)

Convert to WebP for 30-50% smaller file size:

```bash
cd public/sequence

# Install cwebp if needed
brew install webp

# Convert all PNGs to WebP
for f in *.png; do
  cwebp "$f" -q 90 -o "${f%.png}.webp"
  rm "$f"  # Remove original PNG
done
```

---

## File Naming Convention

Your frames must be named:
```
frame-0001.png (or .webp)
frame-0002.png
frame-0003.png
...
frame-0080.png
```

The ScrollSequence component expects this exact format with **4-digit zero-padding**.

---

## Updating the Component for Different Formats

If you want to use JPG or PNG instead of WebP, update the component:

**In `app/page.tsx`:**

```tsx
// For PNG
<ScrollSequence fileExtension=".png" />

// For JPG
<ScrollSequence fileExtension=".jpg" />

// For WebP (default)
<ScrollSequence fileExtension=".webp" />
```

---

## Testing Your Animation

1. Place your 80 frames in `public/sequence/`
2. Open http://localhost:3000
3. Scroll down - the animation should play smoothly

---

## Troubleshooting

### Frames not loading?
- Check browser console for errors
- Verify file naming: `frame-0001.webp` not `frame-1.webp`
- Check file path: files must be in `public/sequence/`

### Animation too fast/slow?
- Adjust scroll height in `app/components/ScrollSequence.tsx`
- Change `h-[300vh]` to `h-[400vh]` for slower animation
- Or `h-[200vh]` for faster animation

### Poor image quality?
- Use higher resolution source video
- Try quality 95: `cwebp -q 95`
- Use PNG if WebP looks compressed

---

## Alternative Tools

### Online Video to Frame Extractors:
- **ezgif.com/split** - Upload video, download frames
- **video-to-images.com** - Simple online tool
- **CloudConvert** - Batch convert video to images

### Desktop Tools:
- **Adobe After Effects** - Export as image sequence
- **DaVinci Resolve** - Export individual frames
- **Blender** - If you have a 3D model

---

## Pro Tips

1. **Keep source video short** (3-5 seconds) for smooth 360° rotation
2. **Use black background** - matches the landing page aesthetic
3. **Add blue glow** in your AI prompt to match the Aura Blue accent
4. **Test with placeholder first** - verify the animation works before rendering final frames
5. **Compress images** - 80 high-res images can be 10-20MB, WebP reduces this significantly

---

## Quick Command Reference

```bash
# Extract 80 frames from video
ffmpeg -i video.mp4 -vf "select='not(mod(n\,ceil(n_frames/80)))',scale=1920:-1" -vsync 0 -frames:v 80 public/sequence/frame-%04d.png

# Convert to WebP
cd public/sequence && for f in *.png; do cwebp $f -q 90 -o ${f%.png}.webp && rm $f; done

# Check frame count
ls public/sequence/frame-*.{png,webp,jpg} 2>/dev/null | wc -l

# Remove all frames (start over)
rm public/sequence/frame-*
```

---

Ready to see your OPTIMA pendant rotate smoothly as you scroll! 🚀
