import { useId, useState } from 'react';

/**
 * Cinematic showcase composition for Qubiq.
 * Represents verified product modules from the IAT 111 case study:
 * 3D Bloch sphere viewer, RAG AI tutor, circuit builder, error playground, virtual lab.
 * Lightweight SVG/UI visualization — not a substitute for the full interactive lab.
 */

const MODULES = [
  {
    id: 'bloch',
    index: '01',
    title: '3D Qubit Viewer',
    detail: 'Real-time Bloch sphere state inspection (Three.js).',
  },
  {
    id: 'rag',
    index: '02',
    title: 'AI Quantum Tutor',
    detail: 'RAG pipeline — LangChain, FAISS, Gemini.',
  },
  {
    id: 'circuit',
    index: '03',
    title: 'Circuit Builder',
    detail: 'Visual quantum gate assembly and simulation.',
  },
  {
    id: 'errors',
    index: '04',
    title: 'Error Playground',
    detail: 'Noise, decoherence, and error-model exploration.',
  },
  {
    id: 'lab',
    index: '05',
    title: 'Virtual Quantum Lab',
    detail: 'Qiskit experiments with fallback simulation.',
  },
] as const;

const GATES = ['H', 'X', 'Z', 'T', 'CNOT'] as const;

/** Verified Bloch states matching QubiqInteractiveLab presets. */
const BLOCH_PRESETS = {
  zero: {
    label: '|0⟩',
    ket: '|0⟩',
    note: 'θ = 0 · φ = 0',
    detail: 'Computational ground state · +Z',
    tip: { x: 0, y: -1 },
  },
  one: {
    label: '|1⟩',
    ket: '|1⟩',
    note: 'θ = π · φ = 0',
    detail: 'Excited state · −Z',
    tip: { x: 0, y: 1 },
  },
  plus: {
    label: '|+⟩',
    ket: '|+⟩ · H · |0⟩',
    note: 'θ = π/2 · φ = 0',
    detail: 'Equal superposition · +X',
    tip: { x: 1, y: 0 },
  },
} as const;

type BlochKey = keyof typeof BLOCH_PRESETS;

interface QubiqShowcaseVisualizationProps {
  accent?: string;
  interactive?: boolean;
  className?: string;
}

