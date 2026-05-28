import React, { useEffect, useState } from 'react';
import '../styles/Loader.css';

export default function Loader({ message = "ANALISI IN CORSO" }) {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-overlay">
      <div className="loader-bg-grid"></div>
      <div className="loader-blur-glow"></div>
      
      <div className="loader-container">
        {/* High-Tech Glowing Spinner */}
        <div className="loader-spinner-wrapper">
          <svg className="loader-svg" viewBox="0 0 100 100">
            <circle className="loader-track" cx="50" cy="50" r="40" />
            <circle className="loader-indicator" cx="50" cy="50" r="40" />
            {/* Inner radar line */}
            <line className="loader-radar" x1="50" y1="50" x2="50" y2="10" />
          </svg>
          <div className="loader-pulse-dot"></div>
        </div>

        {/* Technical Text Metrics */}
        <div className="loader-meta">
          <div className="loader-status-wrapper">
            <span className="loader-status-dot"></span>
            <span className="loader-status-text">AI ENGINE ONLINE</span>
          </div>
          <h2 className="loader-message">{message}{dots}</h2>
          <div className="loader-metrics">
            <span className="loader-metric-item">SECURE_CONNECT // ESTABLISHED</span>
            <span className="loader-metric-item">VAL_ENGINE_VER // 2.5.4</span>
          </div>
        </div>
      </div>
    </div>
  );
}
