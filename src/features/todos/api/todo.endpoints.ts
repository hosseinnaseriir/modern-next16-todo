export const TODO_ENDPOINTS = {
  LIST: '/todos',
  DETAIL: (id: number) => `/todos/${id}`,
  CREATE: '/todos/add',
  UPDATE: (id: number) => `/todos/${id}`,
  DELETE: (id: number) => `/todos/${id}`,
} as const;

