/**
 * Comprehensive verification of the centralized GitHub data layer across all 11 required scenarios.
 * Usage: node verification/test-github-resilience.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, 'reports', 'github-resilience-report.json');

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    dump: () => Object.fromEntries(map.entries()),
  };
}

function jsonResponse(body, status = 200, headers = {}) {
  return new Response(body === null ? null : JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      ...headers,
    },
  });
}

const SAMPLE_PROFILE = {
  login: 'abdullahmohammed1234',
  name: 'Abdalla Elboraei',
  bio: 'Software Systems @ SFU',
  html_url: 'https://github.com/abdullahmohammed1234',
  avatar_url: '',
  public_repos: 18,
  followers: 10,
  following: 8,
  created_at: '2021-01-01T00:00:00Z',
  updated_at: '2026-11-29T00:00:00Z',
};

const SAMPLE_REPOS = [
  {
    id: 1,
    name: 'aether',
    full_name: 'abdullahmohammed1234/aether',
    description: 'Portfolio platform',
    html_url: 'https://github.com/abdullahmohammed1234/aether',
    homepage: null,
    language: 'TypeScript',
    stargazers_count: 2,
    forks_count: 0,
    fork: false,
    archived: false,
    topics: ['react', 'typescript'],
    pushed_at: '2026-11-29T12:00:00Z',
    updated_at: '2026-11-29T12:00:00Z',
  },
];

const SAMPLE_EVENTS = [
  {
    id: 'evt-1',
    type: 'PushEvent',
    repo: { name: 'abdullahmohammed1234/aether' },
    payload: { size: 2 },
    created_at: '2026-11-29T12:00:00Z',
  },
];

const CONFIG = {
  username: 'abdullahmohammed1234',
  strategy: 'public-rest-client',
  cacheTtlMs: 15 * 60 * 1000,
  maxRepositories: 6,
  maxPublicEvents: 8,
};

async function main() {
  const vite = await createServer({
    root: path.resolve(__dirname, '..'),
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  const results = [];
  const record = (name, details) => {
    results.push({ scenario: name, passed: true, ...details });
    console.log(`PASS: ${name}`);
  };

  try {
    const { createGitHubService, RESOURCE_TTL_MS } = await vite.ssrLoadModule(
      '/src/services/githubClient.ts'
    );

    // 1. Successful 200 responses
    {
      const storage = createMemoryStorage();
      let calls = 0;
      const service = createGitHubService({
        storage,
        now: () => 1_700_000_000_000,
        fetchImpl: async (url) => {
          calls++;
          if (String(url).endsWith('/users/abdullahmohammed1234')) {
            return jsonResponse(SAMPLE_PROFILE, 200, { etag: 'W/"p1"', 'x-ratelimit-remaining': '59' });
          }
          if (String(url).includes('/repos')) {
            return jsonResponse(SAMPLE_REPOS, 200, { etag: 'W/"r1"', 'x-ratelimit-remaining': '58' });
          }
          return jsonResponse(SAMPLE_EVENTS, 200, { etag: 'W/"e1"', 'x-ratelimit-remaining': '57' });
        },
      });
      const res = await service.loadActivity(CONFIG);
      assert.equal(calls, 3);
      assert.equal(res.snapshot.dataSource, 'live');
      assert.equal(res.snapshot.profile.publicRepos, 18);
      assert.equal(res.snapshot.repositories[0].name, 'aether');
      assert.equal(res.snapshot.recentEvents.length, 1);
      assert.equal(res.error, null);
      record('1. Successful GitHub responses (200)', { calls, dataSource: res.snapshot.dataSource });
    }

    // 2. HTTP 403 rate-limit + persisted cooldown prevents repeat calls
    {
      const storage = createMemoryStorage();
      let currentNow = 1_700_000_000_000;
      let calls = 0;
      const service = createGitHubService({
        storage,
        now: () => currentNow,
        fetchImpl: async () => {
          calls++;
          return jsonResponse(
            { message: 'API rate limit exceeded for IP' },
            403,
            {
              'x-ratelimit-remaining': '0',
              'x-ratelimit-reset': String(Math.floor((currentNow + 600_000) / 1000)),
            }
          );
        },
      });
      const first = await service.loadActivity(CONFIG);
      assert.equal(calls, 3);
      assert.equal(first.error?.code, 'RATE_LIMITED');
      assert.equal(first.snapshot.dataSource, 'fallback');
      assert.equal(first.snapshot.profile.publicRepos, null); // No fabricated metrics
      assert.ok(first.snapshot.repositories.every((r) => r.isFallback));

      // Second & forced refresh during cooldown must NOT hit fetch!
      currentNow += 10_000;
      const second = await service.loadActivity(CONFIG, { force: true });
      assert.equal(calls, 3, 'Must not repeat fetch during active rate-limit cooldown');
      assert.equal(second.error?.code, 'RATE_LIMITED');

      // New service instance sharing storage (simulates page reload / new tab) must also respect cooldown!
      const serviceAfterReload = createGitHubService({
        storage,
        now: () => currentNow + 5_000,
        fetchImpl: async () => {
          calls++;
          return jsonResponse({}, 200);
        },
      });
      await serviceAfterReload.loadActivity(CONFIG);
      assert.equal(calls, 3, 'Persisted cooldown must survive reload');
      record('2. HTTP 403 rate-limit & cooldown persistence', { callsBeforeAndAfterReload: calls });
    }

    // 3. HTTP 403 non-rate-limit (FORBIDDEN)
    {
      const storage = createMemoryStorage();
      const service = createGitHubService({
        storage,
        now: () => 1_700_000_000_000,
        fetchImpl: async () => jsonResponse({ message: 'Resource forbidden by policy' }, 403, { 'x-ratelimit-remaining': '50' }),
      });
      const res = await service.loadActivity(CONFIG);
      assert.equal(res.error?.code, 'FORBIDDEN');
      assert.equal(res.snapshot.dataSource, 'fallback');
      record('3. HTTP 403 non-rate-limit classified as FORBIDDEN', { errorCode: res.error?.code });
    }

    // 4. HTTP 404
    {
      const storage = createMemoryStorage();
      const service = createGitHubService({
        storage,
        now: () => 1_700_000_000_000,
        fetchImpl: async () => jsonResponse({ message: 'Not Found' }, 404),
      });
      const res = await service.loadActivity(CONFIG);
      assert.equal(res.error?.code, 'NOT_FOUND');
      assert.equal(res.snapshot.dataSource, 'fallback');
      record('4. HTTP 404 handled cleanly', { errorCode: res.error?.code });
    }

    // 5. Network timeout
    {
      const storage = createMemoryStorage();
      const service = createGitHubService({
        storage,
        timeoutMs: 25,
        fetchImpl: (_url, init) =>
          new Promise((_resolve, reject) => {
            init?.signal?.addEventListener('abort', () => {
              const err = new Error('The operation was aborted');
              err.name = 'AbortError';
              reject(err);
            });
          }),
      });
      const res = await service.loadActivity(CONFIG);
      assert.equal(res.error?.code, 'TIMEOUT');
      assert.equal(res.snapshot.dataSource, 'fallback');
      record('5. Network timeout classified as TIMEOUT', { errorCode: res.error?.code });
    }

    // 6. Offline mode
    {
      const storage = createMemoryStorage();
      let calls = 0;
      const service = createGitHubService({
        storage,
        isOnline: () => false,
        fetchImpl: async () => {
          calls++;
          return jsonResponse({}, 200);
        },
      });
      const res = await service.loadActivity(CONFIG);
      assert.equal(calls, 0);
      assert.equal(res.error?.code, 'NETWORK_ERROR');
      assert.equal(res.snapshot.dataSource, 'fallback');
      record('6. Offline mode avoids fetch & serves fallback', { calls, errorCode: res.error?.code });
    }

    // 7. Partial endpoint failure (events fail 403/404, profile + repos succeed)
    {
      const storage = createMemoryStorage();
      const service = createGitHubService({
        storage,
        fetchImpl: async (url) => {
          if (String(url).endsWith('/users/abdullahmohammed1234')) {
            return jsonResponse(SAMPLE_PROFILE, 200);
          }
          if (String(url).includes('/repos')) {
            return jsonResponse(SAMPLE_REPOS, 200);
          }
          return jsonResponse({ message: 'Events unavailable' }, 404);
        },
      });
      const res = await service.loadActivity(CONFIG);
      assert.equal(res.snapshot.dataSource, 'partial');
      assert.equal(res.snapshot.profile.publicRepos, 18);
      assert.equal(res.snapshot.repositories[0].name, 'aether');
      assert.equal(res.snapshot.endpoints.profile.source, 'live');
      assert.equal(res.snapshot.endpoints.repositories.source, 'live');
      assert.equal(res.snapshot.endpoints.events.source, 'fallback');
      record('7. Partial endpoint failure preserves healthy endpoints', { dataSource: res.snapshot.dataSource });
    }

    // 8. Repeated route navigation within TTL -> 0 new fetch calls
    {
      const storage = createMemoryStorage();
      let currentNow = 1_700_000_000_000;
      let calls = 0;
      const service = createGitHubService({
        storage,
        now: () => currentNow,
        fetchImpl: async (url) => {
          calls++;
          if (String(url).endsWith('/users/abdullahmohammed1234')) return jsonResponse(SAMPLE_PROFILE, 200);
          if (String(url).includes('/repos')) return jsonResponse(SAMPLE_REPOS, 200);
          return jsonResponse(SAMPLE_EVENTS, 200);
        },
      });
      await service.loadActivity(CONFIG);
      assert.equal(calls, 3);
      currentNow += 5 * 60 * 1000; // 5 min later (< 15m min TTL)
      const nav2 = await service.loadActivity(CONFIG);
      const nav3 = await service.loadActivity(CONFIG);
      assert.equal(calls, 3);
      assert.equal(nav2.snapshot.dataSource, 'cached');
      assert.equal(nav3.snapshot.dataSource, 'cached');
      record('8. Repeated navigation uses cache (0 extra requests)', { totalCallsAcross3Loads: calls });
    }

    // 9. Concurrent component mounting -> single-flight deduplication
    {
      const storage = createMemoryStorage();
      let calls = 0;
      const service = createGitHubService({
        storage,
        fetchImpl: async (url) => {
          calls++;
          await new Promise((r) => setTimeout(r, 20));
          if (String(url).endsWith('/users/abdullahmohammed1234')) return jsonResponse(SAMPLE_PROFILE, 200);
          if (String(url).includes('/repos')) return jsonResponse(SAMPLE_REPOS, 200);
          return jsonResponse(SAMPLE_EVENTS, 200);
        },
      });
      const all = await Promise.all([
        service.loadActivity(CONFIG),
        service.loadActivity(CONFIG),
        service.loadActivity(CONFIG),
        service.loadActivity(CONFIG),
        service.loadActivity(CONFIG),
      ]);
      assert.equal(calls, 3, '5 concurrent mounts must deduplicate to 3 endpoint requests');
      assert.ok(all.every((r) => r.snapshot.repositories[0].name === 'aether'));
      record('9. Concurrent component mounting deduplicates requests', { concurrentMounts: 5, httpCalls: calls });
    }

    // 10. Cache expiration + ETag 304 Not Modified revalidation
    {
      const storage = createMemoryStorage();
      let currentNow = 1_700_000_000_000;
      const seenIfNoneMatch = [];
      let phase = 'seed';
      const service = createGitHubService({
        storage,
        now: () => currentNow,
        fetchImpl: async (url, init) => {
          if (phase === 'seed') {
            if (String(url).endsWith('/users/abdullahmohammed1234')) return jsonResponse(SAMPLE_PROFILE, 200, { etag: 'W/"p1"' });
            if (String(url).includes('/repos')) return jsonResponse(SAMPLE_REPOS, 200, { etag: 'W/"r1"' });
            return jsonResponse(SAMPLE_EVENTS, 200, { etag: 'W/"e1"' });
          }
          seenIfNoneMatch.push(init?.headers?.['If-None-Match'] ?? null);
          return new Response(null, { status: 304, headers: { etag: 'W/"e1"' } });
        },
      });
      await service.loadActivity(CONFIG);
      phase = 'revalidate';
      currentNow += RESOURCE_TTL_MS.events + 1000; // Events expired (15m), profile & repos still fresh!
      const reval = await service.loadActivity(CONFIG);
      assert.deepEqual(seenIfNoneMatch, ['W/"e1"']);
      assert.equal(reval.snapshot.dataSource, 'cached');
      assert.equal(reval.snapshot.recentEvents.length, 1);
      record('10. Tiered cache expiration & 304 ETag revalidation', { revalidatedHeaders: seenIfNoneMatch });
    }

    // 11. Stale cached data preserved when expired + rate-limited
    {
      const storage = createMemoryStorage();
      let currentNow = 1_700_000_000_000;
      let failMode = false;
      const service = createGitHubService({
        storage,
        now: () => currentNow,
        fetchImpl: async (url) => {
          if (failMode) {
            return jsonResponse({ message: 'API rate limit exceeded' }, 403, { 'x-ratelimit-remaining': '0' });
          }
          if (String(url).endsWith('/users/abdullahmohammed1234')) return jsonResponse(SAMPLE_PROFILE, 200);
          if (String(url).includes('/repos')) return jsonResponse(SAMPLE_REPOS, 200);
          return jsonResponse(SAMPLE_EVENTS, 200);
        },
      });
      await service.loadActivity(CONFIG);
      failMode = true;
      currentNow += RESOURCE_TTL_MS.profile + 1000; // All 3 expired, still within 7d stale window
      const stale = await service.loadActivity(CONFIG);
      assert.equal(stale.error?.code, 'RATE_LIMITED');
      assert.equal(stale.snapshot.profile.publicRepos, 18);
      assert.equal(stale.snapshot.repositories[0].name, 'aether');
      assert.equal(stale.snapshot.recentEvents.length, 1);
      assert.equal(stale.snapshot.endpoints.profile.source, 'stale-cache');
      record('11. Stale cache preserved when live fetch is rate-limited', {
        profileSource: stale.snapshot.endpoints.profile.source,
      });
    }

    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, JSON.stringify({ testedAt: new Date().toISOString(), totalScenarios: results.length, results }, null, 2));
    console.log(`All ${results.length} GitHub resilience scenarios passed -> ${OUT}`);
  } finally {
    await vite.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
