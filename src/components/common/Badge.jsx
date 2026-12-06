const STATUS_STYLES = {
  Verified: 'bg-emerald-50 text-emerald-800 ring-emerald-600/20',
  Resolved: 'bg-teal-50 text-teal-800 ring-teal-600/20',
  'Pending Review': 'bg-amber-50 text-amber-800 ring-amber-600/20',
  'Pending AI Analysis': 'bg-slate-100 text-slate-700 ring-slate-500/20',
};

const SEVERITY_STYLES = {
  Critical: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  High: 'bg-orange-50 text-orange-700 ring-orange-600/20',
  Medium: 'bg-amber-50 text-amber-800 ring-amber-600/20',
  Low: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Undetermined: 'bg-slate-100 text-slate-700 ring-slate-400/30',
};

export function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${style}`}
    >
      {status}
    </span>
  );
}

export function SeverityBadge({ severity }) {
  if (!severity) {
    return (
      <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-300">
        Unclassified
      </span>
    );
  }
  const style = SEVERITY_STYLES[severity] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${style}`}
    >
      {severity}
    </span>
  );
}

export function DemoBadge({ isDemoData }) {
  if (!isDemoData) {
    return (
      <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-900">
        User Submitted
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-inset ring-slate-300/80">
      Demonstration Data
    </span>
  );
}
