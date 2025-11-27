import { z } from 'zod';

export const createTodoSchema = z.object({
  todo: z
    .string()
    .min(1, 'TODO_REQUIRED')
    .max(200, 'TODO_MAX_LENGTH'),
  completed: z.boolean(),
});

export type CreateTodoFormData = z.infer<typeof createTodoSchema>;

export const updateTodoSchema = z.object({
  todo: z
    .string()
    .min(1, 'TODO_REQUIRED')
    .max(200, 'TODO_MAX_LENGTH')
    .optional(),
  completed: z.boolean().optional(),
});

export type UpdateTodoFormData = z.infer<typeof updateTodoSchema>;

export const searchTodoSchema = z.object({
  query: z.string().max(100, 'SEARCH_MAX_LENGTH'),
});

export type SearchTodoFormData = z.infer<typeof searchTodoSchema>;
