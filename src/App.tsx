import React from 'react';
import AppRouter from './routes/router';
import { LanguageProvider } from './context/LanguageContext';
import './App.css'; // Tus estilos globales si tienes resets

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppRouter />
    </LanguageProvider>
  );
};

export default App;