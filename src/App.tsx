import { useEffect, useState } from 'react';
import type { PortfolioRoute } from './data/portfolioData';
import { ROUTE_METADATA } from './data/editorialMeta';
import { MultiPageShell } from './components/multipage/MultiPageShell';
import { recordRouteView } from './services/telemetry';

const VALID_ROUTES: PortfolioRoute[] = [
  '/',
  '/worlds',
  '/worlds/sfu-msa-platform',
  '/worlds/track2give',
  '/worlds/qubiq',
  '/worlds/cyber-seb-shop',
  '/worlds/eventforge',
  '/technologies',
  '/career',
  '/command-center',
  '/resume',
  '/contact',
];

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

interface RouteResolution {
  route: PortfolioRoute;
  notFound: boolean;
}

function readCurrentRoute(): RouteResolution {
  // Legacy hash URLs → clean paths (preserve deep links from Phase 5 and earlier).
  const hashRoute = window.location.hash.replace(/^#/, '');
  if (hashRoute && VALID_ROUTES.includes(hashRoute as PortfolioRoute)) {
    const clean = hashRoute as PortfolioRoute;
    const target = clean === '/' ? '/' : clean;
    if (normalizePath(window.location.pathname) !== target || window.location.hash) {
      window.history.replaceState(null, '', target);
    }
    return { route: clean, notFound: false };
  }

  const pathRoute = normalizePath(window.location.pathname);
  if (VALID_ROUTES.includes(pathRoute as PortfolioRoute)) {
    return { route: pathRoute as PortfolioRoute, notFound: false };
  }
  return { route: '/', notFound: true };
}

function updateMetaTag(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function App() {
  const [routeState, setRouteState] = useState<RouteResolution>(() => readCurrentRoute());
  const { route, notFound } = routeState;
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    // GitHub Pages 404.html handoff → restore intended clean path.
    const spaRedirect = sessionStorage.getItem('aether.spa.redirect');
    if (spaRedirect) {
      sessionStorage.removeItem('aether.spa.redirect');
      const url = new URL(spaRedirect, window.location.origin);
      const path = normalizePath(url.pathname);
      window.history.replaceState(null, '', path + url.search);
    }

    const initial = readCurrentRoute();
    setRouteState(initial);

    const syncRoute = () => setRouteState(readCurrentRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    const meta = notFound
      ? {
          title: 'Page Not Found — AETHER',
          description: 'The requested page does not match an active route on AETHER.',
        }
      : (ROUTE_METADATA[route] ?? ROUTE_METADATA['/']);
    const configuredOrigin = (import.meta.env.VITE_SITE_URL as string | undefined)
      ?.trim()
      .replace(/\/+$/, '');
    const siteOrigin = configuredOrigin && /^https?:\/\//i.test(configuredOrigin)
      ? configuredOrigin
      : window.location.origin;
    const path = route === '/' ? '/' : route;
    const absoluteUrl = `${siteOrigin}${path}`;
    const ogImage = `${siteOrigin}/og-image.jpg`;

    recordRouteView(notFound ? window.location.pathname : path);

    document.title = meta.title;
    updateMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    updateMetaTag('meta[name="robots"]', 'name', 'robots', notFound ? 'noindex, nofollow' : 'index, follow');
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', absoluteUrl);
    updateMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    updateMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      meta.description
    );
    updateMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = absoluteUrl;
  }, [route, notFound]);

  const navigate = (nextRoute: PortfolioRoute) => {
    setRouteState({ route: nextRoute, notFound: false });
    const targetPath = nextRoute === '/' ? '/' : nextRoute;
    const currentPath = normalizePath(window.location.pathname);
    if (currentPath !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MultiPageShell
      route={route}
      notFound={notFound}
      onNavigate={navigate}
      reducedMotion={reducedMotion}
    />
  );
}
