import {
  CASE_STUDIES,
  EDUCATION,
  HACKATHON_TIMELINE,
  LEADERSHIP_AND_INVOLVEMENT,
  PROFESSIONAL_EXPERIENCE,
  type PortfolioRoute,
} from './portfolioData';

/**
 * Interactive Engineering Timeline — curated chronological journey.
 *
 * Content is verified against EDUCATION, PROFESSIONAL_EXPERIENCE,
 * LEADERSHIP_AND_INVOLVEMENT, CASE_STUDIES, and HACKATHON_TIMELINE.
 * Intentionally curated (not a full résumé dump). Future items are
 * marked status: 'future' and must never read as completed work.
 *
 * Note: StormHacks is verified as 2025 (not 2026).
 * Cyber-Seb Shop development: August–November 2026.
 * Patch the System event: November 21, 2026.
 */

export type TimelineCategory =
  | 'education'
  | 'professional'
  | 'leadership'
  | 'project'
  | 'community';

export type TimelineEra = '2025' | '2026' | 'beyond';

export type TimelineStatus = 'completed' | 'ongoing' | 'future';

export interface EngineeringMilestone {
  id: string;
  era: TimelineEra;
  period: string;
  sortKey: string;
  category: TimelineCategory;
  title: string;
  organization: string;
  description: string;
  details?: string[];
  technologies?: string[];
  route?: PortfolioRoute;
  routeLabel?: string;
  status: TimelineStatus;
  accent: string;
}

export interface TimelineEraGroup {
  id: TimelineEra;
  label: string;
  subtitle: string;
  milestones: EngineeringMilestone[];
}

export const TIMELINE_CATEGORY_META: Record<
  TimelineCategory,
  { label: string; accent: string }
> = {
  education: { label: 'EDUCATION', accent: '#648BFF' },
  professional: { label: 'PROFESSIONAL EXPERIENCE', accent: '#75D8E9' },
  leadership: { label: 'TECHNICAL LEADERSHIP', accent: '#E26D63' },
  project: { label: 'ENGINEERING PROJECTS', accent: '#9575E8' },
  community: { label: 'COMMUNITY & COMPETITIONS', accent: '#3DDC97' },
};

export const TIMELINE_ERA_META: Record<
  TimelineEra,
  { label: string; subtitle: string }
> = {
  '2025': {
    label: '2025',
    subtitle: 'Academic Foundations',
  },
  '2026': {
    label: '2026',
    subtitle: 'Engineering Development',
  },
  beyond: {
    label: 'Beyond',
    subtitle: 'Future Direction',
  },
};

function requireCaseStudy(id: string) {
  const study = CASE_STUDIES.find((item) => item.id === id);
  if (!study) throw new Error(`Missing case study for timeline: ${id}`);
  return study;
}

