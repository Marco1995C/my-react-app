import React, { createContext, useContext, useState } from 'react';

// Creazione del Context
const IdeaContext = createContext();

// Provider del Context
export function IdeaProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [idea, setIdea] = useState('');

  return (
    <IdeaContext.Provider value={{ 
      isLoading, 
      setIsLoading, 
      isloading: isLoading, 
      setIsloading: setIsLoading, 
      idea, 
      setIdea 
    }}>
      {children}
    </IdeaContext.Provider>
  );
}

// Hook personalizzato per utilizzare il Context
export function useIdea() {
  const context = useContext(IdeaContext);
  if (context === undefined) {
    throw new Error('useIdea deve essere utilizzato all\'interno di un IdeaProvider');
  }
  return context;
}
