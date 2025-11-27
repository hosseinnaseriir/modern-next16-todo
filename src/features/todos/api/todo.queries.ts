'use client';

import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { api } from '@/api/axios';
import { TODO_ENDPOINTS } from './todo.endpoints';
import { TODO_QUERY_KEYS } from './todo.keys';
import type { TodosResponse, PaginationParams } from '../types/todo.types';

const DEFAULT_LIMIT = 10;

async function fetchTodos(params?: PaginationParams): Promise<TodosResponse> {
  const searchParams = new URLSearchParams();
  if (params?.limit) searchParams.set('limit', String(params.limit));
  if (params?.skip !== undefined) searchParams.set('skip', String(params.skip));

  const query = searchParams.toString();
  const url = query ? `${TODO_ENDPOINTS.LIST}?${query}` : TODO_ENDPOINTS.LIST;

  return api.get<TodosResponse>(url);
}

export function useTodos() {
  return useQuery({
    queryKey: TODO_QUERY_KEYS.LIST(),
    queryFn: () => fetchTodos(),
  });
}

export function useInfiniteTodos(limit = DEFAULT_LIMIT) {
  return useInfiniteQuery({
    queryKey: [...TODO_QUERY_KEYS.LIST(), 'infinite', limit],
    queryFn: ({ pageParam = 0 }) => fetchTodos({ limit, skip: pageParam }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });
}
