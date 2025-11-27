'use client';

import { forwardRef } from 'react';
import { Label } from '@/components/ui/atoms/label';
import { Switch } from '@/components/ui/atoms/switch';
import { cn } from '@/utils/styles';
import { Typography } from './Typography';

interface FormSwitchProps {
  id?: string;
  name?: string;
  label?: string;
  description?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export const FormSwitch = forwardRef<HTMLButtonElement, FormSwitchProps>(
  ({ id, name, label, description, checked, onCheckedChange, disabled, className }, ref) => {
    const switchId = id || name;

    return (
      <div className={cn('flex items-center justify-between gap-4 ', className)}>
        <div className="space-y-0.5">
          {label && <Label htmlFor={switchId}>{label}</Label>}
          {description && (
            <Typography variant="muted">{description}</Typography>
          )}
        </div>
        <Switch
          ref={ref}
          id={switchId}
          checked={checked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
        />
      </div>
    );
  }
);

FormSwitch.displayName = 'FormSwitch';

