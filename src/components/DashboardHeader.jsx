import React from 'react';

export default function DashboardHeader({ title }) {
  return (
    <header className="dashboard-header">
      <div className="dashboard-header-left">
        <span className="material-symbols-outlined dashboard-icon-outlined" style={{ color: '#dbfcff' }} data-icon="analytics">analytics</span>
        <h1 className="dashboard-header-title">{title}</h1>
      </div>
      <button className="dashboard-header-btn">
        <span className="material-symbols-outlined dashboard-icon-outlined" data-icon="account_circle">account_circle</span>
      </button>
    </header>
  );
}
