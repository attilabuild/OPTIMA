#!/usr/bin/env python3
"""
Generate 80 placeholder frames for the scroll sequence.
Requires: pip install pillow
"""

from PIL import Image, ImageDraw, ImageFont
import os
import math

# Create sequence directory
os.makedirs('public/sequence', exist_ok=True)

print("Generating 80 placeholder frames...")

for i in range(1, 81):
    # Create black canvas
    img = Image.new('RGB', (1920, 1080), color='#000000')
    draw = ImageDraw.Draw(img)
    
    # Calculate rotation angle
    angle = (i / 80) * 360
    angle_rad = math.radians(angle)
    
    center_x, center_y = 960, 540
    
    # Draw blue glow
    for r in range(250, 50, -10):
        opacity = int(255 * (1 - (r - 50) / 200) * 0.3)
        draw.ellipse(
            [center_x - r, center_y - r, center_x + r, center_y + r],
            fill=f'#{opacity:02x}{opacity//2:02x}{255:02x}'
        )
    
    # Draw main pendant (ellipse)
    draw.ellipse(
        [center_x - 150, center_y - 200, center_x + 150, center_y + 200],
        fill='#ffffff',
        outline='#0070f3',
        width=5
    )
    
    # Draw inner circle
    draw.ellipse(
        [center_x - 80, center_y - 100, center_x + 80, center_y + 100],
        fill='#0070f3'
    )
    
    # Draw rotation indicator (red dot)
    marker_x = center_x + int(120 * math.cos(angle_rad))
    marker_y = center_y + int(160 * math.sin(angle_rad))
    draw.ellipse(
        [marker_x - 20, marker_y - 20, marker_x + 20, marker_y + 20],
        fill='#ff0000'
    )
    
    # Try to load a font, fallback to default
    try:
        font_large = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 72)
        font_medium = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 48)
        font_small = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 32)
    except:
        font_large = ImageFont.load_default()
        font_medium = ImageFont.load_default()
        font_small = ImageFont.load_default()
    
    # Draw text
    draw.text((center_x, 100), "OPTIMA", fill='#ffffff', font=font_large, anchor='mm')
    draw.text((center_x, 180), f"Frame {i}/80", fill='#0070f3', font=font_medium, anchor='mm')
    draw.text((center_x, 950), f"{int(angle)}° rotation", fill='#666666', font=font_small, anchor='mm')
    
    # Save frame
    filename = f'frame-{i:04d}.png'
    filepath = os.path.join('public/sequence', filename)
    img.save(filepath, 'PNG', optimize=True)
    print(f"✓ {filename}")

print("\n✅ Generated 80 placeholder frames in public/sequence/")
print("\n📝 Next steps:")
print("1. Test the animation at http://localhost:3000")
print("2. Replace with your actual 3D renders when ready")
print("\n💡 To convert to WebP (smaller file size):")
print("   cd public/sequence")
print("   for f in *.png; do cwebp $f -q 90 -o ${f%.png}.webp; done")
