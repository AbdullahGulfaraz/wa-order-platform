import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PackageCheck, MapPin, Users, X } from 'lucide-react';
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
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      <aside
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
        className={`fixed top-16 bottom-0 z-40 w-64 border-e p-4 transition-transform duration-200 lg:static lg:top-0 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full rtl:translate-x-full'
        }`}
      >
        <div className="mb-4 flex items-center justify-between lg:hidden">
          <span className="text-sm font-semibold">{t.appName}</span>
          <button type="button" onClick={onClose} className="p-1">
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="space-y-1.5">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/40'
                    : 'hover:bg-emerald-500/5'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div
          className="mt-8 rounded-2xl border p-3.5 text-xs"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2 font-semibold text-emerald-500">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{t.botRunning}</span>
          </div>
          <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
            wa-order-system • v25.0
          </p>
        </div>
      </aside>
    </>
  );
}