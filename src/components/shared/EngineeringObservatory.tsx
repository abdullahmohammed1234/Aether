import { useId, useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE, type PortfolioRoute } from '../../data/portfolioData';
import { AvailabilityBadge } from '../AvailabilityBadge';

interface EngineeringObservatoryProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

const SYSTEMS = [
  {
    id: 'fullstack',
    label: 'Full-Stack',
    detail: 'API contracts, typed clients, and end-to-end product surfaces.',
    x: 118,
    y: 118,
  },
  {
    id: 'cloud',
    label: 'Cloud',
    detail: 'Deployable services, observability, and resilient infrastructure.',
    x: 402,
    y: 96,
  },
  {
    id: 'data',
    label: 'Data',
    detail: 'Relational and document models that keep organizational state coherent.',
    x: 448,
    y: 248,
  },
  {
    id: 'security',
    label: 'Security',
    detail: 'Authentication, RBAC, and defensive engineering practice.',
    x: 286,
    y: 338,
  },
  {
    id: 'ai',
    label: 'AI',
    detail: 'Applied AI tooling grounded in real product workflows.',
    x: 96,
    y: 268,
  },
  {
    id: 'community',
    label: 'Impact',
    detail: 'Campus platforms and tools that serve real organizations.',
    x: 258,
    y: 168,
  },
] as const;

