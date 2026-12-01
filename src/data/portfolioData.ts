export type PortfolioRoute =
  | '/'
  | '/worlds'
  | '/worlds/sfu-msa-platform'
  | '/worlds/track2give'
  | '/worlds/qubiq'
  | '/worlds/cyber-seb-shop'
  | '/worlds/eventforge'
  | '/technologies'
  | '/career'
  | '/command-center'
  | '/resume'
  | '/contact';

export const PORTFOLIO_ASSETS = {
  heroPortrait: '/src/assets/images/me.jpg',
  heroMonolith: '/src/assets/images/hybrid_monolith_hero_1795907835506.jpg',
  closingHorizon: '/src/assets/images/hybrid_closing_horizon_1795907837146.jpg',
  projectSfuMsa: '/src/assets/images/plate_sfu_msa_conceptual.jpg',
  projectTrack2Give: '/src/assets/images/plate_track2give_conceptual.jpg',
  projectCyberSeb: '/src/assets/images/plate_cyberseb_conceptual.jpg',
  projectEventForge: '/src/assets/images/plate_eventforge_conceptual.jpg',
  projectQubiqAtmosphere: '/src/assets/images/plate_qubiq_conceptual.jpg',
  sfuMsaAdminDashboard: '/src/assets/images/admin_dashboard_sfumsa.png',
  sfuMsaConnect: '/src/assets/images/connect_interface_sfumsa.png',
  sfuMsaEms: '/src/assets/images/ems_interface_sfumsa.png',
  track2GiveLanding: '/src/assets/images/landing_page_track2give.jpg',
  track2GiveScan: '/src/assets/images/scan_page_track2give.png',
  track2GiveDashboard: '/src/assets/images/dashboard_page_track2give.png',
  track2GiveAiChef: '/src/assets/images/ai_chef_page_track2give.png',
  cyberSebScoreboard: '/src/assets/images/socreboard_interface_cyber-seb_shop.png',
} as const;

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
  orientation?: 'landscape' | 'portrait';
}

export const PROFILE = {
  brand: 'AETHER',
  name: 'Abdalla Elboraei',
  title: 'Computer Science Student & Software Developer',
  institution: 'Simon Fraser University',
  degree: 'Bachelor of Science, Computing Science — Software Systems',
  graduationWindow: 'September 2025 – April 2030 (Expected)',
  email: 'abdullahelboraei@gmail.com',
  phone: '778-697-1018',
  location: 'Surrey, British Columbia, Canada',
  philosophy: 'I build beyond the interface.',
  introLead:
    'Software developer and Computing Science (Software Systems) student at Simon Fraser University focused on full-stack engineering, backend architecture, application security, and practical technology built for real communities.',
} as const;

export type ProjectId = 'sfu-msa' | 'track2give' | 'qubiq' | 'cyber-seb' | 'eventforge';

export interface ProjectImpactMetric {
  label: string;
  value: string;
  context: string;
  verification: 'verified-quantitative' | 'verified-scope';
}

export interface CaseStudyDossier {
  slug:
    | '/worlds/sfu-msa-platform'
    | '/worlds/track2give'
    | '/worlds/qubiq'
    | '/worlds/cyber-seb-shop'
    | '/worlds/eventforge';
  id: ProjectId;
  index: string;
  title: string;
  subtitle: string;
  roleOrContext: string;
  timeframe: string;
  category: string;
  accent: string;
  plate: string;
  plateAlt: string;
  plateCaption: string;
  gallery?: ProjectGalleryImage[];
  intro: string;
  overview: string;
  problemAndObjectives: string[];
  scopeHeading: string;
  scopePoints: string[];
  architectureSummary: string;
  technologies: string[];
  techGroups?: { label: string; items: string[] }[];
  engineeringDecisions: {
    decision: string;
    rationale: string;
  }[];
  verifiedHighlights: string[];
  impactMetrics?: ProjectImpactMetric[];
  awards?: string[];
  sdgs?: { number: string; title: string }[];
  cyberChallenges?: {
    codeName: string;
    challengeArea: string;
    focus: string;
  }[];
}

