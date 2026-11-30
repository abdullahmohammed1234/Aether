import { CASE_STUDIES, type PortfolioRoute, type ProjectId } from './portfolioData';

/**
 * Cinematic Live Project Showcase — Home surface.
 *
 * All five verified flagship/featured worlds:
 * SFU MSA Digital Platform, Track2Give, Qubiq, Cyber-Seb Shop, and EventForge.
 */
export type ShowcaseVisualMode =
  | 'image'
  | 'ecosystem'
  | 'qubiq'
  | 'cyberseb'
  | 'track2give'
  | 'eventforge';

export interface CinematicShowcaseProject {
  id: ProjectId;
  index: string;
  title: string;
  category: string;
  roleOrContext: string;
  description: string;
  technologies: string[];
  accent: string;
  route: PortfolioRoute;
  visualMode: ShowcaseVisualMode;
  previewSrc?: string;
  previewAlt: string;
  kicker: string;
}

function fromCaseStudy(
  id: ProjectId,
  overrides: Partial<Pick<CinematicShowcaseProject, 'kicker' | 'visualMode' | 'previewSrc' | 'previewAlt' | 'technologies'>> = {}
): CinematicShowcaseProject {
  const study = CASE_STUDIES.find((item) => item.id === id);
  if (!study) {
    throw new Error(`Missing case study for cinematic showcase: ${id}`);
  }

  const galleryLead = study.gallery?.[0];

  return {
    id: study.id,
    index: study.index,
    title: study.title,
    category: study.category,
    roleOrContext: study.roleOrContext,
    description: study.intro,
    technologies: overrides.technologies ?? study.technologies.slice(0, 6),
    accent: study.accent,
    route: study.slug,
    visualMode: overrides.visualMode ?? 'image',
    previewSrc: overrides.previewSrc ?? galleryLead?.src ?? study.plate,
    previewAlt: overrides.previewAlt ?? galleryLead?.alt ?? study.plateAlt,
    kicker: overrides.kicker ?? 'Flagship System',
  };
}

export const CINEMATIC_SHOWCASE_PROJECTS: CinematicShowcaseProject[] = [
  fromCaseStudy('sfu-msa', {
    kicker: 'Production Campus Platform',
    visualMode: 'ecosystem',
    previewAlt:
      'Modular digital ecosystem of the SFU MSA Digital Platform with eleven connected applications',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Vue.js', 'TypeScript', 'Sanctum'],
  }),
  fromCaseStudy('track2give', {
    kicker: 'StormHacks · 3× 1st Place',
    visualMode: 'track2give',
    technologies: ['Flutter', 'Node.js', 'MongoDB', 'Gemini AI', 'Cloudinary'],
  }),
  fromCaseStudy('qubiq', {
    kicker: 'AI · Quantum Learning',
    visualMode: 'qubiq',
    previewSrc: CASE_STUDIES.find((s) => s.id === 'qubiq')?.plate,
    previewAlt:
      CASE_STUDIES.find((s) => s.id === 'qubiq')?.plateAlt ??
      'Qubiq quantum learning product surface with Bloch sphere and learning modules',
    technologies: ['React', 'Three.js', 'FastAPI', 'LangChain', 'Qiskit', 'Gemini'],
  }),
  fromCaseStudy('cyber-seb', {
    kicker: 'Patch the System',
    visualMode: 'cyberseb',
    technologies: ['Application Security', 'TypeScript', 'Node.js', 'REST APIs'],
  }),
  fromCaseStudy('eventforge', {
    kicker: 'StormForge 2026 · Backend',
    visualMode: 'eventforge',
    technologies: ['Backend Development', 'REST APIs', 'Database Integration', 'Testing'],
  }),
];
