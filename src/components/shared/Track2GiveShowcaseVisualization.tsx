import { useId, useState } from 'react';
import { PORTFOLIO_ASSETS } from '../../data/portfolioData';

/**
 * Cinematic showcase composition for Track2Give.
 * Uses verified product screenshots and StormHacks / UN SDG claims only.
 */

const PRODUCT_FRAMES = [
  {
    id: 'landing',
    src: PORTFOLIO_ASSETS.track2GiveLanding,
    alt: 'Track2Give landing page',
    label: 'Landing',
    caption: 'Product entry for surplus tracking',
    width: 390,
    height: 780,
  },
  {
    id: 'scan',
    src: PORTFOLIO_ASSETS.track2GiveScan,
    alt: 'Track2Give AI-assisted receipt scanning page',
    label: 'Scan',
    caption: 'Gemini-assisted receipt capture',
    width: 390,
    height: 780,
  },
  {
    id: 'dashboard',
    src: PORTFOLIO_ASSETS.track2GiveDashboard,
    alt: 'Track2Give dashboard for donation and inventory tracking',
    label: 'Dashboard',
    caption: 'Expiry alerts & donate flow',
    width: 390,
    height: 780,
  },
  {
    id: 'chef',
    src: PORTFOLIO_ASSETS.track2GiveAiChef,
    alt: 'Track2Give AI Chef page',
    label: 'AI Chef',
    caption: 'Surplus-food guidance',
    width: 390,
    height: 780,
  },
] as const;

const FLOW = [
  { step: '01', title: 'Capture', detail: 'Scan receipts with Gemini AI', frameId: 'scan' },
  { step: '02', title: 'Track', detail: 'Monitor surplus inventory & expiry', frameId: 'dashboard' },
  { step: '03', title: 'Donate', detail: 'Coordinate community redistribution', frameId: 'landing' },
] as const;

const AWARDS = [
  'Most Likely to Become a Startup',
  'UN SDGs Enactus Challenge',
  'Best Beginner',
] as const;

const SDGS = [
  { number: '02', title: 'Zero Hunger' },
  { number: '12', title: 'Responsible Consumption' },
  { number: '13', title: 'Climate Action' },
] as const;

interface Track2GiveShowcaseVisualizationProps {
  accent?: string;
  priority?: boolean;
  interactive?: boolean;
  className?: string;
}

