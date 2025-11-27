export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export interface TodosResponse {
  todos: Todo[];
  total: number;
  skip: number;
  limit: number;
}

export interface PaginationParams {
  limit?: number;
  skip?: number;
}

export type TodoResponse = Todo;

export interface CreateTodoPayload {
  todo: string;
  completed?: boolean;
  userId: number;
}

export interface UpdateTodoPayload {
  todo?: string;
  completed?: boolean;
}

export enum FilterType {
  ALL = 'ALL',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
}

export interface TodoFiltersState {
  status: FilterType;
  searchQuery: string;
}

export interface TodosState {
  items: Todo[];
  order: number[];
  filters: TodoFiltersState;
  selectedTodoId: number | null;
}

export interface MutationContext {
  previousTodos?: Todo[];
}
