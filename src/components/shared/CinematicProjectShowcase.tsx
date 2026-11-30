import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CINEMATIC_SHOWCASE_PROJECTS,
  type CinematicShowcaseProject,
} from '../../data/cinematicShowcase';
import type { PortfolioRoute } from '../../data/portfolioData';
import { CyberSebShowcaseVisualization } from './CyberSebShowcaseVisualization';
import { EditorialImage } from './EditorialImage';
import { EventForgeShowcaseVisualization } from './EventForgeShowcaseVisualization';
import { MsaEcosystemVisualization } from './MsaEcosystemVisualization';
import { QubiqShowcaseVisualization } from './QubiqShowcaseVisualization';
import { Track2GiveShowcaseVisualization } from './Track2GiveShowcaseVisualization';

const TRANSITION_MS = 280;
const WHEEL_LOCK_MS = 280;
const MOBILE_SHORT_LABELS: Record<string, string> = {
  'sfu-msa': 'SFU MSA',
  track2give: 'Track2Give',
  qubiq: 'Qubiq',
  'cyber-seb': 'Cyber-Seb',
  eventforge: 'EventForge',
};

function readableAccent(accent: string) {
  return accent.toUpperCase() === '#C2453C' ? '#E26D63' : accent;
}

interface CinematicProjectShowcaseProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
  className?: string;
}

