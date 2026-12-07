import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

export default function AnalyticsCharts({ charts }) {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const statusDistribution = charts?.statusDistribution || [];
  const dailyTrend = charts?.dailyTrend || [];
  const topItems = charts?.topItems || [];

  const gridStroke = theme === 'dark' ? '#243540' : '#e2e8f0';
  const tickColor = theme === 'dark' ? '#94a3b8' : '#475569';
  const tooltipStyle = {
    backgroundColor: theme === 'dark' ? '#152026' : '#ffffff',
    borderColor: theme === 'dark' ? '#243540' : '#e2e8f0',
    borderRadius: '12px',
    color: theme === 'dark' ? '#f1f5f9' : '#0f172a',
    fontSize: '12px',
  };

  return (
    <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
      {/* Status Breakdown Donut */}
      <div
        className="rounded-2xl border p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <h3 className="mb-4 text-sm font-bold">{t.dashboard.statusBreakdown}</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={58}
                outerRadius={88}
                paddingAngle={4}
              >
                {statusDistribution.map((entry) => (
                  <Cell key={entry.key} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs">
          {statusDistribution.map((item) => (
            <div key={item.key} className="flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span style={{ color: 'var(--text-secondary)' }}>
                {item.name}: <strong>{item.value}</strong>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Order Trend Bar Chart */}
      <div
        className="rounded-2xl border p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <h3 className="mb-4 text-sm font-bold">{t.dashboard.dailyTrend}</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis dataKey="date" tick={{ fill: tickColor, fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fill: tickColor, fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="orders" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="delivered" fill="#14b8a6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Ordered Items Bar Chart */}
      <div
        className="rounded-2xl border p-5 lg:col-span-2"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <h3 className="mb-4 text-sm font-bold">{t.dashboard.topItems}</h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topItems} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis type="number" allowDecimals={false} tick={{ fill: tickColor, fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="name"
                width={120}
                tick={{ fill: tickColor, fontSize: 12 }}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" fill="#22c55e" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}