function requireExperience(id: string, pool: typeof PROFESSIONAL_EXPERIENCE) {
  const item = pool.find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing experience for timeline: ${id}`);
  return item;
}

function requireLeadership(id: string) {
  return requireExperience(id, LEADERSHIP_AND_INVOLVEMENT);
}

const track2Give = HACKATHON_TIMELINE.find((h) => h.name === 'Track2Give');
const sfuMsa = requireCaseStudy('sfu-msa');
const qubiq = requireCaseStudy('qubiq');
const cyberSeb = requireCaseStudy('cyber-seb');
const eventForge = requireCaseStudy('eventforge');
const wcdatUi = requireExperience('wcdat-uiux', PROFESSIONAL_EXPERIENCE);
const wcdatWeb = requireExperience('wcdat-web', PROFESSIONAL_EXPERIENCE);
const msaCoord = requireLeadership('sfu-msa-it-coord');
const msaLead = requireLeadership('sfu-msa-it-lead');
const stormforge = requireLeadership('stormforge-2026');

/**
 * Curated ascending chronology. Keep Career page as the exhaustive record.
 */
export const ENGINEERING_TIMELINE: EngineeringMilestone[] = [
  {
    id: 'edu-sfu-start',
    era: '2025',
    period: EDUCATION.dates,
    sortKey: '2025-09-01',
    category: 'education',
    title: EDUCATION.degree,
    organization: EDUCATION.institution,
    description:
      'Began Bachelor of Science studies in Computing Science with a Software Systems concentration, building foundations in programming, algorithms, and software development.',
    details: [
      `Location: ${EDUCATION.location}.`,
      `Coursework includes ${EDUCATION.coursework.slice(0, 3).join(', ')}.`,
      `Expected graduation window: ${EDUCATION.dates}.`,
    ],
    technologies: ['Software Systems', 'Data Structures', 'Algorithms'],
    route: '/career',
    routeLabel: 'Open Career Chronicle',
    status: 'ongoing',
    accent: TIMELINE_CATEGORY_META.education.accent,
  },
  {
    id: 'pro-wcdat-uiux',
    era: '2025',
    period: wcdatUi.dates,
    sortKey: '2025-10-01',
    category: 'professional',
    title: wcdatUi.role,
    organization: wcdatUi.organization,
    description: wcdatUi.summary,
    details: wcdatUi.highlights,
    technologies: ['UI/UX', 'Wireframing', 'Visual Design'],
    route: '/career',
    routeLabel: 'View Experience Record',
    status: 'completed',
    accent: TIMELINE_CATEGORY_META.professional.accent,
  },
  {
    id: 'community-stormhacks-2025',
    era: '2025',
    period: track2Give?.year ?? '2025',
    sortKey: '2025-10-15',
    category: 'community',
    title: track2Give?.name ?? 'Track2Give',
    organization: `${track2Give?.event ?? 'StormHacks 2025'} · ${track2Give?.role ?? 'Co-Founder & Full-Stack Developer'}`,
    description:
      track2Give?.summary ??
      'Food-waste tracking and donation platform built at StormHacks 2025.',
    details: track2Give?.awards?.map((award) => award) ?? [],
    technologies: ['Flutter', 'Node.js', 'MongoDB', 'Gemini AI', 'Cloudinary'],
    route: track2Give?.featuredSlug,
    routeLabel: 'Open Track2Give Case Study',
    status: 'completed',
    accent: TIMELINE_CATEGORY_META.community.accent,
  },
  {
    id: 'pro-wcdat-web',
    era: '2026',
    period: wcdatWeb.dates,
    sortKey: '2026-02-03',
    category: 'professional',
    title: wcdatWeb.role,
    organization: wcdatWeb.organization,
    description: wcdatWeb.summary,
    details: wcdatWeb.highlights,
    technologies: ['Web Development', 'Responsive UI', 'Frontend'],
    route: '/career',
    routeLabel: 'View Experience Record',
    status: 'ongoing',
    accent: TIMELINE_CATEGORY_META.professional.accent,
  },
  {
    id: 'lead-msa-coord',
    era: '2026',
    period: msaCoord.dates,
    sortKey: '2026-02-02',
    category: 'leadership',
    title: msaCoord.role,
    organization: msaCoord.organization,
    description: msaCoord.summary,
    details: msaCoord.highlights,
    technologies: ['Laravel', 'MySQL', 'Vue.js', 'TypeScript'],
    route: msaCoord.linkedRoute,
    routeLabel: msaCoord.linkedLabel ?? 'Open SFU MSA Case Study',
    status: 'completed',
    accent: TIMELINE_CATEGORY_META.leadership.accent,
  },
  {
    id: 'project-sfu-msa',
    era: '2026',
    period: 'February 2026 – Present',
    sortKey: '2026-02-10',
    category: 'project',
    title: sfuMsa.title,
    organization: sfuMsa.roleOrContext,
    description: sfuMsa.intro,
    details: [
      'Eleven interconnected applications under shared authentication and RBAC.',
      'Supports 300+ active MSA users and campus activities involving 500+ members.',
      ...sfuMsa.problemAndObjectives.slice(0, 2),
    ],
    technologies: sfuMsa.technologies.slice(0, 6),
    route: sfuMsa.slug,
    routeLabel: 'Open SFU MSA Case Study',
    status: 'ongoing',
    accent: TIMELINE_CATEGORY_META.project.accent,
  },
  {
    id: 'community-stormforge-2026',
    era: '2026',
    period: stormforge.dates,
    sortKey: '2026-01-15',
    category: 'community',
    title: eventForge.title,
    organization: `${stormforge.organization} · ${eventForge.roleOrContext}`,
    description: eventForge.intro,
    details: stormforge.highlights,
    technologies: eventForge.technologies.slice(0, 5),
    route: eventForge.slug,
    routeLabel: 'Open EventForge Case Study',
    status: 'completed',
    accent: TIMELINE_CATEGORY_META.community.accent,
  },
  {
    id: 'project-qubiq',
    era: '2026',
    period: qubiq.timeframe,
    sortKey: '2026-03-01',
    category: 'project',
    title: qubiq.title,
    organization: qubiq.roleOrContext,
    description: qubiq.intro,
    details: qubiq.problemAndObjectives.slice(0, 3),
    technologies: qubiq.technologies.slice(0, 6),
    route: qubiq.slug,
    routeLabel: 'Open Qubiq Case Study',
    status: 'completed',
    accent: TIMELINE_CATEGORY_META.project.accent,
  },
  {
    id: 'lead-msa-it-lead',
    era: '2026',
    period: msaLead.dates,
    sortKey: '2026-08-11',
    category: 'leadership',
    title: msaLead.role,
    organization: msaLead.organization,
    description: msaLead.summary,
    details: msaLead.highlights,
    technologies: ['Platform Architecture', 'RBAC', 'Full-Stack Leadership'],
    route: msaLead.linkedRoute,
    routeLabel: msaLead.linkedLabel ?? 'Open SFU MSA Case Study',
    status: 'ongoing',
    accent: TIMELINE_CATEGORY_META.leadership.accent,
  },
  {
    id: 'project-cyber-seb-dev',
    era: '2026',
    period: 'August–November 2026',
    sortKey: '2026-08-15',
    category: 'project',
    title: 'Cyber-Seb Shop Development',
    organization: 'Challenge engineering · application security education',
    description:
      'Developed Cyber-Seb Shop across August–November 2026 — designing hands-on web security challenges spanning access control, authorization flaws, and SSRF for practical security education.',
    details: [
      'Development window: August–November 2026 (distinct from the Patch the System event date).',
      ...cyberSeb.problemAndObjectives.slice(0, 2),
      'Challenge surfaces later used for participant mentoring at Patch the System.',
    ],
    technologies: cyberSeb.technologies.slice(0, 5),
    route: cyberSeb.slug,
    routeLabel: 'Open Cyber-Seb Case Study',
    status: 'completed',
    accent: TIMELINE_CATEGORY_META.project.accent,
  },
  {
    id: 'community-patch-system',
    era: '2026',
    period: 'November 21, 2026',
    sortKey: '2026-11-21',
    category: 'community',
    title: 'Patch the System',
    organization: 'Challenge Developer & Participant Mentor',
    description:
      'Participated in Patch the System on November 21, 2026 as challenge developer and participant mentor — guiding learners through Cyber-Seb Shop challenges and secure remediation reasoning.',
    details: [
      'Event date: November 21, 2026.',
      'Mentored participants through methodical debugging, HTTP inspection, and security reasoning.',
      'Connected discovery of vulnerabilities with defensive engineering practice.',
    ],
    technologies: ['Application Security', 'Mentoring', 'OWASP'],
    route: cyberSeb.slug,
    routeLabel: 'Open Cyber-Seb Case Study',
    status: 'completed',
    accent: TIMELINE_CATEGORY_META.community.accent,
  },
  {
    id: 'future-internships',
    era: 'beyond',
    period: 'Present – Open',
    sortKey: '2027-01-01',
    category: 'professional',
    title: 'Internship & Co-op Opportunities',
    organization: 'Career Direction',
    description:
      'Currently exploring internship and co-op opportunities in software engineering, full-stack development, and technology. This is an open goal — not a completed milestone.',
    details: [
      'Focus areas: software engineering, full-stack development, and applied systems work.',
      'Based in Surrey, British Columbia, Canada.',
    ],
    route: '/contact',
    routeLabel: 'Start a Conversation',
    status: 'future',
    accent: '#B7C0D0',
  },
  {
    id: 'future-graduation',
    era: 'beyond',
    period: 'Expected April 2030',
    sortKey: '2030-04-01',
    category: 'education',
    title: 'Expected Graduation',
    organization: EDUCATION.institution,
    description:
      'Projected completion of the Bachelor of Science in Computing Science (Software Systems). Marked as expected — not yet completed.',
    details: [`Verified graduation window from portfolio education record: ${EDUCATION.dates}.`],
    route: '/career',
    routeLabel: 'View Education Record',
    status: 'future',
    accent: '#B7C0D0',
  },
];

/** Ascending chronological order for narrative journey. */
export function getEngineeringTimeline(): EngineeringMilestone[] {
  return [...ENGINEERING_TIMELINE].sort(
    (a, b) => a.sortKey.localeCompare(b.sortKey) || a.title.localeCompare(b.title)
  );
}

export function getTimelineEraGroups(): TimelineEraGroup[] {
  const milestones = getEngineeringTimeline();
  const eras: TimelineEra[] = ['2025', '2026', 'beyond'];
  return eras
    .map((era) => ({
      id: era,
      label: TIMELINE_ERA_META[era].label,
      subtitle: TIMELINE_ERA_META[era].subtitle,
      milestones: milestones.filter((m) => m.era === era),
    }))
    .filter((group) => group.milestones.length > 0);
}

/** @deprecated Prefer getEngineeringTimeline — kept for any residual imports. */
export function buildEngineeringTimeline() {
  return getEngineeringTimeline();
}

export const TIMELINE_CATEGORIES = Object.keys(TIMELINE_CATEGORY_META) as TimelineCategory[];