export const CASE_STUDIES: CaseStudyDossier[] = [
  {
    slug: '/worlds/sfu-msa-platform',
    id: 'sfu-msa',
    index: '01',
    title: 'SFU MSA Digital Platform',
    subtitle: 'Integrated Organizational Ecosystem & Event Operations',
    roleOrContext: 'Technical Lead & Full-Stack Developer',
    timeframe: 'SFU Muslim Students’ Association',
    category: 'Full-Stack Architecture · Identity & RBAC · Operations',
    accent: '#648BFF',
    plate: PORTFOLIO_ASSETS.projectSfuMsa,
    plateAlt:
      'Modular digital ecosystem diagram of the SFU MSA Digital Platform with eleven connected application modules around a central platform core',
    plateCaption:
      'Modular Digital Ecosystem — eleven interconnected applications orbiting a shared MSA platform core, with product screenshots retained in the interface gallery below.',
    gallery: [
      {
        src: PORTFOLIO_ASSETS.sfuMsaAdminDashboard,
        alt: 'SFU MSA Digital Platform administrative dashboard',
        caption: 'Admin dashboard — executive and operational oversight across interconnected MSA applications.',
        orientation: 'landscape',
      },
      {
        src: PORTFOLIO_ASSETS.sfuMsaConnect,
        alt: 'SFU MSA Connect interface for community and member engagement',
        caption: 'Connect interface — member-facing engagement and organizational communication surfaces.',
        orientation: 'landscape',
      },
      {
        src: PORTFOLIO_ASSETS.sfuMsaEms,
        alt: 'SFU MSA Event Management System interface',
        caption: 'EMS interface — event operations spanning registration, ticketing, and check-in workflows.',
        orientation: 'landscape',
      },
    ],
    intro:
      'An integrated organizational platform with 11 interconnected applications supporting 300+ active MSA users and campus activities involving 500+ members.',
    overview:
      'Engineered to replace fragmented manual spreadsheets and ad-hoc tools with a cohesive digital backbone for the Simon Fraser University Muslim Students’ Association. The platform connects public event discovery, authenticated member workflows, ticket management, QR-code check-in, payment processing, and executive administrative operations.',
    problemAndObjectives: [
      'Unify interconnected student-organization applications under consistent authentication and role-based access control.',
      'Support high-volume campus event registration, ticket management, QR-code check-in, and payment processing reliably.',
      'Replace fragmented manual coordination with structured administrative workflows sustainable across annual executive handoffs.',
      'Maintain clean REST API boundaries and relational integrity across member, ticket, and administrative data.',
    ],
    scopeHeading: 'Role & Contributions',
    scopePoints: [
      'Served as Technical Lead & Full-Stack Developer across Laravel, PHP, MySQL, Vue.js, TypeScript, JavaScript, Pinia, and Tailwind CSS.',
      'Implemented centralized authentication, role-based access control (RBAC), and Laravel Sanctum token/session flows.',
      'Built end-to-end event registration, ticket management, QR-code check-in, payment processing, and internal administrative workflows.',
      'Engineered and maintained the platform supporting 300+ active MSA users and organizational activities involving 500+ members.',
    ],
    architectureSummary:
      'A decoupled Laravel REST API and MySQL relational core secured with Laravel Sanctum authentication and role-based access control, paired with reactive Vue.js, TypeScript, Pinia, and Tailwind CSS client interfaces for members, event check-in staff, and executives.',
    technologies: [
      'Laravel',
      'PHP',
      'MySQL',
      'Vue.js',
      'TypeScript',
      'JavaScript',
      'Pinia',
      'Tailwind CSS',
      'REST APIs',
      'Laravel Sanctum',
    ],
    engineeringDecisions: [
      {
        decision: 'Laravel Sanctum & Role-Based Access Control',
        rationale:
          'Centralizing identity and granular role checks ensures member portals, event check-in staff, and administrative tools share one trustworthy authorization layer.',
      },
      {
        decision: 'Integrated Ticketing & QR-Code Check-In Flow',
        rationale:
          'Linking registration, payment processing, and scannable QR validation directly to the MySQL core eliminates check-in bottlenecks at large campus gatherings.',
      },
      {
        decision: 'Typed Reactive Frontend With Pinia',
        rationale:
          'Pairing Vue.js with TypeScript and Pinia keeps complex multi-step registration and executive dashboard state predictable and maintainable for future teams.',
      },
    ],
    verifiedHighlights: [
      'Active production platform unifying 11 integrated applications supporting 300+ active MSA users and 500+ organizational members.',
      'Supported 20+ campus events and 380+ registrations through integrated ticketing, QR-code check-in, and payment workflows.',
      'Delivered unified authentication, RBAC, Laravel Sanctum integration, and executive administrative workflows for long-term continuity.',
    ],
    impactMetrics: [
      {
        label: 'Integrated Applications',
        value: '11',
        context: 'Connected public, member, ticketing, and administrative applications.',
        verification: 'verified-quantitative',
      },
      {
        label: 'Active MSA Users',
        value: '300+',
        context: 'Active SFU MSA community users supported by the platform across public and organizational services (not all registered accounts).',
        verification: 'verified-quantitative',
      },
      {
        label: 'Members Served',
        value: '500+',
        context: 'SFU MSA organizational members supported across campus operations.',
        verification: 'verified-quantitative',
      },
      {
        label: 'Campus Events',
        value: '20+',
        context: 'Events managed through registration, ticketing, and QR check-in.',
        verification: 'verified-quantitative',
      },
      {
        label: 'Registrations',
        value: '380+',
        context: 'Processed event registrations across organizational activities.',
        verification: 'verified-quantitative',
      },
    ],
  },
  {
    slug: '/worlds/track2give',
    id: 'track2give',
    index: '02',
    title: 'Track2Give',
    subtitle: 'Food-Waste Tracking & Community Donation Platform',
    roleOrContext: 'Co-Founder & Full-Stack Developer · StormHacks 2025',
    timeframe: 'StormHacks 2025',
    category: 'Full-Stack Product · Mobile & AI · Sustainability',
    accent: '#75D8E9',
    plate: PORTFOLIO_ASSETS.projectTrack2Give,
    plateAlt:
      'Fresh market produce arranged in baskets, illustrating surplus food tracking and community redistribution',
    plateCaption:
      'Conceptual plate — surplus food and community redistribution aligned with UN Sustainable Development Goals 2, 12, and 13.',
    gallery: [
      {
        src: PORTFOLIO_ASSETS.track2GiveLanding,
        alt: 'Track2Give landing page',
        caption: 'Landing page — product entry point for food-waste tracking and donation coordination.',
        orientation: 'portrait',
      },
      {
        src: PORTFOLIO_ASSETS.track2GiveScan,
        alt: 'Track2Give AI-assisted receipt scanning page',
        caption: 'Scan page — AI-assisted receipt capture for faster surplus food logging.',
        orientation: 'portrait',
      },
      {
        src: PORTFOLIO_ASSETS.track2GiveDashboard,
        alt: 'Track2Give dashboard for donation and inventory tracking',
        caption: 'Dashboard — operational overview of tracked items and donation activity.',
        orientation: 'portrait',
      },
      {
        src: PORTFOLIO_ASSETS.track2GiveAiChef,
        alt: 'Track2Give AI Chef page',
        caption: 'AI Chef — Gemini-assisted guidance layered onto surplus food tracking workflows.',
        orientation: 'portrait',
      },
    ],
    intro:
      'A food-waste tracking and donation platform built at StormHacks 2025 combining Flutter, Node.js, MongoDB, Cloudinary, and Gemini AI—earning three 1st Place awards.',
    overview:
      'Track2Give helps households and donors track surplus food, log items quickly through AI-assisted receipt scanning, and coordinate community donations to reduce avoidable waste. Built end-to-end under hackathon constraints, the project connects mobile interfaces with JWT-secured backend APIs, image pipelines, and sustainability impact alignment.',
    problemAndObjectives: [
      'Reduce household and community food waste by making item tracking and donation coordination simple and fast.',
      'Eliminate manual inventory entry friction through AI-assisted receipt scanning powered by Gemini AI.',
      'Provide reliable backend donation management, secure authentication, and media handling across mobile clients.',
      'Align product functionality with United Nations Sustainable Development Goals 2 (Zero Hunger), 12 (Responsible Consumption and Production), and 13 (Climate Action).',
    ],
    scopeHeading: 'Role & Contributions',
    scopePoints: [
      'Co-Founder & Full-Stack Developer responsible for donation management, backend business logic, and REST API architecture.',
      'Built Node.js, Express.js, and MongoDB backend services with JWT-based authentication.',
      'Integrated Gemini AI for AI-assisted receipt scanning and Cloudinary for image upload and asset management.',
      'Collaborated across the Flutter mobile experience to deliver a cohesive, demo-ready product at StormHacks 2025.',
    ],
    architectureSummary:
      'A Flutter client communicating with a Node.js and Express.js backend backed by MongoDB, using JWT authentication for user sessions, Cloudinary for media storage, and Gemini AI for structured receipt extraction.',
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Flutter',
      'JavaScript',
      'JWT',
      'Cloudinary',
      'Google Gemini',
    ],
    engineeringDecisions: [
      {
        decision: 'AI-Assisted Receipt Scanning via Gemini AI',
        rationale:
          'Parsing grocery receipts automatically lowers onboarding friction so users can track expiring items and schedule donations in seconds.',
      },
      {
        decision: 'Dedicated Backend Business Logic & JWT Security',
        rationale:
          'Separating donation workflows, validation, and authentication inside Express.js APIs keeps mobile clients lightweight and state consistent.',
      },
      {
        decision: 'Cloudinary Media Pipeline',
        rationale:
          'Offloading receipt and donation photo storage to Cloudinary keeps MongoDB documents lean and responsive across mobile connections.',
      },
    ],
    verifiedHighlights: [
      '1st Place — Most Likely to Become a Startup, StormHacks 2025.',
      '1st Place — United Nations Sustainable Development Goals Enactus Challenge, StormHacks 2025.',
      '1st Place — Best Beginner, StormHacks 2025.',
      'Directly addresses UN Sustainable Development Goals 2, 12, and 13 through practical food-waste tracking and donation workflows.',
    ],
    awards: [
      '1st Place — Most Likely to Become a Startup (StormHacks 2025)',
      '1st Place — UN Sustainable Development Goals Enactus Challenge (StormHacks 2025)',
      '1st Place — Best Beginner (StormHacks 2025)',
    ],
    sdgs: [
      { number: 'SDG 2', title: 'Zero Hunger' },
      { number: 'SDG 12', title: 'Responsible Consumption & Production' },
      { number: 'SDG 13', title: 'Climate Action' },
    ],
    impactMetrics: [
      {
        label: 'First-Place Awards',
        value: '3×',
        context: 'Most Likely to Become a Startup, UN SDGs Enactus Challenge, and Best Beginner at StormHacks 2025.',
        verification: 'verified-quantitative',
      },
      {
        label: 'UN SDG Alignment',
        value: '3 Goals',
        context: 'Directly aligned with UN Sustainable Development Goals 2, 12, and 13.',
        verification: 'verified-scope',
      },
    ],
  },
  {
    slug: '/worlds/qubiq',
    id: 'qubiq',
    index: '03',
    title: 'Qubiq',
    subtitle: 'AI-Powered Quantum Computing Learning Platform',
    roleOrContext: 'IAT 111 Class Project · Spring 2026',
    timeframe: 'Spring 2026',
    category: 'Artificial Intelligence · Quantum Computing · Full-Stack',
    accent: '#648BFF',
    plate: PORTFOLIO_ASSETS.projectQubiqAtmosphere,
    plateAlt:
      'Abstract layered light forms in cyan magenta and violet suggesting quantum states and interactive learning systems',
    plateCaption:
      'Conceptual plate — quantum-learning atmosphere for 3D Bloch sphere visualization, RAG AI tutoring, and circuit simulation.',
    intro:
      'An AI-powered interactive quantum computing learning platform designed to make quantum computing concepts accessible through 3D visualization, RAG-based AI tutoring, interactive circuit building, and virtual experimentation.',
    overview:
      'Developed as an IAT 111 class project in Spring 2026, Qubiq brings together five interactive learning modules inside a cohesive React and FastAPI application: an interactive 3D Qubit Viewer on the Bloch sphere, an AI Quantum Tutor powered by Retrieval-Augmented Generation (RAG), a Visual Quantum Circuit Builder, a Quantum Error Playground, and a Virtual Quantum Lab backed by Qiskit with fallback simulation support.',
    problemAndObjectives: [
      'Make abstract quantum mechanics and quantum computing concepts intuitive through direct 3D spatial visualization on the Bloch sphere.',
      'Provide grounded, contextual explanations via a conversational AI Quantum Tutor using Retrieval-Augmented Generation (RAG) with LangChain, FAISS, and Google Gemini.',
      'Allow learners to assemble quantum circuits visually, apply gates, inspect quantum errors and decoherence, and run virtual experiments.',
      'Ensure dependable experimentation by pairing Qiskit circuit simulation with fallback simulation support inside a FastAPI backend.',
    ],
    scopeHeading: 'Platform Capabilities & Modules',
    scopePoints: [
      'Interactive Qubit Viewer with real-time 3D Bloch sphere visualization (Three.js & @react-three/fiber).',
      'AI Quantum Tutor using Retrieval-Augmented Generation (LangChain + FAISS + Google Gemini) to answer quantum computing questions.',
      'Visual Quantum Circuit Builder with interactive quantum gate simulation.',
      'Quantum Error Playground for exploring quantum errors and decoherence phenomena.',
      'Virtual Quantum Lab with experiment execution and result visualization (Recharts).',
      'FastAPI backend exposing endpoints for AI questions, circuit simulation, system health, status, and knowledge-base ingestion.',
    ],
    architectureSummary:
      'A modular React 18 and Vite frontend (Three.js, @react-three/fiber, React Router, Framer Motion, Recharts) connected to a Python FastAPI backend orchestrating both a LangChain + FAISS + Google Gemini RAG pipeline and a Qiskit quantum circuit simulator with built-in fallback simulation.',
    technologies: [
      'React 18',
      'Vite',
      'Three.js',
      '@react-three/fiber',
      'React Router',
      'Framer Motion',
      'Recharts',
      'Python',
      'FastAPI',
      'LangChain',
      'FAISS',
      'Google Gemini',
      'Qiskit',
    ],
    techGroups: [
      {
        label: 'Frontend',
        items: [
          'React 18',
          'Vite',
          'Three.js',
          '@react-three/fiber',
          'React Router',
          'Framer Motion',
          'Recharts',
        ],
      },
      {
        label: 'Backend & AI / Quantum',
        items: ['Python', 'FastAPI', 'LangChain', 'FAISS', 'Google Gemini', 'Qiskit'],
      },
    ],
    engineeringDecisions: [
      {
        decision: 'RAG Pipeline With LangChain, FAISS & Google Gemini',
        rationale:
          'Retrieving domain-specific quantum computing passages from a FAISS vector index before generating responses keeps AI tutoring grounded in curated instructional material.',
      },
      {
        decision: 'Qiskit Simulation With Fallback Engine',
        rationale:
          'Routing circuit simulations through FastAPI with Qiskit and a fallback simulation layer keeps virtual lab experiments accessible even in constrained environments.',
      },
      {
        decision: 'Dedicated Interactive Learning Modules',
        rationale:
          'Separating the 3D Bloch Sphere Viewer, Circuit Builder, Error Playground, Virtual Lab, and AI Tutor into focused React views lets learners build intuition step by step.',
      },
    ],
    verifiedHighlights: [
      'Academic class project developed for IAT 111 at Simon Fraser University in Spring 2026.',
      'Combines real-time 3D Bloch sphere interaction, RAG-backed AI tutoring, visual circuit construction, error/decoherence exploration, and virtual lab simulation.',
      'Clean full-stack API separation covering AI questions, circuit simulation, system health, status, and knowledge-base ingestion.',
    ],
    impactMetrics: [
      {
        label: 'Learning Modules',
        value: '5',
        context: '3D Qubit Viewer, RAG AI Tutor, Circuit Builder, Error Playground, and Virtual Lab.',
        verification: 'verified-scope',
      },
      {
        label: 'Academic Context',
        value: 'IAT 111',
        context: 'Developed for Simon Fraser University IAT 111 in Spring 2026.',
        verification: 'verified-scope',
      },
    ],
  },
  {
    slug: '/worlds/cyber-seb-shop',
    id: 'cyber-seb',
    index: '04',
    title: 'Cyber-Seb Shop',
    subtitle: 'Cybersecurity Challenge Engineering & Practical Security Mentoring',
    roleOrContext: 'Challenge Developer & Participant Mentor · Patch the System',
    timeframe: 'August–November 2026 · Patch the System (Nov 21, 2026)',
    category: 'Application Security · OWASP · Security Education',
    accent: '#9575E8',
    plate: PORTFOLIO_ASSETS.projectCyberSeb,
    plateAlt:
      'Brass padlock resting on a laptop keyboard under red and green security lighting',
    plateCaption:
      'Conceptual plate — application security and hardened access control for hands-on Patch the System challenges.',
    gallery: [
      {
        src: PORTFOLIO_ASSETS.cyberSebScoreboard,
        alt: 'Cyber-Seb Shop scoreboard interface',
        caption: 'Scoreboard — challenge progress surface for Patch the System participants.',
        orientation: 'landscape',
      },
    ],
    intro:
      'Hands-on cybersecurity challenge development and participant mentoring built for practical application-security education at Patch the System.',
    overview:
      'Cyber-Seb Shop turns real-world web security vulnerability classes into approachable, investigative engineering challenges. Alongside developing custom challenges spanning access control, client/server authorization flaws, and Server-Side Request Forgery (SSRF), I mentored participants directly at Patch the System to connect discovery with secure defensive engineering.',
    problemAndObjectives: [
      'Design realistic, engaging web security challenges that guide learners beyond passive theory into active inspection.',
      'Build distinct challenge paths covering broken access control, basket manipulation, and Server-Side Request Forgery (SSRF).',
      'Mentor event participants during Patch the System so learners understand both root-cause vulnerabilities and remediation.',
    ],
    scopeHeading: 'Challenges Authored & Mentoring',
    scopePoints: [
      'Admin Section (The Hidden Control Room) — challenge authoring focused on hidden administrative routes and access-control inspection.',
      'View Basket (The Haunted Shopping Basket) — challenge authoring exploring basket state visibility and authorization boundaries.',
      'SSRF (The Whispering Avatar) — challenge authoring demonstrating Server-Side Request Forgery mechanics through avatar handling.',
      'Participant mentoring at Patch the System, supporting learners through methodical debugging, HTTP inspection, and security reasoning.',
    ],
    architectureSummary:
      'Custom web application security challenges engineered atop an intentionally vulnerable e-commerce architecture, pairing narrative-themed vulnerability mechanics with reproducible lab verification and guided participant mentoring.',
    technologies: ['Application Security', 'JavaScript', 'TypeScript', 'Node.js', 'REST APIs', 'Git'],
    engineeringDecisions: [
      {
        decision: 'Distinct Vulnerability Classes Across Three Flagship Challenges',
        rationale:
          'Covering hidden admin access control, basket authorization, and SSRF gives participants exposure to both client-visible clues and server-side trust boundaries.',
      },
      {
        decision: 'Narrative Framing for Security Education',
        rationale:
          'Giving each challenge a memorable theme (The Hidden Control Room, The Haunted Shopping Basket, The Whispering Avatar) makes security concepts inviting for newer participants.',
      },
      {
        decision: 'Direct Participant Mentoring at Patch the System',
        rationale:
          'Guiding participants with structured hints rather than answers helps build lasting investigative habits and defensive coding intuition.',
      },
    ],
    verifiedHighlights: [
      'Authored three custom security challenges: Admin Section (The Hidden Control Room), View Basket (The Haunted Shopping Basket), and SSRF (The Whispering Avatar).',
      'Mentored participants hands-on during Patch the System in practical web security analysis and problem solving.',
      'Combined backend development, security challenge engineering, and community mentorship.',
    ],
    cyberChallenges: [
      {
        codeName: 'The Hidden Control Room',
        challengeArea: 'Admin Section',
        focus: 'Discovering exposed administrative interfaces and analyzing broken access-control assumptions.',
      },
      {
        codeName: 'The Haunted Shopping Basket',
        challengeArea: 'View Basket',
        focus: 'Inspecting basket state endpoints and authorization boundaries across user sessions.',
      },
      {
        codeName: 'The Whispering Avatar',
        challengeArea: 'SSRF',
        focus: 'Understanding Server-Side Request Forgery risks through remote avatar retrieval behavior.',
      },
    ],
    impactMetrics: [
      {
        label: 'Authored Challenges',
        value: '3',
        context: 'Admin Section (The Hidden Control Room), View Basket (The Haunted Shopping Basket), and SSRF (The Whispering Avatar).',
        verification: 'verified-quantitative',
      },
      {
        label: 'Security Event',
        value: 'Patch the System',
        context: 'Custom challenge development, backend support, and hands-on participant mentoring.',
        verification: 'verified-scope',
      },
    ],
  },
  {
    slug: '/worlds/eventforge',
    id: 'eventforge',
    index: '05',
    title: 'EventForge',
    subtitle: 'Discovering Overlooked Local Events',
    roleOrContext: 'Backend Developer · StormForge 2026 (Jan – Apr 2026)',
    timeframe: 'January 2026 – April 2026',
    category: 'Backend Development · Application Integration · Testing',
    accent: '#75D8E9',
    plate: PORTFOLIO_ASSETS.projectEventForge,
    plateAlt:
      'Elegantly prepared banquet table with floral centerpiece representing local event discovery and gathering',
    plateCaption:
      'Conceptual plate — overlooked local gatherings and event discovery engineered during StormForge 2026.',
    intro:
      'An application built during StormForge 2026 to help people discover overlooked local events, engineered with a focus on dependable backend functionality and integration.',
    overview:
      'EventForge addresses how easily smaller community gatherings and local events go unnoticed on mainstream platforms. Built as part of SFU Surge’s StormForge 2026 program, the application focuses on surfacing overlooked local events through cohesive backend services and verified end-to-end integration.',
    problemAndObjectives: [
      'Surface overlooked local community events in a structured, discoverable application experience.',
      'Deliver reliable backend functionality supporting application data flows and feature integration.',
      'Validate behavior thoroughly through systematic debugging and software testing across team milestones.',
    ],
    scopeHeading: 'Role & Contributions',
    scopePoints: [
      'Backend Developer for EventForge during SFU Surge’s StormForge 2026.',
      'Implemented core backend functionality supporting event discovery workflows.',
      'Handled application integration between backend logic and client-facing features.',
      'Conducted hands-on debugging and testing to ensure stability across iterations.',
    ],
    architectureSummary:
      'Structured backend service layer connecting event data endpoints with client discovery workflows, validated through iterative integration debugging and testing during StormForge 2026.',
    technologies: ['Backend Development', 'REST APIs', 'Database Integration', 'Software Testing', 'Debugging', 'Git'],
    engineeringDecisions: [
      {
        decision: 'Clean Backend Integration Contracts',
        rationale:
          'Establishing clear request/response expectations early prevented integration friction across team members building in parallel.',
      },
      {
        decision: 'Iterative Debugging & Verification',
        rationale:
          'Prioritizing reproducible testing and systematic backend debugging kept core discovery flows dependable throughout the build cycle.',
      },
    ],
    verifiedHighlights: [
      'Built as Backend Developer during SFU Surge’s StormForge 2026.',
      'Focused on discovering overlooked local events through reliable backend functionality, application integration, debugging, and testing.',
      'Validated discovery workflows through iterative debugging and software testing across program milestones.',
    ],
    impactMetrics: [
      {
        label: 'Program',
        value: 'StormForge 2026',
        context: 'SFU Surge StormForge program window (January–April 2026).',
        verification: 'verified-scope',
      },
      {
        label: 'Role Focus',
        value: 'Backend',
        context: 'Backend functionality, application integration, debugging, and testing.',
        verification: 'verified-scope',
      },
      {
        label: 'Problem Domain',
        value: 'Local Events',
        context: 'Surfacing overlooked community gatherings beyond mainstream discovery surfaces.',
        verification: 'verified-scope',
      },
    ],
  },
];

