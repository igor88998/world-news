import { useQuery } from '@tanstack/react-query';

import type { NewsQueryOptions, NewsResponse } from '../types';

export const useNewsQuery = (options: NewsQueryOptions) => {
  return useQuery<NewsResponse, Error>({
    queryKey: options.queryKey,
    queryFn: options.queryFn,
    enabled: options.enabled,
    staleTime: options.staleTime || 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: options.refetchOnWindowFocus || false,
  });
};
