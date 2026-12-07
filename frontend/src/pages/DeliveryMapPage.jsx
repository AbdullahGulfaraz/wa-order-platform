import { useLanguage } from '../context/LanguageContext';

export default function DeliveryMapPage() {
  const { t } = useLanguage();
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">{t.map.title}</h2>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
        Phase 2 shell active. Location monitoring arrives in Phase 5.
      </p>
    </div>
  );
}