export function CinematicProjectShowcase({
  onNavigate,
  reducedMotion = false,
  className = '',
}: CinematicProjectShowcaseProps) {
  const projects = CINEMATIC_SHOWCASE_PROJECTS;
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [stageWidth, setStageWidth] = useState(0);
  const [mobileStageHeight, setMobileStageHeight] = useState<number | null>(null);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prevStageWidthRef = useRef(0);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    lastX: number;
    moved: boolean;
  } | null>(null);
  const wheelLockRef = useRef(false);
  const wheelTimerRef = useRef<number | null>(null);
  const labelId = useId();
  const slideBaseId = useId().replace(/:/g, '');
  const total = projects.length;
  const active = projects[activeIndex] ?? projects[0];

  const clearWheelTimer = useCallback(() => {
    if (wheelTimerRef.current != null) {
      window.clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = null;
    }
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const next = ((index % total) + total) % total;
      setActiveIndex(next);
      setDragOffset(0);
    },
    [total]
  );

  const goNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % total);
    setDragOffset(0);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((current) => (current - 1 + total) % total);
    setDragOffset(0);
  }, [total]);

  useEffect(() => {
    return () => clearWheelTimer();
  }, [clearWheelTimer]);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const updateWidth = () => {
      const next = node.clientWidth;
      if (next <= 0) return;
      if (prevStageWidthRef.current !== next) {
        // Skip transition while slide widths recalculate to avoid transform desync.
        setTransitionEnabled(false);
        prevStageWidthRef.current = next;
        setStageWidth(next);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setTransitionEnabled(true));
        });
        return;
      }
      setStageWidth(next);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stageNode = stageRef.current;
    if (!stageNode || stageWidth <= 0 || stageWidth >= 1024) {
      setMobileStageHeight(null);
      return;
    }

    const slideEl = stageNode.querySelector<HTMLElement>(
      `[data-project-id="${active.id}"]`
    );
    if (!slideEl) return;

    const syncHeight = () => {
      const measured = Math.ceil(slideEl.getBoundingClientRect().height);
      if (measured > 0) setMobileStageHeight(measured);
    };

    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(slideEl);
    return () => observer.disconnect();
  }, [active.id, stageWidth]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, [contenteditable="true"]')) return;
      if (
        !trackRef.current?.contains(document.activeElement) &&
        document.activeElement !== trackRef.current
      ) {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'Home') {
        event.preventDefault();
        goTo(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goTo(total - 1);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, goTo, total]);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const lockWheel = () => {
      wheelLockRef.current = true;
      clearWheelTimer();
      wheelTimerRef.current = window.setTimeout(() => {
        wheelLockRef.current = false;
        wheelTimerRef.current = null;
      }, WHEEL_LOCK_MS);
    };

    const onWheelNative = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 8 && Math.abs(event.deltaX) < 8) return;
      event.preventDefault();
      if (wheelLockRef.current) return;
      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (delta > 18) {
        lockWheel();
        goNext();
      } else if (delta < -18) {
        lockWheel();
        goPrev();
      }
    };

    node.addEventListener('wheel', onWheelNative, { passive: false });
    return () => {
      node.removeEventListener('wheel', onWheelNative);
      clearWheelTimer();
    };
  }, [clearWheelTimer, goNext, goPrev]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, a, input, textarea, select, [role="button"], [role="option"]')) {
      return;
    }
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      moved: false,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const width = stageRef.current?.clientWidth || 1;
    const delta = event.clientX - drag.startX;
    drag.lastX = event.clientX;
    if (Math.abs(delta) > 4) drag.moved = true;
    setDragOffset(Math.max(-0.35, Math.min(0.35, delta / width)));
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const width = stageRef.current?.clientWidth || 1;
    const delta = drag.lastX - drag.startX;
    const moved = drag.moved;
    dragRef.current = null;
    setIsDragging(false);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Pointer may already be released.
    }
    if (!moved) {
      setDragOffset(0);
      return;
    }
    if (delta / width < -0.12) goNext();
    else if (delta / width > 0.12) goPrev();
    else setDragOffset(0);
  };

  const onKeyDownTrack = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(total - 1);
    }
  };

  // Pixel translation keyed to measured stage width (stable across viewports).
  const translatePx = stageWidth * (-activeIndex + dragOffset);
  const allowTransition =
    transitionEnabled && !isDragging && !reducedMotion && stageWidth > 0;
  const activeAccent = readableAccent(active.accent);
  const isCompactViewport = stageWidth > 0 && stageWidth < 1024;

  return (
    <section
      id="live-projects"
      className={`border-b border-[#1B2230] bg-[#080A0F] ${className}`}
      aria-labelledby={labelId}
    >
      <div className="mx-auto max-w-[1420px] px-4 pt-12 pb-5 sm:px-6 sm:pt-16 sm:pb-6 md:pt-24 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1B2230] pb-5 sm:gap-6 sm:pb-7">
          <div className="max-w-2xl">
            <p className="font-jetbrains text-xs text-[#75D8E9]">02. Live Project Showcase</p>
            <h2
              id={labelId}
              className="mt-2 font-antonio text-4xl font-bold leading-[0.96] text-[#F0F2F5] sm:text-5xl"
            >
              CINEMATIC{' '}
              <span className="font-bodoni font-normal italic">engineering</span> WORLDS
            </h2>
            <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-[#B7C0D0] sm:text-sm">
              Horizontally explore verified flagship systems — production campus platforms,
              AI learning environments, security challenge engineering, and award-winning
              product builds.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/worlds')}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#B7C0D0]/28 px-4 py-2.5 text-xs font-medium text-[#F0F2F5] transition-colors hover:border-[#648BFF] hover:text-[#75D8E9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] sm:px-5 whitespace-nowrap"
          >
            View All Projects &amp; Hackathons
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="relative outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#648BFF]"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Cinematic project showcase"
        aria-live="polite"
        onKeyDown={onKeyDownTrack}
      >
        {/* Mobile & Tablet deliberate editorial world switcher (above stage) */}
        <div className="mx-auto max-w-[1420px] px-4 pb-4 sm:px-6 lg:hidden">
          <div className="border border-[#1B2230] bg-[#0B0E15] p-3 sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-jetbrains text-[10px] tabular-nums tracking-[0.08em] text-[#B7C0D0]">
                  <span style={{ color: activeAccent }}>
                    {String(activeIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[#B7C0D0]/60" aria-hidden="true">
                    {' '}
                    /{' '}
                  </span>
                  {String(total).padStart(2, '0')}
                  <span className="ml-2 uppercase text-[#8F9AB0]">{active.kicker}</span>
                </p>
                <p className="mt-0.5 truncate font-antonio text-lg font-bold tracking-tight text-[#F0F2F5]">
                  {active.title}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous project"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#1B2230] bg-[#080A0F] text-[#F0F2F5] transition-colors hover:border-[#648BFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next project"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#1B2230] bg-[#080A0F] text-[#F0F2F5] transition-colors hover:border-[#648BFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="mt-3 flex flex-wrap gap-1.5 border-t border-[#1B2230] pt-3"
              role="tablist"
              aria-label="Showcase projects"
            >
              {projects.map((project, index) => {
                const selected = index === activeIndex;
                const accentLabel = readableAccent(project.accent);
                const shortLabel = MOBILE_SHORT_LABELS[project.id] ?? project.title;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    onClick={() => goTo(index)}
                    aria-label={`Show ${project.title}`}
                    aria-selected={selected}
                    aria-controls={`${slideBaseId}-${project.id}`}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 border px-2.5 py-1.5 font-jetbrains text-[10px] tracking-[0.04em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] ${
                      selected
                        ? 'bg-[#101521] text-[#F0F2F5]'
                        : 'border-[#1B2230] bg-[#080A0F] text-[#B7C0D0] hover:border-[#2A3548] hover:text-[#F0F2F5]'
                    }`}
                    style={selected ? { borderColor: accentLabel } : undefined}
                  >
                    <span
                      style={{ color: selected ? accentLabel : '#8F9AB0' }}
                      aria-hidden="true"
                    >
                      {project.index}
                    </span>
                    <span>{shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          ref={stageRef}
          className="overflow-hidden touch-pan-y"
          style={
            isCompactViewport && mobileStageHeight
              ? {
                  height: mobileStageHeight,
                  transition: reducedMotion
                    ? 'none'
                    : 'height 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }
              : undefined
          }
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div
            className="flex items-start will-change-transform lg:items-stretch"
            style={{
              width: stageWidth > 0 ? stageWidth * total : undefined,
              transform: `translate3d(${translatePx}px, 0, 0)`,
              transition: allowTransition
                ? `transform ${TRANSITION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`
                : 'none',
            }}
          >
            {projects.map((project, index) => (
              <ShowcaseSlide
                key={project.id}
                project={project}
                active={index === activeIndex}
                nearActive={Math.abs(index - activeIndex) <= 1 || (activeIndex === 0 && index === total - 1) || (activeIndex === total - 1 && index === 0)}
                reducedMotion={reducedMotion}
                slideId={`${slideBaseId}-${project.id}`}
                slideWidth={stageWidth}
                onOpen={() => onNavigate(project.route)}
              />
            ))}
          </div>
        </div>

        <div className="mx-auto hidden max-w-[1420px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-6 lg:flex lg:px-12">
          <div
            className="flex items-center gap-1"
            role="tablist"
            aria-label="Showcase projects"
          >
            {projects.map((project, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  onClick={() => goTo(index)}
                  aria-label={`Show ${project.title}`}
                  aria-selected={selected}
                  aria-controls={`${slideBaseId}-${project.id}`}
                  className="group inline-flex h-10 items-center justify-center px-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF]"
                >
                  <span
                    className={`block h-1.5 transition-all duration-200 ${
                      selected ? 'w-10' : 'w-3 bg-[#1B2230] group-hover:bg-[#2A3344]'
                    }`}
                    style={selected ? { backgroundColor: active.accent } : undefined}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <p className="font-jetbrains text-[11px] tabular-nums text-[#B7C0D0]" aria-live="polite">
              <span style={{ color: activeAccent }}>
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-[#B7C0D0]/65" aria-hidden="true"> / </span>
              {String(total).padStart(2, '0')}
              <span className="ml-3 hidden text-[#8F9AB0] sm:inline">{active.title}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#1B2230] bg-[#0C1018] text-[#F0F2F5] transition-colors hover:border-[#648BFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goNext();
                }}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#1B2230] bg-[#0C1018] text-[#F0F2F5] transition-colors hover:border-[#648BFF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ShowcaseSlideProps {
  project: CinematicShowcaseProject;
  active: boolean;
  nearActive: boolean;
  reducedMotion: boolean;
  slideId: string;
  slideWidth: number;
  onOpen: () => void;
}

function ShowcaseVisual({
  project,
  active,
  reducedMotion,
}: {
  project: CinematicShowcaseProject;
  active: boolean;
  reducedMotion: boolean;
}) {
  switch (project.visualMode) {
    case 'ecosystem':
      return (
        <MsaEcosystemVisualization
          accent={project.accent}
          compact
          interactive={active}
        />
      );
    case 'qubiq':
      return (
        <QubiqShowcaseVisualization accent={project.accent} interactive={active} />
      );
    case 'cyberseb':
      return (
        <CyberSebShowcaseVisualization
          accent={project.accent}
          priority={active}
          interactive={active}
        />
      );
    case 'track2give':
      return (
        <Track2GiveShowcaseVisualization
          accent={project.accent}
          priority={active}
          interactive={active}
        />
      );
    case 'eventforge':
      return (
        <EventForgeShowcaseVisualization
          accent={project.accent}
          interactive={active}
        />
      );
    default:
      return (
        <EditorialImage
          src={project.previewSrc ?? ''}
          alt={project.previewAlt}
          aspectClass="aspect-[16/10]"
          caption={undefined}
          priority={active}
          className={
            reducedMotion
              ? ''
              : 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]'
          }
        />
      );
  }
}

function ShowcaseSlide({
  project,
  active,
  nearActive,
  reducedMotion,
  slideId,
  slideWidth,
  onOpen,
}: ShowcaseSlideProps) {
  const [hasMounted, setHasMounted] = useState(active);

  useEffect(() => {
    if (active) {
      setHasMounted(true);
      return;
    }
    if (!nearActive || hasMounted) return;
    const timer = window.setTimeout(() => setHasMounted(true), 1400);
    return () => window.clearTimeout(timer);
  }, [active, nearActive, hasMounted]);

  const accentLabel = readableAccent(project.accent);

  return (
    <article
      id={slideId}
      className="shrink-0 px-4 sm:px-6 lg:px-12"
      aria-hidden={!active}
      data-project-id={project.id}
      // React 19 supports inert; keeps inactive slide controls out of tab order.
      {...(!active ? ({ inert: true } as HTMLAttributes<HTMLElement>) : {})}
      style={{
        width: slideWidth > 0 ? slideWidth : '100%',
        flex: slideWidth > 0 ? `0 0 ${slideWidth}px` : '0 0 100%',
        contentVisibility: active || nearActive ? 'visible' : 'auto',
      }}
    >
      <div className="mx-auto grid max-w-[1420px] items-stretch gap-0 border border-[#1B2230] bg-[#0B0E15] lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-5 p-4 sm:gap-7 sm:p-7 lg:col-span-5 lg:gap-8 lg:border-r lg:border-[#1B2230] lg:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 font-jetbrains text-[11px] sm:gap-3">
              <span style={{ color: accentLabel }}>{project.index}</span>
              <span className="text-[#B7C0D0]/65" aria-hidden="true">
                /
              </span>
              <span className="tracking-[0.08em] text-[#B7C0D0]">{project.kicker}</span>
            </div>
            <p className="mt-3 font-jetbrains text-xs sm:mt-4" style={{ color: accentLabel }}>
              {project.category}
            </p>
            <h3 className="mt-2 font-antonio text-[clamp(1.85rem,4.5vw,3.4rem)] font-bold leading-[0.95] tracking-tight text-[#F0F2F5] sm:mt-3">
              {project.title}
            </h3>
            <p className="mt-2 font-jetbrains text-[11px] text-[#8F9AB0]">
              {project.roleOrContext}
            </p>
            <p className="mt-4 max-w-md text-[13.5px] leading-[1.68] text-[#B7C0D0] sm:mt-5 sm:text-sm sm:leading-[1.8]">
              {project.description}
            </p>
          </div>

          <div className="space-y-4 sm:space-y-5">
            <ul className="flex flex-wrap gap-1.5 sm:gap-2" aria-label={`${project.title} technologies`}>
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="border border-[#1B2230] bg-[#080A0F] px-2 py-1 font-jetbrains text-[10px] tracking-[0.04em] text-[#DCE4F2] sm:px-2.5 sm:py-1.5"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onOpen();
              }}
              onPointerDown={(event) => event.stopPropagation()}
              tabIndex={active ? 0 : -1}
              disabled={!active}
              aria-disabled={!active}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#F0F2F5] px-5 py-3 text-xs font-semibold tracking-[0.06em] text-[#080A0F] transition-colors hover:bg-[#C2453C] hover:text-[#F0F2F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] disabled:pointer-events-none disabled:opacity-40 sm:w-auto"
            >
              Open Case Study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="relative flex flex-col overflow-hidden border-t border-[#1B2230] lg:col-span-7 lg:min-h-[32rem] lg:border-t-0"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 70% 40%, ${project.accent}18, transparent 70%), #080A0F`,
          }}
        >
          <div className="flex flex-1 flex-col p-3.5 sm:p-5 lg:p-6">
            {hasMounted ? (
              <ShowcaseVisual
                project={project}
                active={active}
                reducedMotion={reducedMotion}
              />
            ) : (
              <div
                className="min-h-[16rem] flex-1 border border-[#1B2230] bg-[#080A0F] sm:min-h-[18rem]"
                aria-hidden="true"
              />
            )}
          </div>
          <div className="pointer-events-none hidden items-center justify-between px-4 pb-3 font-jetbrains text-[10px] text-[#8F9AB0] sm:flex sm:px-6 sm:pb-4">
            <span>AETHER · Live Showcase</span>
            <span style={{ color: accentLabel }}>{project.kicker}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
