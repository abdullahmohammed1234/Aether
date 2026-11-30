import { useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import type { PortfolioRoute } from '../../data/portfolioData';
import { LogoMarquee } from './LogoMarquee';
import { TECH_LOGOS } from './TechLogos';

const FEATURED_TECH_IDS = [
  'javascript',
  'typescript',
  'python',
  'php',
  'laravel',
  'nodejs',
  'vue',
  'react',
  'flutter',
  'mysql',
  'mongodb',
  'azure',
];

interface HomeTechMarqueeProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

export function HomeTechMarquee({
  onNavigate,
  reducedMotion = false,
}: HomeTechMarqueeProps) {
  const [marqueePaused, setMarqueePaused] = useState(false);

  const compactTechItems = FEATURED_TECH_IDS.map((id) =>
    TECH_LOGOS.find((t) => t.id === id)
  )
    .filter((t): t is NonNullable<typeof t> => Boolean(t))
    .map((tech) => (
      <button
        key={tech.id}
        type="button"
        onClick={() => onNavigate('/technologies')}
        aria-label={`${tech.name} — explore technologies`}
        className="group inline-flex items-center gap-3 border border-[#1B2230] bg-[#0C1018] px-4 py-2.5 text-[#B7C0D0] transition-colors duration-200 hover:border-[#648BFF]/60 hover:text-[#F0F2F5] whitespace-nowrap"
      >
        <span
          className="text-[#8F9AB0] transition-colors duration-200 group-hover:text-[var(--brand-color)]"
          style={{ '--brand-color': tech.brandColor } as React.CSSProperties}
        >
          {tech.renderMark('h-5 w-5')}
        </span>
        <span className="font-jetbrains text-xs tracking-wide">{tech.name}</span>
      </button>
    ));

  return (
    <section className="border-b border-[#1B2230] bg-[#080A0F] py-9 md:py-10">
      <div className="mx-auto mb-5 flex max-w-[1420px] flex-wrap items-center justify-between gap-3 px-5 sm:px-6 lg:px-12">
        <span className="font-jetbrains text-xs text-[#B7C0D0]">
          Core Technologies &amp; Languages
        </span>
        <div className="flex items-center gap-4">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-pressed={marqueePaused}
              className="inline-flex items-center gap-1.5 font-jetbrains text-xs text-[#B7C0D0] transition-colors hover:text-[#F0F2F5]"
            >
              {marqueePaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {marqueePaused ? 'Resume' : 'Pause'}
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('/technologies')}
            className="inline-flex items-center gap-1 font-jetbrains text-xs text-[#75D8E9] underline-offset-4 hover:underline"
          >
            Full Technology Index
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <LogoMarquee
        items={compactTechItems}
        direction="left"
        durationSeconds={42}
        paused={marqueePaused}
        reducedMotion={reducedMotion}
        ariaLabel="Core engineering technologies marquee"
      />
    </section>
  );
}
