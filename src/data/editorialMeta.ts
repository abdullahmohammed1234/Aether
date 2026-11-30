import { PROFILE, type PortfolioRoute } from './portfolioData';
import type { GitHubIntegrationConfig } from '../types/github';

export type AvailabilityStatus = 'limited' | 'open' | 'unavailable';

export interface AvailabilityConfig {
  status: AvailabilityStatus;
  shortLabel: string;
  badgeLabel: string;
  summary: string;
  contactNote: string;
  location: string;
  accessibleDescription: string;
}

export const AVAILABILITY_CONFIG: AvailabilityConfig = {
  status: 'open',
  shortLabel: 'Open to internships & co-op opportunities',
  badgeLabel: 'Open to internships & co-op opportunities',
  summary:
    'Currently exploring internship and co-op opportunities in software engineering, full-stack development, and technology while pursuing a B.Sc. in Computing Science (Software Systems) at Simon Fraser University.',
  contactNote:
    'Currently exploring internship and co-op opportunities in software engineering, full-stack development, and technology.',
  location: PROFILE.location,
  accessibleDescription:
    'Current availability status: Open to internships and co-op opportunities.',
};

export interface EngineeringPhilosophyMeta {
  statement: string;
  elaboration: string;
}

export const ENGINEERING_PHILOSOPHY: EngineeringPhilosophyMeta = {
  statement: PROFILE.philosophy,
  elaboration:
    'Good software earns trust below the surface—through dependable API architecture, secure authentication and role-based access, thoughtful data design, and systems built to serve real students, organizations, and communities.',
};

export interface RouteMetadata {
  title: string;
  description: string;
}

export const ROUTE_METADATA: Record<PortfolioRoute, RouteMetadata> = {
  '/': {
    title: 'AETHER — Abdalla Elboraei | Engineering Portfolio',
    description:
      'Personal software engineering portfolio of Abdalla Elboraei, Software Systems student at Simon Fraser University and full-stack developer.',
  },
  '/worlds': {
    title: 'Worlds — AETHER',
    description:
      'Selected software engineering projects, full-stack platforms, AI & quantum applications, cybersecurity work, and hackathon builds by Abdalla Elboraei.',
  },
  '/worlds/sfu-msa-platform': {
    title: 'SFU MSA Digital Platform — AETHER',
    description:
      'Case study of the SFU MSA Digital Platform: 11 integrated applications, Laravel Sanctum RBAC, event ticketing, QR check-in, and payments supporting 300+ active MSA users.',
  },
  '/worlds/track2give': {
    title: 'Track2Give — AETHER',
    description:
      'Case study of Track2Give: StormHacks 2025 triple 1st-place food-waste tracking and donation platform built with Node.js, MongoDB, Flutter, Cloudinary, and Gemini AI.',
  },
  '/worlds/qubiq': {
    title: 'Qubiq — AETHER',
    description:
      'Case study of Qubiq (IAT 111, Spring 2026): AI-powered quantum computing learning platform featuring a 3D Bloch sphere, RAG AI tutor, circuit builder, and Qiskit simulation.',
  },
  '/worlds/cyber-seb-shop': {
    title: 'Cyber-Seb Shop — AETHER',
    description:
      'Case study of Cyber-Seb Shop and Patch the System: custom web security challenge authoring (Admin Section, View Basket, SSRF) and hands-on participant mentoring.',
  },
  '/worlds/eventforge': {
    title: 'EventForge — AETHER',
    description:
      'Case study of EventForge (StormForge 2026, Jan–Apr 2026): backend development, application integration, debugging, and testing for discovering overlooked local events.',
  },
  '/technologies': {
    title: 'Technologies — AETHER',
    description:
      'Programming languages, backend and frontend frameworks, databases, cloud tooling, software engineering practices, and leadership capabilities of Abdalla Elboraei.',
  },
  '/career': {
    title: 'Career — AETHER',
    description:
      'Education at Simon Fraser University, professional experience, SFU MSA and SSSS leadership, volunteering, hackathons, awards, certifications, and coursework.',
  },
  '/command-center': {
    title: 'Command Center — AETHER',
    description:
      'Engineering operations surface: availability, public GitHub activity, release notes, timeline entry points, capabilities, and flagship project navigation.',
  },
  '/resume': {
    title: 'Resume Center — AETHER',
    description:
      'Read Abdalla Elboraei’s complete General Resume natively online or view and download the targeted November 2026 Co-op Resume PDF.',
  },
  '/contact': {
    title: 'Contact — AETHER',
    description:
      'Direct contact information and email composer for Abdalla Elboraei in Surrey, British Columbia, Canada.',
  },
};

export interface CoopResumeAssetConfig {
  title: string;
  edition: string;
  audience: string;
  href: string;
  downloadFilename: string;
  sections: string[];
}

export interface PortfolioEditorialMeta {
  siteName: string;
  author: string;
  github: GitHubIntegrationConfig;
  coopResumeAsset: CoopResumeAssetConfig;
}

