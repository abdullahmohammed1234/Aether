import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  AWARDS,
  CASE_STUDIES,
  CERTIFICATIONS,
  COOP_RESUME_DATA,
  EDUCATION,
  LEADERSHIP_AND_INVOLVEMENT,
  OTHER_HACKATHON_PROJECTS,
  PROFESSIONAL_DEVELOPMENT,
  PROFESSIONAL_EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
  type PortfolioRoute,
} from '../../../data/portfolioData';
import { PORTFOLIO_EDITORIAL_META } from '../../../data/editorialMeta';
import { AvailabilityBadge } from '../../AvailabilityBadge';

interface ResumeCenterPageProps {
  onNavigate: (route: PortfolioRoute) => void;
  reducedMotion?: boolean;
}

type PdfAssetStatus = 'checking' | 'ready' | 'missing';

interface GeneralResumeAnchor {
  id: string;
  index: string;
  label: string;
}

const GENERAL_RESUME_SECTIONS: GeneralResumeAnchor[] = [
  { id: 'resume-education', index: '01', label: 'Education' },
  { id: 'resume-experience', index: '02', label: 'Experience' },
  { id: 'resume-leadership', index: '03', label: 'Leadership & Involvement' },
  { id: 'resume-projects', index: '04', label: 'Technical Projects' },
  { id: 'resume-hackathons', index: '05', label: 'Hackathons & Awards' },
  { id: 'resume-skills', index: '06', label: 'Technical Skills' },
  { id: 'resume-certifications', index: '07', label: 'Certifications & Development' },
];

