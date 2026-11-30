import {
  buildFallbackFeaturedRepositories,
  buildFallbackGitHubProfile,
} from '../data/githubFallback';
import type {
  GitHubActivitySnapshot,
  GitHubApiError,
  GitHubDataSource,
  GitHubEndpointKey,
  GitHubEndpointStatus,
  GitHubIntegrationConfig,
  GitHubLanguageSummary,
  GitHubPublicEvent,
  GitHubRepository,
  GitHubSupportedEventType,
  GitHubUserProfile,
} from '../types/github';

const GITHUB_API = 'https://api.github.com';
const CACHE_KEY_PREFIX = 'aether.github.cache.v2:';
const COOLDOWN_KEY_PREFIX = 'aether.github.cooldown.v2:';

const DEFAULT_TIMEOUT_MS = 8000;
const STALE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const DEFAULT_RATE_LIMIT_COOLDOWN_MS = 15 * 60 * 1000;
const FORBIDDEN_COOLDOWN_MS = 5 * 60 * 1000;
const MAX_COOLDOWN_MS = 2 * 60 * 60 * 1000;

export const RESOURCE_TTL_MS: Record<GitHubEndpointKey, number> = {
  profile: 60 * 60 * 1000,
  repositories: 30 * 60 * 1000,
  events: 15 * 60 * 1000,
};

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface CachedResource<T> {
  data: T;
  etag?: string;
  fetchedAtMs: number;
  expiresAtMs: number;
}

interface PersistedCache {
  username: string;
  profile?: CachedResource<GitHubUserProfile>;
  repositories?: CachedResource<GitHubRepository[]>;
  events?: CachedResource<GitHubPublicEvent[]>;
}

interface CooldownRecord {
  blockedUntilMs: number;
  error: GitHubApiError;
}

export interface GitHubServiceDeps {
  fetchImpl?: typeof fetch;
  storage?: StorageLike | null;
  now?: () => number;
  isOnline?: () => boolean;
  timeoutMs?: number;
}

function getDefaultStorage(): StorageLike | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Private browsing or disabled storage.
  }
  return null;
}

function mapEventType(rawType: string): GitHubSupportedEventType {
  switch (rawType) {
    case 'PushEvent':
    case 'PullRequestEvent':
    case 'IssuesEvent':
    case 'CreateEvent':
    case 'ReleaseEvent':
    case 'PublicEvent':
      return rawType;
    default:
      return 'Other';
  }
}

function summarizeEvent(
  rawType: string,
  repoName: string,
  payload: Record<string, unknown>
): string {
  switch (rawType) {
    case 'PushEvent': {
      const size = typeof payload.size === 'number' ? payload.size : undefined;
      return size != null
        ? `Public push activity on ${repoName} (${size} commit${size === 1 ? '' : 's'} in event payload)`
        : `Public push activity on ${repoName}`;
    }
    case 'PullRequestEvent': {
      const action = typeof payload.action === 'string' ? payload.action : 'updated';
      return `Pull request ${action} on ${repoName}`;
    }
    case 'IssuesEvent': {
      const action = typeof payload.action === 'string' ? payload.action : 'updated';
      return `Issue ${action} on ${repoName}`;
    }
    case 'CreateEvent': {
      const refType = typeof payload.ref_type === 'string' ? payload.ref_type : 'ref';
      return `Created ${refType} on ${repoName}`;
    }
    case 'ReleaseEvent':
      return `Release activity on ${repoName}`;
    case 'PublicEvent':
      return `Repository made public: ${repoName}`;
    default:
      return `Public activity on ${repoName} (${rawType})`;
  }
}

function mapProfile(raw: Record<string, unknown>): GitHubUserProfile {
  return {
    login: String(raw.login ?? ''),
    name: typeof raw.name === 'string' ? raw.name : null,
    bio: typeof raw.bio === 'string' ? raw.bio : null,
    htmlUrl: String(raw.html_url ?? ''),
    avatarUrl: String(raw.avatar_url ?? ''),
    publicRepos: typeof raw.public_repos === 'number' ? raw.public_repos : 0,
    followers: typeof raw.followers === 'number' ? raw.followers : 0,
    following: typeof raw.following === 'number' ? raw.following : 0,
    createdAt: String(raw.created_at ?? ''),
    updatedAt: String(raw.updated_at ?? ''),
  };
}

