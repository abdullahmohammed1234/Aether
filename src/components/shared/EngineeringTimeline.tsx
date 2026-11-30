import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { PortfolioRoute } from '../../data/portfolioData';
import {
  getEngineeringTimeline,
  getTimelineEraGroups,
  TIMELINE_CATEGORY_META,
  type EngineeringMilestone,
  type TimelineCategory,
  type TimelineEraGroup,
} from '../../data/engineeringTimeline';

interface EngineeringTimelineProps {
  onNavigate: (route: PortfolioRoute) => void;
  compact?: boolean;
  reducedMotion?: boolean;
}

export function EngineeringTimeline({
  onNavigate,
  compact = false,
  reducedMotion = false,
}: EngineeringTimelineProps) {
  const headingId = useId();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState<Set<string>>(() => new Set());
  const [progress, setProgress] = useState(0);
  const [filter, setFilter] = useState<TimelineCategory | 'all'>('all');

  const allMilestones = useMemo(() => getEngineeringTimeline(), []);
  const eraGroups = useMemo(() => getTimelineEraGroups(), []);

  const filteredGroups = useMemo(() => {
    if (filter === 'all') return eraGroups;
    return eraGroups
      .map((group) => ({
        ...group,
        milestones: group.milestones.filter((m) => m.category === filter),
      }))
      .filter((group) => group.milestones.length > 0);
  }, [eraGroups, filter]);

  const flatVisible = useMemo(
    () => filteredGroups.flatMap((group) => group.milestones),
    [filteredGroups]
  );

  const compactMilestones = useMemo(() => {
    const active = allMilestones.filter((m) => m.status !== 'future');
    return active.slice(-6);
  }, [allMilestones]);

  useEffect(() => {
    if (compact || reducedMotion) {
      setRevealed(new Set(flatVisible.map((m) => m.id)));
      setProgress(1);
      return;
    }

    const root = trackRef.current;
    if (!root) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-milestone-id]'));
    if (nodes.length === 0) return;

    const visibility = new Map<string, number>();
    const seen = new Set<string>();
    const ordered = flatVisible.map((m) => m.id);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute('data-milestone-id');
          if (!id) continue;
          visibility.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          if (entry.isIntersecting && entry.intersectionRatio > 0.12) {
            seen.add(id);
          }
        }

        setRevealed(new Set(seen));

        let furthest = -1;
        ordered.forEach((id, index) => {
          if (seen.has(id) || (visibility.get(id) ?? 0) > 0.12) {
            furthest = Math.max(furthest, index);
          }
        });
        const filled = furthest < 0 ? 0.08 : (furthest + 1) / Math.max(ordered.length, 1);
        setProgress(Math.min(1, filled));
      },
      { threshold: [0, 0.12, 0.35, 0.6], rootMargin: '0px 0px -8% 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [compact, reducedMotion, flatVisible]);

  const toggleExpanded = useCallback((id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  }, []);

  if (compact) {
    return (
      <section aria-labelledby={headingId}>
        <div className="border-b border-[#1B2230] pb-4">
          <p className="font-jetbrains text-xs text-[#75D8E9]">Engineering Chronology</p>
          <h2 id={headingId} className="mt-2 font-bodoni text-2xl text-[#F0F2F5] sm:text-3xl">
            Timeline Signal
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B7C0D0]">
            A condensed view of verified academic, professional, and project milestones.
          </p>
        </div>

        <ol className="relative mt-6 space-y-0 border-l border-[#1B2230] pl-5">
          {compactMilestones.map((milestone) => (
            <li key={milestone.id} className="relative pb-5 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[1.4rem] h-2 w-2 rotate-45"
                style={{ backgroundColor: milestone.accent }}
              />
              <p className="font-jetbrains text-[10px] tracking-[0.08em]" style={{ color: milestone.accent }}>
                {TIMELINE_CATEGORY_META[milestone.category].label}
              </p>
              <h3 className="mt-1 font-antonio text-lg font-bold leading-tight text-[#F0F2F5]">
                {milestone.title}
              </h3>
              <p className="mt-0.5 font-jetbrains text-[11px] text-[#8F9AB0]">{milestone.period}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section aria-labelledby={headingId} className="overflow-x-hidden">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1B2230] pb-7">
        <div className="max-w-2xl">
          <p className="font-jetbrains text-xs text-[#75D8E9]">Engineering Chronology</p>
          <h2
            id={headingId}
            className="mt-2 font-antonio text-4xl font-bold tracking-tight text-[#F0F2F5] sm:text-5xl"
          >
            ENGINEERING{' '}
            <span className="font-bodoni font-normal italic text-[#DCE4F2]">timeline</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">
            A curated journey through academic foundations, professional growth, technical
            leadership, and verified engineering projects — complementary to the exhaustive
            Career chronicle on this page.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Timeline category filters">
          <FilterChip
            label="All"
            pressed={filter === 'all'}
            onClick={() => setFilter('all')}
          />
          {(Object.keys(TIMELINE_CATEGORY_META) as TimelineCategory[]).map((category) => (
            <FilterChip
              key={category}
              label={TIMELINE_CATEGORY_META[category].label}
              pressed={filter === category}
              onClick={() => setFilter(category)}
              accent={TIMELINE_CATEGORY_META[category].accent}
            />
          ))}
        </div>
      </div>

      <div ref={trackRef} className="relative mt-12 md:mt-16">
        {/* Desktop / tablet spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-4 w-px bg-[#1B2230] md:left-1/2 md:-translate-x-px"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-4 w-px origin-top bg-gradient-to-b from-[#648BFF] via-[#75D8E9] to-[#C2453C] md:left-1/2 md:-translate-x-px"
          style={{
            height: `${Math.round(progress * 100)}%`,
            transition: reducedMotion ? 'none' : 'height 500ms cubic-bezier(0.16, 1, 0.3, 1)',
            opacity: 0.85,
          }}
        />

        <div className="space-y-14 md:space-y-20">
          {filteredGroups.map((group) => (
            <EraBlock
              key={group.id}
              group={group}
              revealed={revealed}
              expandedId={expandedId}
              reducedMotion={reducedMotion}
              onToggle={toggleExpanded}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>

      {flatVisible.length === 0 && (
        <p className="mt-10 font-jetbrains text-sm text-[#8F9AB0]">
          No milestones in this category.
        </p>
      )}
    </section>
  );
}

function FilterChip({
  label,
  pressed,
  onClick,
  accent,
}: {
  label: string;
  pressed: boolean;
  onClick: () => void;
  accent?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={`border px-3 py-1.5 font-jetbrains text-[10px] tracking-[0.06em] transition-colors ${
        pressed
          ? 'border-[#648BFF] bg-[#131926] text-[#F0F2F5]'
          : 'border-[#1B2230] text-[#B7C0D0] hover:border-[#B7C0D0]/45 hover:text-[#F0F2F5]'
      }`}
      style={pressed && accent ? { borderColor: accent } : undefined}
    >
      {label}
    </button>
  );
}

function EraBlock({
  group,
  revealed,
  expandedId,
  reducedMotion,
  onToggle,
  onNavigate,
}: {
  group: TimelineEraGroup;
  revealed: Set<string>;
  expandedId: string | null;
  reducedMotion: boolean;
  onToggle: (id: string) => void;
  onNavigate: (route: PortfolioRoute) => void;
}) {
  return (
    <div>
      <div className="relative mb-8 flex items-center gap-4 md:justify-center">
        <div className="pl-10 md:pl-0">
          <p className="font-jetbrains text-[11px] tracking-[0.14em] text-[#75D8E9]">
            {group.label}
          </p>
          <h3 className="mt-1 font-bodoni text-2xl text-[#F0F2F5] md:text-center">
            {group.subtitle}
          </h3>
        </div>
      </div>

      <ol className="space-y-8 md:space-y-12">
        {group.milestones.map((milestone, index) => (
          <MilestoneCard
            key={milestone.id}
            milestone={milestone}
            side={index % 2 === 0 ? 'left' : 'right'}
            visible={reducedMotion || revealed.has(milestone.id)}
            expanded={expandedId === milestone.id}
            reducedMotion={reducedMotion}
            onToggle={() => onToggle(milestone.id)}
            onNavigate={onNavigate}
          />
        ))}
      </ol>
    </div>
  );
}

function MilestoneCard({
  milestone,
  side,
  visible,
  expanded,
  reducedMotion,
  onToggle,
  onNavigate,
}: {
  milestone: EngineeringMilestone;
  side: 'left' | 'right';
  visible: boolean;
  expanded: boolean;
  reducedMotion: boolean;
  onToggle: () => void;
  onNavigate: (route: PortfolioRoute) => void;
}) {
  const category = TIMELINE_CATEGORY_META[milestone.category];
  const panelId = `${milestone.id}-details`;
  const isFuture = milestone.status === 'future';

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggle();
    }
  };

  return (
    <li
      data-milestone-id={milestone.id}
      className={`relative pl-10 md:grid md:grid-cols-2 md:gap-10 md:pl-0 ${
        reducedMotion
          ? ''
          : `transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`
      }`}
    >
      {/* Marker */}
      <span
        aria-hidden="true"
        className="absolute top-3 left-[0.7rem] z-10 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center md:left-1/2"
      >
        <span
          className={`h-2.5 w-2.5 rotate-45 border ${
            isFuture ? 'border-dashed bg-transparent' : ''
          }`}
          style={{
            backgroundColor: isFuture ? 'transparent' : milestone.accent,
            borderColor: milestone.accent,
            boxShadow: visible && !reducedMotion ? `0 0 0 4px ${milestone.accent}22` : undefined,
          }}
        />
      </span>

      <article
        className={`border border-[#1B2230] bg-[#0B0E15] ${
          side === 'left' ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
        } ${isFuture ? 'border-dashed border-[#B7C0D0]/35' : ''}`}
      >
        <div className="p-5 sm:p-6">
          <div
            className={`flex flex-wrap items-center gap-2 ${
              side === 'left' ? 'md:justify-end' : ''
            }`}
          >
            <span
              className="font-jetbrains text-[10px] tracking-[0.12em]"
              style={{ color: milestone.accent }}
            >
              {category.label}
            </span>
            <span className="text-[#1B2230]">·</span>
            <span className="font-jetbrains text-[11px] text-[#8F9AB0]">{milestone.period}</span>
            {milestone.status === 'ongoing' && (
              <span className="border border-[#3DDC97]/40 px-1.5 py-0.5 font-jetbrains text-[9px] tracking-[0.08em] text-[#3DDC97]">
                ONGOING
              </span>
            )}
            {isFuture && (
              <span className="border border-[#B7C0D0]/35 px-1.5 py-0.5 font-jetbrains text-[9px] tracking-[0.08em] text-[#B7C0D0]">
                FUTURE
              </span>
            )}
          </div>

          <h4 className="mt-3 font-antonio text-2xl font-bold leading-[1.05] tracking-tight text-[#F0F2F5] sm:text-[1.65rem]">
            {milestone.title}
          </h4>
          <p className="mt-1.5 font-bodoni text-base italic text-[#DCE4F2]">
            {milestone.organization}
          </p>
          <p
            className={`mt-3 text-sm leading-relaxed text-[#B7C0D0] ${
              side === 'left' ? 'md:ml-auto' : ''
            } max-w-xl`}
          >
            {milestone.description}
          </p>

          <div
            className={`mt-5 flex flex-wrap items-center gap-3 ${
              side === 'left' ? 'md:justify-end' : ''
            }`}
          >
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={onToggle}
              onKeyDown={onKeyDown}
              className="inline-flex items-center gap-1.5 border border-[#1B2230] px-3 py-2 font-jetbrains text-[11px] text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
            >
              {expanded ? 'Hide details' : 'Expand details'}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  expanded ? 'rotate-180' : ''
                } ${reducedMotion ? '' : 'duration-300'}`}
              />
            </button>

            {milestone.route && (
              <button
                type="button"
                onClick={() => onNavigate(milestone.route!)}
                className="inline-flex items-center gap-1.5 font-jetbrains text-[11px] text-[#75D8E9] underline-offset-4 hover:underline"
              >
                {milestone.routeLabel ?? 'Open linked surface'}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            id={panelId}
            role="region"
            aria-label={`${milestone.title} details`}
            hidden={!expanded}
            className={`overflow-hidden ${
              expanded ? 'mt-5 border-t border-[#1B2230] pt-5' : ''
            }`}
          >
            {expanded && (
              <div className={`space-y-4 ${side === 'left' ? 'md:ml-auto' : ''} max-w-xl`}>
                {milestone.details && milestone.details.length > 0 && (
                  <ul className="space-y-2">
                    {milestone.details.map((detail) => (
                      <li
                        key={detail}
                        className={`flex gap-2 text-sm leading-relaxed text-[#B7C0D0] ${
                          side === 'left' ? 'md:flex-row-reverse md:text-right' : ''
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rotate-45"
                          style={{ backgroundColor: milestone.accent }}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {milestone.technologies && milestone.technologies.length > 0 && (
                  <ul
                    className={`flex flex-wrap gap-2 ${
                      side === 'left' ? 'md:justify-end' : ''
                    }`}
                    aria-label={`${milestone.title} technologies`}
                  >
                    {milestone.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="border border-[#1B2230] bg-[#080A0F] px-2.5 py-1.5 font-jetbrains text-[10px] tracking-[0.04em] text-[#DCE4F2]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
