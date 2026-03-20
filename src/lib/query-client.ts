import { QueryClient } from '@tanstack/react-query';
import { DEFAULT_STALE_TIME } from '@/config/constants';

/**
 * React Query client with sensible defaults.
 *
 * Key decisions:
 * - staleTime: 5min — prevents excessive refetches while keeping data fresh
 * - retry: 1 — one retry for network glitches, no more
 * - refetchOnWindowFocus: false — avoids unexpected refetches when tab-switching
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: DEFAULT_STALE_TIME,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
