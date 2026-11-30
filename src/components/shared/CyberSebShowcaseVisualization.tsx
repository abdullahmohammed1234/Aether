import { useId, useState } from 'react';
import { PORTFOLIO_ASSETS } from '../../data/portfolioData';
import { EditorialImage } from './EditorialImage';

/**
 * Cinematic showcase composition for Cyber-Seb Shop.
 * Grounded in verified challenge authorship and the Patch the System scoreboard screenshot.
 */

const CHALLENGES = [
  {
    id: 'admin',
    short: '01 Admin',
    title: 'The Hidden Control Room',
    class: 'Broken Access Control',
    focus: 'Hidden administrative routes and API access-control inspection.',
  },
  {
    id: 'basket',
    short: '02 Basket',
    title: 'The Haunted Shopping Basket',
    class: 'Authorization Boundary',
    focus: 'Basket state visibility across unauthorized sessions.',
  },
  {
    id: 'ssrf',
    short: '03 SSRF',
    title: 'The Whispering Avatar',
    class: 'Server-Side Request Forgery',
    focus: 'SSRF mechanics through avatar / profile-image handling.',
  },
] as const;

interface CyberSebShowcaseVisualizationProps {
  accent?: string;
  priority?: boolean;
  interactive?: boolean;
  className?: string;
}

export function CyberSebShowcaseVisualization({
  accent = '#9575E8',
  priority = false,
  interactive = true,
  className = '',
}: CyberSebShowcaseVisualizationProps) {
  const [activeId, setActiveId] = useState<(typeof CHALLENGES)[number]['id']>('admin');
  const labelId = useId();
  const active = CHALLENGES.find((c) => c.id === activeId) ?? CHALLENGES[0];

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
          SECURITY LAB · PATCH THE SYSTEM
        </p>
        <h3
          id={labelId}
          className="mt-1.5 max-w-3xl font-antonio text-xl font-bold leading-tight tracking-tight text-[#F0F2F5] sm:mt-2 sm:text-[1.75rem]"
        >
          Challenges that teach defensive engineering.
        </h3>
        <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#B7C0D0] sm:mt-2">
          Custom web-security challenges spanning access control, authorization flaws, and SSRF —
          paired with participant mentoring at Patch the System.
        </p>
      </header>

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-7">
          <EditorialImage
            src={PORTFOLIO_ASSETS.cyberSebScoreboard}
            alt="Cyber-Seb Shop scoreboard interface used at Patch the System"
            aspectClass="aspect-[16/10] sm:aspect-[16/11]"
            priority={priority}
            fit="cover"
          />
          <p className="mt-2 font-jetbrains text-[10px] tracking-[0.08em] text-[#8F9AB0]">
            SCOREBOARD · CHALLENGE PROGRESS SURFACE
          </p>
          <p className="mt-1 hidden text-[11px] leading-relaxed text-[#B7C0D0] sm:block">
            Patch the System progress surface for challenge discovery, filtering, and solved-state
            tracking across authored vulnerability paths.
          </p>
        </div>

        <div className="flex min-h-0 flex-col gap-2 lg:col-span-5">
          <p className="font-jetbrains text-[10px] tracking-[0.12em] text-[#8F9AB0]">
            FLAGSHIP CHALLENGES AUTHORED
          </p>
          <div
            className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-1 sm:flex-col"
            role="listbox"
            aria-label="Cyber-Seb authored challenges"
            aria-activedescendant={`cyber-challenge-${activeId}`}
          >
            {CHALLENGES.map((challenge) => {
              const pressed = challenge.id === activeId;
              return (
                <button
                  key={challenge.id}
                  id={`cyber-challenge-${challenge.id}`}
                  type="button"
                  role="option"
                  aria-selected={pressed}
                  tabIndex={interactive ? 0 : -1}
                  disabled={!interactive}
                  onClick={() => setActiveId(challenge.id)}
                  className={`flex min-h-[42px] w-full flex-col justify-center border px-2.5 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#648BFF] sm:flex-1 sm:px-3 sm:py-3 ${
                    pressed
                      ? 'border-[#9575E8]/55 bg-[#161222]'
                      : 'border-[#1B2230] bg-[#0A0D13] hover:border-[#2A3344]'
                  }`}
                >
                  <span className="font-jetbrains text-[10px] text-[#F0F2F5] sm:hidden">
                    {challenge.short}
                  </span>
                  <span
                    className="hidden font-jetbrains text-[10px] tracking-[0.08em] sm:block"
                    style={{ color: pressed ? accent : '#8F9AB0' }}
                  >
                    {challenge.class}
                  </span>
                  <span className="mt-1 hidden text-sm font-semibold text-[#F0F2F5] sm:block">
                    {challenge.title}
                  </span>
                  <span className="mt-1 hidden text-[11px] leading-snug text-[#8F9AB0] sm:block">
                    {challenge.focus}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className="mt-3 grid shrink-0 gap-2 border border-[#1B2230] bg-[#0A0D13] p-3 sm:grid-cols-3"
        aria-live="polite"
      >
        <div>
          <p className="font-jetbrains text-[10px] tracking-[0.1em]" style={{ color: accent }}>
            {active.class.toUpperCase()}
          </p>
          <p className="mt-1 text-xs font-semibold text-[#F0F2F5]">{active.title}</p>
        </div>
        <div className="sm:col-span-2">
          <p className="font-jetbrains text-[10px] tracking-[0.1em] text-[#8F9AB0]">
            INVESTIGATION FOCUS
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#B7C0D0]">{active.focus}</p>
        </div>
      </div>
    </div>
  );
}
