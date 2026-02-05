'use client';

import { useRef } from 'react';

export default function GapSection() {
  const ref = useRef(null);

  const blueprint = [
    { time: '07:00', task: 'Wake up' },
    { time: '08:00', task: '4H Deep Work' },
    { time: '12:00', task: 'Cold Shower' },
    { time: '13:00', task: 'Review + Lunch' },
    { time: '18:00', task: 'Training Session' },
  ];

  const audit = [
    { time: '07:22', task: 'Alarm Snooze', status: 'failed' },
    { time: '08:14', task: '14 Screen Distractions', status: 'failed' },
    { time: '12:--', task: 'Protocol Skipped', status: 'skipped' },
    { time: '13:22', task: 'Stress Vocal Pattern', status: 'warning' },
    { time: '18:--', task: 'Session Missed', status: 'skipped' },
  ];

  return (
    <section id="gap" ref={ref} style={{ 
      padding: '120px 24px',
      background: 'linear-gradient(180deg, #000000 0%, #050505 100%)',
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
              The Gap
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
            What you planned.<br />
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>What actually happened.</span>
          </h2>
          
          <p style={{ 
            fontSize: '18px', 
            color: 'rgba(255,255,255,0.5)', 
            maxWidth: '600px', 
            marginLeft: 'auto', 
            marginRight: 'auto',
            lineHeight: 1.6,
          }}>
            Standard apps track what you tell them. OPTIMA logs what you actually did using on-device NPU vision and acoustic signatures.
          </p>
        </div>

        {/* Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', 
          gap: '24px',
          marginBottom: '48px',
        }}>
          {/* Blueprint Card */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(59, 130, 246, 0.02) 100%)',
            border: '1px solid rgba(59, 130, 246, 0.15)',
            borderRadius: '24px',
            padding: '40px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute',
              top: '-100px',
              right: '-100px',
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            
            <div style={{ marginBottom: '32px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'rgba(59, 130, 246, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2">
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <h3 style={{ fontSize: '13px', fontWeight: 600, color: '#3B82F6', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>
                The Blueprint
              </h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>Your Planned Day</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {blueprint.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ 
                    fontFamily: 'monospace', 
                    fontSize: '14px', 
                    color: '#3B82F6',
                    minWidth: '52px',
                  }}>
                    {item.time}
                  </span>
                  <span style={{ fontSize: '15px', color: 'rgba(255,255,255,0.8)' }}>{item.task}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Card */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '24px',
            padding: '40px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute',
              top: '-100px',
              right: '-100px',
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />
            
            <div style={{ marginBottom: '32px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <h3 style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>
                The Audit
              </h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.4)' }}>What Actually Happened</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {audit.map((item, i) => (
                <div key={i} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '16px',
                  opacity: item.status === 'skipped' ? 0.4 : 0.7,
                }}>
                  <span style={{ 
                    fontFamily: 'monospace', 
                    fontSize: '14px', 
                    color: 'rgba(255,255,255,0.5)',
                    minWidth: '52px',
                    textDecoration: item.status === 'skipped' ? 'line-through' : 'none',
                  }}>
                    {item.time}
                  </span>
                  <span style={{ 
                    fontSize: '15px', 
                    color: 'rgba(255,255,255,0.6)',
                    textDecoration: item.status === 'skipped' ? 'line-through' : 'none',
                  }}>
                    {item.task}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom tag */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ 
            fontSize: '14px', 
            color: 'rgba(255,255,255,0.3)',
            fontStyle: 'italic',
          }}>
            Reality vs. Delusion. Logged every second.
          </p>
        </div>
      </div>
    </section>
  );
}
