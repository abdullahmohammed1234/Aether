import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initTelemetry } from './services/telemetry';

// Activate preloaded non-render-blocking Google Fonts stylesheet without inline HTML onload handlers (strict-CSP compatible).
const fontsLink = typeof document !== 'undefined'
  ? document.getElementById('aether-fonts-css') as HTMLLinkElement | null
  : null;
if (fontsLink) {
  if (fontsLink.sheet) {
    fontsLink.media = 'all';
  } else {
    fontsLink.addEventListener('load', () => {
      fontsLink.media = 'all';
    }, { once: true });
    // Safety fallback if load fired prior to listener attachment
    window.setTimeout(() => {
      if (fontsLink.media === 'print') fontsLink.media = 'all';
    }, 150);
  }
}

// Warm lazy case-study chunk and lead plate in parallel with initial hydration on direct deep links.
const pathname = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : '';
initTelemetry(pathname || '/');
if (pathname.startsWith('/worlds/')) {
  void import('./components/multipage/pages/CaseStudyPage');
  const leadPlateMap: Record<string, {sm: string; full: string}> = {
    '/worlds/track2give': {
      sm: '/src/assets/images/plate_track2give_conceptual-720.webp',
      full: '/src/assets/images/plate_track2give_conceptual.webp',
    },
    '/worlds/cyber-seb-shop': {
      sm: '/src/assets/images/plate_cyberseb_conceptual-720.webp',
      full: '/src/assets/images/plate_cyberseb_conceptual.webp',
    },
    '/worlds/eventforge': {
      sm: '/src/assets/images/plate_eventforge_conceptual-720.webp',
      full: '/src/assets/images/plate_eventforge_conceptual.webp',
    },
  };
  const plate = leadPlateMap[pathname];
  if (plate) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.type = 'image/webp';
    link.setAttribute('imagesrcset', `${plate.sm} 720w, ${plate.full} 1400w`);
    link.setAttribute('imagesizes', '(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 92vw, 1360px');
    link.setAttribute('fetchpriority', 'high');
    document.head.appendChild(link);
  }
}

createRoot(document.getElementById('root')!).render(<App />);
