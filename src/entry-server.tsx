import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { App } from './App';
export { PAGES } from './seo';
export { stations } from './components/StationsSection';

// Genera el HTML de una página para que quede escrito en el archivo (Google, analizadores, WhatsApp)
export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}
