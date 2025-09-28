import { request } from '../lib';
import type { NewsResponse, NewsSearchParams } from '../types';

export const newsApi = {
  getTopHeadlines: (params?: NewsSearchParams) =>
    request<NewsSearchParams, NewsResponse>({
      url: '/article/getArticles',
      method: 'GET',
      params: {
        resultType: 'articles',
        articlesSortBy: 'date',
        articlesSortByAsc: false,
        articlesCount: 21,
        articlesPage: 1,
        ...params,
      },
    }),

  getEverything: (params?: NewsSearchParams) =>
    request<NewsSearchParams, NewsResponse>({
      url: '/article/getArticles',
      method: 'GET',
      params: {
        resultType: 'articles',
        articlesSortBy: 'date',
        articlesSortByAsc: false,
        articlesCount: 21,
        articlesPage: 1,
        ...params,
      },
    }),

  getSources: () =>
    request<
      never,
      {
        status: string;
        sources: Array<{ id: string; name: string; category: string }>;
      }
    >({
      url: '/source/getSources',
      method: 'GET',
    }),
};
