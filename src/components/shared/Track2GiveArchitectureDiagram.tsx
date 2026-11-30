import { useState } from 'react';

interface Track2GiveArchitectureDiagramProps {
  accent?: string;
}

const NODES = [
  {
    id: 'flutter',
    label: 'Flutter Mobile Client',
    short: 'Flutter Client',
    role: 'Cross-platform mobile interfaces for surplus food tracking, donation workflows, and AI-assisted receipt capture.',
    connects: ['API Gateway'],
  },
  {
    id: 'api',
    label: 'Node.js / Express REST API',
    short: 'API Gateway',
    role: 'JWT-secured Express routes coordinating donation business logic, inventory updates, and media hand-offs.',
    connects: ['Flutter Client', 'MongoDB', 'Cloudinary', 'Gemini AI'],
  },
  {
    id: 'mongo',
    label: 'MongoDB Document Store',
    short: 'MongoDB',
    role: 'Document persistence for users, tracked items, and donation records under hackathon delivery constraints.',
    connects: ['API Gateway'],
  },
  {
    id: 'cloudinary',
    label: 'Cloudinary Media Pipeline',
    short: 'Cloudinary',
    role: 'External media storage for receipt and donation imagery, keeping MongoDB documents lean.',
    connects: ['API Gateway'],
  },
  {
    id: 'gemini',
    label: 'Gemini AI Receipt Extraction',
    short: 'Gemini AI',
    role: 'Structured extraction assistance for receipt scanning to reduce manual inventory entry friction.',
    connects: ['API Gateway'],
  },
] as const;

export function Track2GiveArchitectureDiagram({
  accent = '#75D8E9',
}: Track2GiveArchitectureDiagramProps) {
  const [activeId, setActiveId] = useState<(typeof NODES)[number]['id']>('api');
  const active = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <div className="border border-[#1B2230] bg-[#0C1018]/90 p-5 text-[#F0F2F5] sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="font-jetbrains text-xs text-[#B7C0D0]/80">
          Interactive System Topology · Track2Give
        </span>
        <span className="font-jetbrains text-xs" style={{ color: accent }}>
          Mobile · API · AI · Media
        </span>
      </div>

      <div
        className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
        role="listbox"
        aria-label="Track2Give architecture components"
      >
        {NODES.map((node) => {
          const selected = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              role="option"
              aria-selected={selected}
              onClick={() => setActiveId(node.id)}
              className={`border px-3 py-3 text-left transition-colors ${
                selected
                  ? 'border-transparent bg-[#131926]'
                  : 'border-[#1B2230] bg-[#080A0F] hover:border-[#B7C0D0]/40'
              }`}
              style={selected ? { boxShadow: `inset 0 0 0 1px ${accent}` } : undefined}
            >
              <span className="font-jetbrains text-[11px]" style={{ color: selected ? accent : '#B7C0D0' }}>
                {node.short}
              </span>
              <span className="mt-1 block text-xs text-[#F0F2F5]">{node.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 border-t border-[#1B2230] pt-4">
        <p className="font-jetbrains text-xs" style={{ color: accent }}>
          {active.label}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#B7C0D0]">{active.role}</p>
        <p className="mt-2 font-jetbrains text-[11px] text-[#B7C0D0]/75">
          Connects · {active.connects.join(' · ')}
        </p>
        <svg viewBox="0 0 420 90" className="mt-4 w-full" aria-hidden="true">
          <line x1="40" y1="45" x2="380" y2="45" stroke="rgba(183,192,208,0.25)" strokeWidth="1" />
          {[
            { id: 'flutter', x: 40 },
            { id: 'api', x: 140 },
            { id: 'mongo', x: 240 },
            { id: 'cloudinary', x: 310 },
            { id: 'gemini', x: 380 },
          ].map((node) => (
            <circle
              key={node.id}
              cx={node.x}
              cy={45}
              r={activeId === node.id ? 7 : 5}
              fill={activeId === node.id ? accent : '#1B2230'}
              stroke={accent}
              strokeWidth="1"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}
