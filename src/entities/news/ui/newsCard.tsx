import { HiOutlineNewspaper } from 'react-icons/hi2';

import React, { useState } from 'react';

import type { NewsArticle } from '@/shared/types';

interface NewsCardProps {
  article: NewsArticle;
  onClick: (article: NewsArticle) => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, onClick }) => {
  const [imageError, setImageError] = useState(false);

  const formatDate = (dateTime: string) => {
    return new Date(dateTime).toLocaleDateString('uk-UA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col"
      onClick={() => onClick(article)}
    >
      {article.image && !imageError ? (
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-48 sm:h-56 object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="w-full h-48 sm:h-56 bg-gray-100 flex items-center justify-center">
          <div className="text-center">
            <HiOutlineNewspaper className="w-8 h-8 text-gray-400 mx-auto mb-1" />
            <p className="text-gray-500 text-xs">Немає зображення</p>
          </div>
        </div>
      )}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 flex-grow">
          {article.title}
        </h3>
        {article.body && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-3">
            {article.body.substring(0, 150)}...
          </p>
        )}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 text-xs sm:text-sm text-gray-500 mt-auto">
          <span className="truncate">{article.source.title}</span>
          <span className="text-xs sm:text-sm">
            {formatDate(article.dateTime)}
          </span>
        </div>
      </div>
    </div>
  );
};
