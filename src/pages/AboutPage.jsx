import {
  Leaf,
  AlertTriangle,
  Camera,
  Sparkles,
  FileCheck2,
  Users,
  MapPin,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Multimodal Problem Capture',
    description:
      'Citizens submit unstructured photographs, text descriptions, and (in Stage 2) voice recordings directly from neighborhoods, markets, parks, and waterbodies.',
    icon: Camera,
  },
  {
    step: '02',
    title: 'Gemini Environmental Intelligence',
    description:
      'In Stage 2, server-side Gemini multimodal analysis classifies the issue type, assesses severity, attaches a confidence indicator, and proposes actionable remediation steps.',
    icon: Sparkles,
  },
  {
    step: '03',
    title: 'Structured Civic Action',
    description:
      'Reports convert into verified incident records, hotspot analytics, and formatted municipal complaint drafts ready for rapid cleanup and accountability.',
    icon: FileCheck2,
  },
];

const SOCIETAL_BENEFITS = [
  {
    title: 'Faster Municipal Response',
    description:
      'Eliminates ambiguity in citizen complaints by routing classified, severity-ranked incidents to the right sanitation or pollution department.',
    icon: TrendingUp,
  },
  {
    title: 'Data-Driven Hotspot Detection',
    description:
      'Aggregates recurring waste and plastic accumulation points into visible hotspot zones for preventive infrastructure planning.',
    icon: MapPin,
  },
  {
    title: 'Accessible Citizen Empowerment',
    description:
      'Lowers the barrier to environmental reporting so anyone can turn a quick photo or short observation into an actionable civic record.',
    icon: Users,
  },
  {
    title: 'Transparent Resolution Tracking',
    description:
      'Tracks every incident from submission through verification and final cleanup, building public trust in urban environmental governance.',
    icon: ShieldCheck,
  },
];

export default function AboutPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Hero Banner */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#052e16] via-[#064e3b] to-[#047857] p-7 text-white shadow-lg sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-white/15">
          <Leaf className="h-3.5 w-3.5" />
          PromptWars x UDTech India AI Innovation Hackathon
        </div>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          EcoPulse AI
        </h2>
        <p className="mt-2 text-lg font-medium text-emerald-200">
          From environmental problems to environmental action.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
          EcoPulse AI is a Gemini-powered environmental intelligence platform designed to transform
          everyday citizen observations—photographs, text notes, and upcoming voice recordings—into
          structured incident reports with actionable recommendations.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('report')}
            className="rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-bold text-[#052e16] transition hover:bg-emerald-300"
          >
            Report an Environmental Issue
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
          >
            Explore Dashboard
          </button>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 ring-1 ring-amber-200">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">The Environmental Problem</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Across urban and peri-urban communities, critical issues such as{' '}
              <strong className="text-slate-800">
                illegal garbage dumping, plastic pollution, overflowing dustbins, water pollution,
                and improper waste disposal
              </strong>{' '}
              are frequently shared through unstructured photographs, informal voice notes, and brief
              text descriptions. Because this information arrives in fragmented formats without
              classification, severity triage, or clear department routing, actionable cleanup rarely
              happens in time.
            </p>
          </div>
        </div>
      </section>

      {/* How EcoPulse AI Works */}
      <section className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">How EcoPulse AI Works</h3>
          <p className="mt-1 text-sm text-slate-600">
            A three-stage pipeline turning raw field observations into verified remediation.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-700">
                    STAGE {item.step}
                  </span>
                </div>
                <h4 className="mt-4 text-base font-bold text-slate-900">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Societal Benefits */}
      <section className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Societal &amp; Civic Impact</h3>
          <p className="mt-1 text-sm text-slate-600">
            Designed for municipalities, citizen volunteers, campus sustainability teams, and
            environmental NGOs.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {SOCIETAL_BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#052e16] text-emerald-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{benefit.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
