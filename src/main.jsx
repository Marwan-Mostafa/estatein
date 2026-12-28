import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import './i18n/index.js';
import { reloadForNewVersion } from './lib/newVersion.js';
import { router } from './router.jsx';
import './styles/index.css';

reloadForNewVersion(router);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
