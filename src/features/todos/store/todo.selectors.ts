import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '@/store/store';
import { FilterType } from '../types/todo.types';

export const selectTodosState = (state: RootState) => state.todos;
export const selectTodoItems = (state: RootState) => state.todos.items;
export const selectFilters = (state: RootState) => state.todos.filters;
export const selectStatusFilter = (state: RootState) => state.todos.filters.status;
export const selectSearchQuery = (state: RootState) => state.todos.filters.searchQuery;
export const selectTodoOrder = (state: RootState) => state.todos.order;
export const selectSelectedTodoId = (state: RootState) => state.todos.selectedTodoId;

export const selectFilteredTodos = createSelector(
  [selectTodoItems, selectFilters, selectTodoOrder],
  (items, filters, order) => {
    let filtered = [...items];

    if (filters.status !== FilterType.ALL) {
      const isCompleted = filters.status === FilterType.COMPLETED;
      filtered = filtered.filter((todo) => todo.completed === isCompleted);
    }

    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter((todo) =>
        todo.todo.toLowerCase().includes(query)
      );
    }

    if (order.length > 0) {
      const orderMap = new Map(order.map((id, index) => [id, index]));
      filtered.sort((a, b) => {
        const aIndex = orderMap.get(a.id) ?? Infinity;
        const bIndex = orderMap.get(b.id) ?? Infinity;
        return aIndex - bIndex;
      });
    }

    return filtered;
  }
);

export const selectTodoCounts = createSelector([selectTodoItems], (items) => ({
  total: items.length,
  active: items.filter((todo) => !todo.completed).length,
  completed: items.filter((todo) => todo.completed).length,
}));

export const selectTodoById = createSelector(
  [selectTodoItems, (_state: RootState, id: number) => id],
  (items, id) => items.find((todo) => todo.id === id)
);
