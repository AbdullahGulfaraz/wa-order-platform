import { useEffect, useState } from 'react';
import { MapPin, ExternalLink, Navigation } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';

export default function DeliveryMap({ orders = [] }) {
  const { t } = useLanguage();
  const activeDeliveries = orders.filter(
    (o) => o.status === 'pending' || o.status === 'confirmed' || o.status === 'delivered'
  );

  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (activeDeliveries.length > 0 && !selectedOrder) {
      setSelectedOrder(activeDeliveries[0]);
    }
  }, [activeDeliveries, selectedOrder]);

  const targetAddress = selectedOrder?.address || 'Attock, Pakistan';
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const embedUrl = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        apiKey
      )}&q=${encodeURIComponent(targetAddress)}`
    : `https://maps.google.com/maps?q=${encodeURIComponent(targetAddress)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    targetAddress
  )}`;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div
        className="overflow-hidden rounded-2xl border lg:col-span-2"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Navigation className="h-4 w-4 text-emerald-500" />
            <span className="truncate">{targetAddress}</span>
          </div>

          <a
            href={externalMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold text-emerald-500 transition hover:bg-emerald-500/10"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="h-96 w-full">
          <iframe
            title="Delivery Location Map"
            src={embedUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div
        className="flex flex-col rounded-2xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold">{t.map.deliveryPoints}</h3>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-500">
            {activeDeliveries.length}
          </span>
        </div>

        <div className="max-h-96 space-y-2.5 overflow-y-auto pe-1">
          {activeDeliveries.length === 0 ? (
            <p className="py-8 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
              {t.orders.noOrders}
            </p>
          ) : (
            activeDeliveries.map((order) => {
              const isSelected = selectedOrder?.orderId === order.orderId;
              return (
                <button
                  key={order.orderId}
                  type="button"
                  onClick={() => setSelectedOrder(order)}
                  className={`w-full rounded-xl border p-3 text-start transition ${
                    isSelected ? 'ring-1 ring-emerald-500' : 'hover:border-emerald-500/50'
                  }`}
                  style={{
                    backgroundColor: isSelected ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                    borderColor: isSelected ? '#10b981' : 'var(--border-subtle)',
                  }}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{order.customerName}</span>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="text-xs font-medium text-emerald-500">{order.item}</p>
                  <div
                    className="mt-1.5 flex items-start gap-1.5 text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{order.address}</span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}