import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const path = window.location.pathname;
const Page = lazy(() => path.endsWith('/project.html')
  ? import('./ProjectDetail.jsx')
  : import('./App.jsx'));

createRoot(document.getElementById('root')).render(
  <Suspense fallback={null}>
    <Page />
  </Suspense>,
);
