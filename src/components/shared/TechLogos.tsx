import type { ReactNode } from 'react';
import type { PortfolioRoute, ProjectId } from '../../data/portfolioData';

export interface TechLogoSpec {
  id: string;
  name: string;
  brandColor: string;
  row: 1 | 2;
  groupId:
    | 'languages'
    | 'backend'
    | 'frontend'
    | 'databases'
    | 'cloud-tools'
    | 'software-engineering';
  groupLabel: string;
  renderMark: (className?: string) => ReactNode;
}

export const TECH_LOGOS: TechLogoSpec[] = [
  // ROW 1 — Languages & Frontend Ecosystem (Leftward Marquee)
  {
    id: 'javascript',
    name: 'JavaScript',
    brandColor: '#F7DF1E',
    row: 1,
    groupId: 'languages',
    groupLabel: 'Language',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M11 9.5v6.2c0 1.4-.8 2.2-2.2 2.2-.9 0-1.5-.3-2-.9"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M17.8 11c-.4-.8-1.1-1.3-2.1-1.3-1.2 0-2 .6-2 1.6 0 1 .7 1.4 2.1 1.9 1.6.6 2.3 1.2 2.3 2.4 0 1.5-1.1 2.4-2.8 2.4-1.4 0-2.4-.6-2.9-1.6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    brandColor: '#3178C6',
    row: 1,
    groupId: 'languages',
    groupLabel: 'Language',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M6.5 10h5.6M9.3 10v7.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M18.2 11.2c-.4-.8-1.1-1.3-2.1-1.3-1.2 0-2 .6-2 1.5 0 1 .7 1.4 2.1 1.9 1.5.5 2.2 1.1 2.2 2.3 0 1.4-1.1 2.3-2.7 2.3-1.3 0-2.3-.5-2.8-1.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'vue',
    name: 'Vue.js',
    brandColor: '#42B883',
    row: 1,
    groupId: 'frontend',
    groupLabel: 'Frontend',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M2.5 4.5h4.2L12 14l5.3-9.5h4.2L12 20.5 2.5 4.5z" />
        <path d="M6.7 4.5L12 14l5.3-9.5h-3.1L12 8.6 9.8 4.5H6.7z" />
      </svg>
    ),
  },
  {
    id: 'react',
    name: 'React.js',
    brandColor: '#61DAFB',
    row: 1,
    groupId: 'frontend',
    groupLabel: 'Frontend',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={cls} aria-hidden="true">
        <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'flutter',
    name: 'Flutter',
    brandColor: '#54C5F8',
    row: 1,
    groupId: 'frontend',
    groupLabel: 'Mobile & UI',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M13.8 2.5L4.5 11.8l2.9 2.9L19.6 2.5h-5.8z" />
        <path d="M13.8 11.2L8.9 16.1l5 5.4h5.7l-5-5.4 5-4.9h-5.8z" />
      </svg>
    ),
  },
  {
    id: 'dart',
    name: 'Dart',
    brandColor: '#0175C2',
    row: 1,
    groupId: 'languages',
    groupLabel: 'Language',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M5.5 7.5L13 3l7.5 7.5-3 7.5-7.5 2.5-6.5-6.5 2-6.5z" />
        <path d="M5.5 7.5l12 10.5M13 3l-2 11.5" />
      </svg>
    ),
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    brandColor: '#38BDF8',
    row: 1,
    groupId: 'frontend',
    groupLabel: 'Styling',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M6.5 10.5c1-2.5 2.7-3.5 5-3 1.4.3 2.3 1.4 3.4 2.3 1.2 1 2.4 1.3 4 .7-1 2.5-2.7 3.5-5 3-1.4-.3-2.3-1.4-3.4-2.3-1.2-1-2.4-1.3-4-.7z" />
        <path d="M3.5 16c1-2.5 2.7-3.5 5-3 1.4.3 2.3 1.4 3.4 2.3 1.2 1 2.4 1.3 4 .7-1 2.5-2.7 3.5-5 3-1.4-.3-2.3-1.4-3.4-2.3-1.2-1-2.4-1.3-4-.7z" />
      </svg>
    ),
  },
  {
    id: 'html5',
    name: 'HTML5',
    brandColor: '#E34F26',
    row: 1,
    groupId: 'languages',
    groupLabel: 'Web Core',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M4.5 3.5h15l-1.4 15.2L12 20.5l-6.1-1.8L4.5 3.5z" />
        <path d="M16 7.5H8.5l.4 4h6.7l-.5 4.4L12 16.8l-3.1-.9-.2-2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'css3',
    name: 'CSS3',
    brandColor: '#2965F1',
    row: 1,
    groupId: 'languages',
    groupLabel: 'Web Core',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M4.5 3.5h15l-1.4 15.2L12 20.5l-6.1-1.8L4.5 3.5z" />
        <path d="M8 7.5h8l-.5 4H9m6.5 0l-.4 4.4L12 16.8l-3.1-.9-.2-1.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'vite',
    name: 'Vite',
    brandColor: '#BD34FE',
    row: 1,
    groupId: 'cloud-tools',
    groupLabel: 'Build Tool',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M20.5 5.2L12 20.5 3.5 5.2l8.5 1.8 8.5-1.8z" />
        <path d="M13.6 3.5L9.5 11h3l-1.2 5.2 4.8-7.4h-3l.5-5.3z" />
      </svg>
    ),
  },
  {
    id: 'threejs',
    name: 'Three.js',
    brandColor: '#F0F2F5',
    row: 1,
    groupId: 'frontend',
    groupLabel: '3D / WebGL',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={cls} aria-hidden="true">
        <polygon points="4,19.5 12,3.5 20,19.5" />
        <polygon points="8,19.5 12,11.5 16,19.5" />
        <line x1="8" y1="11.5" x2="16" y2="11.5" />
      </svg>
    ),
  },
  {
    id: 'pinia',
    name: 'Pinia',
    brandColor: '#FFD859',
    row: 1,
    groupId: 'frontend',
    groupLabel: 'State',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <ellipse cx="12" cy="14.5" rx="5.5" ry="6.2" />
        <path d="M12 8.3V4M9.5 8.8L7.5 5M14.5 8.8L16.5 5" />
        <path d="M8.5 13.5l7 3M15.5 13.5l-7 3" />
      </svg>
    ),
  },

  // ROW 2 — Backend, Databases, Cloud, AI & Tooling (Rightward Marquee)
  {
    id: 'nodejs',
    name: 'Node.js',
    brandColor: '#5FA04E',
    row: 2,
    groupId: 'backend',
    groupLabel: 'Backend',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
        <path d="M9.5 15V9l5 6V9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'express',
    name: 'Express.js',
    brandColor: '#DCE4F2',
    row: 2,
    groupId: 'backend',
    groupLabel: 'Backend',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M4 13.5h7.5c0-2.8-1.5-4.8-3.8-4.8C5.3 8.7 4 10.6 4 13c0 2.5 1.5 4.3 4 4.3 1.4 0 2.5-.5 3.2-1.4" />
        <path d="M13.5 9.2l6.2 7.8M19.7 9.2l-6.2 7.8" />
      </svg>
    ),
  },
  {
    id: 'laravel',
    name: 'Laravel',
    brandColor: '#FF2D20',
    row: 2,
    groupId: 'backend',
    groupLabel: 'Backend',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M3 6.5L7.5 4l4.5 2.5v5.5L7.5 14.5 3 12V6.5z" />
        <path d="M12 12l4.5-2.5L21 12v5.5L16.5 20 12 17.5V12z" />
        <path d="M7.5 14.5V20L12 17.5M7.5 4v5.5L12 12m9 0l-4.5 2.5V20" />
      </svg>
    ),
  },
  {
    id: 'php',
    name: 'PHP',
    brandColor: '#777BB4',
    row: 2,
    groupId: 'languages',
    groupLabel: 'Language',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10.5" ry="6.2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M5.5 14.5v-5h2.1c1 0 1.6.5 1.6 1.4s-.6 1.5-1.6 1.5H5.5M10.8 14.5v-5m0 2.4h2.5m0-2.4v5M15.2 14.5v-5h2.1c1 0 1.6.5 1.6 1.4s-.6 1.5-1.6 1.5h-2.1"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'python',
    name: 'Python',
    brandColor: '#3776AB',
    row: 2,
    groupId: 'languages',
    groupLabel: 'Language',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M12 3c-3.2 0-4 1.3-4 3v2h5v1H6.5C4.5 9 3 10.4 3 12.5S4.5 16 6.5 16H8v-2c0-1.6 1.2-2.8 3-2.8h4c1.3 0 2.5-1 2.5-2.5V6c0-1.7-1.3-3-5.5-3z" />
        <path d="M12 21c3.2 0 4-1.3 4-3v-2h-5v-1h6.5c2 0 3.5-1.4 3.5-3.5S19.5 8 17.5 8H16v2c0 1.6-1.2 2.8-3 2.8H9c-1.3 0-2.5 1-2.5 2.5V18c0 1.7 1.3 3 5.5 3z" />
        <circle cx="10" cy="5.8" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="14" cy="18.2" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'cpp',
    name: 'C++',
    brandColor: '#659AD2',
    row: 2,
    groupId: 'languages',
    groupLabel: 'Language',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
        <path d="M12.2 9.4a3.4 3.4 0 1 0 0 5.2" />
        <path d="M14.2 12h2.4M15.4 10.8v2.4M17.6 12h2M18.6 11v2" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    brandColor: '#009688',
    row: 2,
    groupId: 'backend',
    groupLabel: 'API Framework',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" />
        <path d="M13 6.5L8.2 13h3.6l-.8 4.5L15.8 11h-3.6l.8-4.5z" />
      </svg>
    ),
  },
  {
    id: 'mysql',
    name: 'MySQL',
    brandColor: '#4479A1',
    row: 2,
    groupId: 'databases',
    groupLabel: 'Database',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
        <path d="M4.5 6v12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" />
        <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
      </svg>
    ),
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    brandColor: '#47A248',
    row: 2,
    groupId: 'databases',
    groupLabel: 'Database',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M12 3c3.8 3.6 5.4 6.8 5.4 10.2 0 3.2-2.2 5.4-5.4 6.8-3.2-1.4-5.4-3.6-5.4-6.8C6.6 9.8 8.2 6.6 12 3z" />
        <path d="M12 7v14" />
      </svg>
    ),
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    brandColor: '#699ECA',
    row: 2,
    groupId: 'databases',
    groupLabel: 'Database',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M6 10.5C6 6.8 8.6 4.5 12 4.5s6 2.3 6 6c0 3.2-1.8 5.2-3 6.2V20l-3-1.5-3 1.5v-3.3c-1.2-1-3-3-3-6.2z" />
        <circle cx="9.8" cy="9.5" r="0.7" fill="currentColor" stroke="none" />
        <circle cx="14.2" cy="9.5" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    brandColor: '#0078D4',
    row: 2,
    groupId: 'cloud-tools',
    groupLabel: 'Cloud · AZ-900',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M10.2 4.5L3.5 18.5h4.2l5.8-14h-3.3z" />
        <path d="M13.5 4.5L9.8 14l4.5 2.5-5.5 2h11.7L13.5 4.5z" />
      </svg>
    ),
  },
  {
    id: 'git',
    name: 'Git',
    brandColor: '#F05032',
    row: 2,
    groupId: 'cloud-tools',
    groupLabel: 'Version Control',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={cls} aria-hidden="true">
        <circle cx="7" cy="6" r="2.2" />
        <circle cx="7" cy="18" r="2.2" />
        <circle cx="17" cy="10" r="2.2" />
        <path d="M7 8.2v7.6" />
        <path d="M14.8 10H11a4 4 0 0 0-4 4" />
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    brandColor: '#F0F2F5',
    row: 2,
    groupId: 'cloud-tools',
    groupLabel: 'Platform',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M9 19c-4.3 1.4-4.3-2.2-6-2.7m12 4.7v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    ),
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    brandColor: '#FC6D26',
    row: 2,
    groupId: 'cloud-tools',
    groupLabel: 'Platform',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M12 20.5L3.2 13.8l2.4-9.3 3 7.5h6.8l3-7.5 2.4 9.3L12 20.5z" />
        <path d="M8.6 12L12 20.5 15.4 12" />
      </svg>
    ),
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    brandColor: '#75D8E9',
    row: 2,
    groupId: 'software-engineering',
    groupLabel: 'AI / LLM',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className={cls} aria-hidden="true">
        <path d="M12 2.5c.8 5.2 4.3 8.7 9.5 9.5-5.2.8-8.7 4.3-9.5 9.5-.8-5.2-4.3-8.7-9.5-9.5 5.2-.8 8.7-4.3 9.5-9.5z" />
      </svg>
    ),
  },
  {
    id: 'qiskit',
    name: 'Qiskit',
    brandColor: '#9575E8',
    row: 2,
    groupId: 'software-engineering',
    groupLabel: 'Quantum',
    renderMark: (cls = 'h-6 w-6') => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
        <circle cx="12" cy="12" r="8.8" />
        <ellipse cx="12" cy="12" rx="8.8" ry="3.4" />
        <path d="M12 3.2v17.6" />
        <circle cx="12" cy="6.8" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export interface ProjectIdentityMark {
  id: ProjectId;
  route: PortfolioRoute;
  name: string;
  descriptor: string;
  accent: string;
  renderMonogram: (className?: string) => ReactNode;
}

export const PROJECT_IDENTITY_MARKS: ProjectIdentityMark[] = [
  {
    id: 'sfu-msa',
    route: '/worlds/sfu-msa-platform',
    name: 'SFU MSA Platform',
    descriptor: 'Laravel · Vue · 300+ Active MSA',
    accent: '#648BFF',
    renderMonogram: (cls = 'h-7 w-7') => (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
        <polygon points="14,3 23,8 23,20 14,25 5,20 5,8" />
        <path d="M14 3v22M5 8l9 6 9-6" />
      </svg>
    ),
  },
  {
    id: 'track2give',
    route: '/worlds/track2give',
    name: 'Track2Give',
    descriptor: 'StormHacks · 3× 1st Place',
    accent: '#75D8E9',
    renderMonogram: (cls = 'h-7 w-7') => (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
        <circle cx="14" cy="14" r="10.5" />
        <circle cx="14" cy="14" r="6" />
        <circle cx="14" cy="14" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'qubiq',
    route: '/worlds/qubiq',
    name: 'Qubiq',
    descriptor: 'Quantum · 3D · RAG AI',
    accent: '#648BFF',
    renderMonogram: (cls = 'h-7 w-7') => (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
        <circle cx="14" cy="14" r="10" />
        <ellipse cx="14" cy="14" rx="10" ry="3.8" />
        <line x1="14" y1="4" x2="14" y2="24" />
        <line x1="14" y1="14" x2="20.5" y2="7.5" strokeWidth="1.8" />
        <circle cx="20.5" cy="7.5" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'cyber-seb',
    route: '/worlds/cyber-seb-shop',
    name: 'Cyber-Seb Shop',
    descriptor: 'Security · Patch the System',
    accent: '#9575E8',
    renderMonogram: (cls = 'h-7 w-7') => (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
        <path d="M14 3.5L23 7.5v6.5c0 5-3.8 8.8-9 10.5-5.2-1.7-9-5.5-9-10.5V7.5l9-4z" />
        <rect x="10.5" y="12.5" width="7" height="5.5" />
        <path d="M12 12.5v-1.8a2 2 0 1 1 4 0v1.8" />
      </svg>
    ),
  },
  {
    id: 'eventforge',
    route: '/worlds/eventforge',
    name: 'EventForge',
    descriptor: 'StormForge 2026 · Backend',
    accent: '#75D8E9',
    renderMonogram: (cls = 'h-7 w-7') => (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" className={cls} aria-hidden="true">
        <rect x="4.5" y="6" width="19" height="17" />
        <path d="M4.5 11.5h19M9.5 3.5v5M18.5 3.5v5" />
        <circle cx="14" cy="17" r="2.2" />
      </svg>
    ),
  },
];
