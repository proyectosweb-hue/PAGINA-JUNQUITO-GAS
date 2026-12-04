import './index.css';
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { inject } from '@vercel/analytics';

// Estadísticas de visitas de Vercel (sin cookies)
inject();

const container = document.getElementById('root')!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// Si la página ya viene armada desde la compilación, se "activa"; si no, se arma aquí.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
