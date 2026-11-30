import { useId, useState } from 'react';

interface EventForgeArchitectureDiagramProps {
  accent?: string;
}

interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  summary: string;
  connects: string[];
}

const NODES: ArchitectureNode[] = [
  {
    id: 'clients',
    label: 'Discovery Clients',
    layer: 'Presentation',
    summary:
      'Client-facing discovery surfaces consuming event data through documented request/response contracts.',
    connects: ['api'],
  },
  {
    id: 'api',
    label: 'Backend Services',
    layer: 'Application',
    summary:
      'Core backend functionality supporting overlooked local-event discovery workflows during StormForge 2026.',
    connects: ['data', 'clients', 'integration'],
  },
  {
    id: 'integration',
    label: 'Application Integration',
    layer: 'Integration',
    summary:
      'Contracts linking backend logic with client features — emphasized to reduce parallel-team friction.',
    connects: ['api', 'clients'],
  },
  {
    id: 'data',
    label: 'Event Data Layer',
    layer: 'Data',
    summary:
      'Structured event data backing discovery endpoints, validated through iterative debugging and testing.',
    connects: ['api'],
  },
  {
    id: 'qa',
    label: 'Debugging & Testing',
    layer: 'Quality',
    summary:
      'Reproducible verification across program milestones to keep discovery flows dependable.',
    connects: ['api', 'integration'],
  },
];

export function EventForgeArchitectureDiagram({
  accent = '#75D8E9',
}: EventForgeArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState(NODES[1].id);
  const labelId = useId();
  const selected = NODES.find((n) => n.id === selectedId) ?? NODES[0];
  const related = new Set([selected.id, ...selected.connects]);

  return (
    <div className="border border-[#1B2230] bg-[#0C1018] p-5 sm:p-6">
      <p className="font-jetbrains text-xs" style={{ color: accent }}>
        System Architecture Explorer
      </p>
      <h3 className="mt-2 font-bodoni text-2xl text-[#F0F2F5]">EventForge Backend Blueprint</h3>
      <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#B7C0D0]">
        Architecture boundaries derived from verified StormForge 2026 scope: backend services,
        integration contracts, event data, and testing — without inventing unconfirmed infrastructure.
      </p>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p id={labelId} className="sr-only">
            EventForge architecture components
          </p>
          <div
            role="listbox"
            aria-labelledby={labelId}
            className="space-y-2"
          >
            {NODES.map((node) => {
              const active = node.id === selected.id;
              const linked = related.has(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => setSelectedId(node.id)}
                  className={`flex w-full items-start justify-between gap-3 border px-3.5 py-3 text-left transition-colors ${
                    active
                      ? 'border-[#648BFF] bg-[#131926]'
                      : linked
                        ? 'border-[#1B2230] bg-[#11151D]'
                        : 'border-[#1B2230] bg-[#080A0F] opacity-70'
                  }`}
                >
                  <span>
                    <span className="block font-jetbrains text-[10px] uppercase tracking-[0.08em] text-[#B7C0D0]">
                      {node.layer}
                    </span>
                    <span className="mt-1 block text-sm font-medium text-[#F0F2F5]">
                      {node.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 h-2 w-2 shrink-0 rotate-45"
                    style={{ backgroundColor: active || linked ? accent : '#1B2230' }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-[#1B2230] bg-[#080A0F] p-5">
            <p className="font-jetbrains text-[11px]" style={{ color: accent }}>
              {selected.layer}
            </p>
            <h4 className="mt-2 font-manrope text-lg font-semibold text-[#F0F2F5]">
              {selected.label}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">{selected.summary}</p>
            <p className="mt-4 font-jetbrains text-[11px] text-[#B7C0D0]/75">
              Connected: {selected.connects.map((id) => NODES.find((n) => n.id === id)?.label).join(' · ')}
            </p>
          </div>

          <svg
            viewBox="0 0 640 220"
            className="mt-4 hidden h-auto w-full md:block"
            role="img"
            aria-label="Decorative EventForge architecture relationship diagram"
          >
            <rect x="20" y="30" width="160" height="54" fill="#11151D" stroke={related.has('clients') ? accent : '#1B2230'} />
            <text x="100" y="62" textAnchor="middle" fill="#F0F2F5" fontSize="12" fontFamily="JetBrains Mono, monospace">
              Clients
            </text>
            <rect x="240" y="30" width="160" height="54" fill="#11151D" stroke={related.has('api') ? accent : '#1B2230'} />
            <text x="320" y="62" textAnchor="middle" fill="#F0F2F5" fontSize="12" fontFamily="JetBrains Mono, monospace">
              Backend
            </text>
            <rect x="460" y="30" width="160" height="54" fill="#11151D" stroke={related.has('integration') ? accent : '#1B2230'} />
            <text x="540" y="62" textAnchor="middle" fill="#F0F2F5" fontSize="12" fontFamily="JetBrains Mono, monospace">
              Integration
            </text>
            <rect x="140" y="140" width="160" height="54" fill="#11151D" stroke={related.has('data') ? accent : '#1B2230'} />
            <text x="220" y="172" textAnchor="middle" fill="#F0F2F5" fontSize="12" fontFamily="JetBrains Mono, monospace">
              Event Data
            </text>
            <rect x="340" y="140" width="160" height="54" fill="#11151D" stroke={related.has('qa') ? accent : '#1B2230'} />
            <text x="420" y="172" textAnchor="middle" fill="#F0F2F5" fontSize="12" fontFamily="JetBrains Mono, monospace">
              QA / Test
            </text>
            <path d="M180 57 H240" stroke="#1B2230" strokeWidth="1.5" />
            <path d="M400 57 H460" stroke="#1B2230" strokeWidth="1.5" />
            <path d="M320 84 V140" stroke="#1B2230" strokeWidth="1.5" />
            <path d="M320 112 H420" stroke="#1B2230" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
