import {
  CASE_STUDIES,
  EDUCATION,
  LEADERSHIP_AND_INVOLVEMENT,
  PROFESSIONAL_EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
  type PortfolioRoute,
} from './portfolioData';
import { PORTFOLIO_EDITORIAL_META } from './editorialMeta';

export type CommandCategory =
  | 'Navigation'
  | 'Projects'
  | 'Technologies'
  | 'Experience'
  | 'Documents'
  | 'Actions';

export interface CommandItem {
  id: string;
  category: CommandCategory;
  title: string;
  subtitle: string;
  keywords: string[];
  route?: PortfolioRoute;
  href?: string;
  action?: 'scroll-coop-resume' | 'mailto' | 'open-coop-pdf';
}

const NAV_ROUTES: { route: PortfolioRoute; title: string; subtitle: string; keywords: string[] }[] =
  [
    {
      route: '/',
      title: 'Home',
      subtitle: 'AETHER opening — philosophy, flagship worlds, availability',
      keywords: ['home', 'aether', 'landing', 'intro'],
    },
    {
      route: '/worlds',
      title: 'Worlds',
      subtitle: 'Engineering project index and case-study entry points',
      keywords: ['worlds', 'projects', 'portfolio', 'case studies'],
    },
    {
      route: '/technologies',
      title: 'Technologies',
      subtitle: 'Languages, frameworks, databases, and engineering practices',
      keywords: ['technologies', 'skills', 'stack', 'constellation'],
    },
    {
      route: '/career',
      title: 'Career',
      subtitle: 'Education, experience, leadership, and engineering timeline',
      keywords: ['career', 'experience', 'timeline', 'education', 'leadership'],
    },
    {
      route: '/command-center',
      title: 'Command Center',
      subtitle: 'Executive briefing, activity, releases, and availability',
      keywords: ['command center', 'briefing', 'overview', 'activity'],
    },
    {
      route: '/resume',
      title: 'Resume Center',
      subtitle: 'Website-native General Resume and Co-op PDF',
      keywords: ['resume', 'cv', 'coop', 'download'],
    },
    {
      route: '/contact',
      title: 'Contact',
      subtitle: 'Email, phone, location, and message composer',
      keywords: ['contact', 'email', 'phone', 'reach'],
    },
  ];

export function buildCommandIndex(): CommandItem[] {
  const items: CommandItem[] = [];

  for (const nav of NAV_ROUTES) {
    items.push({
      id: `nav-${nav.route}`,
      category: 'Navigation',
      title: nav.title,
      subtitle: nav.subtitle,
      keywords: nav.keywords,
      route: nav.route,
    });
  }

  for (const study of CASE_STUDIES) {
    items.push({
      id: `project-${study.id}`,
      category: 'Projects',
      title: study.title,
      subtitle: `${study.roleOrContext} · ${study.category}`,
      keywords: [
        study.title,
        study.subtitle,
        study.id,
        study.category,
        ...study.technologies,
        ...study.verifiedHighlights.slice(0, 2),
      ],
      route: study.slug,
    });
  }

  for (const group of SKILL_GROUPS) {
    items.push({
      id: `skill-${group.id}`,
      category: 'Technologies',
      title: group.title,
      subtitle: group.items.slice(0, 4).join(' · '),
      keywords: [group.title, ...group.items],
      route: '/technologies',
    });

    for (const skill of group.items) {
      items.push({
        id: `tech-${group.id}-${skill.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        category: 'Technologies',
        title: skill,
        subtitle: `${group.title} · open Technologies`,
        keywords: [skill, group.title, group.id],
        route: '/technologies',
      });
    }
  }

  items.push({
    id: 'exp-education',
    category: 'Experience',
    title: EDUCATION.degree,
    subtitle: `${EDUCATION.institution} · ${EDUCATION.dates}`,
    keywords: [EDUCATION.institution, EDUCATION.degree, 'education', 'sfu', ...EDUCATION.coursework],
    route: '/career',
  });

  for (const job of PROFESSIONAL_EXPERIENCE) {
    items.push({
      id: `exp-${job.id}`,
      category: 'Experience',
      title: `${job.role} · ${job.organization}`,
      subtitle: `${job.dates} · ${job.summary}`,
      keywords: [job.role, job.organization, job.category, ...job.highlights],
      route: '/career',
    });
  }

  for (const lead of LEADERSHIP_AND_INVOLVEMENT) {
    items.push({
      id: `lead-${lead.id}`,
      category: 'Experience',
      title: `${lead.role} · ${lead.organization}`,
      subtitle: `${lead.dates} · ${lead.summary}`,
      keywords: [lead.role, lead.organization, lead.category, ...lead.highlights],
      route: lead.linkedRoute ?? '/career',
    });
  }

  const coop = PORTFOLIO_EDITORIAL_META.coopResumeAsset;
  items.push(
    {
      id: 'doc-resume-center',
      category: 'Documents',
      title: 'Open Resume Center',
      subtitle: 'General Resume (view-only) and Co-op PDF edition',
      keywords: ['resume', 'cv', 'document', 'general resume'],
      route: '/resume',
    },
    {
      id: 'doc-coop-pdf',
      category: 'Documents',
      title: 'Download Co-op Resume PDF',
      subtitle: `${coop.edition} · ${coop.downloadFilename}`,
      keywords: ['coop', 'co-op', 'pdf', 'download', 'resume'],
      href: coop.href,
      action: 'open-coop-pdf',
    },
    {
      id: 'doc-coop-viewer',
      category: 'Documents',
      title: 'Jump to Co-op Resume Viewer',
      subtitle: 'Inline PDF viewer on Resume Center',
      keywords: ['viewer', 'pdf', 'coop', 'inline'],
      route: '/resume',
      action: 'scroll-coop-resume',
    }
  );

  items.push(
    {
      id: 'action-contact',
      category: 'Actions',
      title: 'Contact Abdalla',
      subtitle: PROFILE.email,
      keywords: ['contact', 'email', 'message', 'hire', 'coop'],
      route: '/contact',
    },
    {
      id: 'action-mailto',
      category: 'Actions',
      title: 'Compose Email',
      subtitle: `mailto:${PROFILE.email}`,
      keywords: ['mailto', 'email', 'compose'],
      href: `mailto:${PROFILE.email}`,
      action: 'mailto',
    }
  );

  return items;
}

export function searchCommands(query: string, items: CommandItem[]): CommandItem[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return items.slice(0, 24);
  }

  const scored = items
    .map((item) => {
      const haystack = [item.title, item.subtitle, item.category, ...item.keywords]
        .join(' ')
        .toLowerCase();
      let score = 0;
      if (item.title.toLowerCase().startsWith(q)) score += 40;
      if (item.title.toLowerCase().includes(q)) score += 24;
      if (item.category.toLowerCase().includes(q)) score += 12;
      if (haystack.includes(q)) score += 10;
      for (const part of q.split(/\s+/)) {
        if (part && haystack.includes(part)) score += 4;
      }
      return { item, score };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));

  return scored.slice(0, 30).map((row) => row.item);
}

export const COMMAND_CATEGORY_ORDER: CommandCategory[] = [
  'Navigation',
  'Projects',
  'Technologies',
  'Experience',
  'Documents',
  'Actions',
];
