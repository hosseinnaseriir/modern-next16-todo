'use client';

import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectStatusFilter, selectSearchQuery } from '../store/todo.selectors';
import {
  setStatusFilter,
  setSearchQuery,
  resetFilters,
} from '../store/todo.slice';
import { FilterType } from '../types/todo.types';

export function useTodoFilters() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectStatusFilter);
  const searchQuery = useAppSelector(selectSearchQuery);

  const handleStatusChange = useCallback(
    (filter: FilterType) => {
      dispatch(setStatusFilter(filter));
    },
    [dispatch]
  );

  const handleSearchChange = useCallback(
    (query: string) => {
      dispatch(setSearchQuery(query));
    },
    [dispatch]
  );

  const handleClearSearch = useCallback(() => {
    dispatch(setSearchQuery(''));
  }, [dispatch]);

  const handleResetFilters = useCallback(() => {
    dispatch(resetFilters());
  }, [dispatch]);

  return {
    status,
    searchQuery,
    handleStatusChange,
    handleSearchChange,
    handleClearSearch,
    handleResetFilters,
  };
}

