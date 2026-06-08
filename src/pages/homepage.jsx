import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIdea } from '../context/ideacontext';
import Loader from '../components/Loader';
import Logout from '../components/Logout';
import '../styles/HomePage.css';

export default function HomePage() {
  const [text, setText] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { setIdea, isLoading, setIsLoading } = useIdea();
  const navigate = useNavigate();

  // Atmospheric effect: Cursor following light pulse (from original script)
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.body.style.setProperty('--cursor-x', `${x}%`);
      document.body.style.setProperty('--cursor-y', `${y}%`);
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleInput = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(text.trim() === "") {
        setHasError(true);
        setTimeout(() => setHasError(false), 1000);
        return;
    }

    // Salviamo l'idea nello store globale
    setIdea(text);
    // Settiamo isLoading dello store su true
    setIsLoading(true);

    setIsAnimating(true);
    setTimeout(() => {
        setIsAnimating(false);
        setIsLoading(false);
        navigate('/dashboard');
    }, 2000);
  };

  const progress = Math.min((text.length / 200) * 100, 100);

  return (
    <div className="home-page-wrapper">
      {isLoading && <Loader message="ANALISI IDEA IN CORSO" />}

      {/* Background Decoration */}
      <div className="home-bg-grid"></div>
      <div className="home-blur-top"></div>
      <div className="home-blur-bottom"></div>

      {/* Top Navigation Anchor */}
      <header className="home-header">
        <div className="home-header-left">
          <span className="material-symbols-outlined home-header-icon" data-icon="analytics">analytics</span>
          <span className="home-header-title">NOME PROGETTO</span>
        </div>
        <div className="home-header-right">
          <button className="home-header-btn">
            <span className="material-symbols-outlined" data-icon="account_circle">account_circle</span>
          </button>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="home-main">
        <div className="home-content">
          {/* Hero Title & Subtitle */}
          <div className="home-hero-section">
            <h1 className="home-title">NOME PROGETTO</h1>
            <p className="home-subtitle">Valida la tua idea di business in pochi secondi.</p>
          </div>

          <form onSubmit={handleSubmit} className="home-form">
            {/* Focus Input Area */}
            <div className="home-input-wrapper group">
              <div className="home-input-glow"></div>
              <div className={`home-input-container ${hasError ? 'error-border' : ''}`}>
                <textarea 
                  id="idea-input"
                  className="home-textarea"
                  placeholder="Descrivi la tua idea qui..."
                  value={text}
                  onChange={handleInput}
                ></textarea>
                {/* Micro-interactions visual bar */}
                <div className="home-progress-bar" style={{ width: `${progress}%` }}></div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="home-cta-section">
              <button type="submit" className="home-validate-btn group" id="validate-btn">
                <div className="home-validate-btn-bg"></div>
                {isAnimating ? (
                  <span className="home-validate-btn-content">
                    Analisi in corso...
                    <svg className="home-spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" style={{opacity: 0.25}}></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" style={{opacity: 0.75}}></path>
                    </svg>
                  </span>
                ) : (
                  <span className="home-validate-btn-content">
                    Valida Idea
                    <span className="material-symbols-outlined home-validate-icon" data-icon="bolt">bolt</span>
                  </span>
                )}
              </button>

              {/* Status micro-indicator */}
              <div className="home-status-indicator">
                <span className="home-status-dot-wrapper">
                  <span className="home-status-dot-ping"></span>
                  <span className="home-status-dot"></span>
                </span>
                <span className="home-status-text">AI Engine Ready</span>
              </div>
            </div>
          </form>

          {/* Sezione Logout */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
            <Logout />
          </div>
        </div>
      </main>

      {/* Bottom Navigation Shell */}
      <nav className="home-nav">
        <a href="#" className="home-nav-item active">
          <span className="material-symbols-outlined home-nav-icon-active" data-icon="home">home</span>
          <span className="home-nav-label">Home</span>
        </a>
        <a href="#" className="home-nav-item inactive">
          <span className="material-symbols-outlined" data-icon="query_stats">query_stats</span>
          <span className="home-nav-label">Dashboard</span>
        </a>
        <a href="#" className="home-nav-item inactive">
          <span className="material-symbols-outlined" data-icon="person">person</span>
          <span className="home-nav-label">Profilo</span>
        </a>
      </nav>
    </div>
  );
}
