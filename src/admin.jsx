import React, { useEffect } from 'react';
import { hydrateRoot } from 'react-dom/client';
import Page from './pages/admin.jsx';
import './styles/uslub.css';
import './styles/refinements.css';
import './styles/upgrade.css';

function App() {
  useEffect(() => {
    async function initializeInteractions() {
      await import('./behaviors/admin.js');
    }
    initializeInteractions();
  }, []);
  return <Page />;
}

hydrateRoot(document.getElementById('root'), <App />);
