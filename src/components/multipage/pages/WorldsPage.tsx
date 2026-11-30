import { useState } from 'react';
import { ArrowUpRight, Award, Pause, Play } from 'lucide-react';
import {
  CASE_STUDIES,
  OTHER_HACKATHON_PROJECTS,
  type PortfolioRoute,
} from '../../../data/portfolioData';
import type { SfuSubsystemId } from '../../../data/sfuSubsystemCapabilities';
import { LogoMarquee } from '../../shared/LogoMarquee';
import { PROJECT_IDENTITY_MARKS } from '../../shared/TechLogos';
import { EditorialImage } from '../../shared/EditorialImage';
import { ProjectInterfaceGallery } from '../../shared/ProjectInterfaceGallery';
import { SfuArchitectureDiagram } from '../../shared/SfuArchitectureDiagram';
import { EngineeringCapabilitiesPanel } from '../../shared/EngineeringCapabilitiesPanel';
import { MsaEcosystemVisualization } from '../../shared/MsaEcosystemVisualization';
import { ImpactMetrics } from '../../ImpactMetrics';

interface WorldsPageProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

export function WorldsPage({ onNavigate, reducedMotion = false }: WorldsPageProps) {
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [sfuSubsystemId, setSfuSubsystemId] = useState<SfuSubsystemId>('events');

  const [sfu, track2Give, qubiq, cyberSeb, eventForge] = CASE_STUDIES;

  const identityLoopItems = PROJECT_IDENTITY_MARKS.map((proj) => (
    <button
      key={proj.id}
      type="button"
      onClick={() => onNavigate(proj.route)}
      className="group inline-flex items-center gap-4 border border-[#1B2230] bg-[#0D1119] px-5 py-3.5 text-left transition-colors duration-200 hover:border-[#648BFF] whitespace-nowrap"
    >
      <span
        aria-hidden="true"
        className="text-[#8F9AB0] transition-colors duration-200 group-hover:text-[var(--proj-accent)]"
        style={{ '--proj-accent': proj.accent } as React.CSSProperties}
      >
        {proj.renderMonogram('h-6 w-6')}
      </span>
      <span className="flex flex-col">
        <span className="font-antonio text-lg font-bold tracking-wide text-[#F0F2F5]">
          {proj.name}
        </span>
        <span className="font-jetbrains text-[10px] text-[#B7C0D0]/80">{proj.descriptor}</span>
      </span>
      <span className="sr-only"> — Open case study</span>
      <ArrowUpRight className="ml-2 h-3.5 w-3.5 text-[#B7C0D0]/75 transition-colors group-hover:text-[#F0F2F5]" aria-hidden="true" />
    </button>
  ));

  return (
    <div className="bg-[#080A0F] text-[#F0F2F5]">
      {/* Page Masthead */}
      <section className="border-b border-[#1B2230] px-5 pt-12 pb-12 sm:px-6 md:pt-16 md:pb-14 lg:px-12">
        <div className="mx-auto max-w-[1420px]">
          <p className="font-jetbrains text-xs text-[#75D8E9]">Selected Engineering Works</p>
          <div className="mt-4 grid items-end gap-6 lg:grid-cols-12">
            <h1 className="font-antonio text-5xl font-bold leading-[0.92] tracking-tight text-[#F0F2F5] sm:text-6xl lg:col-span-7 lg:text-7xl">
              WORLDS{' '}
              <span className="font-bodoni font-normal italic text-[#DCE4F2]">of engineering</span>
            </h1>
            <p className="text-sm leading-relaxed text-[#B7C0D0] lg:col-span-5">
              Five featured software engineering worlds spanning production campus platforms,
              award-winning sustainability products, AI &amp; quantum learning systems, application
              security challenges, and backend event discovery—followed by my hackathon sprint
              archive.
            </p>
          </div>
        </div>
      </section>

      {/* HORIZONTAL PROJECT IDENTITY MARQUEE */}
      <section className="border-b border-[#1B2230] bg-[#0B0E15] py-7">
        <div className="mx-auto mb-4 flex max-w-[1420px] items-center justify-between gap-4 px-5 sm:px-6 lg:px-12">
          <span className="font-jetbrains text-xs text-[#B7C0D0]">
            Featured Case Studies · Select any project to inspect
          </span>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-pressed={marqueePaused}
              className="inline-flex items-center gap-1.5 border border-[#1B2230] bg-[#11151D] px-3 py-1.5 font-jetbrains text-xs text-[#B7C0D0] transition-colors hover:border-[#648BFF] hover:text-[#F0F2F5]"
            >
              {marqueePaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              {marqueePaused ? 'Resume' : 'Pause'}
            </button>
          )}
        </div>

        <LogoMarquee
          items={[...identityLoopItems, ...identityLoopItems]}
          direction="left"
          durationSeconds={40}
          paused={marqueePaused}
          reducedMotion={reducedMotion}
          ariaLabel="Featured projects identity marquee"
        />
      </section>

      {/* 01 — SFU MSA DIGITAL PLATFORM */}
      <article className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-16 sm:px-6 md:py-24 lg:px-12">
        <div className="mx-auto max-w-[1420px] space-y-10">
          <div className="grid items-end gap-8 border-b border-[#1B2230] pb-8 lg:grid-cols-12">
            <div className="flex items-baseline gap-3 sm:gap-5 lg:col-span-7">
              <span className="font-antonio text-4xl font-bold leading-none text-[#5E6D87] sm:text-6xl lg:text-7xl">
                01
              </span>
              <div className="min-w-0">
                <p className="font-jetbrains text-xs text-[#648BFF]">
                  {sfu.roleOrContext} · 300+ Active MSA · 500+ Members
                </p>
                <h2 className="mt-2 font-antonio text-3xl font-bold tracking-tight text-[#F0F2F5] sm:text-5xl lg:text-6xl">
                  {sfu.title}
                </h2>
              </div>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
              <p className="text-sm leading-relaxed text-[#B7C0D0]">{sfu.overview}</p>
              <button
                type="button"
                onClick={() => onNavigate(sfu.slug)}
                className="inline-flex items-center gap-2 bg-[#F0F2F5] px-6 py-3 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
              >
                Open SFU MSA Case Study
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {sfu.impactMetrics && (
            <ImpactMetrics
              metrics={sfu.impactMetrics}
              accent="#648BFF"
              kicker="Verified Production Scale & Activity"
              reducedMotion={reducedMotion}
            />
          )}

          {/* Cohesive architecture case block — topology → ecosystem → stack */}
          <section
            aria-label="SFU MSA Digital Platform architecture"
            className="border border-[#1B2230] bg-[#0B0E15]"
          >
            <div className="border-b border-[#1B2230] px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-jetbrains text-xs text-[#B7C0D0]">
                  Interactive System Topology · Select a subsystem
                </p>
                <p className="font-jetbrains text-xs tabular-nums text-[#648BFF]">
                  300+ Active MSA Users · 500+ Members
                </p>
              </div>
            </div>

            <div className="grid items-start gap-0 lg:grid-cols-12">
              <div className="border-b border-[#1B2230] p-4 sm:p-5 lg:col-span-7 lg:border-r lg:border-b-0">
                <SfuArchitectureDiagram
                  accent="#648BFF"
                  embedded
                  activeId={sfuSubsystemId}
                  onActiveIdChange={setSfuSubsystemId}
                />
              </div>
              <div className="border-b border-[#1B2230] p-4 sm:p-5 lg:col-span-5 lg:border-b-0">
                <EngineeringCapabilitiesPanel
                  activeId={sfuSubsystemId}
                  accent="#648BFF"
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>

            <div className="border-t border-[#1B2230] px-4 py-4 sm:px-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="font-jetbrains text-[11px] tracking-[0.08em] text-[#E26D63]">
                  Technology Stack
                </p>
                <p className="font-jetbrains text-[11px] text-[#B7C0D0]/70">
                  {sfu.technologies.length} technologies
                </p>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="SFU MSA technology stack">
                {sfu.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="border border-[#1B2230] bg-[#0C1018] px-2.5 py-1.5 font-jetbrains text-[11px] text-[#DCE4F2]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#1B2230] p-4 sm:p-5">
              <MsaEcosystemVisualization accent="#C2453C" compact embedded />
            </div>
          </section>

          {sfu.gallery && sfu.gallery.length > 0 && (
            <ProjectInterfaceGallery
              title={sfu.title}
              accent="#648BFF"
              images={sfu.gallery}
              compact
            />
          )}
        </div>
      </article>

      {/* 02 — TRACK2GIVE */}
      <article className="border-b border-[#1B2230] bg-[#11151D] px-5 py-16 sm:px-6 md:py-24 lg:px-12">
        <div className="mx-auto max-w-[1420px]">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="group order-2 lg:order-1 lg:col-span-6">
              <div className="border border-[#B7C0D0]/14 bg-[#0B0E15] p-3">
                <EditorialImage
                  src={track2Give.plate}
                  alt={track2Give.plateAlt}
                  aspectClass="aspect-[4/3]"
                  className="group-hover:[&_img]:scale-[1.03]"
                  caption={track2Give.plateCaption}
                />
              </div>
              {track2Give.sdgs && (
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {track2Give.sdgs.map((sdg) => (
                    <div key={sdg.number} className="border border-[#1B2230] bg-[#080A0F] p-3">
                      <p className="font-jetbrains text-[11px] text-[#75D8E9]">{sdg.number}</p>
                      <p className="mt-1 text-xs text-[#B7C0D0]">{sdg.title}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="font-jetbrains text-xs text-[#75D8E9]">
                02 · {track2Give.roleOrContext}
              </p>
              <h2 className="mt-3 font-antonio text-4xl font-bold tracking-tight text-[#F0F2F5] sm:text-5xl lg:text-6xl">
                {track2Give.title}
              </h2>
              <p className="mt-4 font-bodoni text-xl italic text-[#DCE4F2]">{track2Give.intro}</p>
              <p className="mt-4 text-sm leading-[1.8] text-[#B7C0D0]">{track2Give.overview}</p>

              {track2Give.impactMetrics && (
                <ImpactMetrics
                  metrics={track2Give.impactMetrics}
                  accent="#75D8E9"
                  variant="compact"
                  className="mt-5"
                />
              )}

              {track2Give.awards && (
                <div className="mt-6 border-y border-[#1B2230] py-5">
                  <p className="flex items-center gap-2 font-jetbrains text-[11px] text-[#75D8E9]">
                    <Award className="h-3.5 w-3.5" />
                    StormHacks 2025 Honors
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#F0F2F5]/90">
                    {track2Give.awards.map((award) => (
                      <li key={award} className="flex gap-3">
                        <span className="font-jetbrains text-xs text-[#648BFF]">—</span>
                        <span>{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
                  {track2Give.technologies.slice(0, 5).join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(track2Give.slug)}
                  className="inline-flex items-center gap-2 bg-[#F0F2F5] px-6 py-3 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
                >
                  Open Track2Give Study
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {track2Give.gallery && track2Give.gallery.length > 0 && (
            <ProjectInterfaceGallery
              title={track2Give.title}
              accent="#75D8E9"
              images={track2Give.gallery}
              compact
            />
          )}
        </div>
      </article>

      {/* 03 — QUBIQ (Quantum Computing & AI Learning Platform) */}
      <article className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-16 sm:px-6 md:py-24 lg:px-12">
        <div className="mx-auto max-w-[1420px]">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-jetbrains text-xs text-[#648BFF]">
                03 · {qubiq.roleOrContext} · {qubiq.category}
              </p>
              <h2 className="mt-3 font-antonio text-4xl font-bold tracking-tight text-[#F0F2F5] sm:text-5xl lg:text-6xl">
                {qubiq.title}
              </h2>
              <p className="mt-4 font-bodoni text-xl italic text-[#DCE4F2]">{qubiq.subtitle}</p>
              <p className="mt-4 text-sm leading-[1.82] text-[#B7C0D0]">{qubiq.overview}</p>

              {qubiq.impactMetrics && (
                <ImpactMetrics
                  metrics={qubiq.impactMetrics}
                  accent="#648BFF"
                  variant="compact"
                  className="mt-5"
                />
              )}

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  { label: '3D Bloch Sphere', detail: 'Real-time interactive Qubit Viewer in Three.js' },
                  { label: 'AI Quantum Tutor', detail: 'LangChain + FAISS + Google Gemini RAG pipeline' },
                  { label: 'Circuit & Error Labs', detail: 'Visual gate builder & decoherence playground' },
                  { label: 'Qiskit Simulation', detail: 'FastAPI endpoints with fallback simulation support' },
                ].map((mod) => (
                  <div key={mod.label} className="border border-[#1B2230] bg-[#0C1018] p-4">
                    <p className="font-jetbrains text-xs text-[#75D8E9]">{mod.label}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B7C0D0]">{mod.detail}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate(qubiq.slug)}
                className="mt-8 inline-flex items-center gap-2 bg-[#F0F2F5] px-6 py-3 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#648BFF] hover:text-[#F0F2F5]"
              >
                Explore Qubiq Interactive Case Study
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#1B2230] bg-[#0D111A] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-[#1B2230] pb-4 font-jetbrains text-xs">
                  <span className="text-[#75D8E9]">Qubiq Architecture Stack</span>
                  <span className="text-[#B7C0D0]/70">IAT 111 · Spring 2026</span>
                </div>
                <div className="mt-6 space-y-6">
                  {qubiq.techGroups?.map((group) => (
                    <div key={group.label}>
                      <p className="font-jetbrains text-[11px] text-[#648BFF]">{group.label}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#1B2230] bg-[#080A0F] px-3 py-1.5 font-jetbrains text-xs text-[#F0F2F5]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-7 border-t border-[#1B2230] pt-5">
                  <p className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
                    Includes an interactive 3D Bloch Sphere &amp; quantum module walkthrough inside
                    the dedicated case study.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 04 & 05 — CYBER-SEB SHOP & EVENTFORGE (Asymmetric Editorial Pair) */}
      <section className="border-b border-[#1B2230] bg-[#11151D] px-5 py-16 sm:px-6 md:py-24 lg:px-12">
        <div className="mx-auto max-w-[1420px] space-y-16">
          {/* 04 — Cyber-Seb Shop */}
          <article className="grid items-center gap-10 border-b border-[#1B2230] pb-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-jetbrains text-xs text-[#9575E8]">
                04 · {cyberSeb.roleOrContext}
              </p>
              <h2 className="mt-3 font-antonio text-4xl font-bold tracking-tight text-[#F0F2F5] sm:text-5xl">
                {cyberSeb.title}
              </h2>
              <p className="mt-3 font-bodoni text-xl italic text-[#DCE4F2]">{cyberSeb.intro}</p>
              <p className="mt-4 text-sm leading-[1.8] text-[#B7C0D0]">{cyberSeb.overview}</p>

              {cyberSeb.impactMetrics && (
                <ImpactMetrics
                  metrics={cyberSeb.impactMetrics}
                  accent="#9575E8"
                  variant="compact"
                  className="mt-5"
                />
              )}

              {cyberSeb.cyberChallenges && (
                <dl className="mt-6 divide-y divide-[#1B2230] border-y border-[#1B2230]">
                  {cyberSeb.cyberChallenges.map((c) => (
                    <div key={c.codeName} className="py-3.5">
                      <dt className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-semibold text-[#F0F2F5]">
                        <span>
                          {c.challengeArea} —{' '}
                          <span className="font-bodoni italic font-normal text-[#DCE4F2]">
                            {c.codeName}
                          </span>
                        </span>
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#B7C0D0]">{c.focus}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <button
                type="button"
                onClick={() => onNavigate(cyberSeb.slug)}
                className="mt-7 inline-flex items-center gap-2 bg-[#F0F2F5] px-6 py-3 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#9575E8] hover:text-[#F0F2F5]"
              >
                Open Cyber-Seb Shop Study
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="group lg:col-span-6">
              <EditorialImage
                src={cyberSeb.plate}
                alt={cyberSeb.plateAlt}
                aspectClass="aspect-[4/3]"
                className="border border-[#1B2230] group-hover:[&_img]:scale-[1.03]"
                caption={cyberSeb.plateCaption}
              />
              {cyberSeb.gallery && cyberSeb.gallery.length > 0 && (
                <ProjectInterfaceGallery
                  title={cyberSeb.title}
                  accent="#9575E8"
                  images={cyberSeb.gallery}
                  compact
                />
              )}
            </div>
          </article>

          {/* 05 — EventForge */}
          <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="group order-2 lg:order-1 lg:col-span-5">
              <EditorialImage
                src={eventForge.plate}
                alt={eventForge.plateAlt}
                aspectClass="aspect-[16/10]"
                className="border border-[#1B2230] group-hover:[&_img]:scale-[1.03]"
                caption={eventForge.plateCaption}
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="font-jetbrains text-xs text-[#75D8E9]">
                05 · {eventForge.roleOrContext}
              </p>
              <h2 className="mt-3 font-antonio text-4xl font-bold tracking-tight text-[#F0F2F5] sm:text-5xl">
                {eventForge.title}
              </h2>
              <p className="mt-3 font-bodoni text-xl italic text-[#DCE4F2]">{eventForge.intro}</p>
              <p className="mt-4 text-sm leading-[1.8] text-[#B7C0D0]">{eventForge.overview}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1B2230] pt-5">
                <span className="font-jetbrains text-xs text-[#B7C0D0]/75">
                  Backend Functionality · Application Integration · Debugging · Testing
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(eventForge.slug)}
                  className="inline-flex items-center gap-2 border border-[#B7C0D0]/30 px-5 py-2.5 text-xs font-medium text-[#F0F2F5] transition-colors hover:border-[#75D8E9] hover:text-[#75D8E9]"
                >
                  Open EventForge Study
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SECONDARY ARCHIVE — OTHER HACKATHON PROJECTS */}
      <section className="bg-[#080A0F] px-5 py-16 sm:px-6 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[1420px]">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1B2230] pb-7">
            <div>
              <p className="font-jetbrains text-xs text-[#B7C0D0]">Hackathon Sprint Archive</p>
              <h2 className="mt-2 font-antonio text-3xl font-bold text-[#F0F2F5] sm:text-4xl">
                ADDITIONAL{' '}
                <span className="font-bodoni font-normal italic text-[#DCE4F2]">hackathon</span>{' '}
                BUILDS
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/career')}
              className="inline-flex items-center gap-1.5 font-jetbrains text-xs text-[#75D8E9] underline-offset-4 hover:underline"
            >
              View Full Hackathon Timeline
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 divide-y divide-[#1B2230] border-b border-[#1B2230]">
            {OTHER_HACKATHON_PROJECTS.map((item, idx) => (
              <div
                key={item.name}
                className="grid items-baseline gap-4 py-5 md:grid-cols-12 md:gap-8"
              >
                <div className="flex items-baseline gap-4 md:col-span-4">
                  <span className="font-jetbrains text-xs text-[#648BFF]">0{idx + 1}</span>
                  <h3 className="font-antonio text-2xl font-bold text-[#F0F2F5]">{item.name}</h3>
                </div>
                <div className="md:col-span-3">
                  <p className="font-jetbrains text-xs text-[#75D8E9]">{item.event}</p>
                </div>
                <p className="text-sm leading-relaxed text-[#B7C0D0] md:col-span-5">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
