import { RefreshCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCachedApi } from '../hooks/useCachedApi';
import { api } from '../services/api';
import StatCards from '../components/dashboard/StatCards';
import AnalyticsCharts from '../components/dashboard/AnalyticsCharts';

export default function DashboardPage() {
  const { t } = useLanguage();
  const { data: stats, loading, error, refresh } = useCachedApi(
    'dashboard:stats',
    api.getDashboardStats,
    [],
    30000
  );

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            {t.dashboard.title}
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            {t.botRunning}
          </p>
        </div>

        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition hover:border-emerald-500 disabled:opacity-60"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <RefreshCw
            className={`h-3.5 w-3.5 text-emerald-500 ${loading ? 'animate-spin' : ''}`}
          />
          <span>{loading ? '...' : 'Refresh'}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-400">
          {error}
        </div>
      )}

      {loading && !stats ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, idx) => (
            <div
              key={idx}
              className="h-32 animate-pulse rounded-2xl border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            />
          ))}
        </div>
      ) : (
        <>
          <StatCards stats={stats} />
          <AnalyticsCharts charts={stats?.charts} />
        </>
      )}
    </div>
  );
}