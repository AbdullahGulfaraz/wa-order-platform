import { useState } from 'react';
import {
  Search,
  Upload,
  Download,
  FileText,
  Eye,
  RefreshCw,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useDebounce } from '../hooks/useDebounce';
import { useCachedApi, invalidateApiCache } from '../hooks/useCachedApi';
import { api } from '../services/api';
import StatusBadge from '../components/common/StatusBadge';
import OrderDetailModal from '../components/orders/OrderDetailModal';
import ImportModal from '../components/orders/ImportModal';
import { exportOrdersToCsv, exportOrdersToPdf } from '../utils/exportUtils';

const STATUS_TABS = ['all', 'pending', 'confirmed', 'delivered', 'cancelled'];

export default function OrdersPage() {
  const { t } = useLanguage();
  const [activeStatus, setActiveStatus] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [importOpen, setImportOpen] = useState(false);

  const debouncedSearch = useDebounce(searchInput, 300);
  const cacheKey = `orders:${activeStatus}:${debouncedSearch.trim().toLowerCase()}`;

  const {
    data: orders = [],
    loading,
    error,
    refresh,
  } = useCachedApi(
    cacheKey,
    () => api.getOrders({ status: activeStatus, search: debouncedSearch }),
    [activeStatus, debouncedSearch],
    20000
  );

  const orderList = Array.isArray(orders) ? orders : [];

  const handleStatusChange = async (orderId, nextStatus) => {
    await api.updateOrderStatus(orderId, nextStatus);
    invalidateApiCache('orders:');
    invalidateApiCache('dashboard:');
    await refresh();
  };

  const handleImportSuccess = async (records) => {
    await api.importOrdersBatch(records);
    invalidateApiCache('orders:');
    invalidateApiCache('dashboard:');
    invalidateApiCache('customers:');
    await refresh();
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            {t.orders.title}
          </h2>
          <span
            className="rounded-full border px-2.5 py-0.5 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            {orderList.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setImportOpen(true)}
            className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition hover:border-emerald-500"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <Upload className="h-3.5 w-3.5 text-emerald-500" />
            <span>{t.orders.importData}</span>
          </button>

          <button
            type="button"
            onClick={() => exportOrdersToCsv(orderList, `wa-orders-${activeStatus}`)}
            disabled={orderList.length === 0}
            className="flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition hover:border-emerald-500 disabled:opacity-45"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <Download className="h-3.5 w-3.5 text-emerald-500" />
            <span>{t.orders.exportCsv}</span>
          </button>

          <button
            type="button"
            onClick={() => exportOrdersToPdf(orderList, activeStatus)}
            disabled={orderList.length === 0}
            className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-white transition hover:opacity-95 disabled:opacity-45"
            style={{ backgroundColor: '#10b981' }}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{t.orders.exportPdf}</span>
          </button>

          <button
            type="button"
            onClick={refresh}
            aria-label="Refresh orders"
            className="rounded-xl border p-2 transition hover:border-emerald-500"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <RefreshCw
              className={`h-4 w-4 text-emerald-500 ${loading ? 'animate-spin' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Filter Tabs + Debounced Search */}
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-1.5">
          {STATUS_TABS.map((tab) => {
            const active = activeStatus === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveStatus(tab)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active ? 'text-white shadow-xs' : 'border hover:border-emerald-500/50'
                }`}
                style={
                  active
                    ? { backgroundColor: '#10b981' }
                    : {
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }
                }
              >
                {t.orders[tab] || tab}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute top-2.5 start-3 h-4 w-4 text-emerald-500" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t.orders.searchPlaceholder}
            className="w-full rounded-xl border py-2 ps-9 pe-8 text-sm outline-none focus:border-emerald-500"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => setSearchInput('')}
              aria-label="Clear search"
              className="absolute top-2.5 end-2.5 rounded-md p-0.5 hover:bg-emerald-500/10"
              style={{ color: 'var(--text-secondary)' }}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-400">
          {error}
        </div>
      )}

      {/* Orders Table */}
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
              <th className="px-4 py-3 text-start">{t.orders.customer}</th>
              <th className="px-4 py-3 text-start">{t.orders.item}</th>
              <th className="hidden px-4 py-3 text-start md:table-cell">{t.orders.address}</th>
              <th className="hidden px-4 py-3 text-start sm:table-cell">{t.orders.phone}</th>
              <th className="px-4 py-3 text-start">{t.orders.status}</th>
              <th className="hidden px-4 py-3 text-start lg:table-cell">{t.orders.date}</th>
              <th className="px-4 py-3 text-end">{t.orders.actions}</th>
            </tr>
          </thead>
          <tbody>
            {loading && orderList.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Loading orders...
                </td>
              </tr>
            ) : orderList.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {t.orders.noOrders}
                </td>
              </tr>
            ) : (
              orderList.map((order) => (
                <tr
                  key={order.orderId}
                  className="border-b transition hover:bg-emerald-500/5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <td className="px-4 py-3 font-medium">{order.customerName}</td>
                  <td className="px-4 py-3">{order.item}</td>
                  <td
                    className="hidden max-w-xs truncate px-4 py-3 md:table-cell"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {order.address}
                  </td>
                  <td
                    className="hidden px-4 py-3 sm:table-cell"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {order.phone}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={order.status} />
                  </td>
                  <td
                    className="hidden px-4 py-3 text-xs lg:table-cell"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-end">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition hover:border-emerald-500"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <Eye className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{t.orders.viewDetails}</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <OrderDetailModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onStatusChange={handleStatusChange}
      />

      <ImportModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        onImportSuccess={handleImportSuccess}
      />
    </div>
  );
}