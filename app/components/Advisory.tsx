'use client';

import { useRef } from 'react';

export default function Advisory() {
  const ref = useRef(null);

  return (
    <section id="advisory" ref={ref} style={{ 
      padding: '120px 24px',
      background: 'linear-gradient(180deg, #000 0%, #050505 100%)',
      width: '100%',
    }}>
      <div style={{ maxWidth: '1200px', marginLeft: 'auto', marginRight: 'auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div style={{
            display: 'inline-block',
            padding: '8px 16px',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '100px',
            marginBottom: '24px',
          }}>
            <span style={{ 
              fontSize: '13px', 
              fontWeight: 500, 
              color: 'rgba(255,255,255,0.6)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}>
              The Advisory
            </span>
          </div>
          
          <h2 style={{ 
            fontSize: 'clamp(36px, 5vw, 56px)', 
            fontWeight: 600, 
            color: '#fff',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            marginBottom: '24px',
          }}>
            Don't just track.<br />
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>Calibrate.</span>
          </h2>
        </div>

        {/* Phone Mockup */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center',
          marginBottom: '64px',
        }}>
          <div style={{
            width: '100%',
            maxWidth: '380px',
            background: '#1A1A1A',
            borderRadius: '48px',
            padding: '12px',
            boxShadow: '0 50px 100px -20px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1)',
          }}>
            {/* Phone inner bezel */}
            <div style={{
              background: '#000',
              borderRadius: '40px',
              overflow: 'hidden',
              position: 'relative',
            }}>
              {/* Dynamic Island */}
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '100px',
                height: '28px',
                background: '#000',
                borderRadius: '20px',
                zIndex: 10,
                border: '1px solid rgba(255,255,255,0.1)',
              }} />

              {/* Screen Content - Screenshot */}
              <img 
                src="/screenshot.png" 
                alt="OPTIMA App"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  borderRadius: '30px',
                }}
              />
            </div>
          </div>
        </div>

        {/* Quote */}
        <div style={{ textAlign: 'center', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
          <p style={{ 
            fontSize: '18px', 
            color: 'rgba(255,255,255,0.5)',
            lineHeight: 1.8,
            fontStyle: 'italic',
          }}>
            "Most productivity tools are designed to make you feel better about failing.
          </p>
          <p style={{ 
            fontSize: '18px', 
            color: '#fff',
            lineHeight: 1.8,
            fontWeight: 500,
            marginTop: '8px',
          }}>
            OPTIMA is designed to make you stop failing."
          </p>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}
