'use client';

import { forwardRef, type ComponentProps } from 'react';
import { Button, buttonVariants } from '@/components/ui/atoms/button';
import { Spinner } from './Spinner';
import type { VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';

type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

interface LoadingButtonProps extends ButtonProps {
  isLoading?: boolean;
  startIcon?: LucideIcon;
  endIcon?: LucideIcon;
}

export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>(
  (
    {
      children,
      isLoading = false,
      startIcon: StartIcon,
      endIcon: EndIcon,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <Button ref={ref} disabled={disabled || isLoading} {...props}>
        {isLoading ? (
          <Spinner size="sm" />
        ) : (
          <>
            {StartIcon && <StartIcon className="me-2 h-4 w-4" />}
            {children}
            {EndIcon && <EndIcon className="ms-2 h-4 w-4" />}
          </>
        )}
      </Button>
    );
  }
);

LoadingButton.displayName = 'LoadingButton';
