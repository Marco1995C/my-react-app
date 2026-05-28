import React from 'react';

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav className="dashboard-nav">
      <button 
        className={`dashboard-nav-item ${activeTab === 'home' ? 'active' : 'inactive'}`} 
        onClick={() => onTabChange('home')}
      >
        <span className="material-symbols-outlined dashboard-icon-outlined" data-icon="home">home</span>
        <span className="dashboard-nav-label">Home</span>
      </button>
      <button 
        className={`dashboard-nav-item ${activeTab === 'dashboard' ? 'active' : 'inactive'}`} 
        onClick={() => onTabChange('dashboard')}
      >
        <span className="material-symbols-outlined dashboard-icon-filled" data-icon="query_stats">query_stats</span>
        <span className="dashboard-nav-label">Dashboard</span>
      </button>
      <button 
        className={`dashboard-nav-item ${activeTab === 'profile' ? 'active' : 'inactive'}`} 
        onClick={() => onTabChange('profile')}
      >
        <span className="material-symbols-outlined dashboard-icon-outlined" data-icon="person">person</span>
        <span className="dashboard-nav-label">Profilo</span>
      </button>
    </nav>
  );
}
