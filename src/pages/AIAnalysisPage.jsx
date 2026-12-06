import { useState } from 'react';
import {
  Sparkles,
  ShieldAlert,
  Gauge,
  ListChecks,
  CheckCircle2,
  FileText,
  MapPin,
  Clock,
  Info,
  Leaf,
  AlertTriangle,
} from 'lucide-react';
import { DemoBadge, SeverityBadge, StatusBadge } from '../components/common/Badge';
import ComplaintModal from '../components/common/ComplaintModal';
import { REPORT_STATUSES } from '../data/demoReports';

export default function AIAnalysisPage({
  reports,
  selectedReportId,
  onSelectReportId,
  onUpdateStatus,
  onNavigate,
}) {
  const [complaintTarget, setComplaintTarget] = useState(null);

  const activeReport =
    reports.find((r) => r.id === selectedReportId) ||
    reports.find((r) => r.isDemoData) ||
    reports[0] ||
    null;

  if (!activeReport) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-base font-semibold text-slate-800">No reports available to inspect.</p>
        <button
          type="button"
          onClick={() => onNavigate('report')}
          className="mt-4 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white"
        >
          Report an Issue
        </button>
      </div>
    );
  }

  const isPendingAi =
    activeReport.status === 'Pending AI Analysis' ||
    (!activeReport.category && activeReport.confidence === null);

  return (
    <div className="space-y-6">
      {/* Header + Report Switcher */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-semibold text-emerald-900">
            Structured Environmental Intelligence
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            AI Incident Analysis
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Inspect structured classification, severity, confidence indicators, and civic action
            recommendations.
          </p>
        </div>

        <div className="w-full lg:w-80">
          <label
            htmlFor="analysis-report-select"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Inspecting Report
          </label>
          <select
            id="analysis-report-select"
            value={activeReport.id}
            onChange={(e) => onSelectReportId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 shadow-xs focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
          >
            {reports.map((report) => (
              <option key={report.id} value={report.id}>
                {report.id} — {report.title.slice(0, 42)}
                {report.title.length > 42 ? '...' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Data Origin Banner */}
      {activeReport.isDemoData ? (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/75 px-4 py-3 text-xs text-emerald-950">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <p>
            <strong>Sample Demonstration Data:</strong> This pre-loaded record illustrates the
            structured EcoPulse AI report format. Submit a new report to view live Gemini analysis.
          </p>
        </div>
      ) : activeReport.isAiAnalyzed ? (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-950">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <p>
            <strong>Live Gemini AI Analysis:</strong> Generated via{' '}
            <span className="font-mono font-semibold">
              {activeReport.modelUsed || 'gemini-4-hydrogen'}
            </span>{' '}
            ({activeReport.sourceType}). AI triage is preliminary and has not been independently
            verified on-site.
          </p>
        </div>
      ) : (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            <strong>Pending Gemini Analysis:</strong> This saved submission has not been analyzed by
            Gemini yet. No simulated AI scores or fake classifications have been fabricated.
          </p>
        </div>
      )}

      {/* Main Analysis Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column: Visual Evidence & Description */}
        <div className="space-y-6 lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
            {activeReport.imageUrl ? (
              <img
                src={activeReport.imageUrl}
                alt={activeReport.title}
                className="max-h-80 w-full border-b border-slate-100 object-cover"
              />
            ) : (
              <div className="flex h-44 items-center justify-center border-b border-slate-100 bg-slate-50 text-xs text-slate-500">
                No image attached to this report
              </div>
            )}

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-emerald-700">
                  {activeReport.id}
                </span>
                <DemoBadge isDemoData={activeReport.isDemoData} />
                <StatusBadge status={activeReport.status} />
              </div>

              <h3 className="mt-2.5 text-xl font-bold text-slate-900">{activeReport.title}</h3>

              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                  {activeReport.location}
                </span>
                <span>
                  {new Date(activeReport.createdAt).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </span>
              </div>

              <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Description
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {activeReport.description}
                  </p>
                </div>

                {activeReport.aiSummary && (
                  <div className="rounded-xl bg-[#f4f7f5] p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                      <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
                      Structured AI Observation
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {activeReport.aiSummary}
                    </p>
                  </div>
                )}

                {activeReport.environmentalImpact && (
                  <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                      <Leaf className="h-3.5 w-3.5 text-emerald-700" />
                      Environmental Impact Assessment
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {activeReport.environmentalImpact}
                    </p>
                  </div>
                )}

                {activeReport.uncertaintyNotes && (
                  <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-700" />
                      Evidence &amp; Uncertainty Notes
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-amber-950/90">
                      {activeReport.uncertaintyNotes}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Recommended Actions */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2">
              <ListChecks className="h-5 w-5 text-emerald-700" />
              <h3 className="text-base font-bold text-slate-900">Recommended Actions</h3>
            </div>

            {isPendingAi || !activeReport.recommendedActions?.length ? (
              <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">
                Recommended civic &amp; remediation actions will populate automatically once the
                Gemini API integration is connected in Stage 2.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {activeReport.recommendedActions.map((action, index) => (
                  <div
                    key={action.id || index}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-[#f8faf9] p-4"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white tabular-nums">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{action.title}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-900">
                          {action.priority}
                        </span>
                        <span className="text-slate-500">Assigned: {action.department}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Classification, Severity, Confidence, Verification & Complaint */}
        <div className="space-y-5">
          {/* Category & Severity Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Environmental Issue Category
              </p>
              <p className="mt-1.5 text-base font-bold text-slate-900">
                {activeReport.category || 'Awaiting Gemini Classification'}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <ShieldAlert className="h-3.5 w-3.5 text-emerald-700" />
                  Severity Classification
                </p>
                <SeverityBadge severity={activeReport.severity} />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {activeReport.severity
                  ? `Classified as ${activeReport.severity} priority based on ecological and public health exposure.`
                  : 'Severity will be evaluated once Gemini multimodal analysis runs.'}
              </p>
            </div>

            {/* AI Confidence Indicator */}
            <div className="border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Gauge className="h-3.5 w-3.5 text-emerald-700" />
                  AI Confidence Indicator
                </p>
                <span className="text-sm font-extrabold text-slate-900 tabular-nums">
                  {activeReport.confidence !== null && activeReport.confidence !== undefined
                    ? `${activeReport.confidence}%`
                    : 'Pending'}
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-300"
                  style={{
                    width:
                      activeReport.confidence !== null && activeReport.confidence !== undefined
                        ? `${activeReport.confidence}%`
                        : '0%',
                  }}
                />
              </div>
              <p className="mt-2 text-[11px] text-slate-500">
                {activeReport.confidence !== null && activeReport.confidence !== undefined
                  ? activeReport.isDemoData
                    ? 'Demonstration confidence score reflecting visual + textual alignment.'
                    : 'Model-reported evidentiary confidence (does not imply independent verification).'
                  : 'Confidence indicator remains empty until Gemini analysis completes.'}
              </p>
            </div>
          </div>

          {/* Verification Status Card */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              <h3 className="text-sm font-bold text-slate-900">Verification Status</h3>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Reviewers can update incident status directly in local storage.
            </p>
            <div className="mt-3 flex items-center justify-between gap-3">
              <StatusBadge status={activeReport.status} />
              <select
                value={activeReport.status}
                onChange={(e) => onUpdateStatus(activeReport.id, e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15"
              >
                {REPORT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Generate Complaint Action Card */}
          <div className="rounded-2xl border border-emerald-900/15 bg-gradient-to-br from-[#064e3b] to-[#052e16] p-5 text-white shadow-sm">
            <h3 className="text-base font-bold">Ready for Civic Action?</h3>
            <p className="mt-1 text-xs leading-relaxed text-emerald-100/80">
              Compile this structured incident report into a formal municipal complaint letter ready
              for copy or download.
            </p>
            <button
              type="button"
              onClick={() => setComplaintTarget(activeReport)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-bold text-[#052e16] transition hover:bg-emerald-300"
            >
              <FileText className="h-4 w-4" />
              Generate Complaint
            </button>
          </div>
        </div>
      </div>

      {complaintTarget && (
        <ComplaintModal
          report={complaintTarget}
          onClose={() => setComplaintTarget(null)}
        />
      )}
    </div>
  );
}
