'use client';

import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '@/api/axios';
import { useAppDispatch } from '@/store/hooks';
import { generateUniqueId } from '@/utils/id';
import {
  addTodo,
  deleteTodo as deleteTodoAction,
  toggleTodo as toggleTodoAction,
  updateTodo as updateTodoAction,
} from '../store';
import { TODO_ENDPOINTS } from './todo.endpoints';
import type {
  Todo,
  TodoResponse,
  CreateTodoPayload,
  UpdateTodoPayload,
} from '../types/todo.types';

const MAX_SERVER_ID = 254;

function getApiId(id: number): number {
  return id > MAX_SERVER_ID ? 1 : id;
}

async function createTodoApi(payload: CreateTodoPayload): Promise<TodoResponse> {
  return api.post<TodoResponse>(TODO_ENDPOINTS.CREATE, payload);
}

export function useCreateTodo() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: createTodoApi,
    onMutate: async (payload) => {
      const newTodo: Todo = {
        id: generateUniqueId(),
        todo: payload.todo,
        completed: payload.completed ?? false,
        userId: payload.userId,
      };
      dispatch(addTodo(newTodo));
      return { newTodo };
    },
    onSuccess: () => {
      toast.success('Task added successfully');
    },
    onError: (_, __, context) => {
      if (context?.newTodo) {
        dispatch(deleteTodoAction(context.newTodo.id));
      }
      toast.error('Failed to add task');
    },
  });
}

interface UpdateTodoParams {
  id: number;
  payload: UpdateTodoPayload;
}

async function updateTodoApi({ id, payload }: UpdateTodoParams): Promise<TodoResponse> {
  return api.put<TodoResponse>(TODO_ENDPOINTS.UPDATE(getApiId(id)), payload);
}

export function useUpdateTodo() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: updateTodoApi,
    onMutate: async ({ id, payload }) => {
      dispatch(updateTodoAction({ id, changes: payload }));
      return { id, payload };
    },
    onSuccess: () => {
      toast.success('Task updated successfully');
    },
    onError: () => {
      toast.error('Failed to update task');
    },
  });
}

async function deleteTodoApi(id: number): Promise<{ id: number }> {
  await api.delete(TODO_ENDPOINTS.DELETE(getApiId(id)));
  return { id };
}

export function useDeleteTodo() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: deleteTodoApi,
    onMutate: async (id) => {
      dispatch(deleteTodoAction(id));
      return { id };
    },
    onSuccess: () => {
      toast.success('Task deleted successfully');
    },
    onError: () => {
      toast.error('Failed to delete task');
    },
  });
}

interface ToggleTodoParams {
  id: number;
  completed: boolean;
}

async function toggleTodoApi({ id, completed }: ToggleTodoParams): Promise<TodoResponse> {
  return api.patch<TodoResponse>(TODO_ENDPOINTS.UPDATE(getApiId(id)), { completed });
}

export function useToggleTodo() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: toggleTodoApi,
    onMutate: async ({ id }) => {
      dispatch(toggleTodoAction(id));
      return { id };
    },
    onSuccess: (_, { completed }) => {
      toast.success(completed ? 'Task completed' : 'Task reopened');
    },
    onError: (_, { id }) => {
      dispatch(toggleTodoAction(id));
      toast.error('Failed to update task');
    },
  });
}
