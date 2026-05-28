import React, { useEffect, useState } from 'react';

export default function SuccessScore({ successscore }) {
  const [progressWidth, setProgressWidth] = useState(0);

  useEffect(() => {
    // Dynamic progress bar animation logic
    const timer = setTimeout(() => {
      setProgressWidth(successscore.score);
    }, 100);
    return () => clearTimeout(timer);
  }, [successscore.score]);

  return (
    <div className="dashboard-glass-card dashboard-speedometer-col dashboard-speedometer-card">
      <h3 className="dashboard-speedometer-title">SUCCESS SCORE</h3>
      
      {/* Container for the progress bar */}
      <div className="dashboard-progressbar-wrapper" style={{ width: '100%', margin: '24px 0', padding: '0 8px', textAlign: 'left' }}>
        <div className="dashboard-progressbar-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '12px' }}>
          <span className="dashboard-speedometer-label" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>VALUTAZIONE DIRETTA</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span className="dashboard-speedometer-score" style={{ fontSize: '42px', fontWeight: '700', lineHeight: '42px' }}>{successscore.score}</span>
            <span className="dashboard-speedometer-label" style={{ fontSize: '14px' }}>/ 100</span>
          </div>
        </div>

        {/* Track and active bar */}
        <div className="dashboard-progressbar-track" style={{ 
          height: '10px', 
          backgroundColor: '#252525', 
          borderRadius: '9999px', 
          overflow: 'visible', /* to show the glowing dot overflow */
          position: 'relative',
          border: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
          <div className="dashboard-progressbar-active" style={{ 
            width: `${progressWidth}%`, 
            height: '100%', 
            background: 'linear-gradient(90deg, #00a4b4 0%, #00f0ff 100%)', 
            borderRadius: '9999px',
            boxShadow: '0 0 16px rgba(0, 240, 255, 0.6), 0 0 8px rgba(0, 240, 255, 0.3)',
            transition: 'width 2s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative'
          }}>
            {/* Pulsing neon head dot */}
            <div className="dashboard-progressbar-glow-dot" style={{
              position: 'absolute',
              right: '-4px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '12px',
              height: '12px',
              backgroundColor: '#dbfcff',
              borderRadius: '50%',
              boxShadow: '0 0 15px #00f0ff, 0 0 5px #00f0ff',
              animation: 'dashboardPulseSlow 2s infinite'
            }} />
          </div>
        </div>

        {/* Cyber ticks under progress bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '10px', color: '#849495', fontFamily: 'monospace' }}>
          <span>0%</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>
      </div>

      <div className="dashboard-speedometer-badge" style={{ marginTop: '16px' }}>
        <span className="material-symbols-outlined dashboard-icon-outlined text-sm" style={{ color: '#00f0ff', fontSize: '14px' }} data-icon="verified">verified</span>
        <span className="dashboard-badge-text">{successscore.description}</span>
      </div>
    </div>
  );
}
