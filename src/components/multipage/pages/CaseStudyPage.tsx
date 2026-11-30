import { ArrowLeft, ArrowUpRight, Award, Shield } from 'lucide-react';
import {
  CASE_STUDIES,
  type CaseStudyDossier,
  type PortfolioRoute,
} from '../../../data/portfolioData';
import { TECH_LOGOS } from '../../shared/TechLogos';
import { lazy, Suspense } from 'react';
import { EditorialImage } from '../../shared/EditorialImage';
import { ProjectInterfaceGallery } from '../../shared/ProjectInterfaceGallery';
import { ImpactMetrics } from '../../ImpactMetrics';

const QubiqInteractiveLab = lazy(() =>
  import('../../shared/QubiqInteractiveLab').then((mod) => ({ default: mod.QubiqInteractiveLab }))
);
const MsaEcosystemVisualization = lazy(() =>
  import('../../shared/MsaEcosystemVisualization').then((mod) => ({
    default: mod.MsaEcosystemVisualization,
  }))
);
const SfuArchitectureDiagram = lazy(() =>
  import('../../shared/SfuArchitectureDiagram').then((mod) => ({
    default: mod.SfuArchitectureDiagram,
  }))
);
const Track2GiveArchitectureDiagram = lazy(() =>
  import('../../shared/Track2GiveArchitectureDiagram').then((mod) => ({
    default: mod.Track2GiveArchitectureDiagram,
  }))
);
const EventForgeArchitectureDiagram = lazy(() =>
  import('../../shared/EventForgeArchitectureDiagram').then((mod) => ({
    default: mod.EventForgeArchitectureDiagram,
  }))
);

