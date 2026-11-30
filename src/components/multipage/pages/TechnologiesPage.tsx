import { useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { SKILL_GROUPS, type PortfolioRoute } from '../../../data/portfolioData';
import { LogoMarquee } from '../../shared/LogoMarquee';
import { TECH_LOGOS, type TechLogoSpec } from '../../shared/TechLogos';
import { TechnologyConstellation } from '../../shared/TechnologyConstellation';

interface TechnologiesPageProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

export function TechnologiesPage({
  onNavigate,
  reducedMotion = false,
}: TechnologiesPageProps) {
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');

  const rowOneLogos = TECH_LOGOS.filter((t) => t.row === 1);
  const rowTwoLogos = TECH_LOGOS.filter((t) => t.row === 2);

  const renderLogoTile = (tech: TechLogoSpec) => {
    const isHighlighted = selectedGroupId === tech.groupId;
    return (
      <button
        key={tech.id}
        type="button"
        onClick={() =>
          setSelectedGroupId((prev) => (prev === tech.groupId ? 'all' : tech.groupId))
        }
        aria-pressed={isHighlighted}
        className={`group inline-flex items-center gap-3.5 border px-5 py-3.5 transition-colors duration-200 whitespace-nowrap ${
          isHighlighted
            ? 'border-[#648BFF] bg-[#131926] text-[#F0F2F5]'
            : 'border-[#1B2230] bg-[#0C1018] text-[#B7C0D0] hover:border-[#B7C0D0]/45 hover:text-[#F0F2F5]'
        }`}
      >
        <span
          aria-hidden="true"
          className="text-[#8F9AB0] transition-colors duration-200 group-hover:text-[var(--brand-color)]"
          style={
            {
              '--brand-color': tech.brandColor,
              color: isHighlighted ? tech.brandColor : undefined,
            } as React.CSSProperties
          }
        >
          {tech.renderMark('h-6 w-6')}
        </span>
        <span className="flex flex-col text-left">
          <span className="font-manrope text-sm font-medium">{tech.name}</span>
          <span className="font-jetbrains text-[10px] text-[#B7C0D0]/75">{tech.groupLabel}</span>
        </span>
      </button>
    );
  };

  const technicalGroups = SKILL_GROUPS.filter((g) => g.id !== 'leadership-professional');
  const leadershipGroup = SKILL_GROUPS.find((g) => g.id === 'leadership-professional');

  const visibleTechnicalGroups =
    selectedGroupId === 'all' || selectedGroupId === 'leadership-professional'
      ? technicalGroups
      : technicalGroups.filter((g) => g.id === selectedGroupId);

  return (
    <div className="bg-[#080A0F] text-[#F0F2F5]">
      {/* Masthead */}
      <section className="border-b border-[#1B2230] px-5 pt-12 pb-12 sm:px-6 md:pt-16 md:pb-14 lg:px-12">
        <div className="mx-auto max-w-[1420px]">
          <p className="font-jetbrains text-xs text-[#648BFF]">Technical Stack &amp; Capabilities</p>
          <div className="mt-4 grid items-end gap-6 lg:grid-cols-12">
            <h1 className="font-antonio text-5xl font-bold leading-[0.92] tracking-tight text-[#F0F2F5] sm:text-6xl lg:col-span-7 lg:text-7xl">
              TECHNOLOGIES{' '}
              <span className="font-bodoni font-normal italic text-[#DCE4F2]">&amp; skills</span>
            </h1>
            <p className="text-sm leading-relaxed text-[#B7C0D0] lg:col-span-5">
              Languages, backend &amp; frontend frameworks, databases, cloud tooling, software
              engineering practices, and leadership capabilities drawn directly from production
              platforms, coursework, and hackathon builds.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Technology Constellation */}
      <section className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto max-w-[1420px]">
          <TechnologyConstellation onNavigate={onNavigate} reducedMotion={reducedMotion} />
        </div>
      </section>

      {/* TWO CONTINUOUS OPPOSITE-DIRECTION HORIZONTAL LOGO MARQUEE ROWS */}
      <section className="border-b border-[#1B2230] bg-[#0B0E15] py-10">
        <div className="mx-auto mb-6 flex max-w-[1420px] flex-wrap items-center justify-between gap-4 px-5 sm:px-6 lg:px-12">
          <p className="font-jetbrains text-xs text-[#B7C0D0]">
            {reducedMotion
              ? 'Reduced motion active · Static verified technology strip'
              : 'Hover, focus, or click any logo to pause and filter its domain'}
          </p>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-pressed={marqueePaused}
              className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#11151D] px-4 py-2 font-jetbrains text-xs text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
            >
              {marqueePaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {marqueePaused ? 'Resume Marquee' : 'Pause Marquee'}
            </button>
          )}
        </div>

        <div className="space-y-4">
          {/* Row 1 — Languages & Frontend (Leftward) */}
          <LogoMarquee
            items={rowOneLogos.map(renderLogoTile)}
            direction="left"
            durationSeconds={44}
            paused={marqueePaused}
            reducedMotion={reducedMotion}
            ariaLabel="Programming languages and frontend technologies marquee"
          />

          {/* Row 2 — Backend, Databases, Cloud & AI (Rightward) */}
          <LogoMarquee
            items={rowTwoLogos.map(renderLogoTile)}
            direction="right"
            durationSeconds={48}
            paused={marqueePaused}
            reducedMotion={reducedMotion}
            ariaLabel="Backend, database, cloud, and AI technologies marquee"
          />
        </div>
      </section>

      {/* STRUCTURED TECHNICAL SKILL GROUPS */}
      <section
        id="engineering-matrix"
        className="scroll-mt-24 border-b border-[#1B2230] bg-[#080A0F] px-5 py-16 sm:px-6 md:py-20 lg:px-12"
      >
        <div className="mx-auto max-w-[1420px]">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1B2230] pb-7">
            <div>
              <p className="font-jetbrains text-xs text-[#75D8E9]">Engineering Matrix</p>
              <h2 className="mt-2 font-bodoni text-3xl text-[#F0F2F5] sm:text-4xl">
                Structured Technical Capabilities
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedGroupId('all')}
                className={`border px-3.5 py-2 font-jetbrains text-xs transition-colors whitespace-nowrap ${
                  selectedGroupId === 'all'
                    ? 'border-[#648BFF] bg-[#648BFF] font-medium text-[#080A0F]'
                    : 'border-[#1B2230] bg-[#11151D] text-[#B7C0D0] hover:border-[#B7C0D0]/45 hover:text-[#F0F2F5]'
                }`}
              >
                All Groups
              </button>
              {technicalGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedGroupId(group.id)}
                  className={`border px-3.5 py-2 font-jetbrains text-xs transition-colors whitespace-nowrap ${
                    selectedGroupId === group.id
                      ? 'border-[#648BFF] bg-[#648BFF] font-medium text-[#080A0F]'
                      : 'border-[#1B2230] bg-[#11151D] text-[#B7C0D0] hover:border-[#B7C0D0]/45 hover:text-[#F0F2F5]'
                  }`}
                >
                  {group.title}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleTechnicalGroups.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between border border-[#1B2230] bg-[#0C1018] p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between font-jetbrains text-xs">
                    <span style={{ color: group.accent }}>{group.index}</span>
                    <span className="text-[#B7C0D0]/75 tabular-nums">{group.items.length} skills</span>
                  </div>
                  <h3 className="mt-3 font-antonio text-3xl font-bold tracking-wide text-[#F0F2F5]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#B7C0D0]">{group.subtitle}</p>

                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#1B2230] pt-4 sm:grid-cols-2">
                    {group.items.map((item) => {
                      const logoMatch = TECH_LOGOS.find(
                        (t) => t.name.toLowerCase() === item.toLowerCase()
                      );
                      return (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 py-1 text-xs text-[#F0F2F5]/90"
                        >
                          {logoMatch ? (
                            <span style={{ color: logoMatch.brandColor }} className="shrink-0">
                              {logoMatch.renderMark('h-4 w-4')}
                            </span>
                          ) : (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0"
                              style={{ backgroundColor: group.accent }}
                            />
                          )}
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEPARATE CATEGORY: LEADERSHIP & PROFESSIONAL SKILLS */}
      {leadershipGroup && (
        <section className="bg-[#11151D] px-5 py-16 sm:px-6 md:py-20 lg:px-12">
          <div className="mx-auto max-w-[1420px]">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-jetbrains text-xs text-[#648BFF]">
                  {leadershipGroup.index} · Dedicated Category
                </p>
                <h2 className="mt-3 font-antonio text-4xl font-bold text-[#F0F2F5] sm:text-5xl">
                  LEADERSHIP &amp;{' '}
                  <span className="font-bodoni font-normal italic text-[#DCE4F2]">
                    professional
                  </span>{' '}
                  SKILLS
                </h2>
                <p className="mt-4 text-sm leading-[1.8] text-[#B7C0D0]">
                  {leadershipGroup.subtitle}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('/career')}
                    className="inline-flex items-center gap-2 bg-[#F0F2F5] px-5 py-3 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
                  >
                    Inspect Leadership &amp; Experience
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/worlds')}
                    className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#080A0F] px-5 py-3 text-xs text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
                  >
                    See Applied Projects
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {leadershipGroup.items.map((skill, idx) => (
                  <div
                    key={skill}
                    className="border border-[#1B2230] bg-[#080A0F] px-5 py-4"
                  >
                    <span className="font-jetbrains text-[11px] text-[#75D8E9]">0{idx + 1}</span>
                    <p className="mt-2 text-sm font-medium text-[#F0F2F5]">{skill}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
