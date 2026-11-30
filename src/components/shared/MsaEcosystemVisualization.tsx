import { useId, useState } from 'react';

/**
 * Modular Digital Ecosystem for SFU MSA Digital Platform.
 * Eleven applications verified against portfolio scope (11 integrated applications)
 * and named product surfaces already referenced in AETHER (Connect, EMS, admin).
 */
export const MSA_ECOSYSTEM_MODULES = [
  { id: 'website', label: 'Main Website', short: 'Website', role: 'Public-facing organizational presence and discovery.' },
  { id: 'vms', label: 'VMS', short: 'VMS', role: 'Volunteer Management System — rostering and coordination.' },
  { id: 'cms', label: 'CMS', short: 'CMS', role: 'Content Management System — publishing and editorial workflows.' },
  { id: 'ems', label: 'EMS', short: 'EMS', role: 'Events Management System — registration, ticketing, and check-in.' },
  { id: 'store', label: 'Store', short: 'Store', role: 'E-commerce surfaces for organizational commerce.' },
  { id: 'dms', label: 'DMS', short: 'DMS', role: 'Donations Management System — contribution tracking.' },
  { id: 'spms', label: 'SPMS', short: 'SPMS', role: 'Sponsorships Management System — partner and sponsor operations.' },
  { id: 'dams', label: 'DAMS', short: 'DAMS', role: 'Dawah Academy Management System — program administration.' },
  { id: 'dawah', label: 'Dawah Academy', short: 'Academy', role: 'Learning and academy-facing participant experiences.' },
  { id: 'mlibms', label: 'MLibMS', short: 'MLibMS', role: 'Media Library Management System — media asset stewardship.' },
  { id: 'connect', label: 'Connect', short: 'Connect', role: 'Community Platform — member engagement and communication.' },
] as const;

/** Wide elliptical layout for a compact 16:9 architectural hub. */
const HUB_LAYOUT: Record<(typeof MSA_ECOSYSTEM_MODULES)[number]['id'], { x: number; y: number }> = {
  website: { x: 480, y: 58 },
  cms: { x: 300, y: 78 },
  ems: { x: 660, y: 78 },
  vms: { x: 140, y: 150 },
  connect: { x: 820, y: 150 },
  store: { x: 108, y: 250 },
  spms: { x: 852, y: 250 },
  dms: { x: 168, y: 350 },
  mlibms: { x: 792, y: 350 },
  dams: { x: 340, y: 420 },
  dawah: { x: 620, y: 420 },
};

interface MsaEcosystemVisualizationProps {
  accent?: string;
  compact?: boolean;
  /** Nest inside a parent architecture section without outer chrome. */
  embedded?: boolean;
  /** When false, module controls are non-interactive (inactive carousel slides). */
  interactive?: boolean;
  /** Heading tag to preserve sequential heading hierarchy per parent context. */
  headingAs?: 'h2' | 'h3';
  className?: string;
}

