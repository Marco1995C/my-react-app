import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/LoginPage.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setAuthLoading(true);
    
    // Stampa dei dati in console all'invio
    console.log("Tentativo di login con dati:", { email });
    
    try {
      await login(email, password);
      console.log("Autenticazione riuscita!");
      navigate('/');
    } catch (err) {
      console.error("Errore di login:", err);
      setError(err.message || "Credenziali non valide. Riprova.");
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="login-page-wrapper">
      {/* Background Decorativo */}
      <div className="login-bg-grid"></div>
      <div className="login-blur-top"></div>
      <div className="login-blur-bottom"></div>

      {/* Header */}
      <header className="login-header">
        <div className="login-header-left">
          <span className="material-symbols-outlined" style={{ color: '#dbfcff', fontSize: '24px', marginRight: '8px' }}>shield</span>
          <h1 className="login-header-title">VALIDEAI</h1>
        </div>
        <button className="login-header-btn" onClick={() => navigate('/')} title="Torna alla Home">
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>close</span>
        </button>
      </header>

      {/* Main Content Centrato */}
      <main className="login-main">
        <div className="login-card">
          <div className="login-hero">
            <h2 className="login-title">ACCESSO</h2>
            <p className="login-subtitle">Inserisci le tue credenziali per autenticarti</p>
          </div>

          {error && <div className="login-error-message">{error}</div>}

          <form className="login-form" onSubmit={handleSubmit}>
            {/* Input Email */}
            <div className="login-input-group">
              <label className="login-label" htmlFor="email-input">E-mail</label>
              <div className="login-input-wrapper">
                <div className="login-input-glow"></div>
                <input
                  id="email-input"
                  type="email"
                  className="login-input"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={authLoading}
                  required
                />
              </div>
            </div>

            {/* Input Password */}
            <div className="login-input-group">
              <label className="login-label" htmlFor="password-input">Password</label>
              <div className="login-input-wrapper">
                <div className="login-input-glow"></div>
                <input
                  id="password-input"
                  type="password"
                  className="login-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={authLoading}
                  required
                />
              </div>
            </div>

            {/* Bottone per l'invio */}
            <button type="submit" className="login-submit-btn" disabled={authLoading}>
              <span className="login-btn-bg"></span>
              <span className="login-btn-text">
                {authLoading ? 'CONNETTENDO...' : 'AUTENTICA'}
                <span className={`material-symbols-outlined login-submit-icon ${authLoading ? 'spinning' : ''}`}>
                  {authLoading ? 'sync' : 'fingerprint'}
                </span>
              </span>
            </button>
          </form>

          {/* Footer del Form */}
          <div className="login-footer">
            <div className="login-status-dot"></div>
            <span className="login-status-text">SECURE ACCESS GATEWAY</span>
          </div>
        </div>
      </main>
    </div>
  );
}
