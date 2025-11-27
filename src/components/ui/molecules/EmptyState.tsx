import { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/styles';
import { Typography } from './Typography';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-4 py-12 text-center',
        className
      )}
    >
      {Icon && (
        <div className="rounded-full bg-muted p-4">
          <Icon className="h-8 w-8 text-muted-foreground" />
        </div>
      )}
      <div className="space-y-2">
        <Typography variant="large">{title}</Typography>
        {description && (
          <Typography variant="muted" className="max-w-sm">
            {description}
          </Typography>
        )}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

