import React, { useEffect, useRef, useState } from 'react';

import { NewsDetailModal, NewsList } from '@/entities/news';
import { useNews } from '@/entities/news';
import { NewsFilter } from '@/features/news-filter';
import { NewsSearchForm } from '@/features/news-search';
import type { SearchFormData } from '@/features/news-search/model/useNewsSearch';
import type { NewsArticle } from '@/shared/types';
import { Button, ButtonType, Pagination } from '@/shared/ui';

export const NewsListWidget: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null
  );
  const [searchParams, setSearchParams] = useState<SearchFormData | null>(null);
  const [filterParams, setFilterParams] = useState<{
    category: string;
    country: string;
  } | null>(null);
  const [searchFormKey, setSearchFormKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const newsListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchParams) {
      setSearchFormKey((prev) => prev + 1);
    }
  }, [searchParams]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchParams, filterParams]);

  const shouldFetchNews = searchParams || filterParams;

  const { data, isLoading, error, pagination } = useNews(
    shouldFetchNews
      ? {
          ...searchParams,
          ...filterParams,
          articlesPage: currentPage,
        }
      : undefined
  );

  const articles: NewsArticle[] = (() => {
    if (!data?.articles) return [];

    if (Array.isArray(data.articles)) {
      return data.articles;
    }

    if (data.articles.results) {
      return data.articles.results;
    }

    return [];
  })();

  const handleSearch = (params: SearchFormData) => {
    setSearchParams(params);
    setFilterParams(null);
  };

  const handleFilterChange = (category: string, country: string) => {
    const searchQuery = category === 'general' ? 'news' : category;
    setSearchParams({
      keyword: searchQuery,
      language: 'uk',
      articlesSortBy: 'date',
    });
    setFilterParams({ category, country });
  };

  const handleArticleClick = (article: NewsArticle) => {
    setSelectedArticle(article);
  };

  const handleCloseDetail = () => {
    setSelectedArticle(null);
  };

  const handleShowAllNews = () => {
    setSearchParams({
      keyword: 'news',
      language: 'uk',
      articlesSortBy: 'date',
    });
    setFilterParams(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setTimeout(() => {
      if (newsListRef.current) {
        newsListRef.current.scrollIntoView({
          block: 'start',
        });
      } else {
        window.scrollTo({ top: 0 });
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-y-auto scroll-smooth">
      <div className="w-full px-4 py-8">
        <header className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 text-center mb-2">
            Світові Новини
          </h1>
          <p className="text-sm sm:text-base text-gray-600 text-center px-4">
            Останні новини з усього світу в реальному часі
          </p>
        </header>

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col xl:flex-row gap-6 lg:gap-8">
            {/* Пошук та фільтри */}
            <div className="xl:w-full xl:flex-shrink-0">
              <div className="sticky top-4 space-y-6">
                <NewsSearchForm
                  key={searchFormKey}
                  onSearch={handleSearch}
                  initialValues={searchParams || undefined}
                />
                <NewsFilter onFilterChange={handleFilterChange} />

                {/* Кнопка для показу всіх новин */}
                {!shouldFetchNews && (
                  <div className="bg-white p-4 rounded-lg shadow-md">
                    <Button
                      onClick={handleShowAllNews}
                      btnType={ButtonType.PRIMARY}
                      className="w-full"
                    >
                      Показати всі новини
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Список новин */}
            <div className="xl:w-full xl:flex-1" ref={newsListRef}>
              {/* Показуємо активні фільтри та пошук */}
              {(filterParams || searchParams) && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-blue-800">
                      {searchParams ? 'Пошук:' : 'Активні фільтри:'}
                    </span>

                    {/* Показуємо пошуковий запит */}
                    {searchParams && (
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                        "{searchParams.keyword}"
                      </span>
                    )}

                    {/* Показуємо фільтри */}
                    {filterParams && (
                      <>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                          {filterParams.category === 'general'
                            ? 'Загальні новини'
                            : filterParams.category === 'business'
                              ? 'Бізнес'
                              : filterParams.category === 'sport'
                                ? 'Спорт'
                                : filterParams.category === 'technology'
                                  ? 'Технології'
                                  : filterParams.category === 'health'
                                    ? "Здоров'я"
                                    : filterParams.category === 'politics'
                                      ? 'Політика'
                                      : filterParams.category}
                        </span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                          {filterParams.country === 'ua'
                            ? 'Україна'
                            : filterParams.country === 'us'
                              ? 'США'
                              : filterParams.country === 'gb'
                                ? 'Великобританія'
                                : filterParams.country === 'de'
                                  ? 'Німеччина'
                                  : filterParams.country === 'fr'
                                    ? 'Франція'
                                    : filterParams.country}
                        </span>
                      </>
                    )}

                    <button
                      onClick={() => {
                        setFilterParams(null);
                        setSearchParams(null);
                      }}
                      className="ml-2 text-blue-600 hover:text-blue-800 text-sm underline"
                    >
                      Очистити
                    </button>
                  </div>
                </div>
              )}

              <div>
                <NewsList
                  articles={articles}
                  onArticleClick={handleArticleClick}
                  loading={isLoading}
                  error={error?.message}
                />
              </div>

              {/* Пагінація */}
              {pagination && (
                <Pagination
                  pagination={pagination}
                  onPageChange={handlePageChange}
                  loading={isLoading}
                />
              )}
            </div>
          </div>
        </div>

        {selectedArticle && (
          <NewsDetailModal
            article={selectedArticle}
            onClose={handleCloseDetail}
          />
        )}
      </div>
    </div>
  );
};
