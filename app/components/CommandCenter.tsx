'use client';

import { useRef } from 'react';

export default function CommandCenter() {
  const ref = useRef(null);

  const features = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      ),
      title: 'Live Stream Logic',
      description: 'View a real-time Focus Heatmap based on where the 12MP lens sees your eyes landing.',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" />
        </svg>
      ),
      title: 'Acoustic Mapping',
      description: 'Review Stress Vocal Patterns the 3-mic array caught during your meetings.',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
      title: 'Nudge Designer',
      description: 'Customize Bone-Conduction vibrations. Sharp Haptic for phone pickups, Soft Pulse for slouching.',
    },
  ];

  const timeline = [
    { time: '07:00', event: 'App pushes your Blueprint to the Pendant', type: 'sync' },
    { time: '14:00', event: 'Pendant detects 3rd Protocol Breach', type: 'warning' },
    { time: '14:01', event: 'Critical Calibration: Focus lost. Relocate now.', type: 'critical' },
    { time: '21:00', event: 'Full encrypted data transfer for Evening Verdict', type: 'sync' },
  ];

  return (
    <section ref={ref} style={{ 
      padding: '120px 24px',
      background: '#000000',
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
              Command Center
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
            The Pendant Sees.<br />
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>The App Strategizes.</span>
          </h2>
          
          <p style={{ 
            fontSize: '18px', 
            color: 'rgba(255,255,255,0.5)', 
            maxWidth: '600px', 
            marginLeft: 'auto', 
            marginRight: 'auto',
            lineHeight: 1.7,
          }}>
            Your hardware is the auditor; your phone is the coach. No syncing wait times. No cloud lag. Just an instant, encrypted handshake.
          </p>
        </div>

        {/* Feature Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '20px',
          marginBottom: '80px',
        }}>
          {features.map((feature, index) => (
            <div
              key={feature.title}
              style={{
                background: '#1A1A1A',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '24px',
                padding: '32px',
                transition: 'all 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#222';
                e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.3)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#1A1A1A';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ 
                color: index === 0 ? '#3B82F6' : 'rgba(255,255,255,0.5)', 
                marginBottom: '20px',
                opacity: 0.9,
              }}>
                {feature.icon}
              </div>
              <h3 style={{ 
                fontSize: '20px', 
                fontWeight: 600, 
                color: '#fff',
                marginBottom: '12px',
                letterSpacing: '-0.01em',
              }}>
                {feature.title}
              </h3>
              <p style={{ 
                fontSize: '15px', 
                color: 'rgba(255,255,255,0.5)',
                lineHeight: 1.6,
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Daily Sync */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(59, 130, 246, 0.02) 100%)',
          border: '1px solid rgba(59, 130, 246, 0.1)',
          borderRadius: '28px',
          padding: '48px',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h3 style={{ 
              fontSize: '24px', 
              fontWeight: 600, 
              color: '#fff',
              marginBottom: '8px',
            }}>
              The Daily Sync
            </h3>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>
              How your pendant and app communicate throughout the day
            </p>
          </div>

          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
          }}>
            {timeline.map((item, index) => (
              <div 
                key={index}
                style={{
                  background: item.type === 'critical' || item.type === 'warning'
                    ? 'rgba(255, 255, 255, 0.04)' 
                    : 'rgba(59, 130, 246, 0.08)',
                  border: `1px solid ${
                    item.type === 'critical' || item.type === 'warning'
                      ? 'rgba(255, 255, 255, 0.08)' 
                      : 'rgba(59, 130, 246, 0.15)'
                  }`,
                  borderRadius: '16px',
                  padding: '20px',
                }}
              >
                <div style={{
                  fontFamily: 'monospace',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: item.type === 'sync' ? '#3B82F6' : 'rgba(255,255,255,0.5)',
                  marginBottom: '8px',
                }}>
                  {item.time}
                </div>
                <p style={{ 
                  fontSize: '14px', 
                  color: item.type === 'critical' ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.6)',
                  lineHeight: 1.5,
                }}>
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
