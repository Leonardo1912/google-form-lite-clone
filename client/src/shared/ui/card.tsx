import type { PropsWithChildren } from 'react';
import { cn } from '@/shared/lib/cn';

interface CardProps extends PropsWithChildren {
  className?: string;
}

export const Card = ({ children, className }: CardProps) => (
  <section className={cn('rounded-2xl bg-white p-6 shadow-panel ring-1 ring-slate-200', className)}>
    {children}
  </section>
);