interface CaseStudyPageProps {
  study: CaseStudyDossier;
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

export function CaseStudyPage({
  study,
  onNavigate,
  reducedMotion = false,
}: CaseStudyPageProps) {
  const related = CASE_STUDIES.filter((c) => c.id !== study.id).slice(0, 2);

  return (
    <div className="bg-[#080A0F] text-[#F0F2F5]">
      {/* Masthead */}
      <section className="border-b border-[#1B2230] px-5 pt-10 pb-14 sm:px-6 md:pt-12 md:pb-16 lg:px-12">
        <div className="mx-auto max-w-[1360px]">
          <button
            type="button"
            onClick={() => onNavigate('/worlds')}
            className="inline-flex items-center gap-2 font-jetbrains text-xs text-[#B7C0D0] transition-colors hover:text-[#75D8E9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Worlds
          </button>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-jetbrains text-xs" style={{ color: study.accent }}>
                Case Study {study.index} · {study.category}
              </p>
              <h1 className="mt-3 font-antonio text-5xl font-bold leading-[0.92] tracking-tight text-[#F0F2F5] sm:text-6xl lg:text-7xl">
                {study.title}
              </h1>
              <p className="mt-4 font-bodoni text-xl italic text-[#DCE4F2] sm:text-2xl">
                {study.intro}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="font-jetbrains text-xs text-[#75D8E9]">{study.roleOrContext}</p>
              <p className="mt-2 text-sm text-[#B7C0D0]">{study.subtitle}</p>
            </div>
          </div>

          {/* Lead Visual: Qubiq lab / SFU MSA modular ecosystem / editorial plates */}
          <div className="mt-10">
            {study.id === 'qubiq' ? (
              <Suspense
                fallback={
                  <div className="flex min-h-[540px] items-center border border-[#1B2230] bg-[#11151D] px-5 py-16 font-jetbrains text-xs text-[#B7C0D0]">
                    Loading Qubiq interactive laboratory…
                  </div>
                }
              >
                <QubiqInteractiveLab reducedMotion={reducedMotion} headingAs="h2" />
              </Suspense>
            ) : study.id === 'sfu-msa' ? (
              <Suspense
                fallback={
                  <div className="flex min-h-[420px] items-center border border-[#1B2230] bg-[#11151D] px-5 py-16 font-jetbrains text-xs text-[#B7C0D0]">
                    Loading ecosystem architecture…
                  </div>
                }
              >
                <MsaEcosystemVisualization accent="#C2453C" headingAs="h2" />
              </Suspense>
            ) : (
              <div className="border border-[#1B2230] bg-[#11151D] p-2.5 sm:p-4">
                <EditorialImage
                  src={study.plate}
                  alt={study.plateAlt}
                  aspectClass="aspect-[16/9]"
                  caption={study.plateCaption}
                  priority
                />
              </div>
            )}
          </div>

        </div>
      </section>

      {study.gallery && study.gallery.length > 0 && (
        <section className="border-b border-[#1B2230] bg-[#0B0E15] px-5 py-12 sm:px-6 md:py-14 lg:px-12">
          <div className="mx-auto max-w-[1360px]">
            <ProjectInterfaceGallery
              title={study.title}
              accent={study.accent}
              images={study.gallery}
            />
          </div>
        </section>
      )}

      {/* Verified Project Impact Metrics (only rendered when verified metrics exist) */}
      {study.impactMetrics && study.impactMetrics.length > 0 && (
        <section className="border-b border-[#1B2230] bg-[#0B0E15] px-5 py-12 sm:px-6 md:py-14 lg:px-12">
          <div className="mx-auto max-w-[1360px]">
            <ImpactMetrics
              metrics={study.impactMetrics}
              accent={study.accent}
              kicker="Verified Project Impact & Scope"
              reducedMotion={reducedMotion}
            />
          </div>
        </section>
      )}

      {/* Overview, Problem & Objectives, Role / Scope */}
      <section className="border-b border-[#1B2230] bg-[#11151D] px-5 py-14 sm:px-6 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1360px] space-y-14">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-jetbrains text-xs" style={{ color: study.accent }}>
                01. Project Overview
              </p>
              <h2 className="mt-2 font-bodoni text-3xl text-[#F0F2F5]">Context &amp; Scope</h2>
            </div>
            <p className="text-[15px] leading-[1.85] text-[#B7C0D0] lg:col-span-8">
              {study.overview}
            </p>
          </div>

          <div className="grid gap-8 border-t border-[#1B2230] pt-12 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="font-jetbrains text-xs text-[#75D8E9]">02. Objectives</p>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#B7C0D0]">
                {study.problemAndObjectives.map((item, idx) => (
                  <li key={item} className="flex gap-3.5 border-t border-[#1B2230] pt-3.5">
                    <span className="font-jetbrains text-xs text-[#648BFF]">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-jetbrains text-xs text-[#648BFF]">03. {study.scopeHeading}</p>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#F0F2F5]/90">
                {study.scopePoints.map((item, idx) => (
                  <li key={item} className="flex gap-3.5 border-t border-[#1B2230] pt-3.5">
                    <span className="font-jetbrains text-xs text-[#75D8E9]">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Project-Specific Spotlight (Track2Give Awards & SDGs / Cyber-Seb Challenges) */}
      {(study.awards || study.cyberChallenges) && (
        <section className="border-b border-[#1B2230] bg-[#0B0E16] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
          <div className="mx-auto max-w-[1360px]">
            {study.awards && (
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="flex items-center gap-2 font-jetbrains text-xs text-[#75D8E9]">
                    <Award className="h-4 w-4" />
                    StormHacks 2025 First-Place Honors
                  </p>
                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    {study.awards.map((award) => (
                      <div key={award} className="border border-[#1B2230] bg-[#11151D] p-5">
                        <p className="font-jetbrains text-[11px] text-[#648BFF]">1st Place</p>
                        <p className="mt-2 text-sm font-medium leading-snug text-[#F0F2F5]">
                          {award.replace('1st Place — ', '')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                {study.sdgs && (
                  <div className="lg:col-span-5">
                    <p className="font-jetbrains text-xs text-[#648BFF]">
                      UN Sustainable Development Goals Alignment
                    </p>
                    <div className="mt-5 space-y-3">
                      {study.sdgs.map((sdg) => (
                        <div
                          key={sdg.number}
                          className="flex items-baseline justify-between border border-[#1B2230] bg-[#11151D] px-4 py-3"
                        >
                          <span className="font-jetbrains text-xs text-[#75D8E9]">{sdg.number}</span>
                          <span className="text-sm text-[#F0F2F5]">{sdg.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {study.cyberChallenges && (
              <div>
                <p className="flex items-center gap-2 font-jetbrains text-xs text-[#9575E8]">
                  <Shield className="h-4 w-4" />
                  Authored Security Challenges &amp; Patch the System Mentoring
                </p>
                <div className="mt-5 grid gap-5 md:grid-cols-3">
                  {study.cyberChallenges.map((c, idx) => (
                    <div key={c.codeName} className="border border-[#1B2230] bg-[#11151D] p-6">
                      <div className="flex items-baseline justify-between font-jetbrains text-xs">
                        <span className="text-[#9575E8]">Challenge 0{idx + 1}</span>
                        <span className="text-[#B7C0D0]/70">{c.challengeArea}</span>
                      </div>
                      <h3 className="mt-3 font-bodoni text-2xl italic text-[#F0F2F5]">
                        {c.codeName}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">{c.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Technical Architecture & Technologies */}
      <section className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-14 sm:px-6 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1360px] space-y-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-jetbrains text-xs" style={{ color: study.accent }}>
                04. Technical Architecture
              </p>
              <h2 className="mt-2 font-bodoni text-3xl text-[#F0F2F5]">Structural Blueprint</h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#B7C0D0]">
                {study.architectureSummary}
              </p>

              {/* Technologies Used */}
              <div className="mt-8 border-t border-[#1B2230] pt-6">
                <p className="font-jetbrains text-xs text-[#B7C0D0]/80">05. Technologies Used</p>

                {study.techGroups ? (
                  <div className="mt-4 space-y-5">
                    {study.techGroups.map((group) => (
                      <div key={group.label}>
                        <p className="font-jetbrains text-[11px] text-[#75D8E9]">{group.label}</p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {group.items.map((techName) => (
                            <span
                              key={techName}
                              className="border border-[#1B2230] bg-[#0C1018] px-3 py-1.5 font-jetbrains text-xs text-[#F0F2F5]"
                            >
                              {techName}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {study.technologies.map((techName) => {
                      const match = TECH_LOGOS.find(
                        (t) => t.name.toLowerCase() === techName.toLowerCase()
                      );
                      return (
                        <button
                          key={techName}
                          type="button"
                          onClick={() => onNavigate('/technologies')}
                          className="group flex items-center gap-2.5 border border-[#1B2230] bg-[#0C1018] px-3 py-2.5 text-left text-xs text-[#B7C0D0] transition-colors hover:border-[#648BFF] hover:text-[#F0F2F5]"
                        >
                          {match && (
                            <span
                              className="text-[#8F9AB0] transition-colors group-hover:text-[var(--brand)]"
                              style={{ '--brand': match.brandColor } as React.CSSProperties}
                            >
                              {match.renderMark('h-4 w-4')}
                            </span>
                          )}
                          <span className="truncate font-jetbrains">{techName}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              {study.id === 'sfu-msa' ? (
                <Suspense fallback={<div className="min-h-[320px] border border-[#1B2230] bg-[#0C1018]" />}>
                  <SfuArchitectureDiagram accent="#648BFF" />
                </Suspense>
              ) : study.id === 'track2give' ? (
                <Suspense fallback={<div className="min-h-[320px] border border-[#1B2230] bg-[#0C1018]" />}>
                  <Track2GiveArchitectureDiagram accent="#75D8E9" />
                </Suspense>
              ) : study.id === 'eventforge' ? (
                <Suspense fallback={<div className="min-h-[320px] border border-[#1B2230] bg-[#0C1018]" />}>
                  <EventForgeArchitectureDiagram accent={study.accent} />
                </Suspense>
              ) : (
                <div className="border border-[#1B2230] bg-[#0C1018] p-6 sm:p-8">
                  <p className="font-jetbrains text-xs" style={{ color: study.accent }}>
                    06. Key Engineering Decisions
                  </p>
                  <div className="mt-6 divide-y divide-[#1B2230]">
                    {study.engineeringDecisions.map((d, idx) => (
                      <div key={d.decision} className="py-5 first:pt-0 last:pb-0">
                        <div className="flex items-baseline gap-3">
                          <span className="font-jetbrains text-xs text-[#75D8E9]">0{idx + 1}</span>
                          <h3 className="text-base font-semibold text-[#F0F2F5]">{d.decision}</h3>
                        </div>
                        <p className="mt-2 pl-7 text-sm leading-relaxed text-[#B7C0D0]">
                          {d.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {(study.id === 'sfu-msa' || study.id === 'track2give' || study.id === 'eventforge') && (
            <div className="border-t border-[#1B2230] pt-10">
              <p className="font-jetbrains text-xs" style={{ color: study.accent }}>
                06. Key Engineering Decisions
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {study.engineeringDecisions.map((d, idx) => (
                  <div key={d.decision} className="border border-[#1B2230] bg-[#0C1018] p-5">
                    <span className="font-jetbrains text-xs text-[#75D8E9]">0{idx + 1}</span>
                    <h3 className="mt-2 text-sm font-semibold text-[#F0F2F5]">{d.decision}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#B7C0D0]">{d.rationale}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Summary & Highlights */}
      <section className="border-b border-[#1B2230] bg-[#11151D] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1360px]">
          <p className="font-jetbrains text-xs text-[#75D8E9]">07. Key Highlights</p>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {study.verifiedHighlights.map((item, idx) => (
              <li
                key={item}
                className="border border-[#1B2230] bg-[#080A0F] p-5 text-sm leading-relaxed text-[#F0F2F5]/90"
              >
                <span className="block font-jetbrains text-xs" style={{ color: study.accent }}>
                  0{idx + 1}
                </span>
                <p className="mt-2.5">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Worlds */}
      <section className="bg-[#080A0F] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1B2230] pb-6">
            <p className="font-jetbrains text-xs text-[#B7C0D0]">Continue Exploring Worlds</p>
            <button
              type="button"
              onClick={() => onNavigate('/worlds')}
              className="inline-flex items-center gap-2 text-xs text-[#75D8E9] underline-offset-4 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Worlds
            </button>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.slug)}
                className="group flex items-center justify-between gap-4 border border-[#1B2230] bg-[#11151D] p-6 text-left transition-colors hover:border-[#648BFF]"
              >
                <div>
                  <span className="font-jetbrains text-xs" style={{ color: item.accent }}>
                    {item.index} · {item.roleOrContext}
                  </span>
                  <h3 className="mt-2 font-antonio text-3xl font-bold text-[#F0F2F5]">
                    {item.title}
                  </h3>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#B7C0D0] transition-colors group-hover:text-[#75D8E9]" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