export interface HackathonProject {
  name: string;
  event: string;
  year: string;
  role: string;
  summary: string;
  featuredSlug?: CaseStudyDossier['slug'];
  awards?: string[];
}

export const OTHER_HACKATHON_PROJECTS: HackathonProject[] = [
  {
    name: 'Exchangify',
    event: 'HackTheCoast 2026',
    year: '2026',
    role: 'Hackathon Participant & Developer',
    summary:
      'Rapid-prototyped project built during HackTheCoast 2026, applying collaborative feature planning and full-stack software development under competition deadlines.',
  },
  {
    name: 'Rewind',
    event: 'SystemsHacks 2026',
    year: '2026',
    role: 'Hackathon Participant & Developer',
    summary:
      'Built during SystemsHacks 2026 with a focus on systems-oriented engineering, iterative debugging, and rapid MVP delivery.',
  },
  {
    name: 'CodeBattles',
    event: 'nwHacks 2026',
    year: '2026',
    role: 'Hackathon Participant & Developer',
    summary:
      'Developed at nwHacks 2026, exploring competitive developer experiences through rapid prototyping and cross-functional teamwork.',
  },
  {
    name: 'BudgetBuddy',
    event: 'JourneyHacks 2026',
    year: '2026',
    role: 'Hackathon Participant & Developer',
    summary:
      'Personal-finance focused prototype built at JourneyHacks 2026 emphasizing approachable workflows and practical everyday utility.',
  },
  {
    name: 'Track4Change',
    event: 'AI Hacks Day 2025',
    year: '2025',
    role: 'Hackathon Participant & Developer',
    summary:
      'Created during AI Hacks Day 2025, combining rapid prototyping with practical AI-driven problem solving.',
  },
];

