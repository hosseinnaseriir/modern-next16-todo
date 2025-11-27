'use client';

import { forwardRef } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/atoms/button';
import { Input } from '@/components/ui/atoms/input';
import { Label } from '@/components/ui/atoms/label';
import { cn } from '@/utils/styles';
import { Typography } from './Typography';
import type { FieldError } from 'react-hook-form';

interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: FieldError;
  helperText?: string;
  translateError?: (key: string) => string;
  onClear?: () => void;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ label, error, helperText, translateError, className, id, name, value, onClear, ...props }, ref) => {
    const inputId = id || name;
    const errorMessage = error?.message
      ? (translateError ? translateError(error.message) : error.message)
      : undefined;
    const hasValue = value && String(value).length > 0;

    return (
      <div className="space-y-2">
        {label && (
          <Label htmlFor={inputId} className={cn(error && 'text-destructive')}>
            {label}
          </Label>
        )}
        <div className="relative">
          <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={ref}
            type="search"
            id={inputId}
            name={name}
            value={value}
            className={cn('ps-9 pe-9', error && 'border-destructive', className)}
            aria-invalid={!!error}
            aria-describedby={
              errorMessage ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
            }
            {...props}
          />
          {hasValue && onClear && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute end-1 top-1/2 h-7 w-7 -translate-y-1/2"
              onClick={onClear}
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        {helperText && !error && (
          <Typography variant="muted" id={`${inputId}-helper`}>
            {helperText}
          </Typography>
        )}
        {errorMessage && (
          <Typography variant="small" id={`${inputId}-error`} className="text-destructive">
            {errorMessage}
          </Typography>
        )}
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';
