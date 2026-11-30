import { CASE_STUDIES, type PortfolioRoute, type ProjectId } from './portfolioData';

/**
 * Interactive Technology Constellation — verified engineering ecosystem.
 *
 * Includes project, academic, hackathon, and development-environment experience.
 * pnpm is intentionally excluded (not yet used).
 */

export type TechCategory =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'infrastructure'
  | 'tools';

export type ExperienceContext =
  | 'project'
  | 'academic'
  | 'hackathon'
  | 'development_environment';

export interface AcademicEvidence {
  course: string;
  detail: string;
}

export interface ConstellationProjectRef {
  projectId: ProjectId;
  title: string;
  route: PortfolioRoute;
  context: string;
}

export interface TechnologyNode {
  id: string;
  name: string;
  category: TechCategory;
  description: string;
  /** Experience contexts — a technology may have multiple. */
  contexts: ExperienceContext[];
  /** Aliases used when matching CASE_STUDIES.technologies strings. */
  aliases: string[];
  /** Stable viewBox coordinates (0–100). */
  x: number;
  y: number;
  accent: string;
  /** Explicit project IDs — verified relationships only. */
  projectIds: ProjectId[];
  /** Coursework / academic evidence when not a featured case-study stack item. */
  academicEvidence?: AcademicEvidence[];
  /** Related constellation node IDs (e.g. MySQL ↔ MariaDB). */
  relatedTechIds?: string[];
}

export const TECH_CATEGORY_META: Record<
  TechCategory,
  { label: string; accent: string }
> = {
  languages: { label: 'Programming Languages', accent: '#648BFF' },
  frontend: { label: 'Frontend Engineering', accent: '#9575E8' },
  backend: { label: 'Backend Engineering', accent: '#75D8E9' },
  databases: { label: 'Databases', accent: '#3DDC97' },
  infrastructure: { label: 'Infrastructure & Systems', accent: '#C2453C' },
  tools: { label: 'Development Tools', accent: '#B7C0D0' },
};

export const EXPERIENCE_CONTEXT_META: Record<
  ExperienceContext,
  { label: string; short: string }
> = {
  project: { label: 'Project Experience', short: 'PROJECT' },
  academic: { label: 'Academic Experience', short: 'ACADEMIC' },
  hackathon: { label: 'Hackathon Experience', short: 'HACKATHON' },
  development_environment: {
    label: 'Development Environment',
    short: 'DEV ENV',
  },
};

export const TECH_CATEGORIES = Object.keys(TECH_CATEGORY_META) as TechCategory[];
export const EXPERIENCE_CONTEXTS = Object.keys(
  EXPERIENCE_CONTEXT_META
) as ExperienceContext[];

/**
 * Deterministic cluster layout (recalculated for 36 nodes):
 * languages (top-left), frontend (top-right), backend (mid-left),
 * databases (mid-right), infrastructure (bottom-left), tools (bottom-right).
 */
