import { useId, useState } from 'react';

/**
 * Cinematic showcase composition for EventForge.
 * Grounded strictly in verified StormForge 2026 scope from portfolioData.ts:
 * discovering overlooked local events, backend functionality, application integration,
 * debugging, and software testing (Jan – Apr 2026).
 */

const ARCHITECTURE_LAYERS = [
  {
    id: 'backend',
    index: '01',
    short: 'Backend',
    label: 'Backend Services',
    layer: 'Application Core',
    summary:
      'Core backend functionality powering local-event discovery workflows during SFU Surge’s StormForge 2026.',
    connects: 'Clients · Integration · Event Data',
  },
  {
    id: 'integration',
    index: '02',
    short: 'Integration',
    label: 'Application Integration',
    layer: 'API Contracts',
    summary:
      'Clear request and response boundaries connecting backend logic with client discovery features across parallel team builds.',
    connects: 'Backend · Clients · QA / Testing',
  },
  {
    id: 'data',
    index: '03',
    short: 'Event Data',
    label: 'Event Data Layer',
    layer: 'Persistence',
    summary:
      'Structured event records surfacing smaller community gatherings that go unnoticed on mainstream platforms.',
    connects: 'Backend Services',
  },
  {
    id: 'qa',
    index: '04',
    short: 'QA / Testing',
    label: 'Debugging & Testing',
    layer: 'Reliability',
    summary:
      'Systematic debugging and milestone testing to keep local-event discovery flows dependable across iterations.',
    connects: 'Backend · Integration',
  },
  {
    id: 'clients',
    index: '05',
    short: 'Clients',
    label: 'Discovery Clients',
    layer: 'User Surface',
    summary:
      'Client-facing discovery views consuming structured backend contracts to present overlooked local events.',
    connects: 'Backend · Integration',
  },
] as const;

interface EventForgeShowcaseVisualizationProps {
  accent?: string;
  interactive?: boolean;
  className?: string;
}

