import {
  Archive,
  Clock,
  CheckCircle2,
  Truck,
  XCircle,
  Users,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function StatCards({ stats }) {
  const { t } = useLanguage();

  const totalOrders = stats?.totalOrders ?? 0;
  const pending = stats?.pending ?? 0;
  const confirmed = stats?.confirmed ?? 0;
  const delivered = stats?.delivered ?? 0;
  const cancelled = stats?.cancelled ?? 0;
  const totalCustomers = stats?.totalCustomers ?? 0;
  const fulfillmentRate = stats?.fulfillmentRate ?? 0;

  const statusCards = [
    {
      key: 'pending',
      label: t.dashboard.pending,
      value: pending,
      icon: Clock,
      dotColor: '#F59E0B',
      badgeBg: 'rgba(245, 158, 11, 0.14)',
      iconColor: '#F59E0B',
    },
    {
      key: 'confirmed',
      label: t.dashboard.confirmed,
      value: confirmed,
      icon: CheckCircle2,
      dotColor: '#22C55E',
      badgeBg: 'rgba(34, 197, 94, 0.14)',
      iconColor: '#22C55E',
    },
    {
      key: 'delivered',
      label: t.dashboard.delivered,
      value: delivered,
      icon: Truck,
      dotColor: '#14B8A6',
      badgeBg: 'rgba(20, 184, 166, 0.14)',
      iconColor: '#14B8A6',
    },
    {
      key: 'cancelled',
      label: t.dashboard.cancelled,
      value: cancelled,
      icon: XCircle,
      dotColor: '#EF4444',
      badgeBg: 'rgba(239, 68, 68, 0.14)',
      iconColor: '#EF4444',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Hero Emerald Card */}
      <div
        className="relative overflow-hidden rounded-3xl p-6 text-white shadow-lg sm:p-7"
        style={{
          background:
            'radial-gradient(circle at top right, rgba(255,255,255,0.22), transparent 48%), linear-gradient(135deg, #10b981 0%, #059669 100%)',
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-100" />
              {t.dashboard.whatsappBot}
            </span>
            <div className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              {totalOrders}
            </div>
            <p className="text-sm font-medium text-emerald-50/95">
              {t.dashboard.totalOrders}
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-inner backdrop-blur-xs">
            <Archive className="h-8 w-8 text-white" />
          </div>
        </div>
      </div>

      {/* Section Header & Customer Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <h3
          className="text-xs font-bold tracking-wider uppercase"
          style={{ color: 'var(--text-secondary)' }}
        >
          {t.dashboard.orderOverview}
        </h3>
        <div
          className="flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          <Users className="h-3.5 w-3.5 text-emerald-500" />
          <span>
            {t.dashboard.totalCustomers}:{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{totalCustomers}</strong>
          </span>
        </div>
      </div>

      {/* 4 Status Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statusCards.map((card) => {
          const Icon = card.icon;
          const share =
            totalOrders > 0 ? Math.round((card.value / totalOrders) * 100) : 0;

          return (
            <div
              key={card.key}
              className="group rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="mb-4 flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
                  style={{ backgroundColor: card.badgeBg, color: card.iconColor }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span
                  className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {share}%
                </span>
              </div>

              <div className="text-3xl font-bold tracking-tight">{card.value}</div>
              <div
                className="mt-1 flex items-center justify-between text-sm font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                <span>{card.label}</span>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: card.dotColor }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Fulfillment Rate Progress Card */}
      <div
        className="rounded-2xl border p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            <span className="text-sm font-semibold">{t.dashboard.fulfillmentRate}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {delivered} / {totalOrders}
            </span>
            <span className="text-sm font-bold text-emerald-500">{fulfillmentRate}%</span>
          </div>
        </div>

        <div
          className="h-3 w-full overflow-hidden rounded-full p-0.5"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.min(100, Math.max(0, fulfillmentRate))}%`,
              background: 'linear-gradient(90deg, #10b981 0%, #22c55e 100%)',
            }}
          />
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs font-medium text-emerald-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>{t.botRunning}</span>
        </div>
      </div>
    </div>
  );
}