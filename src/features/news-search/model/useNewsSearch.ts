import { useForm } from 'react-hook-form';

import { useEffect, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';

import { z } from 'zod';

const searchSchema = z.object({
  keyword: z.string().min(1, 'Пошуковий запит не може бути порожнім'),
  language: z.string().optional(),
  articlesSortBy: z.enum(['date', 'rel', 'socialScore']).optional(),
});

export type SearchFormData = z.infer<typeof searchSchema>;

export const useNewsSearch = (initialValues?: Partial<SearchFormData>) => {
  const [searchParams, setSearchParams] = useState<SearchFormData | null>(null);

  const form = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      keyword: '',
      language: 'uk',
      articlesSortBy: 'date',
      ...initialValues,
    },
  });

  useEffect(() => {
    if (initialValues) {
      form.reset(initialValues);
    }
  }, [initialValues, form]);

  const onSubmit = (data: SearchFormData) => {
    setSearchParams(data);
  };

  const resetSearch = () => {
    setSearchParams(null);
    form.reset();
  };

  return {
    form,
    searchParams,
    onSubmit: form.handleSubmit(onSubmit),
    resetSearch,
  };
};
