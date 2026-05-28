import React from 'react';

export default function CompetitorsTable({ competitors }) {
  return (
    <section className="dashboard-glass-card dashboard-competitors-section">
      <div className="dashboard-competitors-header">
        <h3 className="dashboard-competitors-title">Analisi Competitors Top {competitors.length}</h3>
      </div>
      <div className="dashboard-table-wrapper">
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Core Business</th>
              <th>Punto Debole</th>
            </tr>
          </thead>
          <tbody>
            {competitors.map((competitor, idx) => (
              <tr key={idx}>
                <td className="dashboard-td-name">{competitor.name}</td>
                <td className="dashboard-td-business">{competitor.corebusiness}</td>
                <td className="dashboard-td-weakness">{competitor.puntodebole}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
