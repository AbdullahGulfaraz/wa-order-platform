import { useLanguage } from '../context/LanguageContext';

export default function DashboardPage() {
  const { t } = useLanguage();
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{t.dashboard.title}</h2>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
        Phase 2 shell active. Full KPI cards and charts arrive in Phase 3.
      </p>
    </div>
  );
}