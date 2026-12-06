import {
  LayoutDashboard,
  Camera,
  Sparkles,
  History,
  Info,
  Leaf,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';

const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    hint: 'Overview & hotspots',
  },
  {
    id: 'report',
    label: 'Report an Issue',
    icon: Camera,
    hint: 'Photo & text capture',
  },
  {
    id: 'analysis',
    label: 'AI Analysis',
    icon: Sparkles,
    hint: 'Structured intelligence',
  },
  {
    id: 'history',
    label: 'Report History',
    icon: History,
    hint: 'Logs & status tracking',
  },
  {
    id: 'about',
    label: 'About',
    icon: Info,
    hint: 'Mission & architecture',
  },
];

export default function Sidebar({
  activePage,
  onNavigate,
  mobileOpen,
  onToggleMobile,
  totalReports,
}) {
  const handleSelect = (pageId) => {
    onNavigate(pageId);
    if (mobileOpen) onToggleMobile(false);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-emerald-950/10 bg-[#052e16] px-4 py-3 text-white lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-white">EcoPulse AI</p>
            <p className="text-[11px] text-emerald-200/80">Environmental Intelligence</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onToggleMobile(!mobileOpen)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-emerald-100 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-xs lg:hidden"
          onClick={() => onToggleMobile(false)}
        />
      )}

      {/* Sidebar Drawer / Fixed Rail */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col justify-between bg-[#052e16] text-emerald-50 shadow-xl transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="border-b border-emerald-800/60 px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-[#052e16] shadow-lg shadow-emerald-950/40">
                <Leaf className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold tracking-tight text-white">
                  EcoPulse AI
                </h1>
                <p className="text-xs font-medium text-emerald-300/90">
                  Civic Action Platform
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-emerald-100/75">
              From environmental problems to environmental action.
            </p>
          </div>

          {/* Primary Navigation */}
          <nav className="space-y-1.5 px-3 py-5" aria-label="Main navigation">
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300/60">
              Platform Modules
            </p>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all ${
                    isActive
                      ? 'bg-emerald-500 text-[#042412] shadow-md shadow-emerald-950/30'
                      : 'text-emerald-100/85 hover:bg-emerald-900/60 hover:text-white'
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 ${
                      isActive
                        ? 'text-[#042412]'
                        : 'text-emerald-300/80 group-hover:text-emerald-200'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="truncate text-sm font-semibold">{item.label}</span>
                      {item.id === 'history' && typeof totalReports === 'number' && (
                        <span
                          className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                            isActive
                              ? 'bg-[#052e16]/15 text-[#052e16]'
                              : 'bg-emerald-900/90 text-emerald-200'
                          }`}
                        >
                          {totalReports}
                        </span>
                      )}
                    </div>
                    <p
                      className={`truncate text-[11px] ${
                        isActive ? 'text-[#052e16]/80' : 'text-emerald-200/55'
                      }`}
                    >
                      {item.hint}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Hackathon Status Card */}
        <div className="border-t border-emerald-800/60 p-4">
          <div className="rounded-2xl bg-emerald-950/70 p-3.5 ring-1 ring-emerald-700/40">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Stage 2 Gemini AI Active</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-emerald-100/70">
              Built for <span className="font-semibold text-emerald-200">PromptWars x UDTech India</span>.
              Server-side Gemini multimodal analysis enabled.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
