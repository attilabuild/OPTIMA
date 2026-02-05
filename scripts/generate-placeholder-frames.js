const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

// Create sequence directory if it doesn't exist
const sequenceDir = path.join(__dirname, '../public/sequence');
if (!fs.existsSync(sequenceDir)) {
  fs.mkdirSync(sequenceDir, { recursive: true });
}

// Generate 80 placeholder frames
for (let i = 1; i <= 80; i++) {
  const canvas = createCanvas(1920, 1080);
  const ctx = canvas.getContext('2d');

  // Black background
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, 1920, 1080);

  // Calculate rotation angle
  const angle = (i / 80) * Math.PI * 2;
  
  // Draw rotating circle (pendant placeholder)
  ctx.save();
  ctx.translate(960, 540);
  ctx.rotate(angle);
  
  // Outer glow
  const gradient = ctx.createRadialGradient(0, 0, 50, 0, 0, 200);
  gradient.addColorStop(0, 'rgba(0, 112, 243, 0.8)');
  gradient.addColorStop(1, 'rgba(0, 112, 243, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(-300, -300, 600, 600);
  
  // Pendant shape (ellipse)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(0, 0, 150, 200, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Inner detail
  ctx.fillStyle = '#0070f3';
  ctx.beginPath();
  ctx.ellipse(0, 0, 80, 100, 0, 0, Math.PI * 2);
  ctx.fill();
  
  // Side marker to show rotation
  ctx.fillStyle = '#ff0000';
  ctx.beginPath();
  ctx.arc(100, 0, 20, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();

  // Frame number
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Frame ${i}/80`, 960, 100);
  
  // Progress text
  ctx.font = '24px sans-serif';
  ctx.fillText(`${Math.round((i / 80) * 360)}° rotation`, 960, 150);

  // Save as PNG
  const buffer = canvas.toBuffer('image/png');
  const filename = `frame-${String(i).padStart(4, '0')}.png`;
  fs.writeFileSync(path.join(sequenceDir, filename), buffer);
  
  console.log(`Generated ${filename}`);
}

console.log('\n✅ Generated 80 placeholder frames in public/sequence/');
console.log('Replace these with your actual 3D renders when ready!');
