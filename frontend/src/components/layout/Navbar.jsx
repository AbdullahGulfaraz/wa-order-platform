import { Sun, Moon, Languages, LogOut, Menu, MessageSquare } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar({ onToggleSidebar }) {
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLanguage } = useLanguage();
  const { user, logout } = useAuth();

  return (
    <header
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
      className="sticky top-0 z-30 flex h-16 items-center justify-between border-b px-4 backdrop-blur-md sm:px-6"
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle Menu"
          className="rounded-xl border p-2 transition hover:border-emerald-500/60 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <Menu className="h-5 w-5" />
        </button>

        <div
          className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-xs"
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          }}
        >
          <MessageSquare className="h-5 w-5" />
        </div>

        <div>
          <h1 className="text-base font-bold leading-tight tracking-tight sm:text-lg">
            {t.appName}
          </h1>
          <div
            className="flex items-center gap-1.5 text-xs font-medium"
            style={{ color: 'var(--accent-secondary)' }}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{t.liveBadge}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        {user?.email && (
          <span
            className="hidden rounded-full border px-3 py-1 text-xs md:inline-block"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            {user.email}
          </span>
        )}

        <button
          type="button"
          onClick={toggleLanguage}
          title="Switch English / Urdu"
          className="flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:border-emerald-500/60"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <Languages className="h-4 w-4 text-emerald-500" />
          <span>{lang === 'en' ? 'اردو' : 'EN'}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle Theme"
          className="rounded-xl border p-2 transition hover:border-emerald-500/60"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-slate-700" />
          )}
        </button>

        <button
          type="button"
          onClick={logout}
          className="flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold text-rose-500 transition hover:bg-rose-500/10"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">{t.auth.logout}</span>
        </button>
      </div>
    </header>
  );
}