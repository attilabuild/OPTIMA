'use client';

import Navbar from './components/Navbar';
import ScrollSequence from './components/ScrollSequence';
import HeroSection from './components/HeroSection';
import GapSection from './components/GapSection';
import SpecBento from './components/SpecBento';
import Advisory from './components/Advisory';
import CommandCenter from './components/CommandCenter';

export default function Home() {
  return (
    <div className="bg-black min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <ScrollSequence />  
      <div className="relative z-20 w-full" style={{ background: '#050505' }}>
        <HeroSection />
        <GapSection />
        <SpecBento />
        <Advisory />
        <CommandCenter />
      </div>
      
      {/* Footer */}
      <footer style={{ 
        position: 'relative',
        zIndex: 20,
        background: '#000',
        width: '100%',
        padding: '80px 24px 48px',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ maxWidth: '1200px', marginLeft: 'auto', marginRight: 'auto' }}>
          {/* Privacy Note */}
          <div style={{ 
            textAlign: 'center', 
            marginBottom: '64px',
            padding: '32px',
            background: 'linear-gradient(135deg, rgba(59,130,246,0.06) 0%, rgba(59,130,246,0.02) 100%)',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.04)',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              marginBottom: '16px',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(59,130,246,0.8)" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span style={{ fontSize: '12px', color: 'rgba(59,130,246,0.8)', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                End-to-End Encrypted
              </span>
            </div>
            <p style={{ 
              color: 'rgba(255,255,255,0.4)', 
              fontSize: '14px', 
              lineHeight: 1.8,
              maxWidth: '600px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}>
              OPTIMA is a closed-loop system. The App and Pendant communicate via encrypted Bluetooth 5.3. 
              Your failures, your stress, and your visual data are for your eyes only.
              <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}> We don't want your data; we want your results.</span>
            </p>
          </div>

          {/* Footer Bottom */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            gap: '24px',
          }}>
            <div style={{ 
              fontSize: '20px', 
              fontWeight: 600, 
              letterSpacing: '-0.02em', 
              color: '#fff',
            }}>
              OPTIMA
            </div>
            
            <div style={{ display: 'flex', gap: '32px' }}>
              {['Protocol', 'Documentation', 'Privacy', 'Terms'].map((link) => (
                <a 
                  key={link}
                  href="#" 
                  style={{ 
                    color: 'rgba(255,255,255,0.4)', 
                    fontSize: '13px', 
                    textDecoration: 'none', 
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.4)'}
                >
                  {link}
                </a>
              ))}
            </div>
            
            <div style={{ 
              fontSize: '12px', 
              color: 'rgba(255,255,255,0.25)',
              marginTop: '16px',
            }}>
              © 2026 OPTIMA. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
