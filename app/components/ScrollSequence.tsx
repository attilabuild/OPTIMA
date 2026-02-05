'use client';

import { useEffect, useRef, useState } from 'react';

// Optimized: Only 48 frames (every 4th frame from 0-188)
const FRAMES: string[] = [];
for (let i = 0; i <= 188; i += 4) {
  const paddedNum = i.toString().padStart(3, '0');
  const delay = i % 8 === 0 ? '0.042s' : '0.041s';
  FRAMES.push(`frame_${paddedNum}_delay-${delay}.jpg`);
}

const totalFrames = FRAMES.length; // 48 frames

export default function ScrollSequence() {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [criticalLoaded, setCriticalLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Load images - critical first, then rest
  useEffect(() => {
    let mounted = true;
    const criticalFrames = 8;

    // Load first 8 frames immediately
    const loadCritical = async () => {
      const promises = FRAMES.slice(0, criticalFrames).map((frame, i) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.src = `/sequence/${frame}`;
          img.onload = () => {
            if (mounted) {
              imagesRef.current[i] = img;
              setLoadedCount(prev => prev + 1);
            }
            resolve();
          };
          img.onerror = () => resolve();
        })
      );
      await Promise.all(promises);
      if (mounted) setCriticalLoaded(true);
    };

    // Load remaining in background
    const loadRemaining = async () => {
      for (let i = criticalFrames; i < totalFrames; i++) {
        if (!mounted) break;
        const img = new Image();
        img.src = `/sequence/${FRAMES[i]}`;
        await new Promise<void>((resolve) => {
          img.onload = () => {
            if (mounted) {
              imagesRef.current[i] = img;
              setLoadedCount(prev => prev + 1);
            }
            resolve();
          };
          img.onerror = () => resolve();
        });
      }
    };

    loadCritical().then(loadRemaining);
    return () => { mounted = false; };
  }, []);

  // Scroll handler
  useEffect(() => {
    let ticking = false;
    
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const maxScroll = 2800;
          const progress = Math.min(scrollTop / maxScroll, 1);
          const frame = Math.min(Math.floor(progress * totalFrames), totalFrames - 1);
          setCurrentFrame(frame);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const imageSrc = `/sequence/${FRAMES[currentFrame] || FRAMES[0]}`;
  
  // Fade out in last 15% of frames
  const fadeStart = Math.floor(totalFrames * 0.85);
  const fadeOutOpacity = currentFrame > fadeStart 
    ? 1 - (currentFrame - fadeStart) / (totalFrames - fadeStart) 
    : 1;
  
  const isVisible = fadeOutOpacity > 0;
  const loadProgress = Math.round((loadedCount / totalFrames) * 100);

  return (
    <>
      <div style={{ height: '3000px', position: 'relative', width: '100%' }}>
        {isVisible && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: '#000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              opacity: fadeOutOpacity,
              transition: 'opacity 0.15s ease-out',
            }}
          >
            {criticalLoaded ? (
              <img
                src={imageSrc}
                alt="OPTIMA"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    border: '3px solid rgba(255,255,255,0.1)',
                    borderTopColor: '#3B82F6',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                  }}
                />
                <div style={{ 
                  fontSize: '12px', 
                  color: 'rgba(255,255,255,0.4)',
                  fontFamily: 'monospace',
                }}>
                  {loadProgress}%
                </div>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              </div>
            )}

            {/* Gradient overlay */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '30%',
                background: 'linear-gradient(to top, #000 0%, #000 10%, transparent 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* Order button */}
            {currentFrame < 15 && (
              <button
                style={{
                  position: 'absolute',
                  bottom: '15%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '1rem 2.5rem',
                  backgroundColor: '#fff',
                  color: '#000',
                  fontWeight: 600,
                  fontSize: '1rem',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  zIndex: 20,
                  opacity: currentFrame > 10 ? 1 - (currentFrame - 10) / 5 : 1,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#fff';
                }}
              >
                ORDER NOW
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
