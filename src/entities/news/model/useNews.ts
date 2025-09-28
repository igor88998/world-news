import { newsApi } from '@/shared/api';
import { useNewsQuery } from '@/shared/hooks';
import type { NewsSearchParams, PaginationInfo } from '@/shared/types';

export const useNews = (params?: NewsSearchParams) => {
  const query = useNewsQuery({
    queryKey: ['news', 'everything', JSON.stringify(params || {})],
    queryFn: () => newsApi.getEverything(params),
    enabled: true,
  });

  const getPaginationInfo = (): PaginationInfo | null => {
    if (!query.data?.articles) return null;

    const totalResults = Array.isArray(query.data.articles)
      ? query.data.articles.length
      : query.data.articles.totalResults || 0;

    const currentPage = params?.articlesPage || 1;
    const totalPages = Math.ceil(totalResults / 20);

    return {
      currentPage,
      totalPages,
      totalResults,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1,
    };
  };

  return {
    ...query,
    pagination: getPaginationInfo(),
  };
};