export const PORTFOLIO_EDITORIAL_META: PortfolioEditorialMeta = {
  siteName: PROFILE.brand,
  author: PROFILE.name,
  github: {
    username: 'abdullahmohammed1234',
    strategy: 'public-rest-client',
    cacheTtlMs: 15 * 60 * 1000,
    maxRepositories: 6,
    maxPublicEvents: 8,
  },
  coopResumeAsset: {
    title: 'Co-op Resume',
    edition: 'November 2026',
    audience: 'Information Systems & Software Engineering Co-op',
    href: '/resumes/Abdalla-Elboraei-Coop-Resume-Nov-2026.pdf',
    downloadFilename: 'Abdalla-Elboraei-Coop-Resume-Nov-2026.pdf',
    sections: [
      'Education',
      'Professional Experience',
      'Leadership & IT Experience',
      'Technical Projects',
      'Technical Skills',
    ],
  },
};

export type ReleaseNoteScope = 'Portfolio' | 'Platform' | 'Academic' | 'Security';

export interface ReleaseNoteEntry {
  id: string;
  version: string;
  date: string;
  scope: ReleaseNoteScope;
  title: string;
  summary: string;
  changes: string[];
  linkedRoute?: PortfolioRoute;
}

/**
 * Release notes derived from verified AETHER / project milestones.
 * Month-level dates are approximate when exact day precision is not established.
 */
export const RELEASE_NOTES: readonly ReleaseNoteEntry[] = [
  {
    id: 'aether-phase-2-resume',
    version: '2.0.0',
    date: '2026-11',
    scope: 'Portfolio',
    title: 'Co-op Resume PDF Integration',
    summary:
      'Integrated the authoritative November 2026 Co-op Resume PDF with checksum verification, inline viewer, download, and missing-asset fallback.',
    changes: [
      'Served Abdalla-Elboraei-Coop-Resume-Nov-2026.pdf from public/resumes/',
      'Preserved website-native General Resume as view-only',
      'Verified SHA-256 integrity for the Co-op PDF binary',
    ],
    linkedRoute: '/resume',
  },
  {
    id: 'aether-case-studies',
    version: '1.5.0',
    date: '2026-11',
    scope: 'Portfolio',
    title: 'Engineering Case Studies & Worlds',
    summary:
      'Shipped multi-route Worlds experience with project-specific case studies, impact metrics, and product interface galleries.',
    changes: [
      'Five flagship case-study routes under /worlds/*',
      'Verified impact metrics for SFU MSA and Track2Give',
      'Product screenshot galleries for SFU MSA, Track2Give, and Cyber-Seb',
    ],
    linkedRoute: '/worlds',
  },
  {
    id: 'qubiq-iat111',
    version: '1.0.0',
    date: '2026-04',
    scope: 'Academic',
    title: 'Qubiq Interactive Quantum Learning Platform',
    summary:
      'IAT 111 Spring 2026 academic project combining 3D Bloch visualization, RAG tutoring concepts, and circuit exploration.',
    changes: [
      'Interactive 3D Bloch sphere laboratory embedded in AETHER',
      'Circuit builder and decoherence playground modules',
      'Architecture explorer tab for platform blueprint communication',
    ],
    linkedRoute: '/worlds/qubiq',
  },
  {
    id: 'sfu-msa-platform',
    version: 'Production',
    date: '2026',
    scope: 'Platform',
    title: 'SFU MSA Digital Platform Production Operations',
    summary:
      'Continued production stewardship of the multi-application MSA platform spanning authentication, events, ticketing, and administration.',
    changes: [
      'Laravel Sanctum and RBAC across interconnected applications',
      'Event registration, QR check-in, and payment workflows',
      'Documented scale supporting 300+ active MSA users and 500+ members',
    ],
    linkedRoute: '/worlds/sfu-msa-platform',
  },
  {
    id: 'track2give-stormhacks',
    version: 'Hackathon',
    date: '2025',
    scope: 'Platform',
    title: 'Track2Give StormHacks Awards',
    summary:
      'Food-waste tracking and donation platform recognized with three first-place awards at StormHacks 2025.',
    changes: [
      'Node.js / Express / MongoDB donation backend with JWT auth',
      'Gemini-assisted receipt scanning and Cloudinary media pipeline',
      'Alignment with UN SDGs 2, 12, and 13',
    ],
    linkedRoute: '/worlds/track2give',
  },
  {
    id: 'cyber-seb-pts',
    version: 'Event',
    date: '2026',
    scope: 'Security',
    title: 'Cyber-Seb Shop Challenge Engineering',
    summary:
      'Authored application-security challenges and mentored participants at Patch the System.',
    changes: [
      'Admin Section, View Basket, and SSRF challenge paths',
      'Hands-on mentoring for investigative security practice',
      'Case study and scoreboard evidence published in AETHER',
    ],
    linkedRoute: '/worlds/cyber-seb-shop',
  },
];
