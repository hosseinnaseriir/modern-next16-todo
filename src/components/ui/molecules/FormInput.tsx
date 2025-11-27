'use client';

import { forwardRef } from 'react';
import { Input } from '@/components/ui/atoms/input';
import { Label } from '@/components/ui/atoms/label';
import { cn } from '@/utils/styles';
import { Typography } from './Typography';
import type { FieldError } from 'react-hook-form';

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: FieldError;
  helperText?: string;
  translateError?: (key: string) => string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, helperText, translateError, className, id, name, ...props }, ref) => {
    const inputId = id || name;
    const errorMessage = error?.message
      ? (translateError ? translateError(error.message) : error.message)
      : undefined;

    return (
      <div className="space-y-2">
        {label && (
          <Label htmlFor={inputId} className={cn(error && 'text-destructive')}>
            {label}
          </Label>
        )}
        <Input
          ref={ref}
          id={inputId}
          name={name}
          className={cn(error && 'border-destructive', className)}
          aria-invalid={!!error}
          aria-describedby={
            errorMessage ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
          }
          {...props}
        />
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

FormInput.displayName = 'FormInput';
