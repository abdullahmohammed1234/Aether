export type GitHubLoadStatus = 'idle' | 'loading' | 'success' | 'stale' | 'fallback' | 'error';

export type GitHubDataSource = 'live' | 'cached' | 'partial' | 'fallback';

export type GitHubEndpointKey = 'profile' | 'repositories' | 'events';

export type GitHubErrorCode =
  | 'RATE_LIMITED'
  | 'FORBIDDEN'
  | 'TIMEOUT'
  | 'NETWORK_ERROR'
  | 'NOT_FOUND'
  | 'INVALID_RESPONSE'
  | 'UNCONFIGURED';

export interface GitHubApiError {
  code: GitHubErrorCode;
  message: string;
  httpStatus?: number;
  retryAfterSeconds?: number;
  blockedUntil?: string;
}

export interface GitHubUserProfile {
  login: string;
  name: string | null;
  bio: string | null;
  htmlUrl: string;
  avatarUrl: string;
  publicRepos: number | null;
  followers: number | null;
  following: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface GitHubRepository {
  id: number | string;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number | null;
  forksCount: number | null;
  isFork: boolean;
  isArchived: boolean;
  topics: string[];
  pushedAt: string | null;
  updatedAt: string | null;
  isFallback?: boolean;
  localRoute?: string;
}

export type GitHubSupportedEventType =
  | 'PushEvent'
  | 'PullRequestEvent'
  | 'IssuesEvent'
  | 'CreateEvent'
  | 'ReleaseEvent'
  | 'PublicEvent'
  | 'Other';

export interface GitHubPublicEvent {
  id: string;
  type: GitHubSupportedEventType;
  rawType: string;
  repoName: string;
  repoUrl: string;
  createdAt: string;
  summary: string;
}

export interface GitHubLanguageSummary {
  language: string;
  repositoryCount: number;
}

export type GitHubEndpointSource = 'live' | 'cached' | 'stale-cache' | 'fallback';

export interface GitHubEndpointStatus {
  source: GitHubEndpointSource;
  fetchedAt: string | null;
  error: GitHubApiError | null;
}

export interface GitHubActivitySnapshot {
  username: string;
  fetchedAt: string;
  expiresAt: string;
  dataSource: GitHubDataSource;
  profile: GitHubUserProfile;
  repositories: GitHubRepository[];
  recentEvents: GitHubPublicEvent[];
  languages: GitHubLanguageSummary[];
  endpoints: Record<GitHubEndpointKey, GitHubEndpointStatus>;
  rateLimitResetAt?: string | null;
}

export interface GitHubActivityState {
  status: GitHubLoadStatus;
  data: GitHubActivitySnapshot | null;
  error: GitHubApiError | null;
}

export interface GitHubIntegrationConfig {
  username: string;
  strategy: 'public-rest-client';
  cacheTtlMs: number;
  maxRepositories: number;
  maxPublicEvents: number;
}
