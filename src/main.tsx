import './index.css';

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

import { App } from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Élément #root introuvable dans index.html');

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// En production, les pages arrivent déjà écrites : React les reprend telles quelles.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
