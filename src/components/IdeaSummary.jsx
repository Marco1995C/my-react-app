import React from 'react';

export default function IdeaSummary({ ideadescription }) {
  return (
    <section className="dashboard-glass-card dashboard-sintesi-card">
      <div className="dashboard-sintesi-icon-bg">
        <span className="material-symbols-outlined dashboard-icon-outlined" data-icon="lightbulb">lightbulb</span>
      </div>
      <h2 className="dashboard-sintesi-title">Sintesi Idea</h2>
      <p className="dashboard-sintesi-text">
        {ideadescription}
      </p>
    </section>
  );
}
