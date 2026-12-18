import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/big-shoulders-display';
import '@fontsource-variable/atkinson-hyperlegible-next';
import './styles/app.css';
import './styles/print.css';
import { App } from './App';

import { escucharInstalacion } from './lib/instalar';
import { protegerAlmacenamiento } from './lib/store';

escucharInstalacion();
protegerAlmacenamiento();
if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
