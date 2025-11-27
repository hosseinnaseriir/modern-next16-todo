export const ROUTES = {
  HOME: '/',
  TODOS: '/todos',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

