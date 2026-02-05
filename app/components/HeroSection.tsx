'use client';

export default function HeroSection() {
  return (
    <section style={{
      minHeight: '100vh',
      background: '#000',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 24px',
    }}>
      {/* Grid background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Subtle gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 0%, #000 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1200px',
        width: '100%',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Text content */}
        <div style={{ textAlign: 'center' }}>
          {/* App Screenshot */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '48px',
          }}>
            <div style={{
              width: '280px',
              background: '#1A1A1A',
              borderRadius: '40px',
              padding: '10px',
              boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 60px rgba(59,130,246,0.1)',
            }}>
              <img 
                src="/screenshot.png" 
                alt="OPTIMA App"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  borderRadius: '32px',
                }}
              />
            </div>
          </div>

          <h1 style={{
            fontSize: 'clamp(36px, 6vw, 64px)',
            fontWeight: 600,
            color: '#fff',
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            marginBottom: '24px',
          }}>
            UNFILTERED<br />ACCOUNTABILITY.
          </h1>

          <p style={{
            fontSize: '18px',
            color: 'rgba(255,255,255,0.5)',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.7,
            marginBottom: '16px',
          }}>
            The first AI-powered auditor that bridges the gap between who you are and who you want to be.
          </p>

          <p style={{
            fontSize: '14px',
            color: 'rgba(255,255,255,0.35)',
            marginBottom: '40px',
          }}>
            On-device vision. Acoustic verification. Real-time calibration.
          </p>

          {/* CTAs */}
          <div style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}>
            <button
              style={{
                padding: '16px 32px',
                background: '#fff',
                color: '#000',
                fontSize: '14px',
                fontWeight: 600,
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 10px 40px rgba(255,255,255,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              JOIN THE PROTOCOL
            </button>
            <button
              style={{
                padding: '16px 32px',
                background: 'transparent',
                color: '#fff',
                fontSize: '14px',
                fontWeight: 500,
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.2)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              VIEW HARDWARE
            </button>
          </div>
        </div>
      </div>

    </section>
  );
}
