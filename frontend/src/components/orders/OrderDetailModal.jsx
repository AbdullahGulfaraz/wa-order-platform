import { useState } from 'react';
import { CheckCircle2, Truck, XCircle, Phone, MapPin, Package, Calendar } from 'lucide-react';
import Modal from '../common/Modal';
import StatusBadge from '../common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';

export default function OrderDetailModal({ order, onClose, onStatusChange }) {
  const { t } = useLanguage();
  const [updatingStatus, setUpdatingStatus] = useState(null);
  const [error, setError] = useState('');

  if (!order) return null;

  const handleAction = async (nextStatus) => {
    setError('');
    setUpdatingStatus(nextStatus);
    try {
      await onStatusChange(order.orderId, nextStatus);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdatingStatus(null);
    }
  };

  const actions = [
    {
      status: 'confirmed',
      label: t.orders.confirmed,
      icon: CheckCircle2,
      classes: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/40 hover:bg-emerald-500/25',
    },
    {
      status: 'delivered',
      label: t.orders.delivered,
      icon: Truck,
      classes: 'bg-teal-500/15 text-teal-400 border-teal-500/40 hover:bg-teal-500/25',
    },
    {
      status: 'cancelled',
      label: t.orders.cancelled,
      icon: XCircle,
      classes: 'bg-rose-500/15 text-rose-400 border-rose-500/40 hover:bg-rose-500/25',
    },
  ];

  return (
    <Modal open={Boolean(order)} title={`Order #${order.orderId.slice(0, 12)}`} onClose={onClose}>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-base font-bold">{order.customerName}</p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              ID: {order.orderId}
            </p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <div
          className="space-y-2.5 rounded-xl border p-4 text-sm"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <Package className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>
              <strong>{t.orders.item}:</strong> {order.item}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>
              <strong>{t.orders.phone}:</strong> {order.phone}
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span>
              <strong>{t.orders.address}:</strong> {order.address}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Calendar className="h-4 w-4 shrink-0 text-emerald-500" />
            <span>
              <strong>{t.orders.date}:</strong> {new Date(order.createdAt).toLocaleString()}
            </span>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-400">
            {error}
          </div>
        )}

        <div>
          <p
            className="mb-2 text-xs font-semibold uppercase"
            style={{ color: 'var(--text-secondary)' }}
          >
            Update Status
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {actions.map(({ status, label, icon: Icon, classes }) => {
              const isCurrent = order.status === status;
              const isLoading = updatingStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  disabled={isCurrent || Boolean(updatingStatus)}
                  onClick={() => handleAction(status)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition disabled:opacity-45 ${classes}`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{isLoading ? '...' : label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Modal>
  );
}