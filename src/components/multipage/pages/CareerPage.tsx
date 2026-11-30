import { useState } from 'react';
import { ArrowUpRight, Award, BookOpen, CheckCircle2, FileText, GraduationCap } from 'lucide-react';
import {
  AWARDS,
  CERTIFICATIONS,
  EDUCATION,
  HACKATHON_TIMELINE,
  LEADERSHIP_AND_INVOLVEMENT,
  PROFESSIONAL_DEVELOPMENT,
  PROFESSIONAL_EXPERIENCE,
  type PortfolioRoute,
} from '../../../data/portfolioData';
import { EngineeringTimeline } from '../../shared/EngineeringTimeline';

interface CareerPageProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

type CareerTab = 'all' | 'experience' | 'leadership' | 'hackathons' | 'credentials';

export function CareerPage({ onNavigate, reducedMotion = false }: CareerPageProps) {
  const [activeTab, setActiveTab] = useState<CareerTab>('all');

  const coreLeadership = LEADERSHIP_AND_INVOLVEMENT.filter(
    (item) => item.category === 'Core Leadership'
  );
  const communityInvolvement = LEADERSHIP_AND_INVOLVEMENT.filter(
    (item) => item.category === 'Campus & Community Involvement'
  );

  const showSection = (section: Exclude<CareerTab, 'all'>) =>
    activeTab === 'all' || activeTab === section;

  return (
    <div className="bg-[#080A0F] text-[#F0F2F5]">
      {/* Masthead */}
      <section className="border-b border-[#1B2230] px-5 pt-12 pb-12 sm:px-6 md:pt-16 md:pb-14 lg:px-12">
        <div className="mx-auto max-w-[1380px]">
          <p className="font-jetbrains text-xs text-[#75D8E9]">
            Education, Experience, Leadership &amp; Credentials
          </p>
          <div className="mt-4 grid items-end gap-6 lg:grid-cols-12">
            <h1 className="font-antonio text-5xl font-bold leading-[0.92] tracking-tight text-[#F0F2F5] sm:text-6xl lg:col-span-7 lg:text-7xl">
              CAREER{' '}
              <span className="font-bodoni font-normal italic text-[#DCE4F2]">chronicle</span>
            </h1>
            <p className="text-sm leading-relaxed text-[#B7C0D0] lg:col-span-5">
              A complete, structured record of my Computing Science studies at Simon Fraser
              University, professional work, student technical leadership, community volunteering,
              hackathons, awards, certifications, and continuing technical education.
            </p>
          </div>

          {/* Section Filter Tabs + Quick Resume Center Access */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'Complete Record' },
                  { id: 'experience', label: 'Education & Work' },
                  { id: 'leadership', label: 'Leadership & Volunteering' },
                  { id: 'hackathons', label: 'Hackathons & Awards' },
                  { id: 'credentials', label: 'Certifications & Learning' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`border px-3.5 py-2 font-jetbrains text-xs transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#648BFF] bg-[#648BFF] font-medium text-[#080A0F]'
                      : 'border-[#1B2230] bg-[#11151D] text-[#B7C0D0] hover:border-[#B7C0D0]/45 hover:text-[#F0F2F5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/resume')}
              className="inline-flex items-center gap-2 border border-[#75D8E9]/45 bg-[#11151D] px-4 py-2 font-jetbrains text-xs text-[#75D8E9] transition-colors hover:bg-[#75D8E9] hover:text-[#080A0F] whitespace-nowrap"
            >
              <FileText className="h-3.5 w-3.5" />
              General &amp; Co-op Resumes
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 01. EDUCATION & PROFESSIONAL EXPERIENCE */}
      {showSection('experience') && (
        <section className="border-b border-[#1B2230] bg-[#0B0E15] px-5 py-16 sm:px-6 md:py-20 lg:px-12">
          <div className="mx-auto max-w-[1380px] space-y-16">
            {/* Education Feature */}
            <div>
              <p className="flex items-center gap-2 font-jetbrains text-xs text-[#648BFF]">
                <GraduationCap className="h-4 w-4" />
                01. Education
              </p>
              <div className="mt-5 grid gap-8 border border-[#1B2230] bg-[#11151D] p-6 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-jetbrains text-xs text-[#75D8E9]">{EDUCATION.dates}</p>
                  <h2 className="mt-2 font-antonio text-3xl font-bold text-[#F0F2F5] sm:text-4xl">
                    {EDUCATION.institution}
                  </h2>
                  <p className="mt-2 font-bodoni text-xl italic text-[#DCE4F2]">
                    {EDUCATION.degree}
                  </p>
                </div>
                <div className="border-t border-[#1B2230] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <p className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
                    Relevant Coursework
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#F0F2F5]/90">
                    {EDUCATION.coursework.map((course) => (
                      <li key={course} className="flex gap-2.5">
                        <span className="text-[#648BFF]">—</span>
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Professional Experience */}
            <div>
              <p className="font-jetbrains text-xs text-[#75D8E9]">02. Professional Experience</p>
              <div className="mt-5 divide-y divide-[#1B2230] border-y border-[#1B2230]">
                {PROFESSIONAL_EXPERIENCE.map((item, idx) => (
                  <article
                    key={item.id}
                    className="grid gap-6 py-8 lg:grid-cols-12 lg:gap-10"
                  >
                    <div className="lg:col-span-3">
                      <span
                        className="font-antonio text-4xl font-bold leading-none"
                        style={{ color: item.accent }}
                      >
                        0{idx + 1}
                      </span>
                      <p className="mt-2 font-jetbrains text-xs text-[#B7C0D0]">{item.dates}</p>
                    </div>
                    <div className="lg:col-span-4">
                      <h3 className="font-bodoni text-2xl text-[#F0F2F5] sm:text-3xl">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-jetbrains text-xs text-[#75D8E9]">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">{item.summary}</p>
                    </div>
                    <ul className="space-y-2.5 border-t border-[#1B2230] pt-4 text-sm leading-relaxed text-[#F0F2F5]/90 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      {item.highlights.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span style={{ color: item.accent }}>—</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 03. LEADERSHIP & CAMPUS INVOLVEMENT (Clear Visual Hierarchy: Core Leadership vs Community Volunteering) */}
      {showSection('leadership') && (
        <section className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-16 sm:px-6 md:py-20 lg:px-12">
          <div className="mx-auto max-w-[1380px] space-y-14">
            {/* Core Technical & Student Governance Leadership */}
            <div>
              <div className="border-b border-[#1B2230] pb-6">
                <p className="font-jetbrains text-xs text-[#648BFF]">
                  03. Leadership &amp; Student Governance
                </p>
                <h2 className="mt-2 font-antonio text-4xl font-bold text-[#F0F2F5]">
                  TECHNICAL &amp; CAMPUS{' '}
                  <span className="font-bodoni font-normal italic text-[#DCE4F2]">leadership</span>
                </h2>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {coreLeadership.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between border border-[#1B2230] bg-[#11151D] p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 font-jetbrains text-xs">
                        <span style={{ color: item.accent }}>{item.organization}</span>
                        <span className="text-[#B7C0D0]/75">{item.dates}</span>
                      </div>
                      <h3 className="mt-3 font-bodoni text-2xl text-[#F0F2F5] sm:text-3xl">
                        {item.role}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">{item.summary}</p>
                      <ul className="mt-4 space-y-2 border-t border-[#1B2230] pt-4 text-xs leading-relaxed text-[#F0F2F5]/90">
                        {item.highlights.map((pt) => (
                          <li key={pt} className="flex gap-2.5">
                            <span style={{ color: item.accent }}>—</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {item.linkedRoute && item.linkedLabel && (
                      <div className="mt-5 border-t border-[#1B2230] pt-4">
                        <button
                          type="button"
                          onClick={() => onNavigate(item.linkedRoute!)}
                          className="inline-flex items-center gap-1.5 font-jetbrains text-xs text-[#75D8E9] underline-offset-4 hover:underline"
                        >
                          {item.linkedLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Community & Campus Volunteering Ledger (Compact Secondary Prominence) */}
            <div>
              <p className="font-jetbrains text-xs text-[#B7C0D0]">
                Campus &amp; Community Volunteering
              </p>
              <div className="mt-4 divide-y divide-[#1B2230] border-y border-[#1B2230]">
                {communityInvolvement.map((item) => (
                  <div
                    key={item.id}
                    className="grid items-baseline gap-3 py-4 lg:grid-cols-12 lg:gap-6"
                  >
                    <div className="lg:col-span-4">
                      <h3 className="text-sm font-semibold text-[#F0F2F5]">{item.role}</h3>
                      <p className="mt-0.5 text-xs text-[#75D8E9]">{item.organization}</p>
                    </div>
                    <p className="font-jetbrains text-xs text-[#B7C0D0]/75 lg:col-span-3">
                      {item.dates}
                    </p>
                    <div className="lg:col-span-5">
                      <p className="text-xs leading-relaxed text-[#B7C0D0]">{item.summary}</p>
                      {item.linkedRoute && item.linkedLabel && (
                        <button
                          type="button"
                          onClick={() => onNavigate(item.linkedRoute!)}
                          className="mt-1.5 inline-flex items-center gap-1 font-jetbrains text-[11px] text-[#75D8E9] underline-offset-4 hover:underline"
                        >
                          {item.linkedLabel}
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 04. HACKATHONS & COMPETITIONS + AWARDS & ACHIEVEMENTS */}
      {showSection('hackathons') && (
        <section className="border-b border-[#1B2230] bg-[#0B0E15] px-5 py-16 sm:px-6 md:py-20 lg:px-12">
          <div className="mx-auto max-w-[1380px] space-y-16">
            {/* Awards & Achievements */}
            <div>
              <p className="flex items-center gap-2 font-jetbrains text-xs text-[#75D8E9]">
                <Award className="h-4 w-4" />
                04. Awards &amp; Achievements
              </p>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {AWARDS.map((award) => (
                  <div
                    key={award.title}
                    className="border border-[#1B2230] bg-[#11151D] p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 font-jetbrains text-xs">
                      <span style={{ color: award.accent }}>{award.eventOrBody}</span>
                      <span className="text-[#B7C0D0]/75">{award.year}</span>
                    </div>
                    <h3 className="mt-3 font-bodoni text-2xl text-[#F0F2F5]">{award.title}</h3>
                    {award.project && (
                      <p className="mt-2 font-jetbrains text-xs text-[#B7C0D0]">
                        Project: {award.project}
                      </p>
                    )}
                    {award.note && (
                      <p className="mt-2 text-xs text-[#B7C0D0]/75">{award.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Hackathons & Competitions Timeline */}
            <div>
              <p className="font-jetbrains text-xs text-[#648BFF]">
                05. Hackathons &amp; Competitions Timeline
              </p>
              <div className="mt-5 divide-y divide-[#1B2230] border-y border-[#1B2230]">
                {HACKATHON_TIMELINE.map((hack) => (
                  <div
                    key={`${hack.event}-${hack.name}`}
                    className="grid items-start gap-4 py-6 lg:grid-cols-12 lg:gap-8"
                  >
                    <div className="lg:col-span-3">
                      <p className="font-jetbrains text-xs text-[#75D8E9]">{hack.event}</p>
                      <h3 className="mt-1 font-antonio text-3xl font-bold text-[#F0F2F5]">
                        {hack.name}
                      </h3>
                    </div>
                    <div className="lg:col-span-3">
                      <p className="font-jetbrains text-xs text-[#B7C0D0]">{hack.role}</p>
                    </div>
                    <div className="lg:col-span-6">
                      <p className="text-sm leading-relaxed text-[#B7C0D0]">{hack.summary}</p>
                      {hack.awards && (
                        <ul className="mt-3 space-y-1 font-jetbrains text-xs text-[#F0F2F5]">
                          {hack.awards.map((a) => (
                            <li key={a}>· {a}</li>
                          ))}
                        </ul>
                      )}
                      {hack.featuredSlug && (
                        <button
                          type="button"
                          onClick={() => onNavigate(hack.featuredSlug!)}
                          className="mt-3 inline-flex items-center gap-1.5 font-jetbrains text-xs text-[#75D8E9] underline-offset-4 hover:underline"
                        >
                          Open Full Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 06. CERTIFICATIONS & PROFESSIONAL DEVELOPMENT */}
      {showSection('credentials') && (
        <section className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-16 sm:px-6 md:py-20 lg:px-12">
          <div className="mx-auto max-w-[1380px] grid gap-12 lg:grid-cols-12">
            {/* Certifications */}
            <div className="lg:col-span-5">
              <p className="flex items-center gap-2 font-jetbrains text-xs text-[#75D8E9]">
                <CheckCircle2 className="h-4 w-4" />
                06. Certifications
              </p>
              <h2 className="mt-2 font-bodoni text-3xl text-[#F0F2F5]">Verified Credentials</h2>
              <div className="mt-6 divide-y divide-[#1B2230] border-y border-[#1B2230]">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.name} className="py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-sm font-medium text-[#F0F2F5]">{cert.name}</h3>
                      <span className="shrink-0 font-jetbrains text-xs text-[#75D8E9]">
                        {cert.date}
                      </span>
                    </div>
                    <p className="mt-1 font-jetbrains text-[11px] text-[#B7C0D0]/75">
                      {cert.category}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Development */}
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 font-jetbrains text-xs text-[#648BFF]">
                <BookOpen className="h-4 w-4" />
                07. Professional Development
              </p>
              <h2 className="mt-2 font-bodoni text-3xl text-[#F0F2F5]">
                Courses &amp; Exam Preparation
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {PROFESSIONAL_DEVELOPMENT.map((course, idx) => (
                  <div
                    key={course.title}
                    className="border border-[#1B2230] bg-[#0C1018] p-5"
                  >
                    <span className="font-jetbrains text-[11px] text-[#648BFF]">
                      0{idx + 1} · {course.focus}
                    </span>
                    <h3 className="mt-2 text-sm font-medium leading-snug text-[#F0F2F5]">
                      {course.title}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Interactive Engineering Timeline — curated journey (not a full résumé dump) */}
      {activeTab === 'all' && (
        <section className="border-b border-[#1B2230] bg-[#080A0F] px-5 py-16 sm:px-6 md:py-20 lg:px-12">
          <div className="mx-auto max-w-[1380px]">
            <EngineeringTimeline onNavigate={onNavigate} reducedMotion={reducedMotion} />
          </div>
        </section>
      )}

      {/* RESUME CENTER ACCESS BANNER */}
      <section className="bg-[#11151D] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-jetbrains text-xs text-[#75D8E9]">Resume Center</p>
            <p className="mt-1 font-bodoni text-2xl text-[#F0F2F5] sm:text-3xl">
              Inspect both my General Resume and November 2026 Co-op Resume.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/resume')}
              className="inline-flex items-center gap-2 bg-[#F0F2F5] px-6 py-3 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
            >
              <FileText className="h-4 w-4" />
              Open Resume Center
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#080A0F] px-6 py-3 text-xs text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
            >
              Contact Abdalla
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
