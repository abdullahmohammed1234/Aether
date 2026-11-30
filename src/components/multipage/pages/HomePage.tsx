import { lazy, Suspense, useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText, Pause, Play } from 'lucide-react';
import {
  EDUCATION,
  LEADERSHIP_AND_INVOLVEMENT,
  PORTFOLIO_ASSETS,
  PROFESSIONAL_EXPERIENCE,
  PROFILE,
  type PortfolioRoute,
} from '../../../data/portfolioData';
import { AVAILABILITY_CONFIG, ENGINEERING_PHILOSOPHY } from '../../../data/editorialMeta';
import { LogoMarquee } from '../../shared/LogoMarquee';
import { TECH_LOGOS } from '../../shared/TechLogos';
import { EngineeringObservatory } from '../../shared/EngineeringObservatory';

const EngineeringActivity = lazy(() =>
  import('../../shared/EngineeringActivity').then((mod) => ({
    default: mod.EngineeringActivity,
  }))
);

const CinematicProjectShowcase = lazy(() =>
  import('../../shared/CinematicProjectShowcase').then((mod) => ({
    default: mod.CinematicProjectShowcase,
  }))
);

interface HomePageProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

export function HomePage({ onNavigate, reducedMotion = false }: HomePageProps) {
  const [marqueePaused, setMarqueePaused] = useState(false);

  const featuredTechIds = [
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

  const compactTechItems = featuredTechIds
    .map((id) => TECH_LOGOS.find((t) => t.id === id))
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

  const experienceHighlights = [
    {
      kicker: 'Technical Leadership',
      role: LEADERSHIP_AND_INVOLVEMENT[0].role,
      org: 'SFU MSA',
      dates: LEADERSHIP_AND_INVOLVEMENT[0].dates,
      detail: 'Leading production platform architecture supporting 300+ active MSA users and campus activities involving 500+ members.',
      accent: '#648BFF',
    },
    {
      kicker: 'Industry & Web',
      role: PROFESSIONAL_EXPERIENCE[1].role,
      org: PROFESSIONAL_EXPERIENCE[1].organization,
      dates: PROFESSIONAL_EXPERIENCE[1].dates,
      detail: 'Building responsive web interfaces after serving as UI/UX Designer (Oct 2025 – Feb 2026).',
      accent: '#75D8E9',
    },
    {
      kicker: 'Education',
      role: 'B.Sc. Computing Science',
      org: EDUCATION.institution,
      dates: 'Sep 2025 – Apr 2030',
      detail: 'Software Systems concentration — data structures, algorithms, software development, and AI.',
      accent: '#9575E8',
    },
  ];

  return (
    <div className="bg-[#080A0F] text-[#F0F2F5]">
      {/* 1. THE ENGINEERING OBSERVATORY */}
      <EngineeringObservatory onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* 2. PERSONAL PHILOSOPHY */}
      <section className="border-b border-[#1B2230] bg-[#11151D] px-5 py-14 sm:px-6 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1420px]">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-jetbrains text-xs text-[#648BFF]">01. Philosophy</p>
              <h2 className="mt-4 font-antonio text-4xl font-bold leading-[0.95] text-[#F0F2F5] [text-wrap:balance] sm:text-5xl lg:text-6xl">
                &ldquo;I BUILD{' '}
                <span className="font-bodoni font-normal italic text-[#DCE4F2]">beyond</span> THE
                INTERFACE.&rdquo;
              </h2>
            </div>
            <p className="text-[15px] leading-[1.82] text-[#B7C0D0] lg:col-span-5">
              {ENGINEERING_PHILOSOPHY.elaboration}
            </p>
          </div>
        </div>
      </section>

      {/* 3. COMPACT TECHNOLOGY LOGO MARQUEE */}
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

      {/* 4. CINEMATIC LIVE PROJECT SHOWCASE */}
      <Suspense
        fallback={
          <section
            id="live-projects"
            aria-label="Cinematic project showcase loading"
            className="min-h-[680px] border-b border-[#1B2230] bg-[#080A0F]"
          />
        }
      >
        <CinematicProjectShowcase onNavigate={onNavigate} reducedMotion={reducedMotion} />
      </Suspense>

      {/* Compact public engineering signal */}
      <section className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1420px]">
          <Suspense
            fallback={
              <div className="min-h-[220px] border border-[#1B2230] bg-[#0B0E15]" aria-hidden="true" />
            }
          >
            <EngineeringActivity compact />
          </Suspense>
          <button
            type="button"
            onClick={() => onNavigate('/command-center')}
            className="mt-5 inline-flex items-center gap-1.5 font-jetbrains text-xs text-[#75D8E9] underline-offset-4 hover:underline"
          >
            Open Command Center for full engineering signal
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* 5. CONCISE EXPERIENCE, EDUCATION & LEADERSHIP OVERVIEW */}
      <section className="border-b border-[#1B2230] bg-[#0C1018] px-5 py-16 sm:px-6 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1420px]">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1B2230] pb-7">
            <div>
              <p className="font-jetbrains text-xs text-[#648BFF]">03. Experience &amp; Standing</p>
              <h2 className="mt-2 font-antonio text-4xl font-bold text-[#F0F2F5] sm:text-5xl">
                LEADERSHIP,{' '}
                <span className="font-bodoni font-normal italic">experience</span> &amp; STUDY
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/career')}
                className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#11151D] px-4 py-2.5 text-xs text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
              >
                Full Career Chronicle
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/command-center')}
                className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#11151D] px-4 py-2.5 text-xs text-[#B7C0D0] transition-colors hover:border-[#75D8E9] hover:text-[#F0F2F5]"
              >
                Command Center Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {experienceHighlights.map((item) => (
              <div
                key={item.role}
                className="flex flex-col justify-between border border-[#1B2230] bg-[#11151D] p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 font-jetbrains text-[11px]">
                    <span style={{ color: item.accent }}>{item.kicker}</span>
                    <span className="text-[#B7C0D0]/75">{item.dates}</span>
                  </div>
                  <h3 className="mt-4 font-bodoni text-2xl text-[#F0F2F5]">{item.role}</h3>
                  <p className="mt-1 font-jetbrains text-xs text-[#B7C0D0]">{item.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT & RESUME CENTER THRESHOLD */}
      <section className="relative overflow-hidden bg-[#06080C]">
        <div className="pointer-events-none absolute inset-0">
          <picture className="block h-full w-full">
            <source
              srcSet={`${PORTFOLIO_ASSETS.closingHorizon.replace(/\.jpg$/i, '-720.webp')} 720w, ${PORTFOLIO_ASSETS.closingHorizon.replace(/\.jpg$/i, '.webp')} 1376w`}
              sizes="100vw"
              type="image/webp"
            />
            <img
              src={PORTFOLIO_ASSETS.closingHorizon}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover opacity-30"
            />
          </picture>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,10,15,0.94) 0%, rgba(8,10,15,0.76) 52%, rgba(6,8,12,0.96) 100%)',
            }}
          />
        </div>

        <div className="relative mx-auto flex max-w-[1420px] flex-wrap items-end justify-between gap-8 px-5 py-16 sm:px-6 md:py-24 lg:px-12">
          <div className="max-w-2xl">
            <p className="font-jetbrains text-xs text-[#75D8E9]">04. Next Conversation</p>
            <h2 className="mt-4 font-antonio text-4xl font-bold leading-[0.95] text-[#F0F2F5] [text-wrap:balance] sm:text-5xl lg:text-6xl">
              {AVAILABILITY_CONFIG.status === 'open'
                ? 'OPEN TO'
                : AVAILABILITY_CONFIG.status === 'limited'
                  ? 'LIMITED —'
                  : 'CURRENTLY UNAVAILABLE FOR'}{' '}
              <span className="font-bodoni font-normal italic text-[#DCE4F2]">
                internships &amp; co-op
              </span>{' '}
              OPPORTUNITIES.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B7C0D0]">
              Based in {PROFILE.location}. {AVAILABILITY_CONFIG.contactNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2.5 bg-[#F0F2F5] px-7 py-3.5 text-xs font-semibold tracking-[0.08em] text-[#080A0F] transition-colors hover:bg-[#75D8E9] whitespace-nowrap"
            >
              Contact Abdalla
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/resume')}
              className="inline-flex items-center gap-2 border border-[#B7C0D0]/30 bg-[#080A0F]/80 px-6 py-3.5 text-xs font-medium text-[#F0F2F5] transition-colors hover:border-[#648BFF] whitespace-nowrap"
            >
              Resume Center
              <FileText className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
