import React from 'react';

import { Button, ButtonType, Input, Select } from '@/shared/ui';

import { useNewsSearch } from '../model/useNewsSearch';
import type { SearchFormData } from '../model/useNewsSearch';

interface NewsSearchFormProps {
  onSearch: (params: SearchFormData) => void;
  initialValues?: Partial<SearchFormData>;
}

export const NewsSearchForm: React.FC<NewsSearchFormProps> = ({
  onSearch,
  initialValues,
}) => {
  const { form } = useNewsSearch(initialValues);

  const handleSubmit = (data: SearchFormData) => {
    onSearch(data);
  };

  return (
    <form
      onSubmit={form.handleSubmit(handleSubmit)}
      className="bg-white p-6 rounded-lg shadow-md"
    >
      <div className="grid grid-cols-1 gap-4">
        <div>
          <Input
            {...form.register('keyword')}
            label="Пошуковий запит"
            placeholder="Введіть ключові слова для пошуку..."
            error={form.formState.errors.keyword?.message}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Мова"
            placeholder="Оберіть мову"
            value={form.watch('language')}
            onChange={(value) => form.setValue('language', value)}
            options={[
              { value: 'uk', label: 'Українська' },
              { value: 'en', label: 'English' },
              { value: 'de', label: 'Deutsch' },
              { value: 'fr', label: 'Français' },
            ]}
          />

          <Select
            label="Сортування"
            placeholder="Оберіть сортування"
            value={form.watch('articlesSortBy')}
            onChange={(value) => form.setValue('articlesSortBy', value as any)}
            options={[
              { value: 'date', label: 'За датою' },
              { value: 'rel', label: 'За релевантністю' },
              { value: 'socialScore', label: 'За соціальною активністю' },
            ]}
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <Button
          type="submit"
          loading={form.formState.isSubmitting}
          btnType={ButtonType.PRIMARY}
          className="w-full sm:w-auto"
        >
          Шукати
        </Button>
      </div>
    </form>
  );
};