export function EventForgeShowcaseVisualization({
  accent = '#75D8E9',
  interactive = true,
  className = '',
}: EventForgeShowcaseVisualizationProps) {
  const [activeId, setActiveId] = useState<(typeof ARCHITECTURE_LAYERS)[number]['id']>('backend');
  const labelId = useId();
  const uid = useId().replace(/:/g, '');
  const active =
    ARCHITECTURE_LAYERS.find((item) => item.id === activeId) ?? ARCHITECTURE_LAYERS[0];

  const isHighlighted = (id: (typeof ARCHITECTURE_LAYERS)[number]['id']) => id === activeId;

  return (
    <div
      className={`flex h-full flex-col sm:border sm:border-[#1B2230] sm:bg-[#080A0F] sm:p-4 ${className}`}
      aria-labelledby={labelId}
    >
      <header className="shrink-0 pb-3">
        <p className="font-jetbrains text-[11px] tracking-[0.14em]" style={{ color: accent }}>
          STORMFORGE 2026 · JAN – APR 2026
        </p>
        <h3
          id={labelId}
          className="mt-1.5 max-w-3xl font-antonio text-xl font-bold leading-tight tracking-tight text-[#F0F2F5] sm:mt-2 sm:text-[1.75rem]"
        >
          Surfacing overlooked local events.
        </h3>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#B7C0D0] sm:mt-2">
          Built with SFU Surge to connect backend discovery services, application integration, and
          systematic testing for local community events.
        </p>
      </header>

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <div className="flex flex-col border border-[#1B2230] bg-[#0A0D13] p-3 lg:col-span-7">
          <svg
            viewBox="0 0 460 220"
            className="h-auto w-full"
            role="img"
            aria-label="EventForge backend services, application integration, event data, and testing architecture"
          >
            <defs>
              <radialGradient id={`efGlow-${uid}`} cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor={accent} stopOpacity="0.16" />
                <stop offset="100%" stopColor="#0A0D13" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="460" height="220" fill={`url(#efGlow-${uid})`} />

            {/* Connection lines */}
            <path
              d="M140 58 H168 M292 58 H320 M230 86 V134 M230 110 H365 V134"
              stroke="rgba(183,192,208,0.28)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M230 110 H95 V134"
              stroke="rgba(183,192,208,0.28)"
              strokeWidth="1.5"
              fill="none"
            />

            {/* Top row: Clients, Backend, Integration */}
            <g>
              <rect
                x="20"
                y="32"
                width="120"
                height="52"
                rx="1"
                fill={isHighlighted('clients') ? '#0F1C22' : '#0C1018'}
                stroke={isHighlighted('clients') ? accent : '#1B2230'}
                strokeWidth={isHighlighted('clients') ? 1.5 : 1}
              />
              <text
                x="80"
                y="55"
                textAnchor="middle"
                fill="#8F9AB0"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                SURFACE
              </text>
              <text
                x="80"
                y="70"
                textAnchor="middle"
                fill="#F0F2F5"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                Clients
              </text>
            </g>

            <g>
              <rect
                x="168"
                y="30"
                width="124"
                height="56"
                rx="1"
                fill={isHighlighted('backend') ? '#0F1C22' : '#11151D'}
                stroke={isHighlighted('backend') ? accent : '#2A3344'}
                strokeWidth={isHighlighted('backend') ? 1.75 : 1}
              />
              <text
                x="230"
                y="54"
                textAnchor="middle"
                fill={accent}
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                CORE
              </text>
              <text
                x="230"
                y="70"
                textAnchor="middle"
                fill="#F0F2F5"
                fontSize="11.5"
                fontFamily="JetBrains Mono, monospace"
              >
                Backend API
              </text>
            </g>

            <g>
              <rect
                x="320"
                y="32"
                width="120"
                height="52"
                rx="1"
                fill={isHighlighted('integration') ? '#0F1C22' : '#0C1018'}
                stroke={isHighlighted('integration') ? accent : '#1B2230'}
                strokeWidth={isHighlighted('integration') ? 1.5 : 1}
              />
              <text
                x="380"
                y="55"
                textAnchor="middle"
                fill="#8F9AB0"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                CONTRACTS
              </text>
              <text
                x="380"
                y="70"
                textAnchor="middle"
                fill="#F0F2F5"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                Integration
              </text>
            </g>

            {/* Bottom row: Event Data, QA / Testing */}
            <g>
              <rect
                x="35"
                y="134"
                width="135"
                height="52"
                rx="1"
                fill={isHighlighted('data') ? '#0F1C22' : '#0C1018'}
                stroke={isHighlighted('data') ? accent : '#1B2230'}
                strokeWidth={isHighlighted('data') ? 1.5 : 1}
              />
              <text
                x="102"
                y="157"
                textAnchor="middle"
                fill="#8F9AB0"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                DISCOVERY
              </text>
              <text
                x="102"
                y="172"
                textAnchor="middle"
                fill="#F0F2F5"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                Event Data
              </text>
            </g>

            <g>
              <rect
                x="290"
                y="134"
                width="135"
                height="52"
                rx="1"
                fill={isHighlighted('qa') ? '#0F1C22' : '#0C1018'}
                stroke={isHighlighted('qa') ? accent : '#1B2230'}
                strokeWidth={isHighlighted('qa') ? 1.5 : 1}
              />
              <text
                x="357"
                y="157"
                textAnchor="middle"
                fill="#8F9AB0"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                VERIFICATION
              </text>
              <text
                x="357"
                y="172"
                textAnchor="middle"
                fill="#F0F2F5"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                QA &amp; Debug
              </text>
            </g>
          </svg>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#1B2230] pt-2.5 font-jetbrains text-[10px] text-[#8F9AB0]">
            <span>SFU Surge · StormForge</span>
            <span style={{ color: accent }}>Backend &amp; Integration</span>
          </div>
        </div>

        <div className="flex min-h-0 flex-col gap-2.5 lg:col-span-5">
          <div
            className="flex flex-wrap gap-1.5 sm:grid"
            role="listbox"
            aria-label="EventForge architecture layers"
          >
            {ARCHITECTURE_LAYERS.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  tabIndex={interactive ? 0 : -1}
                  disabled={!interactive}
                  onClick={() => setActiveId(item.id)}
                  className={`flex min-h-[40px] items-start gap-2 border px-2.5 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] sm:min-h-0 sm:w-full sm:gap-3 sm:px-3 sm:py-2.5 ${
                    selected
                      ? 'border-[#75D8E9]/55 bg-[#0D1618]'
                      : 'border-[#1B2230] bg-[#0A0D13] hover:border-[#2A3344]'
                  }`}
                >
                  <span
                    className="mt-0.5 font-jetbrains text-[10px] tabular-nums"
                    style={{ color: selected ? accent : '#8F9AB0' }}
                  >
                    {item.index}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-jetbrains text-[11px] text-[#F0F2F5] sm:hidden">
                      {item.short}
                    </span>
                    <span className="hidden text-xs font-semibold text-[#F0F2F5] sm:block">
                      {item.label}
                    </span>
                    <span className="mt-0.5 hidden text-[11px] leading-snug text-[#8F9AB0] sm:block">
                      {item.layer}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border border-[#1B2230] bg-[#0A0D13] p-3" aria-live="polite">
            <p className="font-jetbrains text-[10px] tracking-[0.1em]" style={{ color: accent }}>
              {active.layer.toUpperCase()}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#F0F2F5]">{active.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#B7C0D0]">{active.summary}</p>
            <p className="mt-2 font-jetbrains text-[10px] text-[#8F9AB0]">
              Connects · {active.connects}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
