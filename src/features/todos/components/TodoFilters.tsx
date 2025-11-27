'use client';

import { useTranslations } from 'next-intl';
import { FilterTabs } from '@/components/ui/molecules/FilterTabs';
import { SearchInput } from '@/components/ui/molecules/SearchInput';
import { FilterType } from '../types/todo.types';

interface TodoFiltersProps {
  status: FilterType;
  searchQuery: string;
  counts: { total: number; active: number; completed: number };
  onStatusChange: (status: FilterType) => void;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
}

export function TodoFilters({
  status,
  searchQuery,
  counts,
  onStatusChange,
  onSearchChange,
  onClearSearch,
}: TodoFiltersProps) {
  const T_TODOS = useTranslations('TODOS');

  const filterOptions = [
    { value: FilterType.ALL, label: `${T_TODOS('FILTER.ALL')} (${counts.total})` },
    { value: FilterType.ACTIVE, label: `${T_TODOS('FILTER.ACTIVE')} (${counts.active})` },
    { value: FilterType.COMPLETED, label: `${T_TODOS('FILTER.COMPLETED')} (${counts.completed})` },
  ];

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <FilterTabs
        options={filterOptions}
        value={status}
        onChange={onStatusChange}
      />
      <SearchInput
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        onClear={onClearSearch}
        placeholder={T_TODOS('SEARCH_PLACEHOLDER')}
        className="w-full sm:w-64"
      />
    </div>
  );
}
