export type SfuSubsystemId = 'sanctum' | 'events' | 'admin' | 'core';

export interface SubsystemCapability {
  title: string;
  detail: string;
}

export interface SubsystemCapabilityContent {
  id: SfuSubsystemId;
  identifier: string;
  headline: string;
  description: string;
  capabilities: [SubsystemCapability, SubsystemCapability, SubsystemCapability, SubsystemCapability];
  engineeringFocus: string[];
}

/**
 * Capability copy for Interactive System Topology nodes only.
 * Sourced from verified SFU MSA dossier content (portfolioData / architecture diagram).
 * The eleven application modules remain in MsaEcosystemVisualization below — not duplicated here.
 */
export const SFU_SUBSYSTEM_CAPABILITIES: Record<SfuSubsystemId, SubsystemCapabilityContent> = {
  events: {
    id: 'events',
    identifier: 'EVENTS MODULE',
    headline: 'From registration to check-in.',
    description:
      'A connected event workflow designed to manage the complete attendee journey.',
    capabilities: [
      {
        title: 'Event Management',
        detail:
          'Create events, manage event details, configure capacity, and control registration availability.',
      },
      {
        title: 'Registration & Payments',
        detail:
          'Manage attendee registrations, payment workflows, and registration records.',
      },
      {
        title: 'QR Ticketing',
        detail: 'Generate attendee tickets and support QR-based ticket validation.',
      },
      {
        title: 'Live Attendance',
        detail: 'Validate tickets and track attendee attendance during events.',
      },
    ],
    engineeringFocus: [
      'API Integration',
      'State Management',
      'Authentication',
      'Data Persistence',
      'Real-time Operations',
    ],
  },
  sanctum: {
    id: 'sanctum',
    identifier: 'IDENTITY MODULE',
    headline: 'One authorization boundary.',
    description:
      'Centralized Laravel Sanctum authentication and role-based access shared across member and executive applications.',
    capabilities: [
      {
        title: 'Sanctum Auth Flows',
        detail:
          'Issue and validate Sanctum token and session flows for interconnected MSA applications.',
      },
      {
        title: 'Role-Based Access',
        detail:
          'Enforce granular RBAC so member portals, check-in staff, and administrative tools share one permission model.',
      },
      {
        title: 'Cross-Application Identity',
        detail:
          'Propagate verified permissions across events, administrative, and operational client surfaces.',
      },
      {
        title: 'Trust Boundaries',
        detail:
          'Keep authorization decisions consistent as teams rotate and applications expand.',
      },
    ],
    engineeringFocus: [
      'Authentication',
      'RBAC',
      'API Security',
      'Token / Session Flows',
      'Authorization Design',
    ],
  },
  admin: {
    id: 'admin',
    identifier: 'ADMIN MODULE',
    headline: 'Executive operational control.',
    description:
      'Role-gated administrative workflows that support day-to-day MSA operations and organizational continuity.',
    capabilities: [
      {
        title: 'Executive Oversight',
        detail:
          'Provide administrative visibility across interconnected MSA applications and campus operations.',
      },
      {
        title: 'Role-Gated Tooling',
        detail:
          'Restrict operational controls to authorized executive and staff roles through shared RBAC.',
      },
      {
        title: 'Operational Continuity',
        detail:
          'Support structured administrative handoffs across rotating student leadership teams.',
      },
      {
        title: 'Organizational Coordination',
        detail:
          'Replace fragmented manual coordination with durable internal administrative workflows.',
      },
    ],
    engineeringFocus: [
      'RBAC',
      'Operational Workflows',
      'Dashboard Interfaces',
      'State Management',
      'Administrative Continuity',
    ],
  },
  core: {
    id: 'core',
    identifier: 'PLATFORM CORE',
    headline: 'Shared API and data foundation.',
    description:
      'A Laravel REST API and MySQL relational core that unifies member, order, ticket, and administrative state.',
    capabilities: [
      {
        title: 'REST API Services',
        detail:
          'Expose PHP and Laravel REST endpoints that serve member, event, and administrative clients.',
      },
      {
        title: 'Relational Data Models',
        detail:
          'Maintain MySQL schemas for member records, orders, ticket scans, and administrative state.',
      },
      {
        title: 'System Integration',
        detail:
          'Connect authentication, event operations, and executive tooling through shared API contracts.',
      },
      {
        title: 'Data Integrity',
        detail:
          'Keep registration, payment, and check-in records coherent across the multi-application platform.',
      },
    ],
    engineeringFocus: [
      'API Architecture',
      'Data Persistence',
      'Relational Modeling',
      'Backend Services',
      'System Integration',
    ],
  },
};

export function getSubsystemCapabilities(id: SfuSubsystemId): SubsystemCapabilityContent {
  return SFU_SUBSYSTEM_CAPABILITIES[id];
}
