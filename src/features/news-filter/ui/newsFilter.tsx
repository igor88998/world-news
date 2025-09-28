import React from 'react';

import { Button, ButtonSize, ButtonType, Select } from '@/shared/ui';

import { useNewsFilter } from '../model/useNewsFilter';

interface NewsFilterProps {
  onFilterChange: (category: string, country: string) => void;
}

export const NewsFilter: React.FC<NewsFilterProps> = ({ onFilterChange }) => {
  const {
    categories,
    countries,
    selectedCategory,
    selectedCountry,
    handleCategoryChange,
    handleCountryChange,
    resetFilters,
  } = useNewsFilter();

  const handleCategorySelect = (category: string) => {
    handleCategoryChange(category);
    onFilterChange(category, selectedCountry);
  };

  const handleCountrySelect = (country: string) => {
    handleCountryChange(country);
    onFilterChange(selectedCategory, country);
  };

  const handleReset = () => {
    resetFilters();
    onFilterChange('general', 'ua');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Фільтри новин
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Категорія
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category.value)}
                className={`px-3 py-2 text-sm rounded-md transition-colors ${
                  selectedCategory === category.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <Select
          label="Країна"
          placeholder="Оберіть країну"
          value={selectedCountry}
          onChange={handleCountrySelect}
          options={countries.map((country) => ({
            value: country.code,
            label: country.name,
          }))}
        />

        <Button
          onClick={handleReset}
          btnType={ButtonType.SECONDARY}
          size={ButtonSize.SMALL}
          className="w-full"
        >
          Скинути фільтри
        </Button>
      </div>
    </div>
  );
};
