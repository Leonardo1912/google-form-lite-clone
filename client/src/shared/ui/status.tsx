import { cn } from '@/shared/lib/cn';

interface StatusMessageProps {
  variant: 'success' | 'error' | 'info';
  children: string;
}

const palette = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  error: 'border-rose-200 bg-rose-50 text-rose-700',
  info: 'border-sky-200 bg-sky-50 text-sky-700',
};

export const StatusMessage = ({ children, variant }: StatusMessageProps) => (
  <div className={cn('rounded-xl border px-4 py-3 text-sm', palette[variant])}>{children}</div>
);