export function ResumeCenterPage({
  onNavigate,
  reducedMotion = false,
}: ResumeCenterPageProps) {
  const coopAsset = PORTFOLIO_EDITORIAL_META.coopResumeAsset;
  const [pdfStatus, setPdfStatus] = useState<PdfAssetStatus>('checking');
  const [showInlinePdf, setShowInlinePdf] = useState(false);
  const [showCoopOutline, setShowCoopOutline] = useState(false);

  const coreLeadership = LEADERSHIP_AND_INVOLVEMENT.filter(
    (item) => item.category === 'Core Leadership'
  );
  const communityInvolvement = LEADERSHIP_AND_INVOLVEMENT.filter(
    (item) => item.category === 'Campus & Community Involvement'
  );

  useEffect(() => {
    let active = true;

    async function verifyCoopPdf() {
      try {
        const res = await fetch(coopAsset.href, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') ?? '';
        if (!active) return;
        if (res.ok && contentType.toLowerCase().includes('application/pdf')) {
          setPdfStatus('ready');
        } else {
          setPdfStatus('missing');
        }
      } catch {
        if (active) setPdfStatus('missing');
      }
    }

    verifyCoopPdf();
    return () => {
      active = false;
    };
  }, [coopAsset.href]);

  const jumpToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    const heading = target.querySelector<HTMLElement>('h3, h2');
    heading?.focus({ preventScroll: true });
  };

  return (
    <div className="bg-[#080A0F] text-[#F0F2F5]">
      {/* Masthead */}
      <section className="border-b border-[#1B2230] px-5 pt-12 pb-12 sm:px-6 md:pt-16 md:pb-14 lg:px-12">
        <div className="mx-auto max-w-[1380px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-jetbrains text-xs text-[#75D8E9]">
              Resume Center · Two Distinct Experiences
            </p>
            <AvailabilityBadge variant="inline" />
          </div>

          <div className="mt-5 grid items-end gap-6 lg:grid-cols-12">
            <h1 className="font-antonio text-5xl font-bold leading-[0.92] tracking-tight text-[#F0F2F5] sm:text-6xl lg:col-span-7 lg:text-7xl">
              RESUME{' '}
              <span className="font-bodoni font-normal italic text-[#DCE4F2]">center</span>
            </h1>
            <p className="text-sm leading-relaxed text-[#B7C0D0] lg:col-span-5">
              Two purpose-built resume formats maintained separately: a targeted November 2026
              Co-op Resume PDF for Information Systems and Software Engineering co-op review, and a
              complete, website-native General Resume presented directly below for online reading.
            </p>
          </div>

          {/* Fast Orientation Bar */}
          <div className="mt-8 grid gap-4 border-t border-[#1B2230] pt-6 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => jumpToSection('coop-resume-document')}
              className="group flex items-center justify-between border border-[#1B2230] bg-[#11151D] px-5 py-4 text-left transition-colors hover:border-[#75D8E9]"
            >
              <div>
                <p className="font-jetbrains text-[11px] text-[#75D8E9]">
                  01 · Targeted Co-op Document (PDF)
                </p>
                <p className="mt-1 font-antonio text-2xl font-bold text-[#F0F2F5]">
                  {COOP_RESUME_DATA.title}
                </p>
              </div>
              <FileText className="h-5 w-5 text-[#75D8E9]" />
            </button>

            <button
              type="button"
              onClick={() => jumpToSection('general-resume-native')}
              className="group flex items-center justify-between border border-[#1B2230] bg-[#11151D] px-5 py-4 text-left transition-colors hover:border-[#648BFF]"
            >
              <div>
                <p className="font-jetbrains text-[11px] text-[#648BFF]">
                  02 · Complete Online Presentation (Web-Native)
                </p>
                <p className="mt-1 font-antonio text-2xl font-bold text-[#F0F2F5]">
                  General Resume
                </p>
              </div>
              <BookOpen className="h-5 w-5 text-[#648BFF]" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 01 — TARGETED NOVEMBER 2026 CO-OP RESUME (PDF EXPERIENCE) */}
      <section
        id="coop-resume-document"
        aria-labelledby="coop-resume-heading"
        className="scroll-mt-24 border-b border-[#1B2230] bg-[#0B0E15] px-5 py-14 sm:px-6 md:py-18 lg:px-12"
      >
        <div className="mx-auto max-w-[1380px]">
          <div className="border border-[#1B2230] bg-[#11151D]">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
              {/* Co-op Document Metadata */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3 font-jetbrains text-xs">
                  <span className="inline-flex items-center gap-2 text-[#75D8E9]">
                    <FileText className="h-4 w-4" />
                    Targeted PDF Document
                  </span>
                  <span aria-hidden="true" className="text-[#B7C0D0]/40">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#B7C0D0]">
                    <Clock className="h-3.5 w-3.5" />
                    Edition: {coopAsset.edition}
                  </span>
                </div>

                <h2
                  id="coop-resume-heading"
                  tabIndex={-1}
                  className="mt-4 font-antonio text-4xl font-bold tracking-tight text-[#F0F2F5] focus:outline-none sm:text-5xl"
                >
                  {COOP_RESUME_DATA.title}
                </h2>
                <p className="mt-2 font-bodoni text-xl italic text-[#DCE4F2]">
                  {coopAsset.audience}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-[1.82] text-[#B7C0D0]">
                  {COOP_RESUME_DATA.summary}
                </p>

                <div className="mt-6 border-t border-[#1B2230] pt-5">
                  <p className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
                    Included Document Sections
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {coopAsset.sections.map((sectionName) => (
                      <span
                        key={sectionName}
                        className="border border-[#1B2230] bg-[#080A0F] px-3 py-1.5 font-jetbrains text-[11px] text-[#DCE4F2]"
                      >
                        {sectionName}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* PDF Actions & Status Panel */}
              <div className="flex flex-col justify-between border border-[#1B2230] bg-[#080A0F] p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between border-b border-[#1B2230] pb-3 font-jetbrains text-[11px]">
                    <span className="text-[#75D8E9]">Official Co-op PDF</span>
                    <span className="text-[#B7C0D0]/70">Single-Document Edition</span>
                  </div>

                  <p className="mt-4 font-jetbrains text-xs break-all text-[#F0F2F5]">
                    {coopAsset.downloadFilename}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#B7C0D0]">
                    Maintained separately from the website-native General Resume and served as the
                    original unmodified PDF prepared for Information Systems and Software
                    Engineering co-op applications.
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#1B2230] pt-5">
                  {pdfStatus === 'ready' ? (
                    <>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => setShowInlinePdf((prev) => !prev)}
                          aria-expanded={showInlinePdf}
                          aria-controls="coop-inline-pdf-viewer"
                          className="inline-flex items-center justify-center gap-2 bg-[#F0F2F5] px-4 py-3 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
                        >
                          {showInlinePdf ? (
                            <>
                              <EyeOff className="h-4 w-4" />
                              Hide PDF Viewer
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4" />
                              View PDF
                            </>
                          )}
                        </button>

                        <a
                          href={coopAsset.href}
                          download={coopAsset.downloadFilename}
                          className="inline-flex items-center justify-center gap-2 border border-[#75D8E9] bg-[#11151D] px-4 py-3 text-xs font-semibold text-[#F0F2F5] transition-colors hover:bg-[#75D8E9] hover:text-[#080A0F]"
                        >
                          <Download className="h-4 w-4" />
                          Download PDF
                        </a>
                      </div>

                      <a
                        href={coopAsset.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 border border-[#1B2230] bg-[#0C1018] px-4 py-2.5 font-jetbrains text-xs text-[#B7C0D0] transition-colors hover:border-[#648BFF] hover:text-[#F0F2F5]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open PDF in New Tab
                      </a>
                    </>
                  ) : pdfStatus === 'checking' ? (
                    <p className="border border-[#1B2230] bg-[#0C1018] px-4 py-3 font-jetbrains text-xs text-[#B7C0D0]">
                      Verifying PDF asset availability...
                    </p>
                  ) : (
                    <div
                      role="status"
                      className="space-y-3 border border-[#1B2230] border-l-2 border-l-[#648BFF] bg-[#0C1018] p-4"
                    >
                      <p className="font-jetbrains text-[11px] text-[#75D8E9]">
                        Original PDF File Pending Deployment
                      </p>
                      <p className="text-xs leading-relaxed text-[#B7C0D0]">
                        The exact original Co-op PDF binary ({coopAsset.downloadFilename}) has not
                        yet been placed in{' '}
                        <code className="font-jetbrains text-[#DCE4F2]">public/resumes/</code>.
                        Once added, inline viewing, direct download, and new-tab opening activate
                        automatically without altering the file.
                      </p>
                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => onNavigate('/contact')}
                          className="inline-flex items-center gap-1.5 bg-[#648BFF] px-4 py-2 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
                        >
                          Request PDF via Contact
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowCoopOutline((prev) => !prev)}
                    aria-expanded={showCoopOutline}
                    aria-controls="coop-targeted-outline"
                    className="inline-flex w-full items-center justify-between border border-[#1B2230] bg-[#11151D] px-4 py-2.5 font-jetbrains text-xs text-[#DCE4F2] transition-colors hover:border-[#75D8E9]"
                  >
                    <span>
                      {showCoopOutline
                        ? 'Hide Targeted Co-op Summary'
                        : 'Inspect Targeted Co-op Outline'}
                    </span>
                    {showCoopOutline ? (
                      <ChevronUp className="h-4 w-4 text-[#75D8E9]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#75D8E9]" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Inline Embedded PDF Viewer (only when verified PDF binary exists & toggled) */}
            {pdfStatus === 'ready' && showInlinePdf && (
              <div
                id="coop-inline-pdf-viewer"
                className="border-t border-[#1B2230] bg-[#080A0F] p-4 sm:p-6"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-jetbrains text-xs text-[#B7C0D0]">
                  <span>Inline PDF Preview · {coopAsset.downloadFilename}</span>
                  <a
                    href={coopAsset.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#75D8E9] underline-offset-4 hover:underline"
                  >
                    Open Fullscreen
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <object
                  data={coopAsset.href}
                  type="application/pdf"
                  aria-label="November 2026 Co-op Resume PDF viewer"
                  className="h-[72vh] min-h-[520px] w-full border border-[#1B2230] bg-[#0B0E15]"
                >
                  <div className="flex flex-col items-start gap-3 p-6 text-sm text-[#B7C0D0]">
                    <p>
                      Your browser does not support inline PDF embedding. You can open or download
                      the PDF directly instead.
                    </p>
                    <a
                      href={coopAsset.href}
                      download={coopAsset.downloadFilename}
                      className="inline-flex items-center gap-2 bg-[#F0F2F5] px-4 py-2.5 text-xs font-semibold text-[#080A0F]"
                    >
                      <Download className="h-4 w-4" />
                      Download {coopAsset.downloadFilename}
                    </a>
                  </div>
                </object>
              </div>
            )}

            {/* Collapsible Targeted Co-op Outline */}
            {showCoopOutline && (
              <div
                id="coop-targeted-outline"
                className="border-t border-[#1B2230] bg-[#080A0F] p-6 sm:p-8 lg:p-10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#1B2230] pb-4">
                  <p className="font-jetbrains text-xs text-[#75D8E9]">
                    Targeted Co-op Document Scope · {COOP_RESUME_DATA.lastUpdated}
                  </p>
                  <p className="font-jetbrains text-[11px] text-[#B7C0D0]/70">
                    Concise 1-page Co-op edition overview
                  </p>
                </div>

                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  {COOP_RESUME_DATA.sections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="border border-[#1B2230] bg-[#0D1119] p-5"
                    >
                      <h3 className="border-b border-[#1B2230] pb-2.5 font-jetbrains text-xs uppercase tracking-[0.08em] text-[#75D8E9]">
                        {sec.heading}
                      </h3>
                      <div className="mt-4 space-y-4">
                        {sec.items.map((item) => (
                          <div key={item.title}>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h4 className="text-sm font-semibold text-[#F0F2F5]">{item.title}</h4>
                              {item.meta && (
                                <span className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
                                  {item.meta}
                                </span>
                              )}
                            </div>
                            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#B7C0D0]">
                              {item.details.map((line) => (
                                <li key={line} className="flex gap-2">
                                  <span className="text-[#648BFF]">—</span>
                                  <span>{line}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 02 — COMPLETE WEBSITE-NATIVE GENERAL RESUME (VIEW-ONLY, NO PDF DOWNLOAD) */}
      <section
        id="general-resume-native"
        aria-labelledby="general-resume-heading"
        className="scroll-mt-24 border-b border-[#1B2230] bg-[#080A0F] px-5 py-16 sm:px-6 md:py-22 lg:px-12"
      >
        <div className="mx-auto max-w-[1380px]">
          {/* General Resume Editorial Header */}
          <div className="border-b border-[#1B2230] pb-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <p className="font-jetbrains text-xs text-[#648BFF]">
                02 · Website-Native Edition · Online Reading Only
              </p>
              <span className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
                Synchronized directly with verified portfolio records
              </span>
            </div>

            <div className="mt-4 grid items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2
                  id="general-resume-heading"
                  tabIndex={-1}
                  className="font-antonio text-4xl font-bold tracking-tight text-[#F0F2F5] focus:outline-none sm:text-5xl lg:text-6xl"
                >
                  GENERAL{' '}
                  <span className="font-bodoni font-normal italic text-[#DCE4F2]">resume</span>
                </h2>
                <p className="mt-2 text-sm text-[#B7C0D0]">
                  {PROFILE.name} — {PROFILE.title}
                </p>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 font-jetbrains text-xs text-[#B7C0D0] lg:col-span-5 lg:justify-end">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-[#F0F2F5] hover:text-[#75D8E9]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#648BFF]" />
                  {PROFILE.email}
                </a>
                <a
                  href="tel:+17786971018"
                  className="inline-flex items-center gap-1.5 hover:text-[#75D8E9]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#75D8E9]" />
                  {PROFILE.phone}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#9575E8]" />
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>

          {/* Two-Column Native Resume Layout: Sticky Section Jump Rail + Full Document */}
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            {/* Section Jump Navigation */}
            <aside className="lg:sticky lg:top-24 lg:col-span-3">
              <nav
                aria-label="General resume section navigation"
                className="border border-[#1B2230] bg-[#0C1018] p-4 sm:p-5"
              >
                <p className="border-b border-[#1B2230] pb-3 font-jetbrains text-[11px] text-[#75D8E9]">
                  Jump to Section
                </p>
                <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                  {GENERAL_RESUME_SECTIONS.map((sec) => (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => jumpToSection(sec.id)}
                        className="inline-flex w-full items-baseline gap-2.5 border border-[#1B2230] bg-[#080A0F] px-3 py-2 text-left text-xs text-[#B7C0D0] transition-colors hover:border-[#648BFF] hover:text-[#F0F2F5] lg:border-transparent lg:bg-transparent lg:px-2 lg:py-2 lg:hover:border-l-[#648BFF] lg:hover:bg-[#11151D]"
                      >
                        <span className="font-jetbrains text-[10px] text-[#648BFF]">
                          {sec.index}
                        </span>
                        <span>{sec.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-4 border border-[#1B2230] bg-[#0C1018] p-4">
                <p className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
                  Online-Native Format
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#B7C0D0]">
                  The General Resume is published directly on AETHER as a living web document. For
                  a downloadable PDF edition, use the targeted November 2026 Co-op Resume above.
                </p>
              </div>
            </aside>

            {/* Full Native Resume Body */}
            <div className="space-y-14 lg:col-span-9">
              {/* 01. Education */}
              <section id="resume-education" className="scroll-mt-24">
                <div className="border-b border-[#1B2230] pb-3">
                  <h3
                    tabIndex={-1}
                    className="flex items-baseline gap-3 font-antonio text-3xl font-bold text-[#F0F2F5] focus:outline-none"
                  >
                    <span className="font-jetbrains text-xs font-normal text-[#648BFF]">01</span>
                    EDUCATION
                  </h3>
                </div>
                <div className="mt-5 border border-[#1B2230] bg-[#11151D] p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-bodoni text-2xl text-[#F0F2F5]">{EDUCATION.institution}</h4>
                    <span className="font-jetbrains text-xs text-[#75D8E9]">{EDUCATION.dates}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#DCE4F2]">{EDUCATION.degree}</p>
                  <p className="mt-1 font-jetbrains text-xs text-[#B7C0D0]/75">
                    {EDUCATION.location}
                  </p>
                  <div className="mt-5 border-t border-[#1B2230] pt-4">
                    <p className="font-jetbrains text-[11px] text-[#B7C0D0]/75">
                      Relevant Coursework
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {EDUCATION.coursework.map((course) => (
                        <span
                          key={course}
                          className="border border-[#1B2230] bg-[#080A0F] px-3 py-1.5 font-jetbrains text-xs text-[#F0F2F5]/90"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 02. Professional Experience */}
              <section id="resume-experience" className="scroll-mt-24">
                <div className="border-b border-[#1B2230] pb-3">
                  <h3
                    tabIndex={-1}
                    className="flex items-baseline gap-3 font-antonio text-3xl font-bold text-[#F0F2F5] focus:outline-none"
                  >
                    <span className="font-jetbrains text-xs font-normal text-[#75D8E9]">02</span>
                    PROFESSIONAL EXPERIENCE
                  </h3>
                </div>
                <div className="mt-5 divide-y divide-[#1B2230] border border-[#1B2230] bg-[#0C1018]">
                  {PROFESSIONAL_EXPERIENCE.map((item) => (
                    <article key={item.id} className="p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h4 className="font-bodoni text-2xl text-[#F0F2F5]">{item.role}</h4>
                          <p className="mt-0.5 font-jetbrains text-xs" style={{ color: item.accent }}>
                            {item.organization}
                          </p>
                        </div>
                        <span className="font-jetbrains text-xs text-[#B7C0D0]/80">
                          {item.dates}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">{item.summary}</p>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#F0F2F5]/90">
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
              </section>

              {/* 03. Leadership & Community Involvement */}
              <section id="resume-leadership" className="scroll-mt-24">
                <div className="border-b border-[#1B2230] pb-3">
                  <h3
                    tabIndex={-1}
                    className="flex items-baseline gap-3 font-antonio text-3xl font-bold text-[#F0F2F5] focus:outline-none"
                  >
                    <span className="font-jetbrains text-xs font-normal text-[#648BFF]">03</span>
                    LEADERSHIP &amp; CAMPUS INVOLVEMENT
                  </h3>
                </div>

                <div className="mt-5 space-y-6">
                  <div>
                    <p className="font-jetbrains text-[11px] uppercase tracking-[0.08em] text-[#648BFF]">
                      Core Technical &amp; Student Leadership
                    </p>
                    <div className="mt-3 divide-y divide-[#1B2230] border border-[#1B2230] bg-[#11151D]">
                      {coreLeadership.map((item) => (
                        <article key={item.id} className="p-5 sm:p-6">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div>
                              <h4 className="font-bodoni text-xl text-[#F0F2F5] sm:text-2xl">
                                {item.role}
                              </h4>
                              <p
                                className="mt-0.5 font-jetbrains text-xs"
                                style={{ color: item.accent }}
                              >
                                {item.organization}
                              </p>
                            </div>
                            <span className="font-jetbrains text-xs text-[#B7C0D0]/80">
                              {item.dates}
                            </span>
                          </div>
                          <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#B7C0D0]">
                            {item.highlights.map((pt) => (
                              <li key={pt} className="flex gap-3">
                                <span style={{ color: item.accent }}>—</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                          {item.linkedRoute && item.linkedLabel && (
                            <button
                              type="button"
                              onClick={() => onNavigate(item.linkedRoute!)}
                              className="mt-3 inline-flex items-center gap-1.5 font-jetbrains text-xs text-[#75D8E9] underline-offset-4 hover:underline"
                            >
                              {item.linkedLabel}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="font-jetbrains text-[11px] uppercase tracking-[0.08em] text-[#B7C0D0]">
                      Campus Programs &amp; Volunteering
                    </p>
                    <div className="mt-3 grid gap-4 sm:grid-cols-2">
                      {communityInvolvement.map((item) => (
                        <article
                          key={item.id}
                          className="border border-[#1B2230] bg-[#0C1018] p-5"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-sm font-semibold text-[#F0F2F5]">{item.role}</h4>
                            <span className="font-jetbrains text-[11px] text-[#75D8E9]">
                              {item.dates}
                            </span>
                          </div>
                          <p className="mt-1 font-jetbrains text-[11px] text-[#B7C0D0]/80">
                            {item.organization}
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed text-[#B7C0D0]">
                            {item.summary}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 04. Technical Projects */}
              <section id="resume-projects" className="scroll-mt-24">
                <div className="border-b border-[#1B2230] pb-3">
                  <h3
                    tabIndex={-1}
                    className="flex items-baseline gap-3 font-antonio text-3xl font-bold text-[#F0F2F5] focus:outline-none"
                  >
                    <span className="font-jetbrains text-xs font-normal text-[#75D8E9]">04</span>
                    FEATURED TECHNICAL PROJECTS
                  </h3>
                </div>
                <div className="mt-5 space-y-5">
                  {CASE_STUDIES.map((study) => (
                    <article
                      key={study.id}
                      className="border border-[#1B2230] bg-[#0C1018] p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div>
                          <h4 className="font-antonio text-2xl font-bold text-[#F0F2F5] sm:text-3xl">
                            {study.title}
                          </h4>
                          <p
                            className="mt-0.5 font-jetbrains text-xs"
                            style={{ color: study.accent }}
                          >
                            {study.roleOrContext}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onNavigate(study.slug)}
                          className="inline-flex items-center gap-1.5 font-jetbrains text-xs text-[#75D8E9] underline-offset-4 hover:underline"
                        >
                          Open Case Study
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#B7C0D0]">{study.intro}</p>

                      <ul className="mt-3.5 space-y-1.5 text-xs leading-relaxed text-[#F0F2F5]/90">
                        {study.verifiedHighlights.map((highlight) => (
                          <li key={highlight} className="flex gap-2.5">
                            <span style={{ color: study.accent }}>—</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-4 border-t border-[#1B2230] pt-3 font-jetbrains text-[11px] text-[#B7C0D0]/75">
                        Technologies: {study.technologies.join(' · ')}
                      </p>
                    </article>
                  ))}
                </div>
              </section>

              {/* 05. Hackathons & Awards */}
              <section id="resume-hackathons" className="scroll-mt-24">
                <div className="border-b border-[#1B2230] pb-3">
                  <h3
                    tabIndex={-1}
                    className="flex items-baseline gap-3 font-antonio text-3xl font-bold text-[#F0F2F5] focus:outline-none"
                  >
                    <span className="font-jetbrains text-xs font-normal text-[#9575E8]">05</span>
                    HACKATHONS &amp; AWARDS
                  </h3>
                </div>

                <div className="mt-5 grid gap-6 lg:grid-cols-2">
                  <div className="border border-[#1B2230] bg-[#11151D] p-6">
                    <p className="font-jetbrains text-xs text-[#648BFF]">Honors &amp; Awards</p>
                    <ul className="mt-4 space-y-3.5 text-sm">
                      {AWARDS.map((award) => (
                        <li
                          key={award.title}
                          className="border-t border-[#1B2230] pt-3.5 first:border-t-0 first:pt-0"
                        >
                          <p className="font-medium text-[#F0F2F5]">{award.title}</p>
                          <p className="mt-1 font-jetbrains text-[11px] text-[#75D8E9]">
                            {award.eventOrBody} · {award.year}
                          </p>
                          {award.note && (
                            <p className="mt-1 text-xs text-[#B7C0D0]/80">{award.note}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-[#1B2230] bg-[#0C1018] p-6">
                    <p className="font-jetbrains text-xs text-[#75D8E9]">
                      Additional Hackathon Builds
                    </p>
                    <ul className="mt-4 space-y-3.5 text-sm">
                      {OTHER_HACKATHON_PROJECTS.map((hack) => (
                        <li
                          key={hack.name}
                          className="border-t border-[#1B2230] pt-3.5 first:border-t-0 first:pt-0"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-semibold text-[#F0F2F5]">{hack.name}</span>
                            <span className="font-jetbrains text-[11px] text-[#648BFF]">
                              {hack.event}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#B7C0D0]">
                            {hack.summary}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* 06. Technical & Professional Skills */}
              <section id="resume-skills" className="scroll-mt-24">
                <div className="border-b border-[#1B2230] pb-3">
                  <h3
                    tabIndex={-1}
                    className="flex items-baseline gap-3 font-antonio text-3xl font-bold text-[#F0F2F5] focus:outline-none"
                  >
                    <span className="font-jetbrains text-xs font-normal text-[#648BFF]">06</span>
                    TECHNICAL &amp; PROFESSIONAL SKILLS
                  </h3>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.id}
                      className="border border-[#1B2230] bg-[#0C1018] p-5"
                    >
                      <h4
                        className="font-jetbrains text-xs"
                        style={{ color: group.accent }}
                      >
                        {group.index} · {group.title}
                      </h4>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#F0F2F5]/90">
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 07. Certifications & Professional Development */}
              <section id="resume-certifications" className="scroll-mt-24">
                <div className="border-b border-[#1B2230] pb-3">
                  <h3
                    tabIndex={-1}
                    className="flex items-baseline gap-3 font-antonio text-3xl font-bold text-[#F0F2F5] focus:outline-none"
                  >
                    <span className="font-jetbrains text-xs font-normal text-[#75D8E9]">07</span>
                    CERTIFICATIONS &amp; PROFESSIONAL DEVELOPMENT
                  </h3>
                </div>

                <div className="mt-5 grid gap-6 lg:grid-cols-2">
                  <div className="border border-[#1B2230] bg-[#11151D] p-6">
                    <p className="flex items-center gap-2 font-jetbrains text-xs text-[#75D8E9]">
                      <CheckCircle2 className="h-4 w-4" />
                      Verified Certifications
                    </p>
                    <ul className="mt-4 space-y-3 text-xs">
                      {CERTIFICATIONS.map((cert) => (
                        <li
                          key={cert.name}
                          className="flex items-baseline justify-between gap-3 border-t border-[#1B2230] pt-3 first:border-t-0 first:pt-0"
                        >
                          <span className="text-[#F0F2F5]">{cert.name}</span>
                          <span className="shrink-0 font-jetbrains text-[#75D8E9]">
                            {cert.date}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-[#1B2230] bg-[#0C1018] p-6">
                    <p className="font-jetbrains text-xs text-[#648BFF]">
                      Professional Development &amp; Training
                    </p>
                    <ul className="mt-4 space-y-3 text-xs">
                      {PROFESSIONAL_DEVELOPMENT.map((dev) => (
                        <li
                          key={dev.title}
                          className="border-t border-[#1B2230] pt-3 first:border-t-0 first:pt-0"
                        >
                          <p className="font-medium text-[#F0F2F5]">{dev.title}</p>
                          <p className="mt-0.5 font-jetbrains text-[11px] text-[#B7C0D0]/75">
                            {dev.focus}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Navigation Strip */}
      <section className="bg-[#0B0E15] px-5 py-14 sm:px-6 md:py-16 lg:px-12">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-jetbrains text-xs text-[#B7C0D0]">Supporting Context</p>
            <p className="mt-1 font-bodoni text-2xl text-[#F0F2F5]">
              Explore the complete career chronicle or get in touch directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/career')}
              className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#11151D] px-5 py-3 text-xs text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
            >
              View Career Chronicle
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 bg-[#648BFF] px-5 py-3 text-xs font-semibold text-[#080A0F] transition-colors hover:bg-[#75D8E9]"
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
