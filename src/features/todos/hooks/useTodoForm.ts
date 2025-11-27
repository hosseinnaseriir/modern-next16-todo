'use client';

import { useCallback } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useCreateTodo } from '../api/todo.mutations';
import { createTodoSchema, type CreateTodoFormData } from '../schemas/todo.schemas';

const MOCK_USER_ID = 1;

export function useTodoForm() {
  const { mutate: createTodo, isPending } = useCreateTodo();

  const form = useForm<CreateTodoFormData>({
    resolver: zodResolver(createTodoSchema),
    defaultValues: {
      todo: '',
      completed: false,
    },
  });

  const handleSubmit = useCallback(
    (data: CreateTodoFormData) => {
      createTodo(
        {
          todo: data.todo,
          completed: data.completed,
          userId: MOCK_USER_ID,
        },
        {
          onSuccess: () => {
            form.reset();
          },
        }
      );
    },
    [createTodo, form]
  );

  return {
    form,
    isPending,
    onSubmit: form.handleSubmit(handleSubmit),
  };
}
