'use client';

import { useCallback } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { ClipboardList } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ScrollArea } from '@/components/ui/atoms/scroll-area';
import { EmptyState } from '@/components/ui/molecules/EmptyState';
import { LoadingCard } from '@/components/ui/molecules/LoadingCard';
import { Spinner } from '@/components/ui/molecules/Spinner';
import { useInfiniteScroll } from '@/hooks';
import { SortableTodoItem } from './SortableTodoItem';
import type { Todo } from '../types/todo.types';

interface TodoListProps {
  todos: Todo[];
  isLoading: boolean;
  isEmpty: boolean;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
}

export function TodoList({
  todos,
  isLoading,
  isEmpty,
  hasNextPage,
  isFetchingNextPage,
  onLoadMore,
  onReorder,
}: TodoListProps) {
  const T_TODOS = useTranslations('TODOS');

  const { lastElementRef } = useInfiniteScroll({
    onLoadMore,
    hasMore: hasNextPage,
    isLoading: isFetchingNextPage,
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (over && active.id !== over.id) {
        const oldIndex = todos.findIndex((t) => t.id === active.id);
        const newIndex = todos.findIndex((t) => t.id === over.id);
        onReorder(oldIndex, newIndex);
      }
    },
    [todos, onReorder]
  );

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <LoadingCard key={i} lines={1} />
        ))}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <EmptyState
        icon={ClipboardList}
        title={T_TODOS('EMPTY_STATE')}
        description={T_TODOS('EMPTY_DESCRIPTION')}
      />
    );
  }

  const todoIds = todos.map((t) => t.id);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={todoIds} strategy={verticalListSortingStrategy}>
        <ScrollArea className="h-[calc(100vh-380px)]">
          <div className="space-y-2 pe-4">
            {todos.map((todo, index) => (
              <div
                key={todo.id}
                ref={index === todos.length - 1 ? lastElementRef : undefined}
              >
                <SortableTodoItem todo={todo} />
              </div>
            ))}
            {isFetchingNextPage && (
              <div className="flex justify-center pt-4 pb-8">
                <Spinner size="lg" />
              </div>
            )}
          </div>
        </ScrollArea>
      </SortableContext>
    </DndContext>
  );
}
