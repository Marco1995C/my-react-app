import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/Logout.css';

/**
 * Componente Logout riutilizzabile.
 * Interagisce con AuthContext per effettuare la disconnessione della sessione di Supabase.
 * Fornisce un pulsante stilizzato in linea con il design system Cyber-Minimalist.
 */
export default function Logout() {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      console.log("Sessione disconnessa con successo.");
    } catch (err) {
      console.error("Errore durante il logout da Supabase:", err);
    }
  };

  return (
    <button className="logout-btn" onClick={handleLogout} title="Disconnetti Sessione">
      <span className="material-symbols-outlined logout-icon">logout</span>
      <span className="logout-text">LOGOUT</span>
    </button>
  );
}
