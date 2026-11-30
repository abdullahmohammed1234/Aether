import { useState } from 'react';
import type { SfuSubsystemId } from '../../data/sfuSubsystemCapabilities';

export type { SfuSubsystemId };

interface SfuArchitectureDiagramProps {
  accent?: string;
  /** Omit outer chrome when nested inside a parent architecture section. */
  embedded?: boolean;
  /** Controlled selection — share with Engineering Capabilities panel. */
  activeId?: SfuSubsystemId;
  onActiveIdChange?: (id: SfuSubsystemId) => void;
}

export const SFU_TOPOLOGY_NODES = [
  {
    id: 'sanctum' as const,
    label: 'Authentication, Sanctum & RBAC',
    short: 'Sanctum / RBAC',
    x: 240,
    y: 44,
    role: 'Centralized authentication and role-based access control via Laravel Sanctum, issuing verified permissions across interconnected member and executive applications.',
    connects: ['Events & Ticketing', 'Executive Admin', 'Laravel / MySQL Core'],
  },
  {
    id: 'events' as const,
    label: 'Events, Ticketing & QR Check-In',
    short: 'Events & QR',
    x: 78,
    y: 152,
    role: 'Vue.js, TypeScript, Pinia, and Tailwind CSS interfaces supporting event registration, ticket management, payment processing, and live QR-code check-in.',
    connects: ['Sanctum / RBAC', 'Laravel / MySQL Core'],
  },
  {
    id: 'admin' as const,
    label: 'Executive Administrative Workflows',
    short: 'Admin Console',
    x: 402,
    y: 152,
    role: 'Role-gated operational tooling supporting 300+ active MSA users and organizational activities involving 500+ SFU MSA members across rotating student teams.',
    connects: ['Sanctum / RBAC', 'Laravel / MySQL Core'],
  },
  {
    id: 'core' as const,
    label: 'Laravel REST API & MySQL Core',
    short: 'REST API / MySQL',
    x: 240,
    y: 236,
    role: 'PHP and Laravel REST APIs backed by relational MySQL schemas unifying member records, orders, ticket scans, and administrative state.',
    connects: ['Sanctum / RBAC', 'Events & Ticketing', 'Executive Admin'],
  },
] as const;

export function SfuArchitectureDiagram({
  accent = '#648BFF',
  embedded = false,
  activeId: controlledId,
  onActiveIdChange,
}: SfuArchitectureDiagramProps) {
  const [internalId, setInternalId] = useState<SfuSubsystemId>('sanctum');
  const activeId = controlledId ?? internalId;

  const setActiveId = (id: SfuSubsystemId) => {
    if (controlledId === undefined) {
      setInternalId(id);
    }
    onActiveIdChange?.(id);
  };

  const active = SFU_TOPOLOGY_NODES.find((n) => n.id === activeId) ?? SFU_TOPOLOGY_NODES[0];

  const strokeMuted = 'rgba(183, 192, 208, 0.24)';

  const edges: [SfuSubsystemId, SfuSubsystemId][] = [
    ['sanctum', 'events'],
    ['sanctum', 'admin'],
    ['sanctum', 'core'],
    ['events', 'core'],
    ['admin', 'core'],
  ];

  const coord = (id: SfuSubsystemId) => {
    const n = SFU_TOPOLOGY_NODES.find((item) => item.id === id)!;
    return { x: n.x, y: n.y };
  };

  return (
    <div
      className={
        embedded
          ? 'bg-transparent text-[#F0F2F5]'
          : 'border border-[#1B2230] bg-[#0C1018]/90 p-5 text-[#F0F2F5] sm:p-6'
      }
    >
      {!embedded && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-jetbrains text-xs text-[#B7C0D0]/80">
            Interactive System Topology · Select a subsystem
          </span>
          <span className="font-jetbrains text-xs tabular-nums" style={{ color: accent }}>
            300+ Active MSA Users · 500+ Members
          </span>
        </div>
      )}

      <svg
        viewBox="0 0 480 280"
        className="w-full max-w-full"
        role="group"
        aria-label="SFU MSA Digital Platform architectural subsystem diagram"
      >
        {edges.map(([a, b]) => {
          const p1 = coord(a);
          const p2 = coord(b);
          const isHighlighted = a === activeId || b === activeId;
          return (
            <line
              key={`${a}-${b}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={isHighlighted ? accent : strokeMuted}
              strokeWidth={isHighlighted ? 1.75 : 1}
              strokeDasharray={isHighlighted ? undefined : '4 4'}
            />
          );
        })}

        {SFU_TOPOLOGY_NODES.map((node) => {
          const isSelected = node.id === activeId;
          return (
            <g
              key={node.id}
              onClick={() => setActiveId(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveId(node.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`${node.short} — ${node.label}`}
              aria-pressed={isSelected}
              className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#648BFF]"
            >
              <rect
                x={node.x - 70}
                y={node.y - 20}
                width={140}
                height={40}
                rx={2}
                fill="#11151D"
                stroke={isSelected ? accent : strokeMuted}
                strokeWidth={isSelected ? 1.75 : 1}
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fill={isSelected ? '#FFFFFF' : '#F0F2F5'}
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.short}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-4 border-t border-[#1B2230] pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold">{active.label}</h3>
          <span className="font-jetbrains text-[11px] text-[#B7C0D0]/80">
            Links: {active.connects.join(' · ')}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[#B7C0D0]">{active.role}</p>
      </div>
    </div>
  );
}
