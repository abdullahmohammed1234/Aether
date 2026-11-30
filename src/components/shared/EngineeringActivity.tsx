import { ExternalLink, GitBranch, RefreshCw } from 'lucide-react';
import { useGitHubActivity } from '../../hooks/useGitHubActivity';
import type { GitHubDataSource } from '../../types/github';

interface EngineeringActivityProps {
  compact?: boolean;
}

function formatDate(iso: string | null): string {
  if (!iso) return 'n/a';
  const value = Date.parse(iso);
  if (Number.isNaN(value)) return iso;
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(value);
}

function formatResetTime(iso?: string | null): string | null {
  if (!iso) return null;
  const value = Date.parse(iso);
  if (Number.isNaN(value)) return null;
  return new Intl.DateTimeFormat('en-CA', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(value);
}

function sourceBadgeMeta(source: GitHubDataSource): { label: string; color: string } {
  switch (source) {
    case 'live':
      return { label: 'Live GitHub Signal', color: '#3DDC97' };
    case 'cached':
      return { label: 'Cached GitHub Snapshot', color: '#75D8E9' };
    case 'partial':
      return { label: 'Partial · Stale / Fallback Active', color: '#648BFF' };
    case 'fallback':
    default:
      return { label: 'Local Portfolio Fallback', color: '#9575E8' };
  }
}

export function EngineeringActivity({ compact = false }: EngineeringActivityProps) {
  const { status, data, error, refresh, config } = useGitHubActivity(true);
  const isLoading = status === 'loading' && !data;
  const badge = data ? sourceBadgeMeta(data.dataSource) : null;
  const resetAt = formatResetTime(data?.rateLimitResetAt);
  const isFallbackRepos = data?.repositories.some((r) => r.isFallback) ?? false;

  return (
    <section
      className={`border border-[#1B2230] bg-[#11151D] ${compact ? 'p-5' : 'p-6 sm:p-7'}`}
      aria-labelledby="engineering-activity-heading"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1B2230] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="font-jetbrains text-xs text-[#9575E8]">Public Engineering Signal</p>
            {badge && (
              <span
                className="inline-flex items-center gap-1.5 border border-[#1B2230] bg-[#080A0F] px-2 py-0.5 font-jetbrains text-[10px]"
                style={{ color: badge.color }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45"
                  style={{ backgroundColor: badge.color }}
                />
                {badge.label}
              </span>
            )}
          </div>
          <h2
            id="engineering-activity-heading"
            className={`mt-2 font-bodoni text-[#F0F2F5] ${compact ? 'text-2xl' : 'text-3xl'}`}
          >
            GitHub Activity
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#B7C0D0]">
            Public repositories and recent public events for{' '}
            <a
              href={`https://github.com/${config.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#75D8E9] underline decoration-[#75D8E9]/70 underline-offset-4 hover:decoration-[#75D8E9]"
            >
              @{config.username}
            </a>
            . Live data reflects unauthenticated GitHub REST payloads when available; local
            fallback displays verified AETHER case-study systems without synthetic metrics.
          </p>
        </div>
        <button
          type="button"
          onClick={() => refresh()}
          className="inline-flex items-center gap-2 border border-[#1B2230] bg-[#080A0F] px-3 py-2 font-jetbrains text-[11px] text-[#F0F2F5] transition-colors hover:border-[#648BFF]"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${status === 'loading' ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          Refresh
        </button>
      </div>

      {error && (
        <p
          className="mt-4 border border-[#1B2230] border-l-2 border-l-[#648BFF] bg-[#0C1018] px-4 py-3 font-jetbrains text-xs text-[#B7C0D0]"
          role="status"
        >
          {data?.dataSource === 'fallback'
            ? 'Live GitHub unavailable — showing verified local portfolio systems. '
            : 'Showing cached GitHub data while live refresh is deferred. '}
          {error.message}
          {resetAt ? ` Next check after ${resetAt}.` : ''}
        </p>
      )}

      {isLoading && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-hidden="true">
          {Array.from({ length: compact ? 2 : 4 }).map((_, idx) => (
            <div key={idx} className="h-24 animate-pulse border border-[#1B2230] bg-[#0C1018]" />
          ))}
        </div>
      )}

      {data && (
        <div className={`mt-5 grid gap-6 ${compact ? '' : 'lg:grid-cols-12'}`}>
          <div className={compact ? '' : 'lg:col-span-5'}>
            <div className="flex flex-wrap gap-4 font-jetbrains text-[11px] text-[#B7C0D0]">
              {data.profile.publicRepos !== null ? (
                <span>
                  Public repos:{' '}
                  <span className="text-[#F0F2F5]">{data.profile.publicRepos}</span>
                </span>
              ) : (
                <span>
                  Profile:{' '}
                  <span className="text-[#F0F2F5]">@{data.profile.login} (local fallback)</span>
                </span>
              )}
              <span>
                {data.dataSource === 'fallback' ? 'Mode:' : 'Fetched:'}{' '}
                <span className="text-[#F0F2F5]">
                  {data.dataSource === 'fallback' ? 'Local Fallback' : formatDate(data.fetchedAt)}
                </span>
              </span>
              {data.dataSource === 'partial' && (
                <span className="text-[#75D8E9]">Partial / stale</span>
              )}
            </div>

            {data.languages.length > 0 && (
              <div className="mt-4">
                <p className="font-jetbrains text-[11px] text-[#75D8E9]">
                  {isFallbackRepos
                    ? 'Primary stacks across featured systems'
                    : 'Languages across listed public repositories'}
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {data.languages.map((lang) => (
                    <li
                      key={lang.language}
                      className="border border-[#1B2230] bg-[#080A0F] px-2.5 py-1 font-jetbrains text-[11px] text-[#DCE4F2]"
                    >
                      {lang.language}
                      {!isFallbackRepos && (
                        <span className="text-[#B7C0D0]/75"> · {lang.repositoryCount}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-5 space-y-3">
              <p className="font-jetbrains text-[11px] text-[#648BFF]">
                {isFallbackRepos
                  ? 'Verified Featured Systems (Local Fallback)'
                  : 'Recently pushed public repositories'}
              </p>
              {data.repositories.length === 0 ? (
                <p className="text-xs text-[#B7C0D0]">No public non-fork repositories returned.</p>
              ) : (
                data.repositories.slice(0, compact ? 3 : 6).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block border border-[#1B2230] bg-[#0C1018] px-4 py-3 transition-colors hover:border-[#648BFF]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-manrope text-sm text-[#F0F2F5]">{repo.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#B7C0D0]">
                          {repo.description ?? 'No description provided on GitHub.'}
                        </p>
                        <p className="mt-2 font-jetbrains text-[10px] text-[#B7C0D0]/75">
                          {repo.isFallback
                            ? `${repo.topics.slice(0, 3).join(' · ')} · Verified AETHER record`
                            : `${repo.language ?? 'Language n/a'} · pushed ${formatDate(repo.pushedAt)}${
                                repo.stargazersCount && repo.stargazersCount > 0
                                  ? ` · ★ ${repo.stargazersCount}`
                                  : ''
                              }`}
                        </p>
                      </div>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#75D8E9]" aria-hidden="true" />
                    </div>
                  </a>
                ))
              )}
            </div>
          </div>

          {!compact && (
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 font-jetbrains text-[11px] text-[#75D8E9]">
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                Recent public events
              </p>
              <ul className="mt-3 divide-y divide-[#1B2230] border border-[#1B2230] bg-[#0C1018]">
                {data.recentEvents.length === 0 ? (
                  <li className="px-4 py-5 text-xs leading-relaxed text-[#B7C0D0]">
                    {data.endpoints.events.source === 'fallback'
                      ? 'Live public GitHub event stream is currently unavailable. Featured engineering work and case studies remain accessible across Worlds and Command Center.'
                      : 'No recent public events returned.'}
                  </li>
                ) : (
                  data.recentEvents.map((event) => (
                    <li key={event.id} className="px-4 py-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm text-[#F0F2F5]">{event.summary}</p>
                        <span className="font-jetbrains text-[10px] text-[#B7C0D0]">
                          {formatDate(event.createdAt)}
                        </span>
                      </div>
                      <a
                        href={event.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex font-jetbrains text-[11px] text-[#75D8E9] underline-offset-4 hover:underline"
                      >
                        {event.repoName}
                      </a>
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
