import { Link, Outlet, useLocation } from 'react-router-dom';
import { cn } from '@/shared/lib/cn';

const navItems = [
  { label: 'Forms', to: '/' },
  { label: 'Create form', to: '/forms/new' },
];

export const AppShell = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link className="text-lg font-semibold text-slate-900" to="/">
            Google Forms Lite
          </Link>

          <nav className="flex items-center gap-2">
            {navItems.map((item) => {
              const active =
                item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to);

              return (
                <Link
                  className={cn(
                    'rounded-xl px-3 py-2 text-sm font-medium transition',
                    active ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100',
                  )}
                  key={item.to}
                  to={item.to}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
};
