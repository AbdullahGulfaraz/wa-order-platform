import { useLanguage } from '../context/LanguageContext';

export default function OrdersPage() {
  const { t } = useLanguage();
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{t.orders.title}</h2>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
        Phase 2 shell active. Full orders table, filters, import & export arrive in Phase 4.
      </p>
    </div>
  );
}