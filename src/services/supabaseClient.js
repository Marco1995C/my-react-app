import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const isConfigured = supabaseUrl && supabaseUrl.startsWith('http');

/**
 * Client ufficiale di Supabase per interagire con il database in tempo reale e con l'autenticazione.
 * Legge i parametri configurati nel file .env (con prefisso VITE_ per l'utilizzo lato client).
 * Include un fallback mock per evitare crash all'avvio nel caso in cui le chiavi non siano ancora configurate.
 */
export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : {
      auth: {
        getSession: async () => ({ data: { session: null } }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
        signInWithPassword: async () => { throw new Error("Supabase non configurato. Inserisci URL e chiave anonima nel file .env."); },
        signOut: async () => {},
        signUp: async () => { throw new Error("Supabase non configurato. Inserisci URL e chiave anonima nel file .env."); },
      }
    };
