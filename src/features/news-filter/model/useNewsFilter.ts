import { useState } from 'react';

import type { NewsCategory } from '@/shared/types';

const NEWS_CATEGORIES: NewsCategory[] = [
  { id: 'general', name: 'Загальні', value: 'general' },
  { id: 'business', name: 'Бізнес', value: 'business' },
  { id: 'entertainment', name: 'Розваги', value: 'entertainment' },
  { id: 'health', name: "Здоров'я", value: 'health' },
  { id: 'science', name: 'Наука', value: 'science' },
  { id: 'sports', name: 'Спорт', value: 'sports' },
  { id: 'technology', name: 'Технології', value: 'technology' },
];

export const useNewsFilter = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('general');
  const [selectedCountry, setSelectedCountry] = useState<string>('ua');

  const categories = NEWS_CATEGORIES;

  const countries = [
    { code: 'ua', name: 'Україна' },
    { code: 'us', name: 'США' },
    { code: 'gb', name: 'Великобританія' },
    { code: 'de', name: 'Німеччина' },
    { code: 'fr', name: 'Франція' },
    { code: 'it', name: 'Італія' },
    { code: 'es', name: 'Іспанія' },
  ];

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  const handleCountryChange = (country: string) => {
    setSelectedCountry(country);
  };

  const resetFilters = () => {
    setSelectedCategory('general');
    setSelectedCountry('ua');
  };

  return {
    categories,
    countries,
    selectedCategory,
    selectedCountry,
    handleCategoryChange,
    handleCountryChange,
    resetFilters,
  };
};
