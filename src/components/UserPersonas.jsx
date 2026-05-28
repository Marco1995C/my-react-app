import React from 'react';

export default function UserPersonas({ personas }) {
  return (
    <section style={{ marginBottom: '32px' }}>
      <h3 className="dashboard-section-title">User Personas</h3>
      <div className="dashboard-personas-grid">
        {personas.map((persona, idx) => {
          const icons = ['person', 'person_4', 'person_3', 'person_2'];
          const iconName = icons[idx % icons.length];
          return (
            <div className="dashboard-glass-card dashboard-persona-card" key={idx}>
              <div className="dashboard-persona-icon-wrapper">
                <span className="material-symbols-outlined dashboard-icon-outlined dashboard-persona-icon" data-icon={iconName}>{iconName}</span>
              </div>
              <h4 className="dashboard-persona-name">{persona.name}</h4>
              <p className="dashboard-persona-role">{persona.role}</p>
              <p className="dashboard-persona-desc">{persona.quote}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
