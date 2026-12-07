import { useLanguage } from '../../context/LanguageContext';

const STATUS_STYLES = {
  pending: {
    bg: 'rgba(245, 158, 11, 0.14)',
    text: '#F59E0B',
    dot: '#F59E0B',
  },
  confirmed: {
    bg: 'rgba(34, 197, 94, 0.14)',
    text: '#22C55E',
    dot: '#22C55E',
  },
  delivered: {
    bg: 'rgba(20, 184, 166, 0.14)',
    text: '#14B8A6',
    dot: '#14B8A6',
  },
  cancelled: {
    bg: 'rgba(239, 68, 68, 0.14)',
    text: '#EF4444',
    dot: '#EF4444',
  },
};

export default function StatusBadge({ status = 'pending' }) {
  const { t } = useLanguage();
  const key = String(status).toLowerCase();
  const style = STATUS_STYLES[key] || STATUS_STYLES.pending;
  const label = t.orders[key] || t.dashboard[key] || status;

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize"
      style={{ backgroundColor: style.bg, color: style.text }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: style.dot }}
      />
      {label}
    </span>
  );
}