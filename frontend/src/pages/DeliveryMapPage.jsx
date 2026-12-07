import { RefreshCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCachedApi } from '../hooks/useCachedApi';
import { api } from '../services/api';
import DeliveryMap from '../components/map/DeliveryMap';

export default function DeliveryMapPage() {
  const { t } = useLanguage();
  const { data: orders = [], loading, error, refresh } = useCachedApi(
    'orders:all',
    () => api.getOrders({ status: 'all' }),
    [],
    25000
  );

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">{t.map.title}</h2>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            {t.map.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition hover:border-emerald-500 disabled:opacity-60"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <RefreshCw className={`h-3.5 w-3.5 text-emerald-500 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? '...' : 'Refresh'}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-400">
          {error}
        </div>
      )}

      <DeliveryMap orders={Array.isArray(orders) ? orders : []} />
    </div>
  );
}