function mapRepository(raw: Record<string, unknown>): GitHubRepository {
  return {
    id: Number(raw.id ?? 0),
    name: String(raw.name ?? ''),
    fullName: String(raw.full_name ?? ''),
    description: typeof raw.description === 'string' ? raw.description : null,
    htmlUrl: String(raw.html_url ?? ''),
    homepage: typeof raw.homepage === 'string' && raw.homepage ? raw.homepage : null,
    language: typeof raw.language === 'string' ? raw.language : null,
    stargazersCount: typeof raw.stargazers_count === 'number' ? raw.stargazers_count : 0,
    forksCount: typeof raw.forks_count === 'number' ? raw.forks_count : 0,
    isFork: Boolean(raw.fork),
    isArchived: Boolean(raw.archived),
    topics: Array.isArray(raw.topics) ? raw.topics.map(String) : [],
    pushedAt: typeof raw.pushed_at === 'string' ? raw.pushed_at : null,
    updatedAt: typeof raw.updated_at === 'string' ? raw.updated_at : null,
    isFallback: false,
  };
}

function mapEvent(raw: Record<string, unknown>): GitHubPublicEvent {
  const rawType = String(raw.type ?? 'Other');
  const repo = (raw.repo as Record<string, unknown> | undefined) ?? {};
  const repoName = String(repo.name ?? 'unknown');
  const payload = (raw.payload as Record<string, unknown> | undefined) ?? {};
  return {
    id: String(raw.id ?? `${repoName}-${rawType}-${raw.created_at}`),
    type: mapEventType(rawType),
    rawType,
    repoName,
    repoUrl: `https://github.com/${repoName}`,
    createdAt: String(raw.created_at ?? ''),
    summary: summarizeEvent(rawType, repoName, payload),
  };
}

function summarizeLanguages(repos: GitHubRepository[]): GitHubLanguageSummary[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([language, repositoryCount]) => ({ language, repositoryCount }))
    .sort((a, b) => b.repositoryCount - a.repositoryCount || a.language.localeCompare(b.language));
}

function parseRetryAfterMs(headerValue: string | null, nowMs: number): number | null {
  if (!headerValue) return null;
  const trimmed = headerValue.trim();
  const seconds = Number(trimmed);
  if (Number.isFinite(seconds) && seconds >= 0) {
    return Math.min(Math.max(seconds * 1000, 1000), MAX_COOLDOWN_MS);
  }
  const parsedDate = Date.parse(trimmed);
  if (!Number.isNaN(parsedDate)) {
    const delta = parsedDate - nowMs;
    return delta > 0 ? Math.min(delta, MAX_COOLDOWN_MS) : null;
  }
  return null;
}

function parseRateLimitResetMs(headerValue: string | null, nowMs: number): number | null {
  if (!headerValue) return null;
  const resetEpochSec = Number(headerValue.trim());
  if (!Number.isFinite(resetEpochSec) || resetEpochSec <= 0) return null;
  const delta = resetEpochSec * 1000 - nowMs;
  if (delta <= 0) return null;
  return Math.min(Math.max(delta, 1000), MAX_COOLDOWN_MS);
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const text = await response.text();
    if (!text) return '';
    try {
      const parsed = JSON.parse(text) as { message?: unknown };
      return typeof parsed.message === 'string' ? parsed.message : text;
    } catch {
      return text;
    }
  } catch {
    return '';
  }
}

export function isGitHubApiError(value: unknown): value is GitHubApiError {
  return Boolean(value && typeof value === 'object' && 'code' in value && 'message' in value);
}

export interface GitHubLoadResult {
  snapshot: GitHubActivitySnapshot;
  error: GitHubApiError | null;
}

