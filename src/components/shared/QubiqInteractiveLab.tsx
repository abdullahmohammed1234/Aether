import { lazy, Suspense, useCallback, useEffect, useId, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const LazyQubiqBlochCanvas = lazy(() =>
  import('./QubiqBlochCanvas').then((mod) => ({ default: mod.QubiqBlochCanvas }))
);

interface QubitState {
  label: string;
  ket: string;
  theta: number; // polar angle [0, pi]
  phi: number; // azimuthal angle [0, 2pi)
  description: string;
}

const PRESET_STATES: Record<string, QubitState> = {
  zero: {
    label: '|0⟩ Basis',
    ket: '|0⟩',
    theta: 0,
    phi: 0,
    description: 'Computational ground state aligned with the +Z north pole of the Bloch sphere.',
  },
  one: {
    label: 'X · |1⟩',
    ket: '|1⟩',
    theta: Math.PI,
    phi: 0,
    description: 'Pauli-X flips |0⟩ to |1⟩ along the −Z south pole.',
  },
  plus: {
    label: 'H · |+⟩',
    ket: '(|0⟩ + |1⟩) / √2',
    theta: Math.PI / 2,
    phi: 0,
    description: 'Hadamard creates an equal superposition on the equatorial +X axis.',
  },
  minus: {
    label: 'H·Z · |−⟩',
    ket: '(|0⟩ − |1⟩) / √2',
    theta: Math.PI / 2,
    phi: Math.PI,
    description: 'Phase-flipped superposition pointing along the −X equatorial axis.',
  },
  iplus: {
    label: 'H·S · |+i⟩',
    ket: '(|0⟩ + i|1⟩) / √2',
    theta: Math.PI / 2,
    phi: Math.PI / 2,
    description: 'Phase gate (S) rotates the superposition by π/2 onto the +Y axis.',
  },
  tgate: {
    label: 'H·T · π/4',
    ket: '(|0⟩ + e^(iπ/4)|1⟩) / √2',
    theta: Math.PI / 2,
    phi: Math.PI / 4,
    description: 'T gate applies a π/4 azimuthal phase rotation used in universal quantum gate sets.',
  },
};

type QubiqModuleTab = 'bloch' | 'rag' | 'circuit' | 'errors' | 'lab' | 'architecture';

interface QubiqInteractiveLabProps {
  reducedMotion?: boolean;
  /** Heading tag to preserve sequential heading hierarchy inside host pages. */
  headingAs?: 'h2' | 'h3';
}

export function QubiqInteractiveLab({
  reducedMotion = false,
  headingAs = 'h3',
}: QubiqInteractiveLabProps) {
  const HeadingTag = headingAs;
  const [activeTab, setActiveTab] = useState<QubiqModuleTab>('bloch');
  const [selectedStateKey, setSelectedStateKey] = useState<string>('plus');
  const [thetaDeg, setThetaDeg] = useState<number>(90);
  const [phiDeg, setPhiDeg] = useState<number>(0);
  const [webglFailed, setWebglFailed] = useState(false);

  // Interactive Circuit Builder state (2-qubit visual demo)
  const [q0Gates, setQ0Gates] = useState<string[]>(['H', 'T']);
  const [q1Gates, setQ1Gates] = useState<string[]>(['I', 'X']);

  // Interactive Error Playground state
  const [noiseRate, setNoiseRate] = useState<number>(20);
  const [errorModel, setErrorModel] = useState<'depolarizing' | 'bit-flip' | 'phase-damping'>(
    'depolarizing'
  );

  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  const handleWebglError = useCallback(() => {
    setWebglFailed(true);
  }, []);

  const activate3D = useCallback(() => {
    setWebglReady(true);
  }, []);

  const applyPreset = (key: string) => {
    const preset = PRESET_STATES[key];
    if (!preset) return;
    setSelectedStateKey(key);
    setThetaDeg(Math.round((preset.theta * 180) / Math.PI));
    setPhiDeg(Math.round((preset.phi * 180) / Math.PI));
    setWebglReady(true);
  };

  // Defer WebGL / Three.js initialization until visible and idle after initial paint,
  // avoiding blocking LCP & TBT on mobile load while upgrading seamlessly.
  useEffect(() => {
    if (activeTab !== 'bloch' || webglReady || webglFailed) return;
    const container = canvasWrapRef.current;
    if (!container) return;

    let idleId: number | null = null;
    let timerId: number | null = null;
    let cancelled = false;

    const scheduleUpgrade = () => {
      if (cancelled) return;
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      const delay = window.innerWidth < 768 ? 4500 : 2600;
      timerId = window.setTimeout(() => {
        if (cancelled) return;
        if (typeof win.requestIdleCallback === 'function') {
          idleId = win.requestIdleCallback(
            () => {
              if (!cancelled) setWebglReady(true);
            },
            { timeout: 1200 }
          );
        } else {
          setWebglReady(true);
        }
      }, delay);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          scheduleUpgrade();
        }
      },
      { rootMargin: '80px', threshold: 0.05 }
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (timerId != null) window.clearTimeout(timerId);
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId != null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
    };
  }, [activeTab, webglReady, webglFailed]);

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const prob0 = Math.cos(thetaRad / 2) ** 2;
  const prob1 = Math.sin(thetaRad / 2) ** 2;

  const toggleGate = (qubit: 0 | 1, slotIdx: number) => {
    const cycle = ['I', 'H', 'X', 'Y', 'Z', 'T'];
    const updater = qubit === 0 ? setQ0Gates : setQ1Gates;
    updater((prev) =>
      prev.map((g, i) => (i === slotIdx ? cycle[(cycle.indexOf(g) + 1) % cycle.length] : g))
    );
  };

  // Derive illustrative measurement distribution from the 2-qubit gate demo
  const hasSuperpositionQ0 = q0Gates.includes('H');
  const hasFlipQ0 = q0Gates.filter((g) => g === 'X' || g === 'Y').length % 2 === 1;
  const hasSuperpositionQ1 = q1Gates.includes('H');
  const hasFlipQ1 = q1Gates.filter((g) => g === 'X' || g === 'Y').length % 2 === 1;

  const q0P1 = hasSuperpositionQ0 ? 0.5 : hasFlipQ0 ? 1 : 0;
  const q1P1 = hasSuperpositionQ1 ? 0.5 : hasFlipQ1 ? 1 : 0;
  const labDistribution = [
    { state: '|00⟩', prob: (1 - q0P1) * (1 - q1P1) },
    { state: '|01⟩', prob: (1 - q0P1) * q1P1 },
    { state: '|10⟩', prob: q0P1 * (1 - q1P1) },
    { state: '|11⟩', prob: q0P1 * q1P1 },
  ];

  // Decoherence fidelity illustration
  const coherenceFactor = Math.max(0.08, 1 - (noiseRate / 100) * (errorModel === 'depolarizing' ? 0.85 : 0.72));

  const tabs: { id: QubiqModuleTab; index: string; label: string }[] = [
    { id: 'bloch', index: '01', label: '3D Bloch Sphere' },
    { id: 'rag', index: '02', label: 'AI Tutor & RAG' },
    { id: 'circuit', index: '03', label: 'Circuit Builder' },
    { id: 'errors', index: '04', label: 'Error Playground' },
    { id: 'lab', index: '05', label: 'Virtual Lab' },
    { id: 'architecture', index: '06', label: 'System Architecture' },
  ];

  return (
    <div className="border border-[#1B2230] bg-[#0B0E16]">
      {/* Module Switcher */}
      <div className="border-b border-[#1B2230] bg-[#0F1420] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-jetbrains text-[11px] text-[#75D8E9]">
            Interactive Platform Architecture Explorer · IAT 111
          </span>
          <span className="font-jetbrains text-[11px] text-[#B7C0D0]/70">
            6 Core Learning Modules
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Qubiq modules">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`qubiq-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`qubiq-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`border px-3 py-1.5 font-jetbrains text-[11px] transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#648BFF] bg-[#648BFF] font-medium text-[#080A0F]'
                    : 'border-[#1B2230] bg-[#080A0F] text-[#B7C0D0] hover:border-[#B7C0D0]/45 hover:text-[#F0F2F5]'
                }`}
              >
                {tab.index} · {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Module 01: Real-time 3D Bloch Sphere */}
      {activeTab === 'bloch' && (
        <div
          id="qubiq-panel-bloch"
          role="tabpanel"
          aria-labelledby="qubiq-tab-bloch"
          className="grid lg:grid-cols-12"
        >
          <div
            ref={canvasWrapRef}
            onPointerDown={activate3D}
            className="relative border-b border-[#1B2230] bg-[#07090F] lg:col-span-7 lg:border-r lg:border-b-0"
          >
            {webglReady && !webglFailed ? (
              <Suspense
                fallback={
                  <BlochFallbackSvg thetaDeg={thetaDeg} phiDeg={phiDeg} prob0={prob0} prob1={prob1} />
                }
              >
                <LazyQubiqBlochCanvas
                  thetaDeg={thetaDeg}
                  phiDeg={phiDeg}
                  reducedMotion={reducedMotion}
                  onWebglError={handleWebglError}
                />
              </Suspense>
            ) : (
              <BlochFallbackSvg thetaDeg={thetaDeg} phiDeg={phiDeg} prob0={prob0} prob1={prob1} />
            )}

            <div className="pointer-events-none absolute top-4 left-4 font-jetbrains text-[10px] text-[#B7C0D0]/80">
              <div>+Z |0⟩ · −Z |1⟩ · +X |+⟩ · +Y |+i⟩</div>
            </div>
            <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#1B2230]/80 bg-[#080A0F]/80 px-3 py-2 font-jetbrains text-[11px]">
              <span className="text-[#75D8E9]">
                θ = {thetaDeg}° · φ = {phiDeg}°
              </span>
              <span className="text-[#F0F2F5] tabular-nums">
                P(|0⟩) {Math.round(prob0 * 100)}% · P(|1⟩) {Math.round(prob1 * 100)}%
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
            <div>
              <p className="font-jetbrains text-xs text-[#648BFF]">Interactive Qubit Viewer</p>
              <HeadingTag className="mt-2 font-bodoni text-2xl text-[#F0F2F5]">
                Real-Time 3D Bloch Sphere
              </HeadingTag>
              <p className="mt-2 text-xs leading-relaxed text-[#B7C0D0]">
                Inspect how single-qubit gates rotate the quantum state vector across polar (θ) and
                azimuthal phase (φ) coordinates in Three.js.
              </p>

              {/* Preset Gate Buttons */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                {Object.entries(PRESET_STATES).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => applyPreset(key)}
                    className={`border px-2.5 py-2 font-jetbrains text-[11px] transition-colors ${
                      selectedStateKey === key
                        ? 'border-[#75D8E9] bg-[#131B2A] text-[#F0F2F5]'
                        : 'border-[#1B2230] bg-[#080A0F] text-[#B7C0D0] hover:border-[#648BFF]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Manual Polar / Phase Sliders */}
              <div className="mt-5 space-y-3 border-t border-[#1B2230] pt-4">
                <label className="block">
                  <div className="flex justify-between font-jetbrains text-[11px] text-[#B7C0D0]">
                    <span>Polar Angle θ (Superposition)</span>
                    <span className="text-[#F0F2F5] tabular-nums">{thetaDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={180}
                    value={thetaDeg}
                    onChange={(e) => {
                      activate3D();
                      setSelectedStateKey('custom');
                      setThetaDeg(Number(e.target.value));
                    }}
                    className="mt-1.5 w-full accent-[#648BFF]"
                  />
                </label>

                <label className="block">
                  <div className="flex justify-between font-jetbrains text-[11px] text-[#B7C0D0]">
                    <span>Azimuthal Phase φ</span>
                    <span className="text-[#F0F2F5] tabular-nums">{phiDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={phiDeg}
                    onChange={(e) => {
                      activate3D();
                      setSelectedStateKey('custom');
                      setPhiDeg(Number(e.target.value));
                    }}
                    className="mt-1.5 w-full accent-[#75D8E9]"
                  />
                </label>
              </div>
            </div>

            <div className="mt-5 border-t border-[#1B2230] pt-4">
              <p className="font-jetbrains text-[11px] text-[#75D8E9]">
                {PRESET_STATES[selectedStateKey]?.ket ?? `cos(${Math.round(thetaDeg / 2)}°)|0⟩ + e^(i${phiDeg}°)sin(${Math.round(thetaDeg / 2)}°)|1⟩`}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#B7C0D0]">
                {PRESET_STATES[selectedStateKey]?.description ??
                  'Custom pure qubit state vector positioned directly on the Bloch sphere surface.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Module 02: AI Quantum Tutor & RAG Architecture */}
      {activeTab === 'rag' && (
        <div id="qubiq-panel-rag" role="tabpanel" aria-labelledby="qubiq-tab-rag" className="p-6 sm:p-8">
          <p className="font-jetbrains text-xs text-[#648BFF]">
            02 · AI Quantum Tutor · Retrieval-Augmented Generation (RAG)
          </p>
          <HeadingTag className="mt-2 font-bodoni text-2xl text-[#F0F2F5] sm:text-3xl">
            Grounded Quantum Computing Explanations
          </HeadingTag>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B7C0D0]">
            Rather than relying on ungrounded responses, Qubiq’s AI Quantum Tutor connects a
            FastAPI question endpoint to a LangChain + FAISS retrieval index before invoking Google
            Gemini to synthesize clear, learner-oriented explanations.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Learner Query',
                stack: 'React 18 UI → FastAPI',
                detail: 'Submits conceptual questions about qubits, superposition, gates, or errors to the AI question endpoint.',
              },
              {
                step: '02',
                title: 'Vector Retrieval',
                stack: 'LangChain + FAISS',
                detail: 'Embeds the query and retrieves top-matching passages from the ingested quantum knowledge base.',
              },
              {
                step: '03',
                title: 'Grounded Generation',
                stack: 'Google Gemini',
                detail: 'Synthesizes structured answers anchored directly in the retrieved quantum computing documents.',
              },
              {
                step: '04',
                title: 'Knowledge Ingestion',
                stack: 'Ingestion Endpoint',
                detail: 'Dedicated FastAPI ingestion route supports indexing and updating the FAISS knowledge base.',
              },
            ].map((item) => (
              <div key={item.step} className="border border-[#1B2230] bg-[#11151D] p-5">
                <div className="flex items-baseline justify-between font-jetbrains text-[11px]">
                  <span className="text-[#75D8E9]">{item.step}</span>
                  <span className="text-[#B7C0D0]/75">{item.stack}</span>
                </div>
                <h4 className="mt-3 text-sm font-semibold text-[#F0F2F5]">{item.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#B7C0D0]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Module 03: Visual Quantum Circuit Builder */}
      {activeTab === 'circuit' && (
        <div id="qubiq-panel-circuit" role="tabpanel" aria-labelledby="qubiq-tab-circuit" className="p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-jetbrains text-xs text-[#75D8E9]">
                03 · Visual Quantum Circuit Builder
              </p>
              <HeadingTag className="mt-2 font-bodoni text-2xl text-[#F0F2F5] sm:text-3xl">
                Interactive Gate Rail Concept Model
              </HeadingTag>
            </div>
            <button
              type="button"
              onClick={() => {
                setQ0Gates(['H', 'T']);
                setQ1Gates(['I', 'X']);
              }}
              className="inline-flex items-center gap-1.5 border border-[#1B2230] bg-[#11151D] px-3 py-1.5 font-jetbrains text-[11px] text-[#B7C0D0] hover:border-[#648BFF] hover:text-[#F0F2F5]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Gates
            </button>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B7C0D0]">
            Click any gate slot below to cycle through quantum gates (I, H, X, Y, Z, T) and inspect
            how the circuit translates into basis-state measurement probabilities—illustrating the
            interaction pattern of Qubiq’s circuit builder backed by Qiskit and fallback simulation.
          </p>

          <div className="mt-6 space-y-4 border border-[#1B2230] bg-[#080A0F] p-5">
            {[
              { label: 'q[0]', gates: q0Gates, idx: 0 as const },
              { label: 'q[1]', gates: q1Gates, idx: 1 as const },
            ].map((wire) => (
              <div key={wire.label} className="flex items-center gap-4">
                <span className="w-12 shrink-0 font-jetbrains text-xs text-[#75D8E9]">
                  {wire.label} |0⟩
                </span>
                <div className="relative flex flex-1 items-center gap-4">
                  <div aria-hidden="true" className="absolute right-0 left-0 h-px bg-[#1B2230]" />
                  {wire.gates.map((gate, slotIdx) => (
                    <button
                      key={`${wire.label}-${slotIdx}`}
                      type="button"
                      onClick={() => toggleGate(wire.idx, slotIdx)}
                      aria-label={`Change gate ${slotIdx + 1} on ${wire.label}, currently ${gate}`}
                      className={`relative z-10 flex h-11 w-14 items-center justify-center border font-jetbrains text-sm font-semibold transition-colors ${
                        gate === 'I'
                          ? 'border-[#1B2230] bg-[#0D1119] text-[#B7C0D0]/80 hover:border-[#648BFF]'
                          : 'border-[#648BFF] bg-[#141D30] text-[#F0F2F5] hover:border-[#75D8E9]'
                      }`}
                    >
                      {gate}
                    </button>
                  ))}
                  <span className="relative z-10 ml-auto border border-[#1B2230] bg-[#11151D] px-3 py-2 font-jetbrains text-[11px] text-[#B7C0D0]">
                    Measure
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {labDistribution.map((bar) => (
              <div key={bar.state} className="border border-[#1B2230] bg-[#11151D] p-3.5">
                <div className="flex items-baseline justify-between font-jetbrains text-xs">
                  <span className="text-[#F0F2F5]">{bar.state}</span>
                  <span className="text-[#75D8E9] tabular-nums">{Math.round(bar.prob * 100)}%</span>
                </div>
                <div className="mt-2.5 h-1.5 w-full bg-[#1B2230]">
                  <div
                    className="h-full bg-[#648BFF] transition-all duration-200"
                    style={{ width: `${Math.round(bar.prob * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Module 04: Quantum Error Playground */}
      {activeTab === 'errors' && (
        <div id="qubiq-panel-errors" role="tabpanel" aria-labelledby="qubiq-tab-errors" className="p-6 sm:p-8">
          <p className="font-jetbrains text-xs text-[#9575E8]">
            04 · Quantum Error Playground · Noise &amp; Decoherence
          </p>
          <HeadingTag className="mt-2 font-bodoni text-2xl text-[#F0F2F5] sm:text-3xl">
            Exploring Quantum Errors &amp; State Decoherence
          </HeadingTag>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B7C0D0]">
            Real quantum hardware is sensitive to environmental noise. Qubiq’s Quantum Error
            Playground lets learners experiment with error channels and see how decoherence shrinks
            the Bloch vector toward a mixed state.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-12">
            <div className="space-y-4 border border-[#1B2230] bg-[#11151D] p-5 md:col-span-6">
              <div className="flex flex-wrap gap-2">
                {(['depolarizing', 'bit-flip', 'phase-damping'] as const).map((model) => (
                  <button
                    key={model}
                    type="button"
                    onClick={() => setErrorModel(model)}
                    className={`border px-3 py-1.5 font-jetbrains text-[11px] transition-colors ${
                      errorModel === model
                        ? 'border-[#9575E8] bg-[#9575E8] font-medium text-[#080A0F]'
                        : 'border-[#1B2230] bg-[#080A0F] text-[#B7C0D0] hover:border-[#9575E8]'
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
              <label className="block pt-2">
                <div className="flex justify-between font-jetbrains text-xs text-[#B7C0D0]">
                  <span>Noise Channel Strength</span>
                  <span className="text-[#F0F2F5] tabular-nums">{noiseRate}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={noiseRate}
                  onChange={(e) => setNoiseRate(Number(e.target.value))}
                  className="mt-2 w-full accent-[#9575E8]"
                />
              </label>
            </div>

            <div className="flex flex-col justify-between border border-[#1B2230] bg-[#080A0F] p-5 md:col-span-6">
              <div>
                <span className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
                  Conceptual Bloch Vector Purity ({errorModel})
                </span>
                <p className="mt-2 font-antonio text-4xl font-bold text-[#F0F2F5] tabular-nums">
                  {Math.round(coherenceFactor * 100)}% Retained
                </p>
              </div>
              <div className="mt-4 h-2 w-full bg-[#1B2230]">
                <div
                  className="h-full bg-[#9575E8] transition-all duration-200"
                  style={{ width: `${Math.round(coherenceFactor * 100)}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-[#B7C0D0]">
                Illustrative concept model showing how increasing {errorModel} noise contracts
                coherent quantum superposition toward classical uncertainty.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Module 05: Virtual Quantum Lab */}
      {activeTab === 'lab' && (
        <div id="qubiq-panel-lab" role="tabpanel" aria-labelledby="qubiq-tab-lab" className="p-6 sm:p-8">
          <p className="font-jetbrains text-xs text-[#75D8E9]">
            05 · Virtual Quantum Lab · Experimentation &amp; Result Visualization
          </p>
          <HeadingTag className="mt-2 font-bodoni text-2xl text-[#F0F2F5] sm:text-3xl">
            Qiskit Execution With Fallback Simulation
          </HeadingTag>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B7C0D0]">
            The Virtual Quantum Lab executes user-defined circuits through the FastAPI simulation
            endpoint powered by Qiskit—automatically supporting fallback simulation—and plots state
            distributions using Recharts on the React 18 frontend.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                title: 'Experiment Definition',
                body: 'Learners configure multi-gate quantum circuits and submit execution requests from the React interface.',
              },
              {
                title: 'Qiskit + Fallback Engine',
                body: 'FastAPI routes circuit jobs to Qiskit for simulation, with a built-in fallback simulation path to preserve continuity.',
              },
              {
                title: 'Visual Result Inspection',
                body: 'Outcome distributions and state visualizations are charted in Recharts alongside guided explanations.',
              },
            ].map((card) => (
              <div key={card.title} className="border border-[#1B2230] bg-[#11151D] p-5">
                <h4 className="text-sm font-semibold text-[#F0F2F5]">{card.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[#B7C0D0]">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Module 06: Full-Stack Frontend / Backend / AI Architecture */}
      {activeTab === 'architecture' && (
        <div id="qubiq-panel-architecture" role="tabpanel" aria-labelledby="qubiq-tab-architecture" className="p-6 sm:p-8">
          <p className="font-jetbrains text-xs text-[#648BFF]">
            06 · Full-Stack &amp; AI Architecture Blueprint
          </p>
          <HeadingTag className="mt-2 font-bodoni text-2xl text-[#F0F2F5] sm:text-3xl">
            React 18 · FastAPI · LangChain/FAISS/Gemini · Qiskit
          </HeadingTag>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            <div className="border border-[#1B2230] bg-[#11151D] p-5">
              <p className="font-jetbrains text-[11px] text-[#75D8E9]">Frontend Layer</p>
              <h4 className="mt-2 text-base font-semibold text-[#F0F2F5]">
                React 18 + Vite Application
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#B7C0D0]">
                <li>— Three.js &amp; @react-three/fiber for 3D Bloch sphere</li>
                <li>— React Router for modular learning pages</li>
                <li>— Framer Motion for interface transitions</li>
                <li>— Recharts for Virtual Lab experiment results</li>
              </ul>
            </div>

            <div className="border border-[#1B2230] bg-[#11151D] p-5">
              <p className="font-jetbrains text-[11px] text-[#648BFF]">Backend API Layer</p>
              <h4 className="mt-2 text-base font-semibold text-[#F0F2F5]">
                Python + FastAPI Endpoints
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#B7C0D0]">
                <li>— AI quantum tutor question endpoint</li>
                <li>— Quantum circuit simulation endpoint</li>
                <li>— System health &amp; status endpoints</li>
                <li>— Knowledge-base ingestion endpoint</li>
              </ul>
            </div>

            <div className="border border-[#1B2230] bg-[#11151D] p-5">
              <p className="font-jetbrains text-[11px] text-[#9575E8]">AI &amp; Simulation Core</p>
              <h4 className="mt-2 text-base font-semibold text-[#F0F2F5]">
                RAG + Quantum Engines
              </h4>
              <ul className="mt-3 space-y-2 text-xs text-[#B7C0D0]">
                <li>— LangChain orchestration pipeline</li>
                <li>— FAISS vector similarity knowledge store</li>
                <li>— Google Gemini language generation</li>
                <li>— Qiskit simulator with fallback support</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function BlochFallbackSvg({
  thetaDeg,
  phiDeg,
  prob0,
  prob1,
}: {
  thetaDeg: number;
  phiDeg: number;
  prob0: number;
  prob1: number;
}) {
  const th = (thetaDeg * Math.PI) / 180;
  const ph = (phiDeg * Math.PI) / 180;
  const r = 98;
  const bx = Math.sin(th) * Math.cos(ph);
  const by = Math.sin(th) * Math.sin(ph);
  const bz = Math.cos(th);
  const cx = 180;
  const cy = 155;
  const tipX = cx + r * (by * 0.85 + bx * 0.38);
  const tipY = cy - r * (bz * 0.92 - bx * 0.2);

  return (
    <div className="flex h-[340px] w-full items-center justify-center sm:h-[400px]">
      <svg
        viewBox="0 0 360 310"
        className="h-full max-h-[320px] w-full max-w-[360px]"
        role="img"
        aria-label={`Bloch sphere state vector at theta ${thetaDeg} degrees, phi ${phiDeg} degrees, probabilities ${Math.round(prob0 * 100)}% zero and ${Math.round(prob1 * 100)}% one`}
      >
        <defs>
          <radialGradient id="qFallbackGlow" cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#648BFF" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#75D8E9" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#07090F" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r="132" fill="url(#qFallbackGlow)" />
        <circle cx={cx} cy={cy} r={r} fill="#11192A" fillOpacity="0.32" stroke="#2A3548" strokeWidth="1.2" />
        <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.34} fill="none" stroke="#648BFF" strokeOpacity="0.55" strokeWidth="1.2" />
        <ellipse cx={cx} cy={cy} rx={r * 0.34} ry={r} fill="none" stroke="#B7C0D0" strokeOpacity="0.2" strokeWidth="1" />
        <line x1={cx} y1={cy - 116} x2={cx} y2={cy + 116} stroke="#75D8E9" strokeOpacity="0.48" strokeDasharray="3 3" />
        <line x1={cx - 116} y1={cy} x2={cx + 116} y2={cy} stroke="#648BFF" strokeOpacity="0.45" strokeDasharray="3 3" />
        <line x1={cx - 44} y1={cy + 24} x2={cx + 44} y2={cy - 24} stroke="#9575E8" strokeOpacity="0.42" strokeDasharray="3 3" />
        <line x1={cx} y1={cy} x2={tipX} y2={tipY} stroke="#75D8E9" strokeWidth="2.2" />
        <circle cx={tipX} cy={tipY} r="9" fill="#75D8E9" fillOpacity="0.28" />
        <circle cx={tipX} cy={tipY} r="4.8" fill="#F0F2F5" />
        <circle cx={cx} cy={cy} r="2.8" fill="#B7C0D0" />
        <text x={cx - 8} y={cy - 122} fill="#8F9AB0" fontFamily="JetBrains Mono, monospace" fontSize="10">|0⟩</text>
        <text x={cx - 8} y={cy + 132} fill="#8F9AB0" fontFamily="JetBrains Mono, monospace" fontSize="10">|1⟩</text>
        <text x={cx + 120} y={cy + 4} fill="#75D8E9" fontFamily="JetBrains Mono, monospace" fontSize="10">|+⟩</text>
      </svg>
    </div>
  );
}
