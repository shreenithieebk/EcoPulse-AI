import { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  RotateCcw,
  Eye,
  Sparkles,
  MapPin,
  Calendar,
} from 'lucide-react';
import { DemoBadge, SeverityBadge, StatusBadge } from '../components/common/Badge';
import { ISSUE_CATEGORIES, REPORT_STATUSES } from '../data/demoReports';

export default function ReportHistoryPage({
  reports,
  onSelectReportDetails,
  onOpenAnalysis,
  onResetDemoData,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredReports = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return [...reports]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .filter((report) => {
        const matchesCategory =
          selectedCategory === 'All'
            ? true
            : selectedCategory === 'Unclassified'
              ? !report.category
              : report.category === selectedCategory;

        const matchesStatus =
          selectedStatus === 'All' ? true : report.status === selectedStatus;

        const matchesQuery =
          !query ||
          report.id.toLowerCase().includes(query) ||
          report.title.toLowerCase().includes(query) ||
          report.description.toLowerCase().includes(query) ||
          report.location.toLowerCase().includes(query) ||
          (report.category || '').toLowerCase().includes(query);

        return matchesCategory && matchesStatus && matchesQuery;
      });
  }, [reports, searchQuery, selectedCategory, selectedStatus]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-900">
            LocalStorage Incident Archive
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Report History
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Search, filter, and inspect submitted environmental reports and demonstration records.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetDemoData}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
      </div>

      {/* Search & Filters */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="relative md:col-span-1">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ID, location, description..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            />
          </div>

          <div className="relative">
            <Filter className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by environmental category"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-sm font-medium text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            >
              <option value="All">All Categories</option>
              {ISSUE_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
              <option value="Unclassified">Pending AI Classification</option>
            </select>
          </div>

          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              aria-label="Filter by report status"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
            >
              <option value="All">All Statuses</option>
              {REPORT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing <strong className="text-slate-800 tabular-nums">{filteredReports.length}</strong>{' '}
            of <strong className="text-slate-800 tabular-nums">{reports.length}</strong> reports
          </span>
          {(searchQuery || selectedCategory !== 'All' || selectedStatus !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedStatus('All');
              }}
              className="font-semibold text-emerald-700 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Report List */}
      {filteredReports.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-sm font-semibold text-slate-800">No matching reports found</p>
          <p className="mt-1 text-xs text-slate-500">
            Try adjusting your search query or clearing the category and status filters.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredReports.map((report) => (
            <article
              key={report.id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-emerald-200 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4 min-w-0">
                {report.imageUrl ? (
                  <img
                    src={report.imageUrl}
                    alt={report.title}
                    className="h-20 w-28 shrink-0 rounded-xl border border-slate-200 object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-[11px] font-medium text-slate-400">
                    No Image
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-700">
                      {report.id}
                    </span>
                    <DemoBadge isDemoData={report.isDemoData} />
                    <StatusBadge status={report.status} />
                    <SeverityBadge severity={report.severity} />
                  </div>

                  <h3 className="mt-1.5 truncate text-base font-bold text-slate-900">
                    {report.title}
                  </h3>

                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">
                    {report.description}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-emerald-800">
                      {report.category || 'Pending Gemini Classification'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {report.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(report.createdAt).toLocaleDateString('en-IN', {
                        dateStyle: 'medium',
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end lg:flex-row">
                <button
                  type="button"
                  onClick={() => onSelectReportDetails(report)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Details
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAnalysis(report.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  AI Analysis
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
