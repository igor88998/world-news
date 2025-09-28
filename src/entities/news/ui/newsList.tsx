import React from 'react';

import type { NewsArticle } from '@/shared/types';

import { NewsCard } from './newsCard';

interface NewsListProps {
  articles: NewsArticle[];
  onArticleClick: (article: NewsArticle) => void;
  loading?: boolean;
  error?: string | null;
}

export const NewsList: React.FC<NewsListProps> = ({
  articles,
  onArticleClick,
  loading,
  error,
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="bg-gray-200 rounded-lg h-64 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600 text-lg">
          Помилка завантаження новин: {error}
        </p>
      </div>
    );
  }

  if (!articles || !Array.isArray(articles) || articles.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 text-lg">Новини не знайдено</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
      {articles.map((article, index) => (
        <NewsCard
          key={`${article.url || index}-${index}`}
          article={article}
          onClick={onArticleClick}
        />
      ))}
    </div>
  );
};
