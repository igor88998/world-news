import { HiOutlineNewspaper } from 'react-icons/hi2';

import React, { useState } from 'react';

import type { NewsArticle } from '@/shared/types';

interface NewsDetailModalProps {
  article: NewsArticle;
  onClose: () => void;
}

export const NewsDetailModal: React.FC<NewsDetailModalProps> = ({
  article,
  onClose,
}) => {
  const [imageError, setImageError] = useState(false);
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-2 sm:p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto mx-2">
        <div className="p-4 sm:p-6">
          <div className="flex justify-between items-start mb-4 gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 flex-1">
              {article.title}
            </h1>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl font-bold flex-shrink-0 cursor-pointer"
            >
              ×
            </button>
          </div>

          {article.image && !imageError ? (
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-auto object-cover rounded-lg mb-4"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-64 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
              <div className="text-center">
                <HiOutlineNewspaper className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">Немає зображення</p>
              </div>
            </div>
          )}

          <div className="mb-4">
            <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
              <span>Джерело: {article.source.title}</span>
              <span>
                {new Date(article.dateTime).toLocaleDateString('uk-UA', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
            {article.authors && article.authors.length > 0 && (
              <p className="text-sm text-gray-600">
                Автор: {article.authors.map((author) => author.name).join(', ')}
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

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors text-center sm:text-left"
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
