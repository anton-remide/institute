import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'maplibre-gl/dist/maplibre-gl.css';
import '@remide/ui/styles/components.css';
import App from './App';
import './styles/institute.css';
// To test token binding: uncomment the next line, then visually inspect all pages.
// Every element should change (green accent, blue bg, monospace fonts, wider spacing).
// import './styles/token-test-override.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
