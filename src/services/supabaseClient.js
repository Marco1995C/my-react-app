import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

/**
 * Client ufficiale di Supabase per interagire con il database in tempo reale e con l'autenticazione.
 * Legge i parametri configurati nel file .env (con prefisso VITE_ per l'utilizzo lato client).
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
