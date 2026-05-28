import React from 'react';

export default function FinalVerdict({ verdict, onDownloadPdf, onStartDevelopment }) {
  const resultColor = verdict.color === 'cyan' ? '#00f0ff' : verdict.color;

  return (
    <section className="dashboard-verdict-section">
      <div className="dashboard-verdict-card">
        <div className="dashboard-verdict-left">
          <h3 className="dashboard-verdict-label">ANALISI CONCLUSIVA</h3>
          <div className="dashboard-verdict-content">
            <span className="dashboard-verdict-text">VERDETTO:</span>
            <span className="dashboard-verdict-result" style={{ color: resultColor }}>
              {verdict.Text}
            </span>
          </div>
        </div>
        <div className="dashboard-verdict-actions">
          <button className="dashboard-btn-secondary" onClick={onDownloadPdf}>
            SCARICA REPORT PDF
          </button>
          <button className="dashboard-btn-primary" onClick={onStartDevelopment}>
            INIZIA SVILUPPO
          </button>
        </div>
      </div>
    </section>
  );
}
