import { X, MapPin, Calendar, Sparkles, Trash2, CheckCircle2 } from 'lucide-react';
import { DemoBadge, SeverityBadge, StatusBadge } from './Badge';
import { REPORT_STATUSES } from '../../data/demoReports';

export default function ReportDetailModal({
  report,
  onClose,
  onOpenAnalysis,
  onUpdateStatus,
  onDelete,
}) {
  if (!report) return null;

  const formattedDate = new Date(report.createdAt).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-detail-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-xs">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-emerald-700">{report.id}</span>
              <DemoBadge isDemoData={report.isDemoData} />
              <StatusBadge status={report.status} />
            </div>
            <h2
              id="report-detail-title"
              className="mt-1.5 text-lg font-bold text-slate-900"
            >
              {report.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close details modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6">
          {report.imageUrl ? (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <img
                src={report.imageUrl}
                alt={report.title}
                className="max-h-72 w-full object-cover"
              />
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-500">
              {report.imageOmittedDueToQuota
                ? 'Image preview was omitted from browser storage due to quota limits.'
                : 'No image attached to this report.'}
            </div>
          )}

          <div className="grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Location
                </p>
                <p className="font-medium text-slate-800">{report.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Reported On
                </p>
                <p className="font-medium text-slate-800">{formattedDate}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Category
              </p>
              <p className="mt-0.5 font-medium text-slate-800">
                {report.category || 'Pending Gemini Classification'}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Severity
              </p>
              <div className="mt-1">
                <SeverityBadge severity={report.severity} />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Field Description
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {report.description}
            </p>
          </div>

          {/* Update Status */}
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Update Report Status</span>
              </div>
              <select
                value={report.status}
                onChange={(e) => onUpdateStatus(report.id, e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                {REPORT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-6 py-4">
          {!report.isDemoData ? (
            <button
              type="button"
              onClick={() => {
                onDelete(report.id);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50"
            >
              <Trash2 className="h-4 w-4" />
              Delete Report
            </button>
          ) : (
            <span className="text-xs text-slate-500">
              Sample demonstration record (read-only deletion protected)
            </span>
          )}

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenAnalysis(report.id);
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-emerald-800"
            >
              <Sparkles className="h-4 w-4" />
              View AI Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