export const HACKATHON_TIMELINE: HackathonProject[] = [
  ...OTHER_HACKATHON_PROJECTS,
  {
    name: 'Track2Give',
    event: 'StormHacks 2025',
    year: '2025',
    role: 'Co-Founder & Full-Stack Developer',
    summary:
      'Food-waste tracking and donation platform built with Node.js, Express.js, MongoDB, Flutter, JWT, Cloudinary, and Gemini AI aligned with UN SDGs 2, 12, and 13.',
    featuredSlug: '/worlds/track2give',
    awards: [
      '1st Place — Most Likely to Become a Startup',
      '1st Place — UN Sustainable Development Goals Enactus Challenge',
      '1st Place — Best Beginner',
    ],
  },
];

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  accent: string;
  subtitle: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    accent: '#648BFF',
    subtitle: 'Core languages applied across coursework, production web systems, mobile apps, and AI tooling.',
    items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'PHP', 'Dart', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Development',
    accent: '#75D8E9',
    subtitle: 'Server-side architecture, secure identity systems, and dependable API contracts.',
    items: [
      'Node.js',
      'Express.js',
      'Laravel',
      'RESTful APIs',
      'Authentication',
      'Authorization',
      'SSO',
      'API Architecture',
      'Database Integration',
      'Backend Debugging',
    ],
  },
  {
    id: 'frontend',
    index: '03',
    title: 'Frontend Development',
    accent: '#9575E8',
    subtitle: 'Modular web and cross-platform mobile interfaces crafted for clarity and responsiveness.',
    items: [
      'Vue.js',
      'React.js',
      'Flutter',
      'Responsive Design',
      'Tailwind CSS',
      'Pinia',
      'Component-Based Architecture',
    ],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    accent: '#648BFF',
    subtitle: 'Relational and document data modeling across organizational platforms and hackathon products.',
    items: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    id: 'cloud-tools',
    index: '05',
    title: 'Cloud & Development Tools',
    accent: '#75D8E9',
    subtitle: 'Cloud fundamentals, collaborative version control, and modern build workflows.',
    items: [
      'Microsoft Azure',
      'Git',
      'GitHub',
      'GitLab',
      'Vite',
      'Agile Development',
      'Version Control',
    ],
  },
  {
    id: 'software-engineering',
    index: '06',
    title: 'Software Engineering',
    accent: '#9575E8',
    subtitle: 'Foundational engineering practices prioritizing reliability, security, and maintainability.',
    items: [
      'Object-Oriented Programming',
      'Data Structures',
      'Software Testing',
      'Debugging',
      'Application Security',
      'Database Design',
      'Requirements Analysis',
    ],
  },
  {
    id: 'product-development',
    index: '07',
    title: 'Product Development',
    accent: '#B7C0D0',
    subtitle: 'Taking ideas from concept to validated prototypes and maintainable software.',
    items: [
      'Rapid Prototyping',
      'MVP Development',
      'Technical Documentation',
      'Feature Planning',
      'Cross-Functional Collaboration',
    ],
  },
  {
    id: 'leadership-professional',
    index: '08',
    title: 'Leadership & Professional Skills',
    accent: '#648BFF',
    subtitle: 'Technical leadership, community stewardship, mentoring, and dependable execution.',
    items: [
      'Technical Team Leadership',
      'Student Organization Governance',
      'Participant Mentoring',
      'Event & Community Operations',
      'Stakeholder Communication',
      'Customer Service & Teamwork',
    ],
  },
];

