'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/atoms/card';
import { Separator } from '@/components/ui/atoms/separator';
import { useTodoList, useTodoFilters, useDeleteConfirm } from '../hooks';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import { TodoFilters } from './TodoFilters';
import { TodoForm } from './TodoForm';
import { TodoList } from './TodoList';

export function TodosContent() {
  const T_TODOS = useTranslations('TODOS');

  const {
    todos,
    counts,
    isLoading,
    isEmpty,
    hasNextPage,
    isFetchingNextPage,
    handleLoadMore,
    handleReorder,
  } = useTodoList();
  const {
    status,
    searchQuery,
    handleStatusChange,
    handleSearchChange,
    handleClearSearch,
  } = useTodoFilters();
  const deleteConfirm = useDeleteConfirm();

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{T_TODOS('TITLE')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <TodoForm />
          <Separator />
          <TodoFilters
            status={status}
            searchQuery={searchQuery}
            counts={counts}
            onStatusChange={handleStatusChange}
            onSearchChange={handleSearchChange}
            onClearSearch={handleClearSearch}
          />
          <TodoList
            todos={todos}
            isLoading={isLoading}
            isEmpty={isEmpty}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            onLoadMore={handleLoadMore}
            onReorder={handleReorder}
          />
        </CardContent>
      </Card>

      <DeleteConfirmModal
        isOpen={deleteConfirm.isOpen}
        isPending={deleteConfirm.isPending}
        todoTitle={deleteConfirm.todoTitle}
        onClose={deleteConfirm.handleClose}
        onConfirm={deleteConfirm.handleConfirm}
      />
    </>
  );
}
