# How to Create 80 Frames for Your 3D Scroll Animation

## 🎯 Quick Start Options (Easiest to Hardest)

### Option 1: Use Online 3D Tool (EASIEST - No Installation)

**Spline** - Free, browser-based 3D design tool:

1. Go to [spline.design](https://spline.design)
2. Create/import your OPTIMA pendant 3D model
3. Set up a camera orbit animation (360°)
4. Export → Image Sequence
5. Set frames: 80
6. Download and extract to `public/sequence/`
7. Rename files to: `frame-0001.png` through `frame-0080.png`

---

### Option 2: From Video with FFmpeg (RECOMMENDED)

If you have a video of the pendant rotating:

```bash
# Install FFmpeg (if not already installed)
brew install ffmpeg

# Navigate to project
cd /Users/attilafeher/Work/Programming/hackathon/my-app

# Extract exactly 80 frames from video
ffmpeg -i your-video.mp4 -vf "select='not(mod(n\,ceil(N/80)))',scale=1920:-1" -vsync 0 -frames:v 80 public/sequence/frame-%04d.png

# Or extract 80 evenly spaced frames:
ffmpeg -i your-video.mp4 -vf "fps=80/$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of default=noprint_wrappers=1:nokey=1 your-video.mp4),scale=1920:-1" public/sequence/frame-%04d.png

# Convert to WebP for better performance (optional)
cd public/sequence
for f in *.png; do
  ffmpeg -i "$f" -q:v 90 "${f%.png}.webp"
done
```

---

### Option 3: Blender (PROFESSIONAL)

If you have a 3D model:

1. **Setup:**
   - Open Blender
   - Import your OPTIMA pendant model
   - Place object at world origin (0, 0, 0)

2. **Camera Animation:**
   - Add camera and position it to frame the pendant
   - Frame 1: Set camera position (press I → Location)
   - Rotate camera 360° around pendant
   - Frame 80: Set camera position (press I → Location)

   OR create a camera rig:
   ```python
   # Blender Python script
   import bpy
   import math
   
   frames = 80
   radius = 5
   
   for i in range(frames):
       angle = (i / frames) * 2 * math.pi
       x = radius * math.cos(angle)
       y = radius * math.sin(angle)
       
       bpy.context.scene.camera.location = (x, y, 2)
       bpy.context.scene.camera.rotation_euler = (math.radians(80), 0, angle + math.radians(90))
       bpy.context.scene.camera.keyframe_insert(data_path="location", frame=i+1)
       bpy.context.scene.camera.keyframe_insert(data_path="rotation_euler", frame=i+1)
   ```

3. **Render Settings:**
   - Output Properties → File Format: PNG or WebP
   - Output Path: `//renders/frame-####`
   - Frame Range: 1 to 80
   - Resolution: 1920 x 1080
   - Render → Render Animation

4. **Export:**
   - Copy rendered frames to `public/sequence/`
   - Ensure naming: `frame-0001.png` to `frame-0080.png`

---

### Option 4: Generate Placeholder Frames (FOR TESTING)

I've created scripts to generate placeholder frames so you can test the animation immediately:

#### Using Python (Best Quality):
```bash
# Install Pillow in a virtual environment
python3 -m venv venv
source venv/bin/activate
pip install pillow

# Generate frames
python3 scripts/generate-frames.py

# Deactivate venv when done
deactivate
```

#### Using ImageMagick:
```bash
# Install ImageMagick
brew install imagemagick

# Generate frames
bash scripts/generate-simple-frames.sh
```

---

## 📁 File Naming Convention

Your frames MUST be named exactly like this:

```
public/sequence/
├── frame-0001.png (or .webp)
├── frame-0002.png
├── frame-0003.png
...
├── frame-0079.png
└── frame-0080.png
```

**Important:**
- Zero-padded to 4 digits (0001, not 1)
- Format: PNG or WebP (WebP recommended for smaller size)
- Resolution: 1920x1080 recommended (scales automatically)

---

## 🎨 Tips for Best Results

### Lighting:
- Use 3-point lighting in your 3D software
- Add rim lighting for edge definition
- Consider environment reflections

### Camera Settings:
- **Rotation**: 360° around pendant
- **Height**: Slightly above pendant center
- **Distance**: Frame pendant with ~20% padding
- **Focal Length**: 50-85mm for natural perspective

### Rendering:
- Use transparent background (alpha channel)
- Enable anti-aliasing
- High sample count for quality
- Consider motion blur between frames

### Optimization:
```bash
# Compress PNGs
pngquant --quality=80-95 public/sequence/*.png

# Or convert to WebP (smaller, better quality)
for f in public/sequence/*.png; do
  cwebp "$f" -q 90 -o "${f%.png}.webp"
done

# Update ScrollSequence.tsx to use .webp if needed
```

---

## 🧪 Test Your Animation

1. Place frames in `public/sequence/`
2. Start dev server: `npm run dev`
3. Open http://localhost:3000
4. Scroll down to see your pendant rotate!

The ScrollSequence component will:
- Preload all 80 frames
- Map scroll progress (0-1) to frames (1-80)
- Display current frame on canvas

---

## 🚀 Alternative: Use a Turntable Photo Setup

Don't have 3D software? Use a real pendant:

1. Set up turntable or lazy susan
2. Fix camera position
3. Rotate pendant in small increments
4. Take 80 photos (4.5° between each)
5. Use software like Photoshop or GIMP to:
   - Batch process for consistent lighting
   - Remove background
   - Resize to 1920x1080
6. Export as numbered sequence

---

## 🛠️ Troubleshooting

**Frames not loading?**
- Check console for errors
- Verify file names match pattern: `frame-0001.webp`
- Ensure files are in `public/sequence/`

**Animation stutters?**
- Files too large - compress with WebP
- Check browser performance tab
- Reduce image resolution if needed

**Wrong rotation direction?**
- Reverse frame order in Finder/Explorer
- Or update ScrollSequence.tsx to reverse index

---

## 📦 Ready-Made Assets

If you need quick assets:
- [Sketchfab](https://sketchfab.com) - Download 3D models
- [Mixamo](https://mixamo.com) - Animated 3D characters
- [Poly Haven](https://polyhaven.com) - Free 3D models
- [Turbosquid](https://turbosquid.com) - Professional 3D assets

---

Need help? Check the scripts in `scripts/` folder for automated generation!
