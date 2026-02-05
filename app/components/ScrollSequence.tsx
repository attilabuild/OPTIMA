'use client';

import { useEffect, useRef, useState } from 'react';

// Use every 3rd frame to reduce from 192 to 64 images (much faster loading)
const FRAME_STEP = 3;
const FRAMES: string[] = [];

for (let i = 0; i < 192; i += FRAME_STEP) {
  const paddedNum = i.toString().padStart(3, '0');
  // Alternate between delay values based on original pattern
  const delay = i % 2 === 0 ? '0.042s' : '0.041s';
  FRAMES.push(`frame_${paddedNum}_delay-${delay}.jpg`);
}

const totalFrames = FRAMES.length;

export default function ScrollSequence() {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [criticalLoaded, setCriticalLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Progressive image loading - load critical frames first, then rest
  useEffect(() => {
    let mounted = true;
    const criticalFrames = 10; // Load first 10 frames immediately

    // Load critical frames first (first 10)
    const loadCritical = async () => {
      const promises = [];
      for (let i = 0; i < Math.min(criticalFrames, totalFrames); i++) {
        promises.push(
          new Promise<void>((resolve) => {
            const img = new Image();
            img.src = `/sequence/${FRAMES[i]}`;
            img.onload = () => {
              if (mounted) {
                imagesRef.current[i] = img;
                setLoadedCount(prev => prev + 1);
              }
              resolve();
            };
            img.onerror = () => resolve(); // Don't block on errors
          })
        );
      }
      await Promise.all(promises);
      if (mounted) setCriticalLoaded(true);
    };

    // Load remaining frames in background
    const loadRemaining = async () => {
      for (let i = criticalFrames; i < totalFrames; i++) {
        if (!mounted) break;
        await new Promise<void>((resolve) => {
          const img = new Image();
          img.src = `/sequence/${FRAMES[i]}`;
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

    loadCritical().then(() => {
      loadRemaining();
    });

    return () => { mounted = false; };
  }, []);

  // Scroll handler
  useEffect(() => {
    let ticking = false;
    
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const maxScroll = 3000;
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

  // Get image source - use current frame or fallback to nearest loaded
  const getImageSrc = () => {
    if (imagesRef.current[currentFrame]) {
      return `/sequence/${FRAMES[currentFrame]}`;
    }
    // Fallback to nearest loaded frame
    for (let offset = 0; offset < totalFrames; offset++) {
      if (imagesRef.current[currentFrame - offset]) {
        return `/sequence/${FRAMES[currentFrame - offset]}`;
      }
      if (imagesRef.current[currentFrame + offset]) {
        return `/sequence/${FRAMES[currentFrame + offset]}`;
      }
    }
    return `/sequence/${FRAMES[0]}`;
  };

  const imageSrc = getImageSrc();
  
  // Calculate fade out opacity for last frames
  const fadeStartFrame = Math.floor(totalFrames * 0.85);
  const fadeOutOpacity = currentFrame > fadeStartFrame 
    ? 1 - (currentFrame - fadeStartFrame) / (totalFrames - fadeStartFrame) 
    : 1;
  
  const isVisible = fadeOutOpacity > 0;
  const loadProgress = Math.round((loadedCount / totalFrames) * 100);

  return (
    <>
      {/* Scroll space */}
      <div style={{ height: '3400px', position: 'relative', width: '100%' }}>
        {/* Fixed image */}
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
              transition: 'opacity 0.1s ease-out',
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
                <style>{`
                  @keyframes spin {
                    to { transform: rotate(360deg); }
                  }
                `}</style>
              </div>
            )}

            {/* Gradient overlay to hide watermarks */}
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

            {/* Order button - fades out after certain scroll */}
            {currentFrame < Math.floor(totalFrames * 0.3) && (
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
                  transition: 'background-color 0.2s ease',
                  zIndex: 20,
                  opacity: currentFrame > Math.floor(totalFrames * 0.2) 
                    ? 1 - (currentFrame - Math.floor(totalFrames * 0.2)) / (Math.floor(totalFrames * 0.1))
                    : 1,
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
