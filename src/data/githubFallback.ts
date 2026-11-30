import { CASE_STUDIES, PROFILE } from './portfolioData';
import type { GitHubRepository, GitHubUserProfile } from '../types/github';

/**
 * Locally maintained fallback metadata derived strictly from verified AETHER
 * portfolio records (`PROFILE` and `CASE_STUDIES`).
 *
 * Does NOT fabricate live GitHub metrics (repository counts, stars, followers,
 * push timestamps, or synthetic activity events).
 */
export function buildFallbackGitHubProfile(username: string): GitHubUserProfile {
  return {
    login: username,
    name: PROFILE.name,
    bio: `${PROFILE.title} · ${PROFILE.institution}`,
    htmlUrl: `https://github.com/${username}`,
    avatarUrl: '',
    publicRepos: null,
    followers: null,
    following: null,
    createdAt: '',
    updatedAt: '',
  };
}

export function buildFallbackFeaturedRepositories(
  username: string,
  maxRepositories: number
): GitHubRepository[] {
  return CASE_STUDIES.slice(0, maxRepositories).map((study) => ({
    id: `local-${study.id}`,
    name: study.title,
    fullName: `${username} · ${study.title}`,
    description: study.intro,
    htmlUrl: `https://github.com/${username}`,
    homepage: null,
    language: study.technologies[0] ?? null,
    stargazersCount: null,
    forksCount: null,
    isFork: false,
    isArchived: false,
    topics: study.technologies.slice(0, 4),
    pushedAt: null,
    updatedAt: null,
    isFallback: true,
    localRoute: study.slug,
  }));
}