export function createGitHubService(deps: GitHubServiceDeps = {}) {
  const fetchFn = deps.fetchImpl ?? ((...args: Parameters<typeof fetch>) => fetch(...args));
  const getStorage = () => (deps.storage !== undefined ? deps.storage : getDefaultStorage());
  const now = deps.now ?? (() => Date.now());
  const isOnline =
    deps.isOnline ??
    (() => (typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean' ? navigator.onLine : true));
  const timeoutMs = deps.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  const memoryCache = new Map<string, PersistedCache>();
  const memoryCooldown = new Map<string, CooldownRecord>();
  const inFlightSnapshots = new Map<string, Promise<GitHubLoadResult>>();

  function readCache(username: string): PersistedCache {
    const mem = memoryCache.get(username);
    if (mem) return mem;
    const storage = getStorage();
    if (storage) {
      try {
        const raw = storage.getItem(`${CACHE_KEY_PREFIX}${username}`);
        if (raw) {
          const parsed = JSON.parse(raw) as PersistedCache;
          if (parsed && parsed.username === username) {
            memoryCache.set(username, parsed);
            return parsed;
          }
        }
      } catch {
        // Ignore corrupt storage entries.
      }
    }
    return { username };
  }

  function writeCache(cache: PersistedCache): void {
    memoryCache.set(cache.username, cache);
    const storage = getStorage();
    if (storage) {
      try {
        storage.setItem(`${CACHE_KEY_PREFIX}${cache.username}`, JSON.stringify(cache));
      } catch {
        // Ignore storage quota or private-mode failures.
      }
    }
  }

  function readCooldown(username: string, currentMs: number): CooldownRecord | null {
    let record = memoryCooldown.get(username) ?? null;
    if (!record) {
      const storage = getStorage();
      if (storage) {
        try {
          const raw = storage.getItem(`${COOLDOWN_KEY_PREFIX}${username}`);
          if (raw) {
            record = JSON.parse(raw) as CooldownRecord;
            if (record) memoryCooldown.set(username, record);
          }
        } catch {
          record = null;
        }
      }
    }
    if (!record) return null;
    if (currentMs >= record.blockedUntilMs) {
      clearCooldown(username);
      return null;
    }
    const remainingSec = Math.max(1, Math.ceil((record.blockedUntilMs - currentMs) / 1000));
    return {
      ...record,
      error: {
        ...record.error,
        retryAfterSeconds: remainingSec,
        blockedUntil: new Date(record.blockedUntilMs).toISOString(),
      },
    };
  }

  function writeCooldown(username: string, blockedUntilMs: number, error: GitHubApiError): void {
    const record: CooldownRecord = { blockedUntilMs, error };
    memoryCooldown.set(username, record);
    const storage = getStorage();
    if (storage) {
      try {
        storage.setItem(`${COOLDOWN_KEY_PREFIX}${username}`, JSON.stringify(record));
      } catch {
        // Ignore storage errors.
      }
    }
  }

  function clearCooldown(username: string): void {
    memoryCooldown.delete(username);
    const storage = getStorage();
    if (storage) {
      try {
        storage.removeItem(`${COOLDOWN_KEY_PREFIX}${username}`);
      } catch {
        // Ignore storage errors.
      }
    }
  }

  function isFresh<T>(entry: CachedResource<T> | undefined, currentMs: number): entry is CachedResource<T> {
    return Boolean(entry && currentMs < entry.expiresAtMs);
  }

  function isUsableStale<T>(
    entry: CachedResource<T> | undefined,
    currentMs: number
  ): entry is CachedResource<T> {
    return Boolean(entry && currentMs - entry.fetchedAtMs <= STALE_MAX_AGE_MS);
  }

  async function fetchEndpoint<T>(
    username: string,
    key: GitHubEndpointKey,
    path: string,
    cached: CachedResource<T> | undefined,
    validateAndMap: (raw: unknown) => T
  ): Promise<{ resource: CachedResource<T>; source: 'live' | 'cached' }> {
    const currentMs = now();
    if (!isOnline()) {
      const error: GitHubApiError = {
        code: 'NETWORK_ERROR',
        message: 'Browser is offline. Showing cached or local portfolio data.',
      };
      throw error;
    }

    const controller = new AbortController();
    const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);

    try {
      const headers: Record<string, string> = {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      };
      if (cached?.etag) {
        headers['If-None-Match'] = cached.etag;
      }

      const response = await fetchFn(`${GITHUB_API}${path}`, {
        headers,
        signal: controller.signal,
      });

      const remainingHeader = response.headers.get('x-ratelimit-remaining');
      const resetHeader = response.headers.get('x-ratelimit-reset');
      const retryAfterHeader = response.headers.get('retry-after');
      const etag = response.headers.get('etag') ?? cached?.etag;
      const ttlMs = RESOURCE_TTL_MS[key];

      if (response.status === 304 && cached) {
        const refreshedMs = now();
        return {
          resource: {
            data: cached.data,
            etag,
            fetchedAtMs: refreshedMs,
            expiresAtMs: refreshedMs + ttlMs,
          },
          source: 'cached',
        };
      }

      if (response.status === 403 || response.status === 429) {
        const bodyMessage = await readErrorMessage(response);
        const isRateLimit =
          response.status === 429 ||
          remainingHeader === '0' ||
          retryAfterHeader != null ||
          /rate limit|abuse|secondary rate/i.test(bodyMessage);

        if (isRateLimit) {
          const delayMs =
            parseRetryAfterMs(retryAfterHeader, currentMs) ??
            parseRateLimitResetMs(resetHeader, currentMs) ??
            DEFAULT_RATE_LIMIT_COOLDOWN_MS;
          const blockedUntilMs = currentMs + delayMs;
          const retryAfterSeconds = Math.max(1, Math.ceil(delayMs / 1000));
          const error: GitHubApiError = {
            code: 'RATE_LIMITED',
            message: 'Public GitHub API rate limit reached; live polling paused until reset.',
            httpStatus: response.status,
            retryAfterSeconds,
            blockedUntil: new Date(blockedUntilMs).toISOString(),
          };
          writeCooldown(username, blockedUntilMs, error);
          throw error;
        }

        const blockedUntilMs = currentMs + FORBIDDEN_COOLDOWN_MS;
        const error: GitHubApiError = {
          code: 'FORBIDDEN',
          message: bodyMessage
            ? `GitHub API returned HTTP 403 (${bodyMessage}).`
            : 'GitHub API access restricted (HTTP 403).',
          httpStatus: 403,
          retryAfterSeconds: Math.ceil(FORBIDDEN_COOLDOWN_MS / 1000),
          blockedUntil: new Date(blockedUntilMs).toISOString(),
        };
        writeCooldown(username, blockedUntilMs, error);
        throw error;
      }

      if (response.status === 404) {
        const error: GitHubApiError = {
          code: 'NOT_FOUND',
          message: 'GitHub resource was not found.',
          httpStatus: 404,
        };
        throw error;
      }

      if (!response.ok) {
        const error: GitHubApiError = {
          code: 'INVALID_RESPONSE',
          message: `GitHub API returned HTTP ${response.status}.`,
          httpStatus: response.status,
        };
        throw error;
      }

      let rawJson: unknown;
      try {
        rawJson = await response.json();
      } catch {
        const error: GitHubApiError = {
          code: 'INVALID_RESPONSE',
          message: 'Malformed JSON in GitHub API response.',
          httpStatus: response.status,
        };
        throw error;
      }

      const mapped = validateAndMap(rawJson);
      const completedMs = now();

      // Proactive cooldown if this successful response exhausted remaining quota.
      if (remainingHeader === '0') {
        const delayMs =
          parseRateLimitResetMs(resetHeader, completedMs) ?? DEFAULT_RATE_LIMIT_COOLDOWN_MS;
        const blockedUntilMs = completedMs + delayMs;
        writeCooldown(username, blockedUntilMs, {
          code: 'RATE_LIMITED',
          message: 'GitHub API rate limit exhausted; deferring further checks until reset.',
          httpStatus: 200,
          retryAfterSeconds: Math.ceil(delayMs / 1000),
          blockedUntil: new Date(blockedUntilMs).toISOString(),
        });
      }

      return {
        resource: {
          data: mapped,
          etag: etag ?? undefined,
          fetchedAtMs: completedMs,
          expiresAtMs: completedMs + ttlMs,
        },
        source: 'live',
      };
    } catch (err) {
      if (isGitHubApiError(err)) throw err;
      if (err instanceof Error && err.name === 'AbortError') {
        const error: GitHubApiError = {
          code: 'TIMEOUT',
          message: 'GitHub API request timed out.',
        };
        throw error;
      }
      const error: GitHubApiError = {
        code: 'NETWORK_ERROR',
        message: 'Unable to reach GitHub. Showing cached or local portfolio data.',
      };
      throw error;
    } finally {
      globalThis.clearTimeout(timer);
    }
  }

  function buildSnapshotFromCache(
    config: GitHubIntegrationConfig,
    cache: PersistedCache,
    endpointResults: Record<
      GitHubEndpointKey,
      { source: GitHubEndpointStatus['source']; error: GitHubApiError | null }
    >,
    cooldown: CooldownRecord | null
  ): GitHubLoadResult {
    const currentMs = now();
    const profileEntry = cache.profile;
    const reposEntry = cache.repositories;
    const eventsEntry = cache.events;

    const profile =
      profileEntry && isUsableStale(profileEntry, currentMs)
        ? profileEntry.data
        : buildFallbackGitHubProfile(config.username);

    const repositories =
      reposEntry && isUsableStale(reposEntry, currentMs)
        ? reposEntry.data.slice(0, config.maxRepositories)
        : buildFallbackFeaturedRepositories(config.username, config.maxRepositories);

    const recentEvents =
      eventsEntry && isUsableStale(eventsEntry, currentMs)
        ? eventsEntry.data.slice(0, config.maxPublicEvents)
        : [];

    const endpoints: Record<GitHubEndpointKey, GitHubEndpointStatus> = {
      profile: {
        source: endpointResults.profile.source,
        fetchedAt: profileEntry ? new Date(profileEntry.fetchedAtMs).toISOString() : null,
        error: endpointResults.profile.error,
      },
      repositories: {
        source: endpointResults.repositories.source,
        fetchedAt: reposEntry ? new Date(reposEntry.fetchedAtMs).toISOString() : null,
        error: endpointResults.repositories.error,
      },
      events: {
        source: endpointResults.events.source,
        fetchedAt: eventsEntry ? new Date(eventsEntry.fetchedAtMs).toISOString() : null,
        error: endpointResults.events.error,
      },
    };

    const sources = Object.values(endpoints).map((e) => e.source);
    const allLive = sources.every((s) => s === 'live');
    const allLiveOrCached = sources.every((s) => s === 'live' || s === 'cached');
    const allFallback = sources.every((s) => s === 'fallback');
    const anyFallbackOrStale = sources.some((s) => s === 'fallback' || s === 'stale-cache');

    let dataSource: GitHubDataSource = 'partial';
    if (allLive) dataSource = 'live';
    else if (allLiveOrCached) dataSource = 'cached';
    else if (allFallback) dataSource = 'fallback';
    else if (!anyFallbackOrStale) dataSource = 'cached';

    const errors = Object.values(endpoints)
      .map((e) => e.error)
      .filter((e): e is GitHubApiError => Boolean(e));

    const primaryError = cooldown?.error ?? errors[0] ?? null;

    const latestFetchMs = Math.max(
      profileEntry?.fetchedAtMs ?? 0,
      reposEntry?.fetchedAtMs ?? 0,
      eventsEntry?.fetchedAtMs ?? 0
    );
    const earliestExpiryMs = Math.min(
      profileEntry?.expiresAtMs ?? currentMs + RESOURCE_TTL_MS.profile,
      reposEntry?.expiresAtMs ?? currentMs + RESOURCE_TTL_MS.repositories,
      eventsEntry?.expiresAtMs ?? currentMs + RESOURCE_TTL_MS.events
    );

    const snapshot: GitHubActivitySnapshot = {
      username: config.username,
      fetchedAt: latestFetchMs > 0 ? new Date(latestFetchMs).toISOString() : new Date(currentMs).toISOString(),
      expiresAt: new Date(earliestExpiryMs).toISOString(),
      dataSource,
      profile,
      repositories,
      recentEvents,
      languages: summarizeLanguages(repositories),
      endpoints,
      rateLimitResetAt: cooldown ? new Date(cooldown.blockedUntilMs).toISOString() : null,
    };

    return { snapshot, error: primaryError };
  }

  async function loadActivity(
    config: GitHubIntegrationConfig,
    options: { force?: boolean } = {}
  ): Promise<GitHubLoadResult> {
    const username = config.username.trim();
    if (!username) {
      const error: GitHubApiError = {
        code: 'UNCONFIGURED',
        message: 'GitHub username is not configured.',
      };
      return {
        snapshot: {
          username: '',
          fetchedAt: new Date(now()).toISOString(),
          expiresAt: new Date(now()).toISOString(),
          dataSource: 'fallback',
          profile: buildFallbackGitHubProfile('abdullahmohammed1234'),
          repositories: buildFallbackFeaturedRepositories(
            'abdullahmohammed1234',
            config.maxRepositories
          ),
          recentEvents: [],
          languages: [],
          endpoints: {
            profile: { source: 'fallback', fetchedAt: null, error },
            repositories: { source: 'fallback', fetchedAt: null, error },
            events: { source: 'fallback', fetchedAt: null, error },
          },
        },
        error,
      };
    }

    const requestKey = `${username}:${Boolean(options.force)}`;
    const existingFlight = inFlightSnapshots.get(requestKey);
    if (existingFlight) return existingFlight;

    const run = (async (): Promise<GitHubLoadResult> => {
      const currentMs = now();
      const cache = readCache(username);
      const cooldown = readCooldown(username, currentMs);

      const needProfile = Boolean(options.force) || !isFresh(cache.profile, currentMs);
      const needRepos = Boolean(options.force) || !isFresh(cache.repositories, currentMs);
      const needEvents = Boolean(options.force) || !isFresh(cache.events, currentMs);

      // All fresh in cache -> zero network requests.
      if (!needProfile && !needRepos && !needEvents) {
        return buildSnapshotFromCache(
          config,
          cache,
          {
            profile: { source: 'cached', error: null },
            repositories: { source: 'cached', error: null },
            events: { source: 'cached', error: null },
          },
          cooldown
        );
      }

      // Rate-limit / 403 cooldown active -> never hammer GitHub; serve stale cache or local fallback.
      if (cooldown) {
        return buildSnapshotFromCache(
          config,
          cache,
          {
            profile: {
              source: isUsableStale(cache.profile, currentMs) ? 'stale-cache' : 'fallback',
              error: cooldown.error,
            },
            repositories: {
              source: isUsableStale(cache.repositories, currentMs) ? 'stale-cache' : 'fallback',
              error: cooldown.error,
            },
            events: {
              source: isUsableStale(cache.events, currentMs) ? 'stale-cache' : 'fallback',
              error: cooldown.error,
            },
          },
          cooldown
        );
      }

      const [profileSettled, reposSettled, eventsSettled] = await Promise.allSettled([
        needProfile
          ? fetchEndpoint(
              username,
              'profile',
              `/users/${username}`,
              cache.profile,
              (raw) => {
                if (!raw || typeof raw !== 'object' || Array.isArray(raw) || !('login' in raw)) {
                  throw {
                    code: 'INVALID_RESPONSE',
                    message: 'Invalid GitHub profile payload.',
                  } satisfies GitHubApiError;
                }
                return mapProfile(raw as Record<string, unknown>);
              }
            )
          : Promise.resolve({ resource: cache.profile!, source: 'cached' as const }),

        needRepos
          ? fetchEndpoint(
              username,
              'repositories',
              `/users/${username}/repos?sort=pushed&per_page=30&type=owner`,
              cache.repositories,
              (raw) => {
                if (!Array.isArray(raw)) {
                  throw {
                    code: 'INVALID_RESPONSE',
                    message: 'Invalid GitHub repositories payload.',
                  } satisfies GitHubApiError;
                }
                return raw
                  .map((item) => mapRepository((item ?? {}) as Record<string, unknown>))
                  .filter((repo) => !repo.isFork)
                  .sort((a, b) => Date.parse(b.pushedAt ?? '') - Date.parse(a.pushedAt ?? ''));
              }
            )
          : Promise.resolve({ resource: cache.repositories!, source: 'cached' as const }),

        needEvents
          ? fetchEndpoint(
              username,
              'events',
              `/users/${username}/events/public?per_page=${Math.max(config.maxPublicEvents, 8)}`,
              cache.events,
              (raw) => {
                if (!Array.isArray(raw)) {
                  throw {
                    code: 'INVALID_RESPONSE',
                    message: 'Invalid GitHub public events payload.',
                  } satisfies GitHubApiError;
                }
                return raw.map((item) => mapEvent((item ?? {}) as Record<string, unknown>));
              }
            )
          : Promise.resolve({ resource: cache.events!, source: 'cached' as const }),
      ]);

      const nextCache: PersistedCache = { ...cache, username };
      const endpointResults: Record<
        GitHubEndpointKey,
        { source: GitHubEndpointStatus['source']; error: GitHubApiError | null }
      > = {
        profile: { source: 'fallback', error: null },
        repositories: { source: 'fallback', error: null },
        events: { source: 'fallback', error: null },
      };

      const applyOutcome = <T>(
        key: GitHubEndpointKey,
        settled: PromiseSettledResult<{ resource: CachedResource<T>; source: 'live' | 'cached' }>,
        existing: CachedResource<T> | undefined,
        assign: (val: CachedResource<T>) => void
      ) => {
        if (settled.status === 'fulfilled') {
          assign(settled.value.resource);
          endpointResults[key] = { source: settled.value.source, error: null };
        } else {
          const reason = settled.reason;
          const error: GitHubApiError = isGitHubApiError(reason)
            ? reason
            : { code: 'NETWORK_ERROR', message: 'Unable to load GitHub resource.' };
          const usableStale = isUsableStale(existing, now());
          endpointResults[key] = {
            source: usableStale ? 'stale-cache' : 'fallback',
            error,
          };
        }
      };

      applyOutcome('profile', profileSettled, cache.profile, (val) => {
        nextCache.profile = val;
      });
      applyOutcome('repositories', reposSettled, cache.repositories, (val) => {
        nextCache.repositories = val;
      });
      applyOutcome('events', eventsSettled, cache.events, (val) => {
        nextCache.events = val;
      });

      writeCache(nextCache);
      const updatedCooldown = readCooldown(username, now());
      return buildSnapshotFromCache(config, nextCache, endpointResults, updatedCooldown);
    })().finally(() => {
      inFlightSnapshots.delete(requestKey);
    });

    inFlightSnapshots.set(requestKey, run);
    return run;
  }

  function peekCachedSnapshot(config: GitHubIntegrationConfig): GitHubActivitySnapshot | null {
    const username = config.username.trim();
    if (!username) return null;
    const currentMs = now();
    const cache = readCache(username);
    if (!cache.profile && !cache.repositories && !cache.events) return null;
    const cooldown = readCooldown(username, currentMs);
    return buildSnapshotFromCache(
      config,
      cache,
      {
        profile: {
          source: isFresh(cache.profile, currentMs)
            ? 'cached'
            : isUsableStale(cache.profile, currentMs)
              ? 'stale-cache'
              : 'fallback',
          error: cooldown?.error ?? null,
        },
        repositories: {
          source: isFresh(cache.repositories, currentMs)
            ? 'cached'
            : isUsableStale(cache.repositories, currentMs)
              ? 'stale-cache'
              : 'fallback',
          error: cooldown?.error ?? null,
        },
        events: {
          source: isFresh(cache.events, currentMs)
            ? 'cached'
            : isUsableStale(cache.events, currentMs)
              ? 'stale-cache'
              : 'fallback',
          error: cooldown?.error ?? null,
        },
      },
      cooldown
    ).snapshot;
  }

  function resetMemoryForTests(): void {
    memoryCache.clear();
    memoryCooldown.clear();
    inFlightSnapshots.clear();
  }

  return {
    loadActivity,
    peekCachedSnapshot,
    resetMemoryForTests,
  };
}

export const defaultGitHubService = createGitHubService();
