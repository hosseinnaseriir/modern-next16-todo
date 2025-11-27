import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { FilterType, type Todo, type TodosState } from '../types/todo.types';

const initialState: TodosState = {
  items: [],
  order: [],
  filters: {
    status: FilterType.ALL,
    searchQuery: '',
  },
  selectedTodoId: null,
};

export const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    setTodos: (state, action: PayloadAction<Todo[]>) => {
      const existingIds = new Set(state.items.map((t) => t.id));
      const newTodos = action.payload.filter((t) => !existingIds.has(t.id));
      state.items = [...state.items, ...newTodos];

      if (state.order.length === 0) {
        state.order = action.payload.map((t) => t.id);
      } else {
        const orderSet = new Set(state.order);
        newTodos.forEach((t) => {
          if (!orderSet.has(t.id)) {
            state.order.push(t.id);
          }
        });
      }
    },

    addTodo: (state, action: PayloadAction<Todo>) => {
      const exists = state.items.some((t) => t.id === action.payload.id);
      if (!exists) {
        state.items.unshift(action.payload);
        state.order.unshift(action.payload.id);
      }
    },

    updateTodo: (state, action: PayloadAction<{ id: number; changes: Partial<Todo> }>) => {
      const { id, changes } = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) {
        Object.assign(todo, changes);
      }
    },

    deleteTodo: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.items = state.items.filter((t) => t.id !== id);
      state.order = state.order.filter((orderId) => orderId !== id);
      if (state.selectedTodoId === id) {
        state.selectedTodoId = null;
      }
    },

    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },

    setStatusFilter: (state, action: PayloadAction<FilterType>) => {
      state.filters.status = action.payload;
    },

    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
    },

    resetFilters: (state) => {
      state.filters = initialState.filters;
    },

    reorderTodos: (
      state,
      action: PayloadAction<{ fromIndex: number; toIndex: number }>
    ) => {
      const { fromIndex, toIndex } = action.payload;
      const [removed] = state.order.splice(fromIndex, 1);
      state.order.splice(toIndex, 0, removed);
    },

    selectTodoForDeletion: (state, action: PayloadAction<number>) => {
      state.selectedTodoId = action.payload;
    },

    clearSelectedTodo: (state) => {
      state.selectedTodoId = null;
    },
  },
});

export const {
  setTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  toggleTodo,
  setStatusFilter,
  setSearchQuery,
  resetFilters,
  reorderTodos,
  selectTodoForDeletion,
  clearSelectedTodo,
} = todosSlice.actions;

export default todosSlice.reducer;
