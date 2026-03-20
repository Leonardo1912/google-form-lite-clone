import type { SelectHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

export const Select = ({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    className={cn(
      'w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100',
      className,
    )}
    {...props}
  />
);