export const EDUCATION = {
  institution: 'Simon Fraser University',
  degree: 'Bachelor of Science, Computing Science — Software Systems',
  dates: 'September 2025 – April 2030 (Expected)',
  location: 'Burnaby / Surrey, British Columbia',
  coursework: [
    'Introduction to Computer Programming I & II',
    'Data Structures and Algorithms',
    'Software Development',
    'Discrete Mathematics',
    'Introduction to AI',
  ],
} as const;

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  dates: string;
  category: 'Professional Experience' | 'Core Leadership' | 'Campus & Community Involvement';
  accent: string;
  summary: string;
  highlights: string[];
  linkedRoute?: PortfolioRoute;
  linkedLabel?: string;
}

export const PROFESSIONAL_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'dollarama',
    role: 'Store Associate',
    organization: 'Dollarama',
    dates: 'October 25, 2026 – Present',
    category: 'Professional Experience',
    accent: '#B7C0D0',
    summary:
      'Delivering dependable front-line customer service, store operations support, and fast-paced team collaboration.',
    highlights: [
      'Maintain attentive customer service and accurate point-of-sale interactions during high-traffic periods.',
      'Support inventory organization, merchandising standards, and efficient day-to-day store operations.',
    ],
  },
  {
    id: 'wcdat-web',
    role: 'Web Developer',
    organization: 'WCDAT',
    dates: 'February 3, 2026 – Present',
    category: 'Professional Experience',
    accent: '#648BFF',
    summary:
      'Transitioned from UI/UX design into web development, building and maintaining responsive web interfaces and practical functionality.',
    highlights: [
      'Implement responsive frontend layouts and clean component structure aligned with visual design specifications.',
      'Collaborate across technical and design stakeholders to ship reliable web updates and resolve issues.',
    ],
  },
  {
    id: 'wcdat-uiux',
    role: 'UI/UX Designer',
    organization: 'WCDAT',
    dates: 'October 1, 2025 – February 1, 2026',
    category: 'Professional Experience',
    accent: '#75D8E9',
    summary:
      'Designed clear, user-centered interface flows and visual layouts prior to transitioning into the Web Developer role.',
    highlights: [
      'Structured accessible user journeys, wireframes, and visual hierarchy to improve clarity and usability.',
      'Partnered with team members to translate stakeholder requirements into developer-ready interface designs.',
    ],
  },
];

