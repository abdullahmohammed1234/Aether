import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowUpRight, Menu, X } from 'lucide-react';
import { CASE_STUDIES, PROFILE, type PortfolioRoute } from '../../data/portfolioData';
import { HomePage } from './pages/HomePage';
import { AvailabilityBadge } from '../AvailabilityBadge';
import { CommandPalette, CommandPaletteTrigger } from '../shared/CommandPalette';

const WorldsPage = lazy(() =>
  import('./pages/WorldsPage').then((mod) => ({ default: mod.WorldsPage }))
);
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((mod) => ({ default: mod.CaseStudyPage }))
);
const TechnologiesPage = lazy(() =>
  import('./pages/TechnologiesPage').then((mod) => ({ default: mod.TechnologiesPage }))
);
const CareerPage = lazy(() =>
  import('./pages/CareerPage').then((mod) => ({ default: mod.CareerPage }))
);
const CommandCenterPage = lazy(() =>
  import('./pages/CommandCenterPage').then((mod) => ({ default: mod.CommandCenterPage }))
);
const ResumeCenterPage = lazy(() =>
  import('./pages/ResumeCenterPage').then((mod) => ({ default: mod.ResumeCenterPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((mod) => ({ default: mod.ContactPage }))
);

function RouteFallback() {
  return (
    <div
      className="min-h-screen border-b border-[#1B2230] bg-[#080A0F] px-5 py-14 font-jetbrains text-[11px] tracking-[0.08em] text-[#8F9AB0] sm:px-6 lg:px-12"
      aria-live="polite"
    >
      Loading…
    </div>
  );
}

/** Prefetch lazy route chunks on intent (hover/focus) so navigation feels immediate. */
function prefetchRouteChunk(route: PortfolioRoute) {
  if (route === '/worlds') void import('./pages/WorldsPage');
  else if (route === '/technologies') void import('./pages/TechnologiesPage');
  else if (route === '/career') void import('./pages/CareerPage');
  else if (route === '/command-center') void import('./pages/CommandCenterPage');
  else if (route === '/resume') void import('./pages/ResumeCenterPage');
  else if (route === '/contact') void import('./pages/ContactPage');
  else if (route.startsWith('/worlds/')) void import('./pages/CaseStudyPage');
}

function withRouteSuspense(node: ReactNode) {
  return <Suspense fallback={<RouteFallback />}>{node}</Suspense>;
}

function NotFoundView({ onNavigate }: { onNavigate: (route: PortfolioRoute) => void }) {
  return (
    <section className="min-h-[75vh] border-b border-[#1B2230] bg-[#080A0F] px-5 py-20 sm:px-6 md:py-28 lg:px-12">
      <div className="mx-auto max-w-[1380px]">
        <p className="font-jetbrains text-xs text-[#E26D63]">404 · Route Not Found</p>
        <h1 className="mt-4 font-antonio text-5xl font-bold leading-[0.92] tracking-tight text-[#F0F2F5] sm:text-6xl lg:text-7xl">
          SURFACE{' '}
          <span className="font-bodoni font-normal italic text-[#DCE4F2]">unavailable</span>
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-[1.8] text-[#B7C0D0]">
          The requested path does not match an active AETHER portfolio route. Return to the
          Observatory or explore the verified engineering case studies under Worlds.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 bg-[#F0F2F5] px-6 py-3 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/worlds')}
            className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#11151D] px-6 py-3 text-xs font-medium text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
          >
            Explore Worlds
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

interface MultiPageShellProps {
  route: PortfolioRoute;
  notFound?: boolean;
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

const PRIMARY_LINKS: { route: PortfolioRoute; label: string }[] = [
  { route: '/worlds', label: 'Worlds' },
  { route: '/technologies', label: 'Technologies' },
  { route: '/career', label: 'Career' },
  { route: '/command-center', label: 'Command Center' },
  { route: '/resume', label: 'Resume' },
];

export function MultiPageShell({
  route,
  notFound = false,
  onNavigate,
  reducedMotion = false,
}: MultiPageShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
      const isMod = e.metaKey || e.ctrlKey;
      if (isMod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenuOpen(false);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!paletteOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [paletteOpen]);

  const navigateAndClose = (next: PortfolioRoute) => {
    setMenuOpen(false);
    setPaletteOpen(false);
    onNavigate(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const isWorldsActive = !notFound && (route === '/worlds' || route.startsWith('/worlds/'));

  const renderRouteContent = () => {
    if (notFound) {
      return <NotFoundView onNavigate={navigateAndClose} />;
    }

    const matchedCaseStudy = CASE_STUDIES.find((cs) => cs.slug === route);
    if (matchedCaseStudy) {
      return withRouteSuspense(
        <CaseStudyPage
          study={matchedCaseStudy}
          onNavigate={navigateAndClose}
          reducedMotion={reducedMotion}
        />
      );
    }

    switch (route) {
      case '/worlds':
        return withRouteSuspense(
          <WorldsPage onNavigate={navigateAndClose} reducedMotion={reducedMotion} />
        );
      case '/technologies':
        return withRouteSuspense(
          <TechnologiesPage onNavigate={navigateAndClose} reducedMotion={reducedMotion} />
        );
      case '/career':
        return withRouteSuspense(
          <CareerPage onNavigate={navigateAndClose} reducedMotion={reducedMotion} />
        );
      case '/command-center':
        return withRouteSuspense(
          <CommandCenterPage onNavigate={navigateAndClose} reducedMotion={reducedMotion} />
        );
      case '/resume':
        return withRouteSuspense(
          <ResumeCenterPage onNavigate={navigateAndClose} reducedMotion={reducedMotion} />
        );
      case '/contact':
        return withRouteSuspense(<ContactPage onNavigate={navigateAndClose} />);
      case '/':
      default:
        return <HomePage onNavigate={navigateAndClose} reducedMotion={reducedMotion} />;
    }
  };

  const handleSkipToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.focus({ preventScroll: true });
      mainEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#080A0F] font-manrope text-[#F0F2F5] selection:bg-[#648BFF]/30 selection:text-[#F0F2F5]">
      <a
        href="#main-content"
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-[#75D8E9] focus:bg-[#080A0F] focus:px-4 focus:py-2.5 focus:font-jetbrains focus:text-xs focus:text-[#F0F2F5]"
      >
        Skip to main content
      </a>

      {/* GLOBAL NAVIGATION — Clean 3-Zone Monolith × Aether Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1B2230] bg-[#080A0F]/95">
        <div className="mx-auto flex max-w-[1420px] items-center justify-between gap-3 px-5 py-3.5 sm:px-6 md:py-4 lg:gap-6 lg:px-12">
          {/* Zone 1: AETHER Wordmark */}
          <button
            type="button"
            onClick={() => navigateAndClose('/')}
            aria-current={route === '/' ? 'page' : undefined}
            className="font-antonio text-2xl font-bold tracking-[0.14em] text-[#F0F2F5] whitespace-nowrap shrink-0"
          >
            {PROFILE.brand}
          </button>

          {/* Zone 2: Primary Destinations */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 text-xs tracking-[0.03em] text-[#B7C0D0] md:flex lg:gap-8 lg:text-[13px]"
          >
            {PRIMARY_LINKS.map((item) => {
              const active =
                item.route === '/worlds' ? isWorldsActive : route === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigateAndClose(item.route)}
                  onMouseEnter={() => prefetchRouteChunk(item.route)}
                  onFocus={() => prefetchRouteChunk(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`border-b pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0 ${active
                    ? 'border-[#648BFF] text-[#F0F2F5]'
                    : 'border-transparent hover:border-[#B7C0D0]/50 hover:text-[#F0F2F5]'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Command + Contact + Mobile Index */}
          <div className="flex items-center gap-2.5 shrink-0 lg:gap-3">
            <CommandPaletteTrigger
              onClick={() => {
                setMenuOpen(false);
                setPaletteOpen(true);
              }}
            />
            <button
              type="button"
              onClick={() => navigateAndClose('/contact')}
              aria-current={route === '/contact' ? 'page' : undefined}
              className={`hidden border px-3.5 py-2 text-xs font-medium tracking-[0.08em] transition-colors duration-200 md:inline-flex lg:px-5 whitespace-nowrap shrink-0 ${route === '/contact'
                ? 'border-[#648BFF] bg-[#648BFF] text-[#080A0F]'
                : 'border-[#B7C0D0]/28 text-[#F0F2F5] hover:border-[#F0F2F5] hover:bg-[#F0F2F5] hover:text-[#080A0F]'
                }`}
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              className="inline-flex h-10 items-center justify-center gap-2 border border-[#1B2230] bg-[#11151D] px-3.5 text-xs font-medium text-[#F0F2F5] transition-colors hover:border-[#648BFF] md:hidden"
            >
              {menuOpen ? (
                <>
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                  <span className="sr-only"> navigation menu</span>
                </>
              ) : (
                <>
                  <Menu className="h-4 w-4" aria-hidden="true" />
                  <span>Index</span>
                  <span className="sr-only"> — open navigation menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Overlay Curtain */}
        {menuOpen && (
          <div
            className={`border-t border-[#1B2230] bg-[#080A0F] px-5 pt-5 pb-8 md:hidden ${reducedMotion ? '' : 'animate-[aether-menu-in_120ms_cubic-bezier(0.16,1,0.3,1)]'
              }`}
          >
            <p className="font-jetbrains text-[11px] text-[#75D8E9]">
              {PROFILE.name} · Portfolio Index
            </p>
            <nav
              aria-label="Mobile navigation"
              className="mt-4 flex flex-col divide-y divide-[#1B2230]"
            >
              {[
                { route: '/' as PortfolioRoute, idx: '00', label: 'Home' },
                { route: '/worlds' as PortfolioRoute, idx: '01', label: 'Worlds' },
                { route: '/technologies' as PortfolioRoute, idx: '02', label: 'Technologies' },
                { route: '/career' as PortfolioRoute, idx: '03', label: 'Career' },
                { route: '/command-center' as PortfolioRoute, idx: '04', label: 'Command Center' },
                { route: '/resume' as PortfolioRoute, idx: '05', label: 'Resume Center' },
                { route: '/contact' as PortfolioRoute, idx: '06', label: 'Contact' },
              ].map((item) => {
                const active =
                  item.route === '/worlds' ? isWorldsActive : route === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => navigateAndClose(item.route)}
                    onMouseEnter={() => prefetchRouteChunk(item.route)}
                    onFocus={() => prefetchRouteChunk(item.route)}
                    className="flex items-baseline justify-between py-3.5 text-left"
                  >
                    <span
                      className={`font-antonio text-3xl font-bold tracking-wide ${active ? 'text-[#75D8E9]' : 'text-[#F0F2F5]'
                        }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-jetbrains text-xs text-[#648BFF]">{item.idx}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-5 border-t border-[#1B2230] pt-4">
              <p className="font-jetbrains text-[10px] text-[#B7C0D0]/70">Featured Case Studies</p>
              <div className="mt-2.5 flex flex-col gap-2">
                {CASE_STUDIES.map((cs) => (
                  <button
                    key={cs.slug}
                    type="button"
                    onClick={() => navigateAndClose(cs.slug)}
                    className="text-left text-xs text-[#B7C0D0] transition-colors hover:text-[#F0F2F5]"
                  >
                    {cs.index}. {cs.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-[#1B2230] pt-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setPaletteOpen(true);
                }}
                className="inline-flex w-full items-center justify-between border border-[#1B2230] bg-[#11151D] px-4 py-3 font-jetbrains text-xs text-[#F0F2F5]"
              >
                Open Command Palette
                <span className="text-[#75D8E9]">Ctrl K</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onNavigate={navigateAndClose}
        reducedMotion={reducedMotion}
      />

      {/* ROUTE STAGE */}
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <div
          key={notFound ? 'not-found' : route}
          className={
            reducedMotion ? '' : 'animate-[aether-route-in_140ms_cubic-bezier(0.16,1,0.3,1)]'
          }
        >
          {renderRouteContent()}
        </div>
      </main>

      {/* PRODUCTION ARCHITECTURAL FOOTER */}
      <footer className="border-t border-[#1B2230] bg-[#06080C] px-5 py-10 sm:px-6 lg:px-12">
        <div className="mx-auto flex max-w-[1420px] flex-wrap items-center justify-between gap-6 font-jetbrains text-xs text-[#B7C0D0]/70">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-antonio text-base font-bold tracking-[0.14em] text-[#F0F2F5]">
              {PROFILE.brand}
            </span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
            <AvailabilityBadge variant="footer" className="ml-0 sm:ml-2" />
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="border border-[#1B2230] px-2.5 py-1 text-[11px] text-[#B7C0D0] transition-colors hover:border-[#648BFF] hover:text-[#F0F2F5]"
            >
              Command ⌘K
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {(
              [
                { route: '/' as PortfolioRoute, label: 'Home' },
                { route: '/worlds' as PortfolioRoute, label: 'Worlds' },
                { route: '/technologies' as PortfolioRoute, label: 'Technologies' },
                { route: '/career' as PortfolioRoute, label: 'Career' },
                { route: '/command-center' as PortfolioRoute, label: 'Command Center' },
                { route: '/resume' as PortfolioRoute, label: 'Resume' },
                { route: '/contact' as PortfolioRoute, label: 'Contact' },
              ] as const
            ).map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navigateAndClose(item.route)}
                onMouseEnter={() => prefetchRouteChunk(item.route)}
                onFocus={() => prefetchRouteChunk(item.route)}
                className={`transition-colors hover:text-[#F0F2F5] ${route === item.route ? 'text-[#75D8E9]' : ''
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
