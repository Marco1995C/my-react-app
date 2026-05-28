import React from 'react';

export default function DifficultyAnalysis({ difficultyanalysis }) {
  return (
    <div className="dashboard-glass-card dashboard-analisi-col dashboard-analisi-card">
      {difficultyanalysis.map((item, idx) => {
        const icons = ['shield', 'waves', 'warning', 'info'];
        const iconName = icons[idx % icons.length];
        return (
          <div key={idx}>
            <div className="dashboard-analisi-item-header">
              <span className="material-symbols-outlined dashboard-icon-outlined dashboard-analisi-icon" data-icon={iconName}>{iconName}</span>
              <h4 className="dashboard-analisi-item-title">{item.title}</h4>
            </div>
            <p className="dashboard-analisi-item-desc">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
