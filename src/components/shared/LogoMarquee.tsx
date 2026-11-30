import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

interface LogoMarqueeProps {
  items: ReactNode[];
  direction?: 'left' | 'right';
  durationSeconds?: number;
  paused?: boolean;
  reducedMotion?: boolean;
  ariaLabel: string;
  gapClass?: string;
}

/**
 * Reusable pure-CSS infinite horizontal marquee.
 * - Duplicates content cleanly inside a flex track so translate3d(-50%) loops seamlessly with zero jump.
 * - Pauses automatically on hover and keyboard focus (:focus-within) via CSS.
 * - Renders a clean, static, wrap-friendly grid when prefers-reduced-motion is active.
 * - Strictly clips overflow-x to prevent accidental page-level horizontal scrollbars.
 */
export function LogoMarquee({
  items,
  direction = 'left',
  durationSeconds = 36,
  paused = false,
  reducedMotion = false,
  ariaLabel,
  gapClass = 'gap-4 sm:gap-5',
}: LogoMarqueeProps) {
  if (reducedMotion) {
    return (
      <div
        role="region"
        aria-label={ariaLabel}
        className={`flex flex-wrap items-center ${gapClass}`}
      >
        {items.map((node, i) => (
          <div key={i} className="shrink-0">
            {node}
          </div>
        ))}
      </div>
    );
  }

  const trackClass =
    direction === 'right' ? 'aether-marquee-track-right' : 'aether-marquee-track-left';

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={`aether-marquee-shell relative w-full overflow-x-hidden ${
        paused ? 'aether-marquee-paused' : ''
      }`}
    >
      {/* Subtle architectural edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-[#080A0F] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-[#080A0F] to-transparent"
      />

      <div
        className={`flex w-max ${trackClass}`}
        style={{ '--marquee-duration': `${durationSeconds}s` } as CSSProperties}
      >
        {/* Track copy A (keyboard & screen-reader accessible) */}
        <div className={`flex shrink-0 items-center pr-4 sm:pr-5 ${gapClass}`}>
          {items.map((node, idx) => (
            <div key={`a-${idx}`} className="shrink-0">
              {node}
            </div>
          ))}
        </div>

        {/* Track copy B (seamless visual loop duplicate, hidden from assistive tree & tab order) */}
        <div
          aria-hidden="true"
          {...({ inert: true } as HTMLAttributes<HTMLDivElement>)}
          className={`flex shrink-0 items-center pr-4 sm:pr-5 ${gapClass}`}
        >
          {items.map((node, idx) => (
            <div key={`b-${idx}`} className="shrink-0">
              {node}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
