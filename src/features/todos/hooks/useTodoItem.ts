'use client';

import { useCallback } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { useToggleTodo } from '../api/todo.mutations';
import { selectTodoForDeletion } from '../store/todo.slice';
import type { Todo } from '../types/todo.types';

export function useTodoItem(todo: Todo) {
  const dispatch = useAppDispatch();
  const { mutate: toggleTodo, isPending: isToggling } = useToggleTodo();

  const handleToggle = useCallback(() => {
    toggleTodo({ id: todo.id, completed: !todo.completed });
  }, [toggleTodo, todo.id, todo.completed]);

  const handleDeleteClick = useCallback(() => {
    dispatch(selectTodoForDeletion(todo.id));
  }, [dispatch, todo.id]);

  return {
    isToggling,
    handleToggle,
    handleDeleteClick,
  };
}

