import ReactDOM from 'react-dom/client';

import React from 'react';

import App from '@/app/app.tsx';
import '@/app/styles/globals.css';

import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
