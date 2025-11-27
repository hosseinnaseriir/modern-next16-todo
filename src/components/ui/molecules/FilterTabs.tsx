'use client';

import { Button } from '@/components/ui/atoms/button';
import { cn } from '@/utils/styles';

interface FilterOption<T extends string> {
  value: T;
  label: string;
}

interface FilterTabsProps<T extends string> {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  className,
}: FilterTabsProps<T>) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-lg bg-muted p-1',
        className
      )}
      role="tablist"
    >
      {options.map((option) => (
        <Button
          key={option.value}
          variant={value === option.value ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onChange(option.value)}
          role="tab"
          aria-selected={value === option.value}
          className={cn(
            'min-w-[80px]',
            value !== option.value && 'hover:bg-background/50'
          )}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}