export const LEADERSHIP_AND_INVOLVEMENT: ExperienceItem[] = [
  {
    id: 'sfu-msa-it-lead',
    role: 'IT Lead',
    organization: 'SFU MSA (Simon Fraser University Muslim Students’ Association)',
    dates: 'August 11, 2026 – Present',
    category: 'Core Leadership',
    accent: '#648BFF',
    summary:
      'Leading technical architecture, production platform stewardship, and engineering direction for the SFU MSA digital ecosystem.',
    highlights: [
      'Oversee production platform architecture supporting 300+ active MSA users and organizational activities involving 500+ members.',
      'Guide full-stack development across authentication, RBAC, event registration, ticketing, QR check-in, payments, and admin workflows.',
    ],
    linkedRoute: '/worlds/sfu-msa-platform',
    linkedLabel: 'View SFU MSA Platform Case Study',
  },
  {
    id: 'sfu-msa-it-coord',
    role: 'IT Coordinator',
    organization: 'SFU MSA',
    dates: 'February 2, 2026 – August 11, 2026',
    category: 'Core Leadership',
    accent: '#648BFF',
    summary:
      'Built and maintained organizational software systems, event tooling, and technical operations ahead of stepping into the IT Lead role.',
    highlights: [
      'Developed full-stack features across Laravel, MySQL, Vue.js, and TypeScript supporting campus events and member workflows.',
      'Coordinated technical reliability and operational tooling across student executive teams.',
    ],
    linkedRoute: '/worlds/sfu-msa-platform',
    linkedLabel: 'Inspect Platform Architecture',
  },
  {
    id: 'ssss-rep',
    role: 'Lower Division Representative',
    organization: 'SSSS (Software Systems Student Society)',
    dates: 'May 2026 – Present',
    category: 'Core Leadership',
    accent: '#75D8E9',
    summary:
      'Representing lower-division Software Systems students within the society, advocating for student needs and supporting community initiatives.',
    highlights: [
      'Serve as a bridge between lower-division Software Systems undergraduates and society leadership.',
      'Contribute to student engagement, academic community building, and society events.',
    ],
  },
  {
    id: 'sfu-msa-jummah',
    role: 'Jummah Coordinator',
    organization: 'SFU MSA',
    dates: 'January 9, 2026 – Present',
    category: 'Core Leadership',
    accent: '#9575E8',
    summary:
      'Coordinating weekly campus Jummah operations, logistics, and volunteer alignment for the SFU community.',
    highlights: [
      'Manage recurring weekly logistics, scheduling, and space readiness for large student congregations.',
      'Coordinate volunteers and executive communications to ensure consistent, welcoming community gatherings.',
    ],
  },
  {
    id: 'sfu-msa-dawah',
    role: 'Dawah Booth Volunteer',
    organization: 'SFU MSA',
    dates: 'October 3, 2025 – Present',
    category: 'Campus & Community Involvement',
    accent: '#B7C0D0',
    summary:
      'Supporting campus outreach booths through approachable dialogue, setup, and community engagement.',
    highlights: [
      'Engage respectfully with students and campus visitors, sharing information and welcoming conversation.',
    ],
  },
  {
    id: 'stormforge-2026',
    role: 'StormForge 2026 Participant',
    organization: 'SFU Surge',
    dates: 'January 2026 – April 2026',
    category: 'Campus & Community Involvement',
    accent: '#75D8E9',
    summary:
      'Participated in SFU Surge’s StormForge 2026 engineering program as Backend Developer on EventForge.',
    highlights: [
      'Built backend functionality, application integration, debugging, and testing for EventForge.',
    ],
    linkedRoute: '/worlds/eventforge',
    linkedLabel: 'View EventForge Study',
  },
  {
    id: 'sap-games-lounge',
    role: 'SAP SFU Games Lounge Volunteer',
    organization: 'SFU Student Engagement and Retention',
    dates: 'October 2025 – April 2026',
    category: 'Campus & Community Involvement',
    accent: '#B7C0D0',
    summary:
      'Supported student engagement and inclusive campus community programming at the SAP SFU Games Lounge.',
    highlights: [
      'Welcomed students, facilitated lounge activities, and helped maintain a friendly, well-organized campus space.',
    ],
  },
  {
    id: 'yres-vres',
    role: 'Volunteer Success Program',
    organization: 'York Region Educational Services / Vancouver Region Educational Services',
    dates: 'September 18, 2025 – September 2026',
    category: 'Campus & Community Involvement',
    accent: '#B7C0D0',
    summary:
      'Participated in the Volunteer Success Program supporting educational and community initiatives.',
    highlights: [
      'Completed workplace readiness, accessibility (AODA), equity, and inclusive-culture training alongside community volunteering.',
    ],
  },
  {
    id: 'burnaby-hospice',
    role: 'Volunteer',
    organization: 'Burnaby Hospice Society Thrift Store',
    dates: 'November 3, 2024 – January 26, 2025',
    category: 'Campus & Community Involvement',
    accent: '#B7C0D0',
    summary:
      'Supported community retail operations benefiting hospice care programs in Burnaby.',
    highlights: [
      'Assisted with store organization, customer interactions, and sorting donated merchandise.',
    ],
  },
  {
    id: 'seaforth-holiday',
    role: 'Event Volunteer',
    organization: 'Seaforth Holiday Marketplace',
    dates: 'November 29, 2024',
    category: 'Campus & Community Involvement',
    accent: '#B7C0D0',
    summary:
      'Assisted with event setup, guest flow, and community marketplace coordination.',
    highlights: [
      'Supported vendors and attendees to keep community event operations smooth.',
    ],
  },
  {
    id: 'elatc',
    role: 'Conference Volunteer',
    organization: 'English Language Arts Teachers Conference',
    dates: 'October 24–25, 2024',
    category: 'Campus & Community Involvement',
    accent: '#B7C0D0',
    summary:
      'Supported conference logistics, attendee navigation, and session assistance across a two-day educators conference.',
    highlights: [
      'Helped coordinate check-in, room transitions, and presenter support.',
    ],
  },
];

