import { useId, useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import heroPortrait from '../../assets/images/me.jpg';
import { PROFILE, type PortfolioRoute } from '../../data/portfolioData';
import { AvailabilityBadge } from '../AvailabilityBadge';

interface EngineeringObservatoryProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

export function EngineeringObservatory({
  onNavigate,
  reducedMotion = false,
}: EngineeringObservatoryProps) {
  const [pointer, setPointer] = useState({ x: 58, y: 42 });
  const headingId = useId();

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: Math.round(((event.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((event.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <section
      onPointerMove={onPointerMove}
      className="aether-hero-stage relative overflow-hidden border-b border-[#1B2230] bg-[#06080C] md:flex md:flex-col md:justify-center"
      aria-labelledby={headingId}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(640px circle at ${pointer.x}% ${pointer.y}%, rgba(100,12,14,0.16), transparent 58%),
            radial-gradient(480px circle at 82% 24%, rgba(194,69,60,0.07), transparent 52%),
            linear-gradient(165deg, #0A0C11 0%, #06080C 48%, #05070A 100%)
          `,
        }}
      />
      <div aria-hidden="true" className="aether-grain pointer-events-none absolute inset-0 opacity-55" />

      <div className="relative mx-auto grid max-w-[1420px] items-center gap-7 px-5 pt-8 pb-10 sm:px-6 md:grid-cols-12 md:gap-8 md:pt-14 md:pb-16 lg:gap-12 lg:px-12 lg:pt-16 lg:pb-20">
        {/* Intro column — preserved hierarchy on desktop, tablet, and mobile */}
        <div className="flex flex-col justify-center md:col-span-7 lg:col-span-7">
          <p className="font-jetbrains text-[11px] tracking-[0.16em] text-[#E26D63]">
            THE ENGINEERING OBSERVATORY
          </p>

          <div className="mt-3.5 flex flex-col items-start gap-2">
            <p className="font-jetbrains text-xs text-[#75D8E9]">
              {PROFILE.name} · Software Systems Engineer
            </p>
            <AvailabilityBadge variant="inline" />
          </div>

          <h1
            id={headingId}
            className="mt-4 font-antonio text-[clamp(3.05rem,6.8vw,6.4rem)] font-bold leading-[0.95] tracking-[-0.025em] text-[#F0F2F5] sm:mt-5 sm:leading-[0.9] lg:leading-[0.88]"
          >
            ABDALLA ELBORAEI
          </h1>

          <p className="mt-3.5 max-w-xl font-bodoni text-[clamp(1.28rem,2.4vw,2.1rem)] italic leading-[1.18] text-[#DCE4F2] [text-wrap:balance] sm:mt-4">
            Designing, building, and connecting meaningful technology systems.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-[1.78] text-[#B7C0D0] sm:mt-5 md:text-[15px] md:leading-[1.82]">
            {PROFILE.introLead}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => onNavigate('/worlds')}
              className="inline-flex items-center justify-between gap-2.5 bg-[#F0F2F5] px-6 py-3.5 text-xs font-semibold tracking-[0.08em] text-[#080A0F] transition-colors hover:bg-[#C2453C] hover:text-[#F0F2F5] sm:justify-center"
            >
              Explore My Work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/resume')}
              className="inline-flex items-center justify-between gap-2 border border-[#B7C0D0]/28 px-5 py-3.5 text-xs font-medium tracking-[0.06em] text-[#F0F2F5] transition-colors hover:border-[#C2453C] sm:justify-center"
            >
              View Resume
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <dl className="mt-6 grid max-w-xl grid-cols-1 gap-3 border-t border-[#1B2230] pt-4 sm:mt-8 sm:grid-cols-2 sm:gap-6">
            <div>
              <dt className="font-jetbrains text-[10px] tracking-[0.14em] text-[#8F9AB0] uppercase">
                Core Focus
              </dt>
              <dd className="mt-1 font-jetbrains text-xs text-[#DCE4F2]">
                Full-Stack · Backend Architecture · Security
              </dd>
            </div>
            <div>
              <dt className="font-jetbrains text-[10px] tracking-[0.14em] text-[#8F9AB0] uppercase">
                Affiliation
              </dt>
              <dd className="mt-1 font-jetbrains text-xs text-[#DCE4F2]">
                {PROFILE.institution} · {PROFILE.location.replace(', Canada', '')}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right-side editorial portrait */}
        <div className="flex justify-center md:col-span-5 md:justify-end lg:col-span-5">
          <HeroPortraitFrame reducedMotion={reducedMotion} />
        </div>
      </div>
    </section>
  );
}

function HeroPortraitFrame({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <figure
      className={`w-full max-w-[285px] sm:max-w-[325px] md:max-w-[300px] lg:max-w-[380px] xl:max-w-[404px] ${reducedMotion
        ? ''
        : 'animate-[aether-hero-portrait-in_480ms_cubic-bezier(0.16,1,0.3,1)]'
        }`}
    >
      <div className="flex items-stretch gap-3 sm:gap-4">
        {/* Understated vertical editorial index */}
        <div
          aria-hidden="true"
          className="hidden shrink-0 flex-col items-center justify-between py-1 sm:flex"
        >
          <span className="h-6 w-px bg-[#640C0E]" />
          <span className="font-jetbrains text-[10px] tracking-[0.22em] text-[#8F9AB0] uppercase [writing-mode:vertical-rl] rotate-180">
            00 · Portrait
          </span>
          <span className="h-1.5 w-1.5 bg-[#C2453C]" />
        </div>

        {/* Asymmetric editorial rectangular frame (approx 4:5) */}
        <div className="relative flex-1 bg-[#090C12] p-1.5 border border-[#B7C0D0]/16 shadow-[0_22px_60px_-28px_rgba(0,0,0,0.85)]">
          {/* Thin asymmetric crimson accent rules at top-left & bottom-right */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -left-px h-7 w-7 border-t border-l border-[#C2453C]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-px -bottom-px h-7 w-7 border-r border-b border-[#640C0E]"
          />

          <div
            className="relative aspect-[4/5] w-full overflow-hidden bg-[#171717]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)',
            }}
          >
            <img
              src={heroPortrait}
              alt="Portrait of Abdalla Elboraei, Computing Science student and software systems engineer at Simon Fraser University"
              width={400}
              height={400}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-cover"
              style={{ objectPosition: 'center 40%' }}
            />

            {/* Subtle restrained edge vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `
                  linear-gradient(180deg, rgba(6,8,12,0.14) 0%, transparent 24%, transparent 66%, rgba(6,8,12,0.72) 100%),
                  linear-gradient(90deg, rgba(6,8,12,0.2) 0%, transparent 18%, transparent 82%, rgba(6,8,12,0.22) 100%)
                `,
              }}
            />

            {/* Consistent subtle grain */}
            <div
              aria-hidden="true"
              className="aether-grain pointer-events-none absolute inset-0 opacity-35"
            />
          </div>

          {/* Small portrait metadata strip */}
          <figcaption className="mt-2.5 flex flex-col gap-0.5 border-t border-[#1B2230] px-1 pt-2 pb-0.5 lg:flex-row lg:items-center lg:justify-between lg:gap-2">
            <span className="font-jetbrains text-[10px] font-medium tracking-[0.14em] text-[#FFFBF4] whitespace-nowrap">
              ABDALLA ELBORAEI
            </span>
            <span className="font-jetbrains text-[10px] tracking-[0.12em] text-[#B7C0D0] whitespace-nowrap">
              COMPUTING SCIENCE · SFU
            </span>
          </figcaption>
        </div>
      </div>
    </figure>
  );
}
