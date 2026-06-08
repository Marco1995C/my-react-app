import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

/**
 * Componente per proteggere le rotte sensibili del frontend.
 * Controlla se l'utente è autenticato. Se lo stato di caricamento iniziale
 * è ancora in corso, mostra un caricamento ad alto impatto grafico.
 * Se l'utente non è loggato, forza il re-direct alla rotta /login.
 */
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader message="VERIFICA SISTEMA IN CORSO" />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