export interface AwardItem {
  title: string;
  eventOrBody: string;
  year: string;
  project?: string;
  note?: string;
  accent: string;
}

export const AWARDS: AwardItem[] = [
  {
    title: '1st Place — Most Likely to Become a Startup',
    eventOrBody: 'StormHacks 2025',
    year: '2025',
    project: 'Track2Give',
    accent: '#648BFF',
  },
  {
    title: '1st Place — United Nations Sustainable Development Goals Enactus Challenge',
    eventOrBody: 'StormHacks 2025',
    year: '2025',
    project: 'Track2Give',
    accent: '#75D8E9',
  },
  {
    title: '1st Place — Best Beginner',
    eventOrBody: 'StormHacks 2025',
    year: '2025',
    project: 'Track2Give',
    accent: '#9575E8',
  },
  {
    title: 'Computing Science Undergraduate Student Society Award',
    eventOrBody: 'Computing Science Undergraduate Student Society',
    year: 'Confirmed Finalist / Selected Recipient',
    note: 'Official final designation pending confirmation.',
    accent: '#B7C0D0',
  },
];

export interface CertificationItem {
  name: string;
  date: string;
  category: 'Cloud & Technical' | 'Safety & Inclusive Workplace';
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    date: 'July 2025',
    category: 'Cloud & Technical',
  },
  {
    name: 'Worker Health and Safety Awareness in 4 Steps',
    date: 'September 2025',
    category: 'Safety & Inclusive Workplace',
  },
  {
    name: 'Accessibility for Ontarians with Disabilities Act (AODA)',
    date: 'September 2025',
    category: 'Safety & Inclusive Workplace',
  },
  {
    name: 'Equity and Inclusion List',
    date: 'September 2025',
    category: 'Safety & Inclusive Workplace',
  },
  {
    name: 'Support an Inclusive Culture',
    date: 'September 2025',
    category: 'Safety & Inclusive Workplace',
  },
  {
    name: 'WorkSafeBC Certificate',
    date: 'October 2024',
    category: 'Safety & Inclusive Workplace',
  },
];

export const PROFESSIONAL_DEVELOPMENT: { title: string; focus: string }[] = [
  {
    title: 'Master Microsoft Azure Fundamentals: AZ-900 Exam Prep',
    focus: 'Cloud Architecture & Azure Fundamentals',
  },
  {
    title: 'AI-900 Azure AI Fundamentals Exam Preparation',
    focus: 'Cloud AI Workloads & Foundations',
  },
  {
    title: 'AI in Agile Delivery',
    focus: 'Modern Software Delivery & Agile Workflows',
  },
  {
    title: 'Git, GitLab, and GitHub Fundamentals for Software Developers',
    focus: 'Version Control & Collaborative Engineering',
  },
  {
    title: 'Certification Preparation: Financial Associate (Oracle NetSuite)',
    focus: 'Enterprise Systems & ERP Foundations',
  },
  {
    title: 'Certification Preparation: AI Foundation Associate (Oracle NetSuite)',
    focus: 'Enterprise AI Foundations',
  },
  {
    title: 'Becoming an SAP BTP Solution Architect',
    focus: 'Enterprise Platform Architecture',
  },
  {
    title: 'Exploring SAP Business Technology Platform (SAP BTP)',
    focus: 'Business Technology Platform',
  },
];

