export const TODO_QUERY_KEYS = {
  ALL: ['todos'] as const,
  LIST: () => [...TODO_QUERY_KEYS.ALL, 'list'] as const,
  DETAIL: (id: number) => [...TODO_QUERY_KEYS.ALL, 'detail', id] as const,
} as const;

