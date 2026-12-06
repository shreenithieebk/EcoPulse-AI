export default function StatCard({ title, value, subtitle, icon: Icon, tone = 'emerald' }) {
  const toneMap = {
    emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
    forest: 'bg-[#052e16]/10 text-[#064e3b] ring-emerald-900/15',
    teal: 'bg-teal-50 text-teal-700 ring-teal-200/80',
    amber: 'bg-amber-50 text-amber-700 ring-amber-200/80',
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 tabular-nums">
            {value}
          </p>
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${
            toneMap[tone] || toneMap.emerald
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {subtitle && <p className="mt-3 text-xs text-slate-500">{subtitle}</p>}
    </div>
  );
}
