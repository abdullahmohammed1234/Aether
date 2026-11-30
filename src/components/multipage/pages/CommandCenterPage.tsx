import { ArrowUpRight, Award, CheckCircle2, FileText, GraduationCap } from 'lucide-react';
import {
  AWARDS,
  CASE_STUDIES,
  CERTIFICATIONS,
  EDUCATION,
  LEADERSHIP_AND_INVOLVEMENT,
  PROFESSIONAL_EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
  type PortfolioRoute,
} from '../../../data/portfolioData';
import { AvailabilityBadge } from '../../AvailabilityBadge';
import { EngineeringActivity } from '../../shared/EngineeringActivity';
import { ReleaseNotes } from '../../shared/ReleaseNotes';
import { EngineeringTimeline } from '../../shared/EngineeringTimeline';

interface CommandCenterPageProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

export function CommandCenterPage({ onNavigate, reducedMotion = false }: CommandCenterPageProps) {
  const corePillars = SKILL_GROUPS.slice(0, 4);

  return (
    <div className="bg-[#080A0F] text-[#F0F2F5]">
      {/* Masthead */}
      <section className="border-b border-[#1B2230] px-5 pt-12 pb-12 sm:px-6 md:pt-16 md:pb-14 lg:px-12">
        <div className="mx-auto max-w-[1380px]">
          <p className="font-jetbrains text-xs text-[#9575E8]">
            Executive Professional Profile · {PROFILE.name}
          </p>
          <div className="mt-4 grid items-end gap-6 lg:grid-cols-12">
            <h1 className="font-antonio text-5xl font-bold leading-[0.92] tracking-tight text-[#F0F2F5] sm:text-6xl lg:col-span-7 lg:text-7xl">
              COMMAND{' '}
              <span className="font-bodoni font-normal italic text-[#DCE4F2]">center</span>
            </h1>
            <p className="text-sm leading-relaxed text-[#B7C0D0] lg:col-span-5">
              An engineering operations surface: current focus, public GitHub signal, release
              narrative, availability, and navigation into career chronology and flagship systems.
            </p>
          </div>
        </div>
      </section>

      {/* Current Focus & Academic Foundation */}
      <section className="border-b border-[#1B2230] bg-[#0B0E15] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1380px] grid gap-6 lg:grid-cols-12">
          <div className="border border-[#1B2230] bg-[#11151D] p-7 lg:col-span-7">
            <p className="font-jetbrains text-xs text-[#648BFF]">01. Current Professional Focus</p>
            <h2 className="mt-3 font-bodoni text-3xl text-[#F0F2F5]">
              Information Systems, Full-Stack Engineering &amp; Applied Security
            </h2>
            <p className="mt-4 text-sm leading-[1.82] text-[#B7C0D0]">
              I am pursuing my B.Sc. in Computing Science (Software Systems) at Simon Fraser
              University while serving as IT Lead for SFU MSA, Web Developer at WCDAT, and Lower
              Division Representative for the Software Systems Student Society (SSSS). My work
              focuses on backend API architecture, authentication and RBAC, full-stack web
              platforms, practical AI integration, and hands-on cybersecurity education.
            </p>
            <AvailabilityBadge variant="banner" className="mt-6" />
            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#1B2230] pt-5">
              <button
                type="button"
                onClick={() => onNavigate('/resume')}
                className="inline-flex items-center gap-2 bg-[#F0F2F5] px-5 py-2.5 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
              >
                <FileText className="h-3.5 w-3.5" />
                Open Resume Center
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#080A0F] px-5 py-2.5 text-xs text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
              >
                Contact Abdalla
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/career')}
                className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#080A0F] px-5 py-2.5 text-xs text-[#F0F2F5] transition-colors hover:border-[#75D8E9]"
              >
                Full Engineering Timeline
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-[#1B2230] bg-[#11151D] p-7 lg:col-span-5">
            <div>
              <p className="flex items-center gap-2 font-jetbrains text-xs text-[#75D8E9]">
                <GraduationCap className="h-4 w-4" />
                02. Education Snapshot
              </p>
              <h3 className="mt-3 font-antonio text-3xl font-bold text-[#F0F2F5]">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1 font-bodoni text-lg italic text-[#DCE4F2]">{EDUCATION.degree}</p>
              <p className="mt-2 font-jetbrains text-xs text-[#B7C0D0]/80">{EDUCATION.dates}</p>
            </div>

            <div className="mt-6 border-t border-[#1B2230] pt-4">
              <p className="font-jetbrains text-[11px] text-[#B7C0D0]/70">Active Roles</p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#F0F2F5]/90">
                <li>
                  — {LEADERSHIP_AND_INVOLVEMENT[0].role}, SFU MSA (
                  {LEADERSHIP_AND_INVOLVEMENT[0].dates})
                </li>
                <li>
                  — {PROFESSIONAL_EXPERIENCE[1].role}, {PROFESSIONAL_EXPERIENCE[1].organization} (
                  {PROFESSIONAL_EXPERIENCE[1].dates})
                </li>
                <li>
                  — {LEADERSHIP_AND_INVOLVEMENT[2].role}, SSSS (
                  {LEADERSHIP_AND_INVOLVEMENT[2].dates})
                </li>
                <li>
                  — {PROFESSIONAL_EXPERIENCE[0].role}, {PROFESSIONAL_EXPERIENCE[0].organization} (
                  {PROFESSIONAL_EXPERIENCE[0].dates})
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Live Engineering Signal */}
      <section className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1380px]">
          <EngineeringActivity />
        </div>
      </section>

      {/* Release Notes + Compact Timeline */}
      <section className="border-b border-[#1B2230] bg-[#0B0E15] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1380px] grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ReleaseNotes onNavigate={onNavigate} compact />
          </div>
          <div className="lg:col-span-6">
            <div className="border border-[#1B2230] bg-[#11151D] p-6 sm:p-7">
              <EngineeringTimeline
                onNavigate={onNavigate}
                compact
                reducedMotion={reducedMotion}
              />
              <button
                type="button"
                onClick={() => onNavigate('/career')}
                className="mt-5 inline-flex items-center gap-1.5 font-jetbrains text-xs text-[#75D8E9] underline-offset-4 hover:underline"
              >
                Open full career chronology
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Technical Capabilities Summary */}
      <section className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1380px]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1B2230] pb-6">
            <div>
              <p className="font-jetbrains text-xs text-[#648BFF]">03. Technical Capabilities</p>
              <h2 className="mt-2 font-bodoni text-3xl text-[#F0F2F5]">Core Engineering Domains</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/technologies')}
              className="inline-flex items-center gap-1.5 font-jetbrains text-xs text-[#75D8E9] underline-offset-4 hover:underline"
            >
              Inspect Technology Constellation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {corePillars.map((pillar) => (
              <div key={pillar.id} className="border border-[#1B2230] bg-[#0C1018] p-5">
                <p className="font-jetbrains text-[11px]" style={{ color: pillar.accent }}>
                  {pillar.index} · {pillar.title}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#B7C0D0]">
                  {pillar.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Projects, Selected Achievements & Certifications */}
      <section className="bg-[#0B0E15] px-5 py-14 sm:px-6 md:py-18 lg:px-12">
        <div className="mx-auto max-w-[1380px] grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between border-b border-[#1B2230] pb-4">
              <p className="font-jetbrains text-xs text-[#75D8E9]">04. Key Engineering Worlds</p>
              <button
                type="button"
                onClick={() => onNavigate('/worlds')}
                className="font-jetbrains text-xs text-[#B7C0D0] hover:text-[#F0F2F5]"
              >
                All Projects →
              </button>
            </div>
            <div className="mt-4 divide-y divide-[#1B2230]">
              {CASE_STUDIES.map((study) => (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => onNavigate(study.slug)}
                  className="group flex w-full items-baseline justify-between gap-4 py-4 text-left"
                >
                  <div>
                    <p className="font-antonio text-2xl font-bold text-[#F0F2F5] transition-colors group-hover:text-[#75D8E9]">
                      {study.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#B7C0D0]">{study.roleOrContext}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B7C0D0] transition-colors group-hover:text-[#75D8E9]" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6">
            <div className="border border-[#1B2230] bg-[#11151D] p-6">
              <p className="flex items-center gap-2 font-jetbrains text-xs text-[#648BFF]">
                <Award className="h-4 w-4" />
                05. Selected Achievements
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[#F0F2F5]/90">
                {AWARDS.map((a) => (
                  <li
                    key={a.title}
                    className="flex justify-between gap-4 border-t border-[#1B2230] pt-3 first:border-t-0 first:pt-0"
                  >
                    <span>{a.title}</span>
                    <span className="shrink-0 font-jetbrains text-[11px] text-[#75D8E9]">
                      {a.eventOrBody === 'StormHacks 2025' ? 'StormHacks 2025' : 'SFU CSSS'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#1B2230] bg-[#11151D] p-6">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 font-jetbrains text-xs text-[#75D8E9]">
                  <CheckCircle2 className="h-4 w-4" />
                  06. Cloud &amp; Workplace Certifications
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/career')}
                  className="font-jetbrains text-[11px] text-[#B7C0D0] hover:text-[#F0F2F5]"
                >
                  Full List →
                </button>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs text-[#B7C0D0]">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.name} className="flex items-baseline justify-between gap-3">
                    <span className="text-[#F0F2F5]">{c.name}</span>
                    <span className="shrink-0 font-jetbrains text-[#75D8E9]">{c.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
