import React, { useEffect } from 'react';
import { hydrateRoot } from 'react-dom/client';
import Page from './pages/grand-natijalari.jsx';
import './styles/uslub.css';
import './styles/refinements.css';
import './styles/upgrade.css';

function App() {
  useEffect(() => {
    async function initializeInteractions() {
      await import('./behaviors/skript.js');
      await import('./behaviors/translations.js');
      await import('./behaviors/languages.js');
      await import('./behaviors/motion.js');
    }
    initializeInteractions();
  }, []);
  return <Page />;
}

hydrateRoot(document.getElementById('root'), <App />);
