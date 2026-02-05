'use client';

import { useRef } from 'react';

export default function SpecBento() {
  const ref = useRef(null);

  return (
    <section id="specs" ref={ref} style={{ 
      padding: '120px 24px',
      background: '#050505',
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
              Hardware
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
            How It Thinks
          </h2>
          
          <p style={{ 
            fontSize: '18px', 
            color: 'rgba(255,255,255,0.5)', 
            maxWidth: '500px', 
            marginLeft: 'auto', 
            marginRight: 'auto',
            lineHeight: 1.6,
          }}>
            Purpose-built silicon for behavioral auditing.
          </p>
        </div>

        {/* Bento Grid */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: '16px',
        }}>
          {/* The Brain - Large Card */}
          <div style={{
            gridColumn: 'span 12',
            background: 'linear-gradient(135deg, #1A1A1A 0%, #0D0D0D 100%)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '28px',
            padding: '48px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '48px',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '600px',
              height: '600px',
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 60%)',
              pointerEvents: 'none',
            }} />
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{
                fontSize: '11px',
                fontWeight: 600,
                color: '#3B82F6',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}>
                Qualcomm QCS8550
              </div>
              <h3 style={{ 
                fontSize: 'clamp(28px, 4vw, 40px)', 
                fontWeight: 600, 
                color: '#fff',
                letterSpacing: '-0.02em',
                marginBottom: '16px',
              }}>
                The Brain
              </h3>
              <p style={{ 
                fontSize: '16px', 
                color: 'rgba(255,255,255,0.6)', 
                lineHeight: 1.7,
                maxWidth: '400px',
              }}>
                100% on-device processing. Your life never touches the cloud. 45 TOPS of pure local AI inference running behavioral analysis in real-time.
              </p>
            </div>
            
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              position: 'relative',
              zIndex: 1,
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: 'clamp(72px, 12vw, 120px)', 
                  fontWeight: 700, 
                  color: '#fff',
                  letterSpacing: '-0.05em',
                  lineHeight: 1,
                }}>
                  0%
                </div>
                <div style={{ 
                  fontSize: '13px', 
                  color: 'rgba(255,255,255,0.4)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginTop: '8px',
                }}>
                  Cloud Dependency
                </div>
              </div>
            </div>
          </div>

          {/* The Eye */}
          <div style={{
            gridColumn: 'span 12',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
          }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(59, 130, 246, 0.02) 100%)',
              border: '1px solid rgba(59, 130, 246, 0.15)',
              borderRadius: '28px',
              padding: '40px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                bottom: '-50px',
                right: '-50px',
                width: '200px',
                height: '200px',
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#3B82F6',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}>
                  12MP Ultra-Wide
                </div>
                <h3 style={{ 
                  fontSize: '28px', 
                  fontWeight: 600, 
                  color: '#fff',
                  letterSpacing: '-0.02em',
                  marginBottom: '12px',
                }}>
                  The Eye
                </h3>
                <p style={{ 
                  fontSize: '15px', 
                  color: 'rgba(255,255,255,0.5)', 
                  lineHeight: 1.6,
                  marginBottom: '32px',
                }}>
                  Detects postural drift and screen distraction in real-time. Sees what you won't admit.
                </p>
                
                <div>
                  <div style={{ 
                    fontSize: '48px', 
                    fontWeight: 700, 
                    color: '#fff',
                    letterSpacing: '-0.03em',
                  }}>
                    120°
                  </div>
                  <div style={{ 
                    fontSize: '12px', 
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}>
                    Field of View
                  </div>
                </div>
              </div>
            </div>

            {/* The Ear */}
            <div style={{
              background: 'linear-gradient(135deg, #1A1A1A 0%, #0D0D0D 100%)',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderRadius: '28px',
              padding: '40px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                bottom: '-50px',
                right: '-50px',
                width: '200px',
                height: '200px',
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.03) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.6)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}>
                  3-Mic Array
                </div>
                <h3 style={{ 
                  fontSize: '28px', 
                  fontWeight: 600, 
                  color: '#fff',
                  letterSpacing: '-0.02em',
                  marginBottom: '12px',
                }}>
                  The Ear
                </h3>
                <p style={{ 
                  fontSize: '15px', 
                  color: 'rgba(255,255,255,0.5)', 
                  lineHeight: 1.6,
                  marginBottom: '32px',
                }}>
                  Identifies the acoustic signature of a running shower or a stressed vocal pitch.
                </p>
                
                <div>
                  <div style={{ 
                    fontSize: '48px', 
                    fontWeight: 700, 
                    color: '#fff',
                    letterSpacing: '-0.03em',
                  }}>
                    3x
                  </div>
                  <div style={{ 
                    fontSize: '12px', 
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}>
                    Microphones
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