export function QubiqShowcaseVisualization({
  accent = '#648BFF',
  interactive = true,
  className = '',
}: QubiqShowcaseVisualizationProps) {
  const [activeModule, setActiveModule] = useState<(typeof MODULES)[number]['id']>('bloch');
  const [blochKey, setBlochKey] = useState<BlochKey>('plus');
  const labelId = useId();
  const uid = useId().replace(/:/g, '');
  const active = MODULES.find((m) => m.id === activeModule) ?? MODULES[0];
  const bloch = BLOCH_PRESETS[blochKey];

  const cx = 160;
  const cy = 150;
  const r = 78;
  const tipX = cx + bloch.tip.x * r * 0.92;
  const tipY = cy + bloch.tip.y * r * 0.92;

  return (
    <div
      className={`flex h-full flex-col sm:border sm:border-[#1B2230] sm:bg-[#080A0F] sm:p-4 ${className}`}
      aria-labelledby={labelId}
    >
      <header className="shrink-0 pb-3">
        <p
          className="font-jetbrains text-[11px] tracking-[0.14em]"
          style={{ color: accent }}
        >
          PRODUCT SURFACE · FIVE LEARNING MODULES
        </p>
        <h3
          id={labelId}
          className="mt-1.5 max-w-3xl font-antonio text-xl font-bold leading-tight tracking-tight text-[#F0F2F5] sm:mt-2 sm:text-[1.75rem]"
        >
          Quantum intuition. Interactive learning.
        </h3>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#B7C0D0] sm:mt-2">
          Qubiq connects a React learning client to a FastAPI backend for Bloch-sphere
          visualization, RAG tutoring, circuit construction, error exploration, and Qiskit
          lab experiments.
        </p>
      </header>

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12 lg:gap-4">
        <div className="relative overflow-hidden border border-[#1B2230] bg-[#0A0D13] lg:col-span-7">
          <div className="mx-auto max-w-[250px] sm:max-w-none">
            <svg
              viewBox="0 0 320 300"
              className="h-auto w-full"
              role="img"
              aria-label={`Bloch sphere showing ${bloch.label} with ${bloch.note}`}
            >
              <defs>
                <radialGradient id={`qGlow-${uid}`} cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
                  <stop offset="55%" stopColor="#75D8E9" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#0A0D13" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`qWire-${uid}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#75D8E9" stopOpacity="0.7" />
                  <stop offset="100%" stopColor={accent} stopOpacity="0.2" />
                </linearGradient>
              </defs>

              <rect width="320" height="300" fill="#0A0D13" />
              <circle cx={cx} cy={cy} r="120" fill={`url(#qGlow-${uid})`} />

              <ellipse
                cx={cx}
                cy={cy}
                rx={r}
                ry={r}
                fill="none"
                stroke="#2A3344"
                strokeWidth="1.25"
              />
              <ellipse
                cx={cx}
                cy={cy}
                rx={r}
                ry={r * 0.34}
                fill="none"
                stroke="#1B2230"
                strokeWidth="1"
              />
              <ellipse
                cx={cx}
                cy={cy}
                rx={r * 0.34}
                ry={r}
                fill="none"
                stroke="#1B2230"
                strokeWidth="1"
              />

              <line
                x1={cx}
                y1={cy - r - 14}
                x2={cx}
                y2={cy + r + 14}
                stroke="#2A3344"
                strokeWidth="1"
              />
              <line
                x1={cx - r - 14}
                y1={cy}
                x2={cx + r + 14}
                y2={cy}
                stroke="#2A3344"
                strokeWidth="1"
              />
              <text
                x={cx}
                y={cy - r - 20}
                textAnchor="middle"
                fill={blochKey === 'zero' ? '#75D8E9' : '#B7C0D0'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
              >
                |0⟩
              </text>
              <text
                x={cx}
                y={cy + r + 28}
                textAnchor="middle"
                fill={blochKey === 'one' ? '#75D8E9' : '#B7C0D0'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
              >
                |1⟩
              </text>
              <text
                x={cx + r + 22}
                y={cy + 4}
                fill={blochKey === 'plus' ? '#75D8E9' : '#B7C0D0'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
              >
                |+⟩
              </text>

              <line
                x1={cx}
                y1={cy}
                x2={tipX}
                y2={tipY}
                stroke={`url(#qWire-${uid})`}
                strokeWidth="2.5"
              />
              <circle cx={cx} cy={cy} r="3.5" fill="#F0F2F5" />
              <circle cx={tipX} cy={tipY} r="5" fill={accent} stroke="#F0F2F5" strokeWidth="1" />

              <g className="hidden sm:block">
                <rect x="12" y="12" width="128" height="36" fill="#11151D" stroke="#1B2230" />
                <text
                  x="22"
                  y="27"
                  fill={accent}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                >
                  BLOCH SPHERE
                </text>
                <text
                  x="22"
                  y="40"
                  fill="#B7C0D0"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                >
                  {bloch.ket}
                </text>

                <rect x="150" y="248" width="158" height="36" fill="#11151D" stroke="#1B2230" />
                <text
                  x="160"
                  y="263"
                  fill="#75D8E9"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                >
                  {bloch.note}
                </text>
                <text
                  x="160"
                  y="276"
                  fill="#B7C0D0"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                >
                  {bloch.detail}
                </text>
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-[#1B2230] bg-[#0C1018] px-3 py-2 font-jetbrains text-[10px] sm:hidden">
            <div>
              <p style={{ color: accent }}>BLOCH SPHERE</p>
              <p className="mt-0.5 text-[#F0F2F5]">{bloch.ket}</p>
            </div>
            <div className="text-right">
              <p className="text-[#75D8E9]">{bloch.note}</p>
              <p className="mt-0.5 text-[#B7C0D0]">{bloch.detail}</p>
            </div>
          </div>

          <div
            className="flex flex-wrap gap-1.5 border-t border-[#1B2230] p-2"
            role="group"
            aria-label="Bloch sphere state presets"
          >
            {(Object.keys(BLOCH_PRESETS) as BlochKey[]).map((key) => {
              const preset = BLOCH_PRESETS[key];
              const pressed = key === blochKey;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={pressed}
                  tabIndex={interactive ? 0 : -1}
                  disabled={!interactive}
                  onClick={() => {
                    setBlochKey(key);
                    setActiveModule('bloch');
                  }}
                  className={`min-h-[40px] flex-1 border px-2.5 py-1.5 font-jetbrains text-[11px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] sm:min-h-0 sm:flex-initial sm:text-[10px] ${pressed
                    ? 'border-[#648BFF]/60 bg-[#12182A] text-[#F0F2F5]'
                    : 'border-[#1B2230] bg-[#0A0D13] text-[#8F9AB0] hover:border-[#2A3344]'
                    }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex min-h-0 flex-col gap-2.5 lg:col-span-5 lg:gap-3">
          <div
            className="flex flex-wrap gap-1.5 sm:grid"
            role="listbox"
            aria-label="Qubiq learning modules"
            aria-activedescendant={`qubiq-module-${activeModule}`}
          >
            {MODULES.map((module) => {
              const pressed = module.id === activeModule;
              return (
                <button
                  key={module.id}
                  id={`qubiq-module-${module.id}`}
                  type="button"
                  role="option"
                  aria-selected={pressed}
                  tabIndex={interactive ? 0 : -1}
                  disabled={!interactive}
                  onClick={() => setActiveModule(module.id)}
                  className={`flex min-h-[38px] items-start gap-2 border px-2.5 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] sm:min-h-0 sm:w-full sm:gap-3 sm:px-3 sm:py-2.5 ${pressed
                    ? 'border-[#648BFF]/55 bg-[#12182A]'
                    : 'border-[#1B2230] bg-[#0A0D13] hover:border-[#2A3344]'
                    }`}
                >
                  <span
                    className="mt-0.5 font-jetbrains text-[10px] tabular-nums"
                    style={{ color: pressed ? accent : '#8F9AB0' }}
                  >
                    {module.index}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold text-[#F0F2F5] sm:text-xs">
                      {module.title}
                    </span>
                    <span className="mt-0.5 hidden text-[11px] leading-snug text-[#8F9AB0] sm:block">
                      {module.detail}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border border-[#1B2230] bg-[#0A0D13] p-3" aria-live="polite">
            <p className="font-jetbrains text-[10px] tracking-[0.12em] text-[#75D8E9]">
              ACTIVE MODULE
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#F0F2F5]">{active.title}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#B7C0D0]">{active.detail}</p>
          </div>
        </div>
      </div>

      <div
        className={`mt-3 shrink-0 border p-3 sm:p-3.5 ${activeModule === 'circuit'
          ? 'border-[#648BFF]/45 bg-[#0D1320]'
          : 'border-[#1B2230] bg-[#0A0D13]'
          }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-jetbrains text-[10px] tracking-[0.12em] text-[#8F9AB0]">
            CIRCUIT BUILDER · GATE RAIL CONCEPT
          </p>
          <p className="font-jetbrains text-[10px] text-[#75D8E9]">Qiskit + fallback sim</p>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="font-jetbrains text-[11px] text-[#75D8E9]">q[0] |0⟩</span>
          <div className="relative flex flex-1 flex-wrap items-center gap-2">
            <div
              aria-hidden="true"
              className="absolute top-1/2 right-0 left-0 hidden h-px -translate-y-1/2 bg-[#1B2230] sm:block"
            />
            {GATES.map((gate) => (
              <span
                key={gate}
                className="relative z-10 flex h-9 min-w-[2.5rem] items-center justify-center border border-[#648BFF]/45 bg-[#141D30] px-2 font-jetbrains text-xs font-semibold text-[#F0F2F5]"
              >
                {gate}
              </span>
            ))}
            <span className="relative z-10 border border-[#1B2230] bg-[#11151D] px-2.5 py-2 font-jetbrains text-[10px] text-[#B7C0D0]">
              Measure
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