export function Track2GiveShowcaseVisualization({
  accent = '#75D8E9',
  priority = false,
  interactive = true,
  className = '',
}: Track2GiveShowcaseVisualizationProps) {
  const [activeFrame, setActiveFrame] = useState<(typeof PRODUCT_FRAMES)[number]['id']>('dashboard');
  const labelId = useId();
  const active = PRODUCT_FRAMES.find((f) => f.id === activeFrame) ?? PRODUCT_FRAMES[2];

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
          PRODUCT SURFACE · FOOD-WASTE → DONATION
        </p>
        <h3
          id={labelId}
          className="mt-1.5 max-w-3xl font-antonio text-xl font-bold leading-tight tracking-tight text-[#F0F2F5] sm:mt-2 sm:text-[1.75rem]"
        >
          Track surplus. Coordinate giving.
        </h3>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#B7C0D0] sm:mt-2">
          Flutter client with Node.js APIs, MongoDB, Cloudinary media, and Gemini-assisted
          receipt scanning — built at StormHacks 2025.
        </p>
      </header>

      <ol className="mb-3 grid shrink-0 grid-cols-3 gap-1.5 sm:gap-2" aria-label="Track2Give product workflow">
        {FLOW.map((item) => {
          const linked = item.frameId === activeFrame;
          return (
            <li key={item.step}>
              <button
                type="button"
                tabIndex={interactive ? 0 : -1}
                disabled={!interactive}
                onClick={() => setActiveFrame(item.frameId as (typeof PRODUCT_FRAMES)[number]['id'])}
                className={`h-full min-h-[44px] w-full border px-2 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] sm:px-3 sm:py-2.5 ${linked
                  ? 'border-[#75D8E9]/45 bg-[#0D1618]'
                  : 'border-[#1B2230] bg-[#0A0D13] hover:border-[#2A3344]'
                  }`}
                aria-pressed={linked}
                aria-label={`${item.title}: ${item.detail}`}
              >
                <p className="font-jetbrains text-[10px] tabular-nums" style={{ color: accent }}>
                  {item.step}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#F0F2F5] sm:mt-1">{item.title}</p>
                <p className="mt-0.5 hidden text-[11px] leading-snug text-[#8F9AB0] sm:block">
                  {item.detail}
                </p>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Mobile: focused 1-up legible phone frame + screen tabs */}
      <div className="sm:hidden">
        <div
          className="grid grid-cols-2 gap-1 min-[360px]:grid-cols-4"
          role="listbox"
          aria-label="Track2Give mobile screen selector"
        >
          {PRODUCT_FRAMES.map((frame) => {
            const selected = frame.id === activeFrame;
            return (
              <button
                key={`mob-${frame.id}`}
                type="button"
                role="option"
                aria-selected={selected}
                tabIndex={interactive ? 0 : -1}
                disabled={!interactive}
                onClick={() => setActiveFrame(frame.id)}
                className={`min-h-[38px] border px-1.5 py-1.5 font-jetbrains text-[10px] transition-colors ${selected
                  ? 'border-[#75D8E9]/60 bg-[#0D1618] text-[#F0F2F5]'
                  : 'border-[#1B2230] bg-[#0A0D13] text-[#B7C0D0]'
                  }`}
              >
                {frame.label}
              </button>
            );
          })}
        </div>

        <div className="mt-2.5 border border-[#1B2230] bg-[#0A0D13] p-3">
          <div className="mx-auto aspect-[9/16] max-w-[210px] overflow-hidden border border-[#1B2230] bg-[#11151D]">
            <picture className="block h-full w-full">
              <source srcSet={active.src.replace(/\.(jpg|png)$/i, '.webp')} type="image/webp" />
              <img
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </picture>
          </div>
          <p className="mt-2.5 text-center font-jetbrains text-[11px]" style={{ color: accent }}>
            {active.label} — <span className="text-[#B7C0D0]">{active.caption}</span>
          </p>
        </div>
      </div>

      {/* Tablet / Desktop: full 4-screen side-by-side comparison */}
      <div
        className="hidden min-h-0 flex-1 gap-2.5 sm:grid sm:grid-cols-4"
        role="listbox"
        aria-label="Track2Give product screens"
        aria-activedescendant={`t2g-frame-${activeFrame}`}
      >
        {PRODUCT_FRAMES.map((frame) => {
          const selected = frame.id === activeFrame;
          return (
            <button
              key={frame.id}
              id={`t2g-frame-${frame.id}`}
              type="button"
              role="option"
              aria-selected={selected}
              tabIndex={interactive ? 0 : -1}
              disabled={!interactive}
              onClick={() => setActiveFrame(frame.id)}
              className={`relative flex min-h-0 flex-col overflow-hidden border text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] ${selected
                ? 'border-[#75D8E9]/55 bg-[#0D1618]'
                : 'border-[#1B2230] bg-[#0A0D13] hover:border-[#2A3344]'
                }`}
            >
              <div className="min-h-[12rem] flex-1 overflow-hidden bg-[#11151D]">
                <picture className="block h-full w-full">
                  <source srcSet={frame.src.replace(/\.(jpg|png)$/i, '.webp')} type="image/webp" />
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    width={frame.width}
                    height={frame.height}
                    loading={priority && selected ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              </div>
              <span className="shrink-0 border-t border-[#1B2230] px-2 py-2">
                <span
                  className="block font-jetbrains text-[10px] tracking-[0.08em]"
                  style={{ color: accent }}
                >
                  {frame.label}
                </span>
                <span className="mt-0.5 block text-[10px] leading-snug text-[#8F9AB0]">
                  {frame.caption}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-2 hidden shrink-0 font-jetbrains text-[10px] text-[#8F9AB0] sm:block" aria-live="polite">
        Viewing · {active.label} — {active.caption}
      </p>

      <div className="mt-3 grid shrink-0 gap-2 sm:grid-cols-2">
        <div className="border border-[#1B2230] bg-[#0A0D13] p-3">
          <p className="font-jetbrains text-[10px] tracking-[0.12em] text-[#8F9AB0]">
            STORMHACKS 2025 · 3× 1ST PLACE
          </p>
          <ul className="mt-2 space-y-1.5">
            {AWARDS.map((award) => (
              <li
                key={award}
                className="flex items-start gap-2 text-[11px] leading-snug text-[#DCE4F2]"
              >
                <span
                  className="mt-1 inline-block h-1.5 w-1.5 shrink-0"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                {award}
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-[#1B2230] bg-[#0A0D13] p-3">
          <p className="font-jetbrains text-[10px] tracking-[0.12em] text-[#8F9AB0]">
            UN SDG ALIGNMENT
          </p>
          <ul
            className="mt-2 grid grid-cols-3 gap-2"
            aria-label="Aligned UN Sustainable Development Goals"
          >
            {SDGS.map((sdg) => (
              <li
                key={sdg.number}
                className="border border-[#1B2230] bg-[#080A0F] px-2 py-2 text-center"
              >
                <p className="font-jetbrains text-sm font-semibold tabular-nums text-[#F0F2F5]">
                  {sdg.number}
                </p>
                <p className="mt-1 text-[9px] leading-tight text-[#8F9AB0] sm:text-[10px]">
                  {sdg.title}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