export interface ResumeSectionBlock {
  heading: string;
  items: {
    title: string;
    meta?: string;
    details: string[];
  }[];
}

export interface ResumeVersion {
  id: 'general' | 'coop';
  index: string;
  title: string;
  audience: string;
  lastUpdated: string;
  accent: string;
  presentationMode: 'native-web-only' | 'pdf-document';
  summary: string;
  highlights: string[];
  sections: ResumeSectionBlock[];
}

export const COOP_RESUME_DATA: ResumeVersion = {
  id: 'coop',
  index: '02',
  title: 'November 2026 Co-op Resume',
  audience: 'Information Systems & Software Engineering Co-op',
  lastUpdated: 'November 2026',
  accent: '#75D8E9',
  presentationMode: 'pdf-document',
  summary:
    'Targeted Co-op resume focused on Information Systems and Software Engineering roles—highlighting production platform leadership at SFU MSA, WCDAT web development, Patch the System backend and cybersecurity work, and verified technical projects.',
  highlights: [
    'Simon Fraser University — B.Sc. Computing Science, Software Systems & AZ-900',
    'Dollarama (Store Associate) & WCDAT (Web Developer)',
    'SFU Muslim Students Association (IT Lead & IT Coordinator) & Patch the System (Organizing Team & Backend Developer)',
    'SFU MSA Digital Platform, Track2Give, StormHacks 2025 Awards & Computing Science Undergraduate Student Society Award',
  ],
  sections: [
    {
      heading: 'Education',
      items: [
        {
          title: 'Simon Fraser University — B.Sc. Computing Science, Software Systems',
          meta: 'September 2025 – April 2030 (Expected)',
          details: [
            'Certification: Microsoft Certified: Azure Fundamentals (AZ-900, July 2025).',
            'Award: Computing Science Undergraduate Student Society Award (finalist / selected recipient).',
          ],
        },
      ],
    },
    {
      heading: 'Professional Experience',
      items: [
        {
          title: 'Store Associate — Dollarama',
          meta: 'October 25, 2026 – Present',
          details: [
            'Front-line customer service, point-of-sale accuracy, merchandising, and team store operations.',
          ],
        },
        {
          title: 'Web Developer — WCDAT',
          meta: 'February 3, 2026 – Present',
          details: [
            'Responsive web development, frontend implementation, and ongoing maintenance (following UI/UX Designer role, Oct 1, 2025 – Feb 1, 2026).',
          ],
        },
      ],
    },
    {
      heading: 'Leadership & IT Experience',
      items: [
        {
          title: 'IT Lead & IT Coordinator — SFU Muslim Students Association',
          meta: 'February 2, 2026 – Present',
          details: [
            'IT Lead (Aug 11, 2026 – Present) and IT Coordinator (Feb 2, 2026 – Aug 11, 2026) overseeing 11 integrated applications supporting 300+ active MSA users, 500+ members, 20+ events, and 380+ registrations.',
          ],
        },
        {
          title: 'Organizing Team & Backend Developer — Patch the System',
          meta: 'Cybersecurity Event & Challenge Development',
          details: [
            'Event organizing, backend development, custom cybersecurity challenge development (Admin Section, View Basket, SSRF), and participant mentoring.',
          ],
        },
        {
          title: 'Lower Division Representative — SSSS',
          meta: 'May 2026 – Present',
          details: [
            'Representing Software Systems lower-division students within the Software Systems Student Society.',
          ],
        },
      ],
    },
    {
      heading: 'Technical Projects',
      items: [
        {
          title: 'SFU MSA Digital Platform',
          meta: 'Laravel · PHP · MySQL · Vue.js · TypeScript · Pinia · Tailwind CSS · Sanctum',
          details: [
            'Integrated organizational platform with authentication, RBAC, event registration, ticket management, QR-code check-in, payment processing, and administrative workflows.',
          ],
        },
        {
          title: 'Track2Give — StormHacks 2025 (3× 1st Place Awards)',
          meta: 'Node.js · Express.js · MongoDB · Flutter · JavaScript · JWT · Cloudinary · Gemini AI',
          details: [
            'Food-waste tracking and donation platform aligned with UN SDGs 2, 12, and 13; awarded 1st Place Most Likely to Become a Startup, 1st Place UN SDGs Enactus Challenge, and 1st Place Best Beginner.',
          ],
        },
        {
          title: 'AETHER (Portfolio 2.0) & Nomly (AI-Powered Dining Platform)',
          meta: 'Full-Stack & Product Engineering',
          details: [
            'Featured alongside SFU MSA Digital Platform and Track2Give in the targeted November 2026 Co-op edition.',
          ],
        },
      ],
    },
    {
      heading: 'Technical Skills',
      items: [
        {
          title: 'Core Engineering Stack',
          details: [
            'Languages: JavaScript, TypeScript, Python, C++, PHP, Dart, HTML5, CSS3.',
            'Backend & Databases: Node.js, Express.js, Laravel, RESTful APIs, Authentication/RBAC/SSO, MySQL, MongoDB, PostgreSQL.',
            'Frontend & Cloud: Vue.js, React.js, Flutter, Tailwind CSS, Pinia, Microsoft Azure (AZ-900), Git, GitHub, GitLab, Vite.',
          ],
        },
      ],
    },
  ],
};

export const RESUME_VERSIONS: ResumeVersion[] = [
  {
    id: 'general',
    index: '01',
    title: 'General Resume',
    audience: 'Comprehensive Academic, Engineering, Leadership & Community Background',
    lastUpdated: 'Live website edition',
    accent: '#648BFF',
    presentationMode: 'native-web-only',
    summary:
      'Complete website-native resume covering Abdalla Elboraei’s education, professional experience, leadership, volunteering, technical projects, hackathons, awards, skills, certifications, and professional development.',
    highlights: [
      'Complete native web presentation with section jump navigation',
      'Directly synchronized with verified portfolio data',
      'Read-only web format without PDF download',
    ],
    sections: [],
  },
  COOP_RESUME_DATA,
];
