'use client';

import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useDeleteTodo } from '../api/todo.mutations';
import {
  selectSelectedTodoId,
  selectTodoById,
  clearSelectedTodo,
} from '../store';

export function useDeleteConfirm() {
  const dispatch = useAppDispatch();
  const selectedTodoId = useAppSelector(selectSelectedTodoId);
  const selectedTodo = useAppSelector((state) =>
    selectedTodoId ? selectTodoById(state, selectedTodoId) : undefined
  );
  const { mutate: deleteTodo, isPending } = useDeleteTodo();

  const isOpen = selectedTodoId !== null;

  const handleClose = useCallback(() => {
    dispatch(clearSelectedTodo());
  }, [dispatch]);

  const handleConfirm = useCallback(() => {
    if (selectedTodoId) {
      deleteTodo(selectedTodoId, {
        onSettled: () => {
          dispatch(clearSelectedTodo());
        },
      });
    }
  }, [deleteTodo, selectedTodoId, dispatch]);

  return {
    isOpen,
    isPending,
    todoTitle: selectedTodo?.todo ?? '',
    handleClose,
    handleConfirm,
  };
}
