'use client';

import { useEffect, useCallback, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useInfiniteTodos } from '../api/todo.queries';
import {
  selectFilteredTodos,
  selectTodoCounts,
  selectTodoItems,
  setTodos,
  reorderTodos,
} from '../store';

export function useTodoList() {
  const dispatch = useAppDispatch();
  const {
    data,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteTodos();

  const localTodos = useAppSelector(selectTodoItems);
  const filteredTodos = useAppSelector(selectFilteredTodos);
  const counts = useAppSelector(selectTodoCounts);
  const syncedPagesRef = useRef(0);

  useEffect(() => {
    if (data?.pages && data.pages.length > syncedPagesRef.current) {
      const apiTodos = data.pages.flatMap((page) => page.todos);
      dispatch(setTodos(apiTodos));
      syncedPagesRef.current = data.pages.length;
    }
  }, [data?.pages, dispatch]);

  const handleReorder = useCallback(
    (fromIndex: number, toIndex: number) => {
      dispatch(reorderTodos({ fromIndex, toIndex }));
    },
    [dispatch]
  );

  const fetchNextPageRef = useRef(fetchNextPage);
  useEffect(() => {
    fetchNextPageRef.current = fetchNextPage;
  }, [fetchNextPage]);

  const handleLoadMore = useCallback(() => {
    fetchNextPageRef.current();
  }, []);

  return {
    todos: filteredTodos,
    counts,
    isLoading: isLoading && localTodos.length === 0,
    isError,
    isEmpty: !isLoading && filteredTodos.length === 0,
    refetch,
    handleReorder,
    handleLoadMore,
    hasNextPage: !!hasNextPage,
    isFetchingNextPage,
  };
}
