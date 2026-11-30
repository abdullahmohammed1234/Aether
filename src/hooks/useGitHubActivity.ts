import { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO_EDITORIAL_META } from '../data/editorialMeta';
import { defaultGitHubService } from '../services/githubClient';
import type { GitHubActivityState } from '../types/github';

type Listener = (state: GitHubActivityState) => void;
const listeners = new Set<Listener>();
let sharedState: GitHubActivityState | null = null;

function broadcast(next: GitHubActivityState) {
  sharedState = next;
  for (const listener of listeners) {
    listener(next);
  }
}

export function useGitHubActivity(enabled = true) {
  const config = PORTFOLIO_EDITORIAL_META.github;

  const [state, setState] = useState<GitHubActivityState>(() => {
    if (sharedState) return sharedState;
    const cached = defaultGitHubService.peekCachedSnapshot(config);
    if (cached) {
      return {
        status: cached.dataSource === 'fallback' ? 'fallback' : cached.dataSource === 'cached' ? 'success' : 'stale',
        data: cached,
        error: null,
      };
    }
    return { status: 'idle', data: null, error: null };
  });

  useEffect(() => {
    const listener: Listener = (next) => setState(next);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const load = useCallback(
    async (force = false) => {
      if (!enabled) return;

      const cached = defaultGitHubService.peekCachedSnapshot(config);
      broadcast({
        status: 'loading',
        data: sharedState?.data ?? cached,
        error: null,
      });

      const result = await defaultGitHubService.loadActivity(config, { force });
      const { snapshot, error } = result;

      let status: GitHubActivityState['status'] = 'success';
      if (snapshot.dataSource === 'fallback') status = 'fallback';
      else if (snapshot.dataSource === 'partial' || error) status = 'stale';

      broadcast({
        status,
        data: snapshot,
        error,
      });
    },
    [config, enabled]
  );

  useEffect(() => {
    void load(false);
  }, [load]);

  return {
    ...state,
    refresh: () => load(true),
    config,
  };
}
