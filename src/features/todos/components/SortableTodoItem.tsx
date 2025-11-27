'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/atoms/button';
import { Card } from '@/components/ui/atoms/card';
import { Switch } from '@/components/ui/atoms/switch';
import { cn } from '@/utils/styles';
import { useTodoItem } from '../hooks/useTodoItem';
import type { Todo } from '../types/todo.types';

interface SortableTodoItemProps {
  todo: Todo;
}

export function SortableTodoItem({ todo }: SortableTodoItemProps) {
  const { isToggling, handleToggle, handleDeleteClick } = useTodoItem(todo);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={cn(
        'flex items-center gap-3 p-4 transition-shadow flex-row',
        isDragging && 'shadow-lg ring-2 ring-primary/20 opacity-90',
        todo.completed && 'bg-muted/50'
      )}
    >
      <button
        type="button"
        className={cn(
          'shrink-0 cursor-grab touch-none text-muted-foreground hover:text-foreground',
          isDragging && 'cursor-grabbing'
        )}
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-5 w-5" />
      </button>

      <Switch
        checked={todo.completed}
        onCheckedChange={handleToggle}
        disabled={isToggling}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      />

      <span
        className={cn(
          'flex-1 text-sm transition-all',
          todo.completed && 'text-muted-foreground line-through'
        )}
      >
        {todo.todo}
      </span>

      <Button
        variant="ghost"
        size="icon"
        onClick={handleDeleteClick}
        aria-label="Delete todo"
        className="shrink-0 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </Card>
  );
}
