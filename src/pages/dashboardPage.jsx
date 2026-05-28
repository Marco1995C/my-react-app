import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIdea } from '../context/ideacontext';
import '../styles/DashboardPage.css';
import mockData from '../../example.js';

// Import refactored components
import DashboardHeader from '../components/DashboardHeader';
import IdeaSummary from '../components/IdeaSummary';
import SuccessScore from '../components/SuccessScore';
import DifficultyAnalysis from '../components/DifficultyAnalysis';
import UserPersonas from '../components/UserPersonas';
import CompetitorsTable from '../components/CompetitorsTable';
import FinalVerdict from '../components/FinalVerdict';
import BottomNav from '../components/BottomNav';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { idea } = useIdea();
  const [dashboardData, setDashboardData] = useState(mockData);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    if (!idea || idea.trim() === '') {
      navigate('/');
    }
  }, [idea, navigate]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      navigate('/');
    }
  };

  // Se non c'è l'idea, evita di renderizzare la dashboard durante il re-direct
  if (!idea || idea.trim() === '') {
    return null;
  }

  const handleDownloadPdf = () => {
    console.log("Downloading PDF report...");
  };

  const handleStartDevelopment = () => {
    console.log("Starting development...");
  };

  return (
    <div className="dashboard-page-wrapper">
      {/* TopAppBar */}
      <DashboardHeader title="NOME PROGETTO" />

      <main className="dashboard-main">
        {/* Indietro Action */}
        <div style={{ marginBottom: '32px' }}>
          <button className="dashboard-back-btn" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined dashboard-icon-outlined" style={{ fontSize: '14px' }} data-icon="arrow_back">arrow_back</span>
            <span className="dashboard-back-text">TORNA ALLA HOME</span>
          </button>
        </div>

        {/* Sintesi dell'idea */}
        <IdeaSummary ideadescription={dashboardData.ideadescription} />

        {/* High-Tech Grid */}
        <div className="dashboard-grid">
          {/* Success Score Speedometer */}
          <SuccessScore successscore={dashboardData.successscore} />

          {/* Analisi Difficoltà */}
          <DifficultyAnalysis difficultyanalysis={dashboardData.difficultyanalysis} />
        </div>

        {/* User Personas */}
        <UserPersonas personas={dashboardData.personas} />

        {/* Competitors Table */}
        <CompetitorsTable competitors={dashboardData.competitors} />

        {/* Final Verdict */}
        <FinalVerdict 
          verdict={dashboardData.verdict} 
          onDownloadPdf={handleDownloadPdf}
          onStartDevelopment={handleStartDevelopment}
        />
      </main>

      {/* Bottom Nav */}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}
