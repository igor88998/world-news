import React from 'react';

import type { PaginationInfo } from '@/shared/types';

import { Button, ButtonSize, ButtonType } from '../button';

interface PaginationProps {
  pagination: PaginationInfo;
  onPageChange: (page: number) => void;
  loading?: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  pagination,
  onPageChange,
  loading = false,
}) => {
  const { currentPage, totalPages, totalResults, hasNextPage, hasPrevPage } =
    pagination;

  if (totalPages <= 1) {
    return null;
  }

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const startPage = Math.max(1, currentPage - 2);
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
      <div className="text-sm text-gray-600">
        Показано {(currentPage - 1) * 20 + 1}-
        {Math.min(currentPage * 20, totalResults)} з {totalResults} новин
      </div>

      <div className="flex items-center gap-2">
        <Button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevPage || loading}
          btnType={ButtonType.OUTLINE}
          size={ButtonSize.SMALL}
        >
          Попередня
        </Button>

        <div className="flex items-center gap-1">
          {pageNumbers.map((page) => (
            <Button
              key={page}
              onClick={() => onPageChange(page)}
              disabled={loading}
              btnType={
                page === currentPage ? ButtonType.PRIMARY : ButtonType.OUTLINE
              }
              size={ButtonSize.SMALL}
              className="min-w-[40px]"
            >
              {page}
            </Button>
          ))}
        </div>

        <Button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNextPage || loading}
          btnType={ButtonType.OUTLINE}
          size={ButtonSize.SMALL}
        >
          Наступна
        </Button>
      </div>
    </div>
  );
};
