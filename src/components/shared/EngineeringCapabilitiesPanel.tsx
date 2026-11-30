import { useEffect, useState } from 'react';
import {
  getSubsystemCapabilities,
  type SfuSubsystemId,
} from '../../data/sfuSubsystemCapabilities';

interface EngineeringCapabilitiesPanelProps {
  activeId: SfuSubsystemId;
  accent?: string;
  reducedMotion?: boolean;
  className?: string;
}

export function EngineeringCapabilitiesPanel({
  activeId,
  accent = '#648BFF',
  reducedMotion = false,
  className = '',
}: EngineeringCapabilitiesPanelProps) {
  const [visible, setVisible] = useState(true);
  const [renderedId, setRenderedId] = useState(activeId);

  useEffect(() => {
    if (activeId === renderedId) return;

    if (reducedMotion) {
      setRenderedId(activeId);
      setVisible(true);
      return;
    }

    setVisible(false);
    const timer = window.setTimeout(() => {
      setRenderedId(activeId);
      setVisible(true);
    }, 120);

    return () => window.clearTimeout(timer);
  }, [activeId, reducedMotion, renderedId]);

  const shown = getSubsystemCapabilities(renderedId);

  return (
    <aside
      className={`flex min-h-[28rem] flex-col text-[#F0F2F5] ${className}`}
      aria-live="polite"
      aria-atomic="true"
    >
      <div
        className={`transition-opacity duration-150 ease-out ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="font-jetbrains text-[11px] tracking-[0.14em] text-[#E26D63]">
          ENGINEERING CAPABILITIES
        </p>

        <p
          className="mt-3 font-jetbrains text-[11px] tracking-[0.12em]"
          style={{ color: accent }}
        >
          {shown.identifier}
        </p>

        <h3 className="mt-3 font-bodoni text-[1.65rem] leading-[1.15] text-[#F0F2F5] sm:text-[1.85rem]">
          {shown.headline}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">{shown.description}</p>

        <ol className="mt-6 space-y-0 border-t border-[#1B2230]">
          {shown.capabilities.map((capability, index) => (
            <li
              key={`${shown.id}-${capability.title}`}
              className="border-b border-[#1B2230] py-3.5"
            >
              <div className="flex gap-3.5">
                <span className="shrink-0 font-jetbrains text-[11px]" style={{ color: accent }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#F0F2F5]">{capability.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B7C0D0]">{capability.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-5 border border-[#1B2230] bg-[#0C1018]/70 px-3.5 py-3.5">
          <p className="font-jetbrains text-[10px] tracking-[0.12em] text-[#8F9AB0]">
            ENGINEERING FOCUS
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-2" aria-label={`${shown.identifier} engineering focus`}>
            {shown.engineeringFocus.map((focus) => (
              <li
                key={focus}
                className="border border-[#1B2230] bg-[#080A0F] px-2.5 py-1 font-jetbrains text-[10px] tracking-[0.04em] text-[#DCE4F2]"
              >
                {focus}
              </li>
            ))}
          </ul>
        </div>
      </div>

    </aside>
  );
}
