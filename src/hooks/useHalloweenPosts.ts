import { useNostr } from '@nostrify/react';
import { useInfiniteQuery } from '@tanstack/react-query';

export function useHalloweenPosts() {
  const { nostr } = useNostr();

  return useInfiniteQuery({
    queryKey: ['halloween-posts'],
    queryFn: async ({ pageParam, signal }) => {
      const filter = { 
        kinds: [1], 
        '#t': ['halloween', 'spooky', 'halloween2025', 'pumpkin', 'ghost', 'witch', 'creepy'],
        limit: 20 
      };
      if (pageParam) filter.until = pageParam;

      const events = await nostr.query([filter], {
        signal: AbortSignal.any([signal, AbortSignal.timeout(1500)])
      });

      return events;
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.length === 0) return undefined;
      return lastPage[lastPage.length - 1].created_at - 1;
    },
    initialPageParam: undefined,
  });
}