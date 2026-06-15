import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva('inline-flex items-center rounded-md px-2 py-1 text-xs font-medium', {
  variants: {
    variant: {
      default: 'bg-primary/12 text-primary ring-1 ring-primary/20',
      neutral: 'bg-muted text-muted-foreground',
      warning: 'bg-amber-500/12 text-amber-700 ring-1 ring-amber-500/20 dark:text-amber-300',
      danger: 'bg-destructive/12 text-destructive ring-1 ring-destructive/20',
      info: 'bg-accent/12 text-accent ring-1 ring-accent/20'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
