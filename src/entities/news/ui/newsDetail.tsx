import React from 'react';

import type { NewsArticle } from '@/shared/types';

interface NewsDetailProps {
  article: NewsArticle;
  onClose: () => void;
}

export const NewsDetail: React.FC<NewsDetailProps> = ({ article, onClose }) => {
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl font-bold text-gray-900 flex-1 mr-4">
              {article.title}
            </h1>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
            >
              ×
            </button>
          </div>

          {article.image && (
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-64 object-cover rounded-lg mb-4"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          )}

          <div className="mb-4">
            <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
              <span>Джерело: {article.source.title}</span>
              <span>{formatDate(article.dateTime)}</span>
            </div>
            {article.authors && article.authors.length > 0 && (
              <p className="text-sm text-gray-600">
                Автор: {article.authors.join(', ')}
              </p>
            )}
          </div>

          {article.body && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">Зміст</h3>
              <p className="text-gray-700">{article.body}</p>
            </div>
          )}

          {article.concepts && article.concepts.length > 0 && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">Ключові концепції</h3>
              <div className="flex flex-wrap gap-2">
                {article.concepts.slice(0, 5).map((concept, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded"
                  >
                    {concept.label.eng ||
                      concept.label[Object.keys(concept.label)[0]]}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            >
              Читати оригінал
            </a>
            <button
              onClick={onClose}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition-colors"
            >
              Закрити
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
