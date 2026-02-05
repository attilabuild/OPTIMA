# OPTIMA - The Unfiltered Mirror

A brutalist, radically honest landing page for OPTIMA - the AI wearable that audits the gap between your intent and your actions. Features smooth scroll animations, a 3D image sequence with laser scanning effect, and unfiltered copy.

## ✨ Features

- **Smooth Scroll**: Powered by Lenis for buttery-smooth inertial scrolling
- **Premium Animations**: Fluid transitions using Framer Motion with custom easing
- **3D Scroll Sequence**: Canvas-based image sequence (80 frames) that follows scroll progress
- **Glass Navbar**: Fixed navigation with blur effect on scroll
- **Spec Bento Grid**: Showcase hardware specifications in a modern bento layout
- **Privacy-First Block**: Dedicated section highlighting privacy features with radial glow effects
- **Pure Black Aesthetic**: #000000 background with Aura Blue (#0070f3) accents
- **Responsive Design**: Optimized for all screen sizes

## 🚀 Tech Stack

- **Framework**: Next.js 16.1.6 (App Router)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Smooth Scroll**: Lenis
- **Typography**: Geist Sans (via next/font)
- **Language**: TypeScript

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## 🎨 Design Guidelines

### Color Palette
- **Background**: Pure Black (#000000)
- **Primary Text**: White (#FFFFFF)
- **Accent**: Aura Blue (#0070f3) - used sparingly for highlights and glows
- **Secondary Text**: White with opacity variations (60-90%)

### Typography
- **Font**: Geist Sans
- **Headlines**: `text-7xl` to `text-9xl`, `tracking-tighter`, `font-bold`
- **Body**: `text-base` to `text-xl`, `text-white/60`

### Animation Principles
- Smooth, heavy, premium feel
- Custom easing: `[0.25, 0.1, 0.25, 1]`
- No bouncing - only fluid transitions
- Stagger delays for sequential animations

## 📸 Image Sequence Setup

1. Place 80 sequential images in `public/sequence/`
2. Name them: `frame-0001.webp` through `frame-0080.webp`
3. Recommended format: WebP (1920x1080 or higher)
4. See `public/sequence/README.md` for detailed instructions

### Generate frames from video:
```bash
ffmpeg -i your-video.mp4 -vf "scale=1920:-1" public/sequence/frame-%04d.webp
```

## 🏗️ Project Structure

```
app/
├── components/
│   ├── Navbar.tsx          # Fixed glass navbar
│   ├── Hero.tsx            # Hero section with massive headline
│   ├── ScrollSequence.tsx  # Canvas-based scroll sequence
│   ├── SpecBento.tsx       # Hardware specs grid
│   ├── PrivacyBlock.tsx    # Privacy features section
│   └── SmoothScroll.tsx    # Lenis smooth scroll provider
├── globals.css             # Global styles and custom utilities
├── layout.tsx              # Root layout with fonts
└── page.tsx                # Main landing page

public/
└── sequence/               # Place your 80 frame images here
```

## 🎯 Key Components

### ScrollSequence
Maps scroll progress (0-1) to frame index (1-80). Preloads all images and renders on canvas for smooth playback.

### Navbar
Fixed position with glass morphism effect that activates on scroll. Includes smooth hover states on the pre-order button.

### Hero
Full-screen section with animated headline, radial gradient background, and pulsing glow orb.

### SpecBento
Responsive bento grid showcasing:
- Qualcomm QCS8550 (45 TOPS AI performance)
- 12MP Ultra-Wide Camera (120° FOV)
- 18h Battery Life
- Privacy-First Architecture

### PrivacyBlock
Features rotating privacy seal badge, radial glow effects, and four key privacy pillars.

## 🔧 Customization

### Update Colors
Edit `app/globals.css`:
```css
:root {
  --background: #000000;
  --foreground: #ffffff;
  --accent-blue: #0070f3;
}
```

### Adjust Smooth Scroll
Edit `app/components/SmoothScroll.tsx`:
```typescript
const lenis = new Lenis({
  duration: 1.2,        // Scroll duration
  easing: (t) => ...,   // Custom easing function
  wheelMultiplier: 1,   // Scroll speed
});
```

### Change Frame Count
Update `app/page.tsx`:
```tsx
<ScrollSequence totalFrames={80} />
```

## 🚢 Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/optim-landing)

Or deploy manually:
```bash
npm run build
npm start
```

## 📝 License

MIT License - feel free to use this for your projects!

## 🙏 Credits

- Design inspired by Apple and Humane AI Pin landing pages
- Animations powered by Framer Motion
- Smooth scrolling by Lenis
- Built with Next.js and Tailwind CSS
# OPTIMA