export function MsaEcosystemVisualization({
  accent = '#C2453C',
  compact = false,
  embedded = false,
  interactive = true,
  headingAs = 'h3',
  className = '',
}: MsaEcosystemVisualizationProps) {
  const [activeId, setActiveId] = useState<(typeof MSA_ECOSYSTEM_MODULES)[number]['id']>('ems');
  const labelId = useId();
  const uid = useId().replace(/:/g, '');
  const active = MSA_ECOSYSTEM_MODULES.find((m) => m.id === activeId) ?? MSA_ECOSYSTEM_MODULES[0];
  const cx = 480;
  const cy = 240;
  // Text accent: ensure >= 4.5:1 WCAG AA contrast when default crimson is used on dark surfaces.
  const textAccent = accent.toUpperCase() === '#C2453C' ? '#E26D63' : accent;
  const HeadingTag = headingAs;

  const mobileCluster =
    activeId === 'website' || activeId === 'cms' || activeId === 'dawah' || activeId === 'dams'
      ? 'public'
      : activeId === 'ems' || activeId === 'store'
        ? 'events'
        : activeId === 'connect' || activeId === 'mlibms'
          ? 'community'
          : 'ops';

  const shellClass = embedded
    ? 'bg-transparent'
    : compact
      ? 'sm:border sm:border-[#1B2230] sm:bg-[#080A0F] sm:p-4'
      : 'border border-[#1B2230] bg-[#080A0F] p-4 sm:p-5';

  return (
    <div className={`${shellClass} ${className}`} aria-labelledby={labelId}>
      <header className={compact || embedded ? 'pb-3' : 'border-b border-[#1B2230] pb-4'}>
        <p className="font-jetbrains text-[11px] tracking-[0.14em]" style={{ color: textAccent }}>
          {embedded ? 'MODULAR DIGITAL ECOSYSTEM' : 'PLATFORM ARCHITECTURE'}
        </p>
        <HeadingTag
          id={labelId}
          className={`mt-1.5 max-w-3xl font-antonio font-bold tracking-tight text-[#F0F2F5] sm:mt-2 ${
            compact || embedded ? 'text-xl leading-tight sm:text-3xl' : 'text-3xl leading-[1.05] sm:text-4xl'
          }`}
        >
          One ecosystem. Eleven connected systems.
        </HeadingTag>
        <p className={`mt-1.5 max-w-2xl text-[#B7C0D0] sm:mt-2 ${compact || embedded ? 'text-xs leading-relaxed' : 'text-sm leading-relaxed'}`}>
          A unified digital platform connecting the SFU MSA&apos;s operations, services, and community.
        </p>
      </header>

      {/* Desktop / tablet: wide architectural hub */}
      <div className={`hidden sm:block ${compact ? 'mt-3' : 'mt-4'}`}>
        <div className="relative overflow-hidden border border-[#1B2230] bg-[#0A0D13]">
          <svg
            viewBox="0 0 960 480"
            className="h-auto w-full"
            role="img"
            aria-label="SFU MSA Digital Platform architectural hub with eleven connected application modules"
          >
            <defs>
              <radialGradient id={`msaGlow-${uid}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.18" />
                <stop offset="100%" stopColor="#0A0D13" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`msaCore-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#171D28" />
                <stop offset="100%" stopColor="#10151E" />
              </linearGradient>
            </defs>

            <rect width="960" height="480" fill="#0A0D13" />
            <ellipse cx={cx} cy={cy} rx="220" ry="120" fill={`url(#msaGlow-${uid})`} />

            {/* Soft structural rails */}
            <g opacity="0.14" stroke="#B7C0D0" strokeWidth="0.7">
              <line x1="48" y1="40" x2="912" y2="40" />
              <line x1="48" y1="440" x2="912" y2="440" />
              <line x1="64" y1="28" x2="64" y2="452" />
              <line x1="896" y1="28" x2="896" y2="452" />
            </g>

            {MSA_ECOSYSTEM_MODULES.map((module) => {
              const pos = HUB_LAYOUT[module.id];
              const selected = module.id === activeId;
              return (
                <line
                  key={`edge-${module.id}`}
                  x1={cx}
                  y1={cy}
                  x2={pos.x}
                  y2={pos.y}
                  stroke={selected ? accent : 'rgba(183,192,208,0.18)'}
                  strokeWidth={selected ? 1.5 : 1}
                />
              );
            })}

            {/* Central platform core */}
            <rect
              x={cx - 78}
              y={cy - 36}
              width={156}
              height={72}
              rx={2}
              fill={`url(#msaCore-${uid})`}
              stroke={accent}
              strokeWidth="1.5"
            />
            <text
              x={cx}
              y={cy - 4}
              textAnchor="middle"
              fill="#F0F2F5"
              fontSize="13"
              fontFamily="JetBrains Mono, monospace"
            >
              MSA PLATFORM
            </text>
            <text
              x={cx}
              y={cy + 16}
              textAnchor="middle"
              fill="#B7C0D0"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              Core
            </text>

            {MSA_ECOSYSTEM_MODULES.map((module) => {
              const pos = HUB_LAYOUT[module.id];
              const selected = module.id === activeId;
              const w = module.short.length > 7 ? 88 : 76;
              return (
                <g
                  key={module.id}
                  className={interactive ? 'cursor-pointer' : undefined}
                  onClick={interactive ? () => setActiveId(module.id) : undefined}
                  role="presentation"
                >
                  <rect
                    x={pos.x - w / 2}
                    y={pos.y - 15}
                    width={w}
                    height={30}
                    rx={1}
                    fill={selected ? '#151B26' : '#0C1018'}
                    stroke={selected ? accent : '#1B2230'}
                    strokeWidth={selected ? 1.5 : 1}
                    opacity={selected ? 1 : 0.88}
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 4}
                    textAnchor="middle"
                    fill={selected ? '#F0F2F5' : '#B7C0D0'}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {module.short}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Mobile: deliberate 4-domain radial architecture hub */}
      <div className={`sm:hidden ${compact ? 'mt-2' : 'mt-4'}`} aria-hidden="true">
        <div className="border border-[#1B2230] bg-[#0A0D13] p-2.5">
          <svg viewBox="0 0 340 156" className="h-auto w-full">
            <rect width="340" height="156" fill="#0A0D13" />
            {[
              { id: 'public', label: 'Web & Academy', x: 74, y: 34 },
              { id: 'events', label: 'Events & Store', x: 266, y: 34 },
              { id: 'ops', label: 'VMS · DMS · Ops', x: 74, y: 122 },
              { id: 'community', label: 'Connect · Media', x: 266, y: 122 },
            ].map((node) => {
              const activeCluster = node.id === mobileCluster;
              return (
                <g key={node.id}>
                  <line
                    x1="170"
                    y1="78"
                    x2={node.x}
                    y2={node.y}
                    stroke={activeCluster ? accent : 'rgba(183,192,208,0.22)'}
                    strokeWidth={activeCluster ? 1.5 : 1}
                  />
                  <rect
                    x={node.x - 58}
                    y={node.y - 16}
                    width="116"
                    height="32"
                    rx="1"
                    fill={activeCluster ? '#151B26' : '#0C1018'}
                    stroke={activeCluster ? accent : '#1B2230'}
                    strokeWidth={activeCluster ? 1.4 : 1}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill={activeCluster ? '#F0F2F5' : '#B7C0D0'}
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
            <rect
              x="120"
              y="58"
              width="100"
              height="40"
              rx="2"
              fill="#141A24"
              stroke={accent}
              strokeWidth="1.5"
            />
            <text
              x="170"
              y="75"
              textAnchor="middle"
              fill="#F0F2F5"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              MSA CORE
            </text>
            <text
              x="170"
              y="89"
              textAnchor="middle"
              fill="#B7C0D0"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              11 Systems
            </text>
          </svg>
        </div>
      </div>

      <div
        role="listbox"
        aria-label="SFU MSA application modules"
        className={
          compact
            ? 'mt-3 flex flex-wrap gap-1.5 sm:grid sm:grid-cols-2 sm:gap-2'
            : 'mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6'
        }
      >
        {MSA_ECOSYSTEM_MODULES.map((module) => {
          const selected = module.id === activeId;
          return (
            <button
              key={module.id}
              type="button"
              role="option"
              aria-selected={selected}
              tabIndex={interactive ? 0 : -1}
              disabled={!interactive}
              onClick={() => setActiveId(module.id)}
              className={`border px-2.5 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] ${
                compact ? 'min-h-[38px] sm:w-full' : 'w-full'
              } ${
                selected
                  ? 'border-[#C2453C] bg-[#131820]'
                  : 'border-[#1B2230] bg-[#0C1018] hover:border-[#C2453C]/45'
              }`}
            >
              <span className="block truncate font-jetbrains text-[11px] text-[#F0F2F5]">
                <span className={compact ? 'sm:hidden' : 'hidden'}>{module.short}</span>
                <span className={compact ? 'hidden sm:inline' : ''}>{module.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="mt-3 min-h-[3.75rem] border border-[#1B2230] bg-[#0C1018] px-3.5 py-3"
        aria-live="polite"
      >
        <p className="font-jetbrains text-[11px]" style={{ color: textAccent }}>
          {active.label}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#B7C0D0]">{active.role}</p>
      </div>
    </div>
  );
}
