import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PackageCheck, MapPin, Users, X, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Sidebar({ open, onClose }) {
  const { t } = useLanguage();

  const navItems = [
    { to: '/dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { to: '/orders', label: t.nav.orders, icon: PackageCheck },
    { to: '/map', label: t.nav.map, icon: MapPin },
    { to: '/customers', label: t.nav.customers, icon: Users },
  ];

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/55 backdrop-blur-2xs lg:hidden"
        />
      )}

      <aside
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
        className={`fixed top-16 bottom-0 start-0 z-40 flex w-64 flex-col justify-between border-e p-4 transition-transform duration-200 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'
        }`}
      >
        <div>
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <span className="text-sm font-bold tracking-tight">{t.appName}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="rounded-lg p-1.5 transition hover:bg-emerald-500/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p
            className="mb-2 px-3 text-[11px] font-bold tracking-wider uppercase"
            style={{ color: 'var(--text-secondary)' }}
          >
            Menu
          </p>

          <nav className="space-y-1.5">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-500 shadow-2xs ring-1 ring-emerald-500/40'
                      : 'hover:bg-emerald-500/8'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isActive ? 'scale-105 text-emerald-500' : 'opacity-80 group-hover:opacity-100'
                        }`}
                      />
                      <span>{label}</span>
                    </span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div
          className="rounded-2xl border p-3.5 text-xs"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-emerald-500">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>{t.botRunning}</span>
            </div>
            <Sparkles className="h-3.5 w-3.5 text-emerald-500/80" />
          </div>
          <p className="mt-1.5 font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            wa-order-system • Cloud API v25.0
          </p>
        </div>
      </aside>
    </>
  );
}