export const TECHNOLOGY_NODES: TechnologyNode[] = [
  // —— Programming Languages ——
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    description:
      'Primary language across web clients, Node.js services, and security challenge tooling.',
    contexts: ['project', 'hackathon'],
    aliases: ['javascript', 'js'],
    x: 12,
    y: 14,
    accent: '#F7DF1E',
    projectIds: ['sfu-msa', 'track2give', 'cyber-seb'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    description:
      'Typed application surfaces for MSA clients, security challenges, and maintainable frontend systems.',
    contexts: ['project'],
    aliases: ['typescript', 'ts'],
    x: 24,
    y: 10,
    accent: '#3178C6',
    projectIds: ['sfu-msa', 'cyber-seb'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    description:
      'Backend and AI/quantum tooling language powering FastAPI services in Qubiq.',
    contexts: ['project', 'academic'],
    aliases: ['python'],
    x: 16,
    y: 24,
    accent: '#3776AB',
    projectIds: ['qubiq'],
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'languages',
    description:
      'Server-side language for the SFU MSA Laravel platform and organizational APIs.',
    contexts: ['project'],
    aliases: ['php'],
    x: 6,
    y: 26,
    accent: '#777BB4',
    projectIds: ['sfu-msa'],
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'languages',
    description:
      'Core Computing Science language documented in the verified skills matrix for systems coursework.',
    contexts: ['academic'],
    aliases: ['c++', 'cpp'],
    x: 8,
    y: 38,
    accent: '#00599C',
    projectIds: [],
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'languages',
    description:
      'Language underpinning Flutter mobile clients, including Track2Give.',
    contexts: ['project', 'hackathon'],
    aliases: ['dart'],
    x: 20,
    y: 36,
    accent: '#0175C2',
    projectIds: ['track2give'],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    description:
      'Object-oriented programming language applied in SFU Computing Science coursework.',
    contexts: ['academic'],
    aliases: ['java'],
    x: 28,
    y: 22,
    accent: '#ED8B00',
    projectIds: [],
    academicEvidence: [
      {
        course: 'SFU CMPT 225',
        detail: 'Data structures and algorithms coursework using Java.',
      },
    ],
  },
  {
    id: 'c',
    name: 'C',
    category: 'languages',
    description:
      'Systems programming language used in SFU Computing Science systems coursework.',
    contexts: ['academic'],
    aliases: ['c'],
    x: 4,
    y: 16,
    accent: '#A8B9C6',
    projectIds: [],
    academicEvidence: [
      {
        course: 'SFU CMPT 201',
        detail: 'Systems and server-oriented coursework using C.',
      },
    ],
  },

  // —— Frontend Engineering ——
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'frontend',
    description:
      'Reactive client framework for SFU MSA member, check-in, and administrative interfaces.',
    contexts: ['project'],
    aliases: ['vue.js', 'vue'],
    x: 70,
    y: 12,
    accent: '#42B883',
    projectIds: ['sfu-msa'],
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    description:
      'Component framework for Qubiq’s interactive quantum learning frontend.',
    contexts: ['project'],
    aliases: ['react', 'react.js', 'react 18'],
    x: 82,
    y: 10,
    accent: '#61DAFB',
    projectIds: ['qubiq'],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    description:
      'React framework used across hackathon builds and the AETHER portfolio engineering surface.',
    contexts: ['project', 'hackathon'],
    aliases: ['next.js', 'nextjs'],
    x: 94,
    y: 16,
    accent: '#F0F2F5',
    projectIds: [],
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'frontend',
    description:
      'Cross-platform mobile UI for Track2Give’s food-waste tracking experience.',
    contexts: ['project', 'hackathon'],
    aliases: ['flutter'],
    x: 76,
    y: 24,
    accent: '#02569B',
    projectIds: ['track2give'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    description:
      'Utility-first styling for MSA production interfaces and rapid UI iteration.',
    contexts: ['project'],
    aliases: ['tailwind css', 'tailwind'],
    x: 88,
    y: 28,
    accent: '#38BDF8',
    projectIds: ['sfu-msa'],
  },
  {
    id: 'pinia',
    name: 'Pinia',
    category: 'frontend',
    description:
      'Typed Vue state management for multi-step MSA registration and dashboard flows.',
    contexts: ['project'],
    aliases: ['pinia'],
    x: 66,
    y: 30,
    accent: '#FFD859',
    projectIds: ['sfu-msa'],
  },
  {
    id: 'threejs',
    name: 'Three.js',
    category: 'frontend',
    description:
      '3D graphics engine powering Qubiq’s Bloch-sphere qubit visualization.',
    contexts: ['project'],
    aliases: ['three.js', 'three'],
    x: 80,
    y: 38,
    accent: '#049EF4',
    projectIds: ['qubiq'],
  },

  // —— Backend Engineering ——
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'backend',
    description:
      'Application framework for the SFU MSA REST API, Sanctum auth, and RBAC.',
    contexts: ['project'],
    aliases: ['laravel'],
    x: 14,
    y: 52,
    accent: '#FF2D20',
    projectIds: ['sfu-msa'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    description:
      'Runtime for Track2Give APIs and Cyber-Seb challenge backend surfaces.',
    contexts: ['project', 'hackathon'],
    aliases: ['node.js', 'nodejs', 'node'],
    x: 26,
    y: 50,
    accent: '#339933',
    projectIds: ['track2give', 'cyber-seb'],
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'backend',
    description:
      'HTTP framework structuring Track2Give donation and authentication APIs.',
    contexts: ['project', 'hackathon'],
    aliases: ['express.js', 'express'],
    x: 20,
    y: 62,
    accent: '#B7C0D0',
    projectIds: ['track2give'],
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    description:
      'Python API layer for Qubiq AI tutoring, circuit simulation, and lab endpoints.',
    contexts: ['project'],
    aliases: ['fastapi'],
    x: 32,
    y: 60,
    accent: '#009688',
    projectIds: ['qubiq'],
  },
  {
    id: 'rest',
    name: 'REST APIs',
    category: 'backend',
    description:
      'API contract style across MSA, Track2Give, Cyber-Seb, and EventForge integrations.',
    contexts: ['project', 'hackathon'],
    aliases: ['rest apis', 'restful apis', 'rest api'],
    x: 10,
    y: 68,
    accent: '#75D8E9',
    projectIds: ['sfu-msa', 'track2give', 'cyber-seb', 'eventforge'],
  },
  {
    id: 'sanctum',
    name: 'Laravel Sanctum',
    category: 'backend',
    description:
      'Token/session authentication securing MSA member, staff, and admin workflows.',
    contexts: ['project'],
    aliases: ['laravel sanctum', 'sanctum'],
    x: 28,
    y: 72,
    accent: '#FF2D20',
    projectIds: ['sfu-msa'],
  },

  // —— Databases ——
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'databases',
    description:
      'Relational core for MSA organizational state, events, tickets, and RBAC records — used alongside MariaDB on the SFU MSA Digital Platform.',
    contexts: ['project'],
    aliases: ['mysql'],
    x: 66,
    y: 52,
    accent: '#4479A1',
    projectIds: ['sfu-msa'],
    relatedTechIds: ['mariadb'],
  },
  {
    id: 'mariadb',
    name: 'MariaDB',
    category: 'databases',
    description:
      'MySQL-compatible relational engine used with MySQL on the SFU MSA Digital Platform data layer.',
    contexts: ['project'],
    aliases: ['mariadb'],
    x: 78,
    y: 48,
    accent: '#C49A0C',
    projectIds: ['sfu-msa'],
    relatedTechIds: ['mysql'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'databases',
    description:
      'Document store for Track2Give user data, donation records, and product state.',
    contexts: ['project', 'hackathon'],
    aliases: ['mongodb'],
    x: 86,
    y: 56,
    accent: '#47A248',
    projectIds: ['track2give'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'databases',
    description:
      'Relational database capability documented in the verified skills matrix.',
    contexts: ['project'],
    aliases: ['postgresql', 'postgres'],
    x: 72,
    y: 64,
    accent: '#4169E1',
    projectIds: [],
  },

  // —— Infrastructure & Systems ——
  {
    id: 'azure',
    name: 'Microsoft Azure',
    category: 'infrastructure',
    description:
      'Cloud fundamentals credentialed via AZ-900 and listed in verified cloud tooling.',
    contexts: ['project'],
    aliases: ['microsoft azure', 'azure'],
    x: 40,
    y: 82,
    accent: '#0078D4',
    projectIds: [],
  },
  {
    id: 'jwt',
    name: 'JWT',
    category: 'infrastructure',
    description:
      'Stateless authentication tokens securing Track2Give API sessions.',
    contexts: ['project', 'hackathon'],
    aliases: ['jwt'],
    x: 52,
    y: 78,
    accent: '#EB5424',
    projectIds: ['track2give'],
  },
  {
    id: 'appsec',
    name: 'Application Security',
    category: 'infrastructure',
    description:
      'OWASP-oriented challenge design and mentoring delivered through Cyber-Seb Shop.',
    contexts: ['project'],
    aliases: ['application security'],
    x: 46,
    y: 90,
    accent: '#9575E8',
    projectIds: ['cyber-seb'],
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'infrastructure',
    description:
      'Container tooling used in the SFU CMPT 201 class container development environment.',
    contexts: ['academic', 'development_environment'],
    aliases: ['docker'],
    x: 34,
    y: 88,
    accent: '#2496ED',
    projectIds: [],
    academicEvidence: [
      {
        course: 'SFU CMPT 201',
        detail: 'Class container environment for systems and server coursework.',
      },
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'infrastructure',
    description:
      'Unix/Linux development environment used throughout SFU CMPT 201 systems coursework.',
    contexts: ['academic', 'development_environment'],
    aliases: ['linux'],
    x: 58,
    y: 88,
    accent: '#FCC624',
    projectIds: [],
    academicEvidence: [
      {
        course: 'SFU CMPT 201',
        detail: 'Coursework and development environment on Linux systems.',
      },
    ],
  },

  // —— Development Tools ——
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    description:
      'Version control foundation across production platforms, challenges, and coursework.',
    contexts: ['project', 'academic'],
    aliases: ['git'],
    x: 84,
    y: 74,
    accent: '#F05032',
    projectIds: ['cyber-seb', 'eventforge'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    description:
      'Collaborative hosting and public engineering signal for repositories and releases.',
    contexts: ['project'],
    aliases: ['github'],
    x: 94,
    y: 68,
    accent: '#F0F2F5',
    projectIds: [],
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'tools',
    description:
      'Frontend build tooling verified in the Qubiq React application stack.',
    contexts: ['project'],
    aliases: ['vite'],
    x: 90,
    y: 84,
    accent: '#646CFF',
    projectIds: ['qubiq'],
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    category: 'tools',
    description:
      'Collaborative DevOps and version-control platform listed in verified tooling skills.',
    contexts: ['project'],
    aliases: ['gitlab'],
    x: 76,
    y: 82,
    accent: '#FC6D26',
    projectIds: [],
  },
  {
    id: 'cmake',
    name: 'CMake',
    category: 'tools',
    description:
      'Build system used for SFU CMPT 201 server development and compilation workflows.',
    contexts: ['academic'],
    aliases: ['cmake'],
    x: 68,
    y: 92,
    accent: '#064F8C',
    projectIds: [],
    academicEvidence: [
      {
        course: 'SFU CMPT 201',
        detail: 'Server development and build workflow with CMake.',
      },
    ],
  },
  {
    id: 'npm',
    name: 'npm',
    category: 'tools',
    description:
      'JavaScript package manager used across most AETHER software projects and Node-based builds.',
    contexts: ['project', 'hackathon'],
    aliases: ['npm'],
    x: 82,
    y: 94,
    accent: '#CB3837',
    projectIds: ['sfu-msa', 'qubiq', 'track2give', 'cyber-seb'],
  },
];

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export function techMatchesStack(node: TechnologyNode, stackItem: string): boolean {
  const target = normalize(stackItem);
  if (normalize(node.name) === target) return true;
  // Exact alias match only — avoid substring false positives (e.g. git ⊂ gitlab).
  // Special-case single-letter "c" so it does not match "c++".
  return node.aliases.some((alias) => alias === target);
}

export function getProjectsForTechnology(node: TechnologyNode): ConstellationProjectRef[] {
  const fromExplicit = node.projectIds
    .map((id) => CASE_STUDIES.find((study) => study.id === id))
    .filter((study): study is (typeof CASE_STUDIES)[number] => Boolean(study));

  const fromStack = CASE_STUDIES.filter((study) =>
    study.technologies.some((tech) => techMatchesStack(node, tech))
  );

  const merged = new Map<string, ConstellationProjectRef>();
  for (const study of [...fromExplicit, ...fromStack]) {
    const context =
      study.architectureSummary?.slice(0, 160) ??
      study.intro.slice(0, 160);
    merged.set(study.id, {
      projectId: study.id,
      title: study.title,
      route: study.slug,
      context: context.endsWith('.') ? context : `${context}…`,
    });
  }
  return Array.from(merged.values());
}

export function getTechnologiesForProject(projectId: ProjectId): TechnologyNode[] {
  const study = CASE_STUDIES.find((item) => item.id === projectId);
  if (!study) return [];
  return TECHNOLOGY_NODES.filter(
    (node) =>
      node.projectIds.includes(projectId) ||
      study.technologies.some((tech) => techMatchesStack(node, tech))
  );
}

export function getRelatedTechnologies(node: TechnologyNode): TechnologyNode[] {
  if (!node.relatedTechIds?.length) return [];
  return TECHNOLOGY_NODES.filter((item) => node.relatedTechIds!.includes(item.id));
}

export interface ConstellationEdge {
  from: string;
  to: string;
  reason: 'category' | 'project' | 'related';
}

/** Deterministic edges: same category neighbors + shared project + explicit related links. */
export function buildConstellationEdges(nodes: TechnologyNode[]): ConstellationEdge[] {
  const edges: ConstellationEdge[] = [];
  const seen = new Set<string>();

  const push = (a: string, b: string, reason: ConstellationEdge['reason']) => {
    const key = a < b ? `${a}|${b}` : `${b}|${a}`;
    if (seen.has(key)) return;
    seen.add(key);
    edges.push({ from: a, to: b, reason });
  };

  for (const category of TECH_CATEGORIES) {
    const cluster = nodes.filter((n) => n.category === category);
    for (let i = 0; i < cluster.length - 1; i += 1) {
      push(cluster[i].id, cluster[i + 1].id, 'category');
    }
    if (cluster.length > 2) {
      push(cluster[0].id, cluster[cluster.length - 1].id, 'category');
    }
  }

  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const a = nodes[i];
      const b = nodes[j];
      if (a.relatedTechIds?.includes(b.id) || b.relatedTechIds?.includes(a.id)) {
        push(a.id, b.id, 'related');
        continue;
      }
      if (a.category === b.category) continue;
      const shared = a.projectIds.some((id) => b.projectIds.includes(id));
      if (shared) push(a.id, b.id, 'project');
    }
  }

  return edges;
}

export const CONSTELLATION_PROJECTS = CASE_STUDIES.map((study) => ({
  id: study.id,
  title: study.title,
  route: study.slug,
  accent: study.accent,
}));