export function EngineeringObservatory({
  onNavigate,
  reducedMotion = false,
}: EngineeringObservatoryProps) {
  const [pointer, setPointer] = useState({ x: 58, y: 42 });
  const [activeId, setActiveId] = useState<(typeof SYSTEMS)[number]['id']>('community');
  const headingId = useId();
  const active = SYSTEMS.find((system) => system.id === activeId) ?? SYSTEMS[0];

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: Math.round(((event.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((event.clientY - rect.top) / rect.height) * 100),
    });
  };

  const parallaxX = reducedMotion ? 0 : (pointer.x - 50) * 0.12;
  const parallaxY = reducedMotion ? 0 : (pointer.y - 50) * 0.1;

  return (
    <section
      onPointerMove={onPointerMove}
      className="relative overflow-hidden border-b border-[#1B2230] bg-[#06080C]"
      aria-labelledby={headingId}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(640px circle at ${pointer.x}% ${pointer.y}%, rgba(194,69,60,0.10), transparent 58%),
            radial-gradient(480px circle at 82% 22%, rgba(117,216,233,0.05), transparent 52%),
            linear-gradient(165deg, #0A0C11 0%, #06080C 48%, #05070A 100%)
          `,
        }}
      />
      <div aria-hidden="true" className="aether-grain pointer-events-none absolute inset-0 opacity-55" />

      <div className="relative mx-auto grid max-w-[1420px] items-center gap-8 px-5 pt-10 pb-12 sm:px-6 md:gap-10 md:pt-14 md:pb-16 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pt-16 lg:pb-20">
        {/* Single intro composition — stacks above centerpiece on mobile */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="font-jetbrains text-[11px] tracking-[0.16em] text-[#E26D63]">
            THE ENGINEERING OBSERVATORY
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="font-jetbrains text-xs text-[#75D8E9]">
              {PROFILE.name} · Software Systems Engineer
            </p>
            <AvailabilityBadge variant="inline" />
          </div>

          <h1
            id={headingId}
            className="mt-5 font-antonio text-[clamp(3.2rem,7vw,6.4rem)] font-bold leading-[0.88] tracking-[-0.025em] text-[#F0F2F5]"
          >
            ABDALLA ELBORAEI
          </h1>

          <p className="mt-4 max-w-xl font-bodoni text-[clamp(1.35rem,2.6vw,2.15rem)] italic leading-[1.18] text-[#DCE4F2] [text-wrap:balance]">
            Designing, building, and connecting meaningful technology systems.
          </p>

          <p className="mt-5 max-w-lg text-sm leading-[1.8] text-[#B7C0D0] md:text-[15px] md:leading-[1.82]">
            {PROFILE.introLead}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => onNavigate('/worlds')}
              className="inline-flex items-center justify-between gap-2.5 bg-[#F0F2F5] px-6 py-3.5 text-xs font-semibold tracking-[0.08em] text-[#080A0F] transition-colors hover:bg-[#C2453C] hover:text-[#F0F2F5] sm:justify-center"
            >
              Explore My Work
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/resume')}
              className="inline-flex items-center justify-between gap-2 border border-[#B7C0D0]/28 px-5 py-3.5 text-xs font-medium tracking-[0.06em] text-[#F0F2F5] transition-colors hover:border-[#C2453C] sm:justify-center"
            >
              View Resume
              <FileText className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            className="mt-6 min-h-[4.5rem] border border-[#1B2230] bg-[#0C1018]/85 px-4 py-3"
            aria-live="polite"
          >
            <p className="font-jetbrains text-[11px] text-[#E26D63]">{active.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#B7C0D0]">{active.detail}</p>
          </div>
        </div>

        {/* Dominant centerpiece */}
        <div className="lg:col-span-7">
          <ObservatoryCenterpiece
            activeId={activeId}
            onSelect={setActiveId}
            parallaxX={parallaxX}
            parallaxY={parallaxY}
            reducedMotion={reducedMotion}
          />

          <ul
            className="mt-3 flex flex-wrap gap-2"
            aria-label="Engineering system facets"
          >
            {SYSTEMS.map((system) => {
              const selected = system.id === activeId;
              return (
                <li key={system.id}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(system.id)}
                    className={`border px-2.5 py-1.5 font-jetbrains text-[10px] tracking-[0.06em] uppercase transition-colors ${
                      selected
                        ? 'border-[#C2453C] bg-[#131820] text-[#F0F2F5]'
                        : 'border-[#1B2230] bg-[#0C1018]/80 text-[#8F9AB0] hover:border-[#C2453C]/45 hover:text-[#DCE4F2]'
                    }`}
                  >
                    {system.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

interface ObservatoryCenterpieceProps {
  activeId: string;
  onSelect: (id: (typeof SYSTEMS)[number]['id']) => void;
  parallaxX: number;
  parallaxY: number;
  reducedMotion: boolean;
}

function ObservatoryCenterpiece({
  activeId,
  onSelect,
  parallaxX,
  parallaxY,
  reducedMotion,
}: ObservatoryCenterpieceProps) {
  const uid = useId().replace(/:/g, '');
  const glass = `obsGlass-${uid}`;
  const metal = `obsMetal-${uid}`;
  const glow = `obsGlow-${uid}`;
  const core = SYSTEMS.find((s) => s.id === activeId) ?? SYSTEMS[0];

  return (
    <div className="relative overflow-hidden border border-[#1B2230] bg-[#090C12]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 52% 48%, rgba(194,69,60,0.12), transparent 70%), linear-gradient(180deg, rgba(183,192,208,0.04), transparent 40%)',
        }}
      />

      <svg
        viewBox="0 0 560 400"
        className="relative h-auto w-full pb-8"
        role="img"
        aria-label="Architectural engineering systems centerpiece with interconnected layers"
      >
        <defs>
          <radialGradient id={glow} cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#C2453C" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#648BFF" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#090C12" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A2130" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#121822" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#0C1119" stopOpacity="0.94" />
          </linearGradient>
          <linearGradient id={metal} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCE4F2" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#8F9AB0" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <rect width="560" height="400" fill={`url(#${glow})`} />

        {/* Soft structural grid */}
        <g opacity="0.18" stroke="#B7C0D0" strokeWidth="0.6">
          <line x1="40" y1="48" x2="520" y2="48" />
          <line x1="40" y1="352" x2="520" y2="352" />
          <line x1="64" y1="32" x2="64" y2="368" />
          <line x1="496" y1="32" x2="496" y2="368" />
        </g>

        <g
          style={{
            transform: `translate(${parallaxX * 0.35}px, ${parallaxY * 0.35}px)`,
            transition: reducedMotion ? undefined : 'transform 160ms linear',
          }}
        >
          {/* Depth rings — restrained */}
          <ellipse
            cx="280"
            cy="208"
            rx="168"
            ry="98"
            fill="none"
            stroke="rgba(194,69,60,0.18)"
            strokeWidth="1"
          />
          <ellipse
            cx="280"
            cy="208"
            rx="124"
            ry="72"
            fill="none"
            stroke="rgba(117,216,233,0.12)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
        </g>

        {/* Architectural glass stack */}
        <g
          style={{
            transform: `translate(${parallaxX}px, ${parallaxY}px)`,
            transition: reducedMotion ? undefined : 'transform 160ms linear',
          }}
        >
          <polygon
            points="180,248 280,198 380,248 280,298"
            fill={`url(#${glass})`}
            stroke="rgba(183,192,208,0.22)"
            strokeWidth="1"
          />
          <polygon
            points="196,220 280,176 364,220 280,264"
            fill={`url(#${glass})`}
            stroke="rgba(117,216,233,0.28)"
            strokeWidth="1"
          />
          <polygon
            points="212,192 280,154 348,192 280,230"
            fill={`url(#${glass})`}
            stroke="rgba(194,69,60,0.45)"
            strokeWidth="1.2"
          />
          <polygon
            points="228,168 280,136 332,168 280,200"
            fill={`url(#${metal})`}
            stroke="rgba(240,242,245,0.35)"
            strokeWidth="1"
          />

          {/* Core beacon */}
          <circle cx="280" cy="178" r="9" fill="#C2453C" fillOpacity="0.9" />
          <circle cx="280" cy="178" r="18" fill="none" stroke="#C2453C" strokeOpacity="0.35" />

          <text
            x="280"
            y="122"
            textAnchor="middle"
            fill="#F0F2F5"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.12em"
          >
            SYSTEMS CORE
          </text>
        </g>

        {/* Connections + nodes */}
        {SYSTEMS.map((system) => {
          const selected = system.id === activeId;
          return (
            <g key={system.id}>
              <line
                x1="280"
                y1="178"
                x2={system.x}
                y2={system.y}
                stroke={selected ? '#C2453C' : 'rgba(183,192,208,0.16)'}
                strokeWidth={selected ? 1.4 : 1}
              />
              <circle
                cx={system.x}
                cy={system.y}
                r={selected ? 5.5 : 4}
                fill={selected ? '#C2453C' : '#151B26'}
                stroke={selected ? '#F0F2F5' : '#2A3344'}
                strokeWidth="1"
                className="cursor-pointer"
                onClick={() => onSelect(system.id)}
              />
              {selected && (
                <text
                  x={system.x}
                  y={system.y - 12}
                  textAnchor="middle"
                  fill="#F0F2F5"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {system.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Invisible hit targets for accessibility over nodes */}
      <div className="pointer-events-none absolute inset-0 md:pointer-events-auto">
        {SYSTEMS.map((system) => (
          <button
            key={system.id}
            type="button"
            aria-label={`${system.label}: ${system.detail}`}
            aria-pressed={system.id === activeId}
            onClick={() => onSelect(system.id)}
            className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C2453C]"
            style={{
              left: `${(system.x / 560) * 100}%`,
              top: `${(system.y / 400) * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between font-jetbrains text-[10px] text-[#8F9AB0]">
        <span>AETHER · Systems Geometry</span>
        <span style={{ color: '#E26D63' }}>{core.label}</span>
      </div>
    </div>
  );
}
