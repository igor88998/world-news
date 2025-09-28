import { useQuery } from '@tanstack/react-query';

import type { NewsArticle } from '@/shared/types';

export const useNewsDetail = (article: NewsArticle) => {
  return useQuery({
    queryKey: ['news', 'detail', article.url],
    queryFn: () => Promise.resolve(article),
    enabled: !!article.url,
  });
};
