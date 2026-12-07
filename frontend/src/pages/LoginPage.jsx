import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, MessageSquare, Sun, Moon, Languages } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function LoginPage() {
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLanguage } = useLanguage();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/dashboard', { replace: true });
    } catch {
      setError(t.auth.invalidCredentials);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-between p-4 sm:p-6">
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={toggleLanguage}
          className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <Languages className="h-4 w-4 text-emerald-500" />
          <span>{lang === 'en' ? 'اردو' : 'EN'}</span>
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-lg border p-2"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-slate-700" />
          )}
        </button>
      </div>

      <div className="mx-auto w-full max-w-md">
        <div
          className="rounded-3xl border p-6 shadow-xl sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="mb-6 flex items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              }}
            >
              <MessageSquare className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{t.appName}</h1>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {t.auth.subtitle}
              </p>
            </div>
          </div>

          <h2 className="mb-4 text-lg font-semibold">{t.auth.title}</h2>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                {t.auth.email}
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-3 start-3 h-4 w-4 text-emerald-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@business.com"
                  className="w-full rounded-xl border py-2.5 ps-10 pe-3.5 text-sm outline-none focus:border-emerald-500"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                {t.auth.password}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-3 start-3 h-4 w-4 text-emerald-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border py-2.5 ps-10 pe-3.5 text-sm outline-none focus:border-emerald-500"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              }}
            >
              {submitting ? t.auth.signingIn : t.auth.signIn}
            </button>
          </form>
        </div>
      </div>

      <p className="text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
        {t.botRunning}
      </p>
    </div>
  );
}