import {
  FileCheck2,
  CheckCircle2,
  MapPin,
  Layers,
  Plus,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import StatCard from '../components/common/StatCard';
import { DemoBadge, SeverityBadge, StatusBadge } from '../components/common/Badge';
import { ISSUE_CATEGORIES } from '../data/demoReports';

const PIE_COLORS = ['#059669', '#0d9488', '#d97706', '#64748b'];

export default function DashboardPage({
  reports,
  onNavigate,
  onSelectReportDetails,
  onOpenAnalysis,
}) {
  const totalReports = reports.length;
  const verifiedReports = reports.filter((r) => r.status === 'Verified').length;
  const resolvedReports = reports.filter((r) => r.status === 'Resolved').length;

  const activeHotspotsSet = new Set(
    reports
      .filter((r) => r.status !== 'Resolved' && r.hotspotZone)
      .map((r) => r.hotspotZone)
  );
  const activeHotspots = activeHotspotsSet.size;

  const categoryData = ISSUE_CATEGORIES.map((category) => {
    const count = reports.filter((r) => r.category === category).length;
    const shortLabel = category
      .replace('Illegal Garbage Dumping', 'Garbage Dumping')
      .replace('Overflowing Dustbins', 'Overflowing Bins')
      .replace('Improper Waste Disposal', 'Improper Disposal');
    return {
      category,
      shortLabel,
      count,
    };
  });

  const extraCategories = ['Other Environmental Issue', 'Insufficient Evidence'];
  extraCategories.forEach((extraCat) => {
    const count = reports.filter((r) => r.category === extraCat).length;
    if (count > 0) {
      categoryData.push({
        category: extraCat,
        shortLabel: extraCat === 'Other Environmental Issue' ? 'Other Issue' : 'Insufficient',
        count,
      });
    }
  });

  const pendingClassificationCount = reports.filter((r) => !r.category).length;
  if (pendingClassificationCount > 0) {
    categoryData.push({
      category: 'Pending Classification',
      shortLabel: 'Pending AI',
      count: pendingClassificationCount,
    });
  }

  const statusBreakdown = [
    { name: 'Verified', value: verifiedReports },
    { name: 'Resolved', value: resolvedReports },
    {
      name: 'Pending Review',
      value: reports.filter((r) => r.status === 'Pending Review').length,
    },
    {
      name: 'Pending AI Analysis',
      value: reports.filter((r) => r.status === 'Pending AI Analysis').length,
    },
  ].filter((item) => item.value > 0);

  const recentReports = [...reports]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-900">
            Environmental Intelligence Overview
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            EcoPulse Operations Dashboard
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Real-time overview of reported environmental incidents, hotspots, and resolution progress.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('report')}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#064e3b] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#052e16]"
        >
          <Plus className="h-4 w-4" />
          Report an Issue
        </button>
      </div>

      {/* Demonstration Data Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
        <p className="leading-relaxed">
          Pre-loaded sample records are clearly marked as{' '}
          <strong>Demonstration Data</strong>. Any new incidents you submit on the{' '}
          <button
            type="button"
            onClick={() => onNavigate('report')}
            className="font-semibold underline decoration-emerald-600/50 underline-offset-2 hover:text-emerald-700"
          >
            Report an Issue
          </button>{' '}
          page are persisted in your browser&apos;s local storage and update these metrics immediately.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Reports"
          value={totalReports}
          subtitle="Demo baseline + local submissions"
          icon={Layers}
          tone="forest"
        />
        <StatCard
          title="Verified Reports"
          value={verifiedReports}
          subtitle="Confirmed environmental incidents"
          icon={FileCheck2}
          tone="emerald"
        />
        <StatCard
          title="Resolved Reports"
          value={resolvedReports}
          subtitle="Action completed & closed"
          icon={CheckCircle2}
          tone="teal"
        />
        <StatCard
          title="Active Hotspots"
          value={activeHotspots}
          subtitle="Zones with unresolved issues"
          icon={MapPin}
          tone="amber"
        />
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Category Bar Chart */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Incidents by Environmental Category
              </h3>
              <p className="text-xs text-slate-500">
                Distribution across tracked waste &amp; pollution classifications
              </p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                margin={{ top: 8, right: 12, left: -16, bottom: 16 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="shortLabel"
                  tick={{ fill: '#475569', fontSize: 11 }}
                  axisLine={{ stroke: '#cbd5e1' }}
                  tickLine={false}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                  height={48}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#475569', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#ecfdf5' }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #d1fae5',
                    boxShadow: '0 8px 20px rgba(5, 46, 22, 0.08)',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="count"
                  name="Reports"
                  fill="#059669"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Donut + Hotspots */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div>
            <h3 className="text-base font-bold text-slate-900">Report Status Mix</h3>
            <p className="text-xs text-slate-500">Current verification &amp; closure state</p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={3}
                >
                  {statusBreakdown.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={PIE_COLORS[idx % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3">
            {statusBreakdown.map((item, idx) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                  />
                  <span>{item.name}</span>
                </div>
                <span className="font-bold text-slate-900 tabular-nums">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Hotspots + Recent Incidents */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Active Hotspots Card */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <h3 className="text-base font-bold text-slate-900">Active Environmental Hotspots</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Locations with open or verified unresolved incidents
          </p>
          <div className="mt-4 space-y-3">
            {Array.from(activeHotspotsSet).length === 0 ? (
              <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
                No active unresolved hotspots at the moment.
              </p>
            ) : (
              Array.from(activeHotspotsSet).map((zone) => {
                const count = reports.filter(
                  (r) => r.hotspotZone === zone && r.status !== 'Resolved'
                ).length;
                return (
                  <div
                    key={zone}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#f8faf9] px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                      <span className="truncate text-sm font-medium text-slate-800">{zone}</span>
                    </div>
                    <span className="ml-2 shrink-0 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200 tabular-nums">
                      {count} open
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recent Incident Reports */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Incident Reports</h3>
              <p className="text-xs text-slate-500">
                Latest environmental submissions &amp; demonstration baselines
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('history')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {recentReports.map((report) => (
              <div
                key={report.id}
                className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  {report.imageUrl ? (
                    <img
                      src={report.imageUrl}
                      alt={report.title}
                      className="h-14 w-20 shrink-0 rounded-xl border border-slate-200 object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-[10px] font-medium text-slate-400">
                      No Image
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[11px] font-semibold text-emerald-700">
                        {report.id}
                      </span>
                      <DemoBadge isDemoData={report.isDemoData} />
                    </div>
                    <p className="mt-0.5 truncate text-sm font-semibold text-slate-900">
                      {report.title}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {report.category || 'Pending Classification'} • {report.location}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                  <SeverityBadge severity={report.severity} />
                  <StatusBadge status={report.status} />
                  <button
                    type="button"
                    onClick={() => onSelectReportDetails(report)}
                    className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAnalysis(report.id)}
                    className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    Analysis
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
