import { useMemo, useState } from 'react';
import { Search, RefreshCw, Phone, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDebounce } from '../hooks/useDebounce';
import { useCachedApi } from '../hooks/useCachedApi';
import { api } from '../services/api';

export default function CustomersPage() {
  const { t } = useLanguage();
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 250);

  const { data: customers = [], loading, error, refresh } = useCachedApi(
    'customers:all',
    api.getCustomers,
    [],
    30000
  );

  const filteredCustomers = useMemo(() => {
    const list = Array.isArray(customers) ? customers : [];
    const q = debouncedSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (c) =>
        String(c.name || '').toLowerCase().includes(q) ||
        String(c.phone || '').toLowerCase().includes(q) ||
        String(c.lastItem || '').toLowerCase().includes(q)
    );
  }, [customers, debouncedSearch]);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold sm:text-2xl">{t.customers.title}</h2>

        <div className="flex items-center gap-2">
          <div className="relative w-64 sm:w-72">
            <Search className="pointer-events-none absolute top-2.5 start-3 h-4 w-4 text-emerald-500" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search phone or name..."
              className="w-full rounded-xl border py-2 ps-9 pe-3.5 text-sm outline-none focus:border-emerald-500"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            />
          </div>

          <button
            type="button"
            onClick={refresh}
            aria-label="Refresh customers"
            className="rounded-xl border p-2 transition hover:border-emerald-500"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <RefreshCw className={`h-4 w-4 text-emerald-500 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-400">
          {error}
        </div>
      )}

      <div
        className="overflow-x-auto rounded-2xl border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <table className="w-full border-collapse text-start text-sm">
          <thead>
            <tr
              className="border-b text-xs uppercase"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <th className="px-4 py-3 text-start">{t.customers.name}</th>
              <th className="px-4 py-3 text-start">{t.customers.phone}</th>
              <th className="hidden px-4 py-3 text-start sm:table-cell">{t.customers.botStep}</th>
              <th className="px-4 py-3 text-start">{t.customers.totalOrders}</th>
              <th className="px-4 py-3 text-start">{t.customers.lastOrder}</th>
            </tr>
          </thead>
          <tbody>
            {loading && filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Loading customers...
                </td>
              </tr>
            ) : filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {t.customers.noCustomers}
                </td>
              </tr>
            ) : (
              filteredCustomers.map((customer) => (
                <tr
                  key={customer.phone}
                  className="border-b transition hover:bg-emerald-500/5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <td className="px-4 py-3 font-medium">{customer.name}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                      <Phone className="h-3.5 w-3.5 text-emerald-500" />
                      {customer.phone}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-500">
                      {customer.step}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <ShoppingBag className="h-3.5 w-3.5 text-emerald-500" />
                      {customer.orderCount}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {customer.lastOrderDate
                      ? new Date(customer.lastOrderDate).toLocaleString()
                      : 'No orders yet'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}