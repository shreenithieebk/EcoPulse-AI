export const ISSUE_CATEGORIES = [
  'Illegal Garbage Dumping',
  'Plastic Pollution',
  'Overflowing Dustbins',
  'Water Pollution',
  'Improper Waste Disposal',
];

export const SEVERITY_LEVELS = ['Critical', 'High', 'Medium', 'Low'];

export const REPORT_STATUSES = [
  'Verified',
  'Pending Review',
  'Resolved',
  'Pending AI Analysis',
];

/**
 * Generates lightweight inline SVG illustration thumbnails for demonstration reports
 * so image previews always render reliably offline without external network dependencies.
 */
function makeDemoIllustration({ bgTop, bgBottom, accent, label, badge }) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" width="640" height="380">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bgTop}"/>
          <stop offset="100%" stop-color="${bgBottom}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="380" fill="url(#g)"/>
      <circle cx="520" cy="78" r="46" fill="${accent}" opacity="0.18"/>
      <path d="M0 285 Q160 245 320 278 T640 265 L640 380 L0 380 Z" fill="#064e3b" opacity="0.22"/>
      <path d="M0 315 Q200 285 420 315 T640 305 L640 380 L0 380 Z" fill="#022c22" opacity="0.32"/>
      <rect x="32" y="28" rx="12" ry="12" width="196" height="32" fill="#022c22" opacity="0.72"/>
      <text x="48" y="49" font-family="Inter, sans-serif" font-size="13" font-weight="600" fill="#a7f3d0">${badge}</text>
      <rect x="32" y="286" rx="14" ry="14" width="576" height="62" fill="#ffffff" opacity="0.9"/>
      <text x="52" y="314" font-family="Inter, sans-serif" font-size="16" font-weight="700" fill="#064e3b">${label}</text>
      <text x="52" y="335" font-family="Inter, sans-serif" font-size="12" fill="#475569">Sample Demonstration Visual — EcoPulse AI Field Snapshot</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const DEMO_REPORTS = [
  {
    id: 'ECO-DEMO-101',
    isDemoData: true,
    title: 'Mixed Municipal & Construction Dumping Along Canal Embankment',
    category: 'Illegal Garbage Dumping',
    description:
      'Large piles of unsegregated household trash and broken concrete debris dumped overnight beside the Adyar canal footpath near the bus stop, blocking storm drainage.',
    aiSummary:
      'Structured visual & text classification identifies chronic unauthorized open dumping adjacent to an active urban drainage channel, posing immediate runoff blockage and leachate risks.',
    location: 'Adyar Canal Bank Road, Ward 172, Chennai',
    hotspotZone: 'Adyar Canal Corridor',
    createdAt: '2026-12-05T08:40:00.000Z',
    severity: 'Critical',
    confidence: 94,
    status: 'Verified',
    sourceType: 'Photo + Text',
    imageUrl: makeDemoIllustration({
      bgTop: '#ecfdf5',
      bgBottom: '#a7f3d0',
      accent: '#dc2626',
      label: 'Illegal Garbage Dumping — Canal Embankment',
      badge: 'DEMO SNAPSHOT #101',
    }),
    recommendedActions: [
      {
        id: 'act-1',
        title: 'Dispatch heavy loader & tipper crew for immediate debris clearance before rainfall.',
        priority: 'Immediate',
        department: 'Solid Waste Management Dept.',
      },
      {
        id: 'act-2',
        title: 'Install solar-powered night CCTV & no-dumping warning signage at canal entry.',
        priority: 'Short-term',
        department: 'Municipal Enforcement Wing',
      },
      {
        id: 'act-3',
        title: 'Clear adjoining stormwater grate to prevent localized waterlogging.',
        priority: 'Immediate',
        department: 'Stormwater & Drainage Division',
      },
    ],
  },
  {
    id: 'ECO-DEMO-102',
    isDemoData: true,
    title: 'Single-Use Plastic Accumulation in Stormwater Inlet',
    category: 'Plastic Pollution',
    description:
      'Hundreds of discarded PET bottles, carry bags, and multi-layer packaging trapped along the lake feeder inlet grate after weekend market activity.',
    aiSummary:
      'High-density single-use plastic accumulation detected at a surface water intake structure, risking microplastic transport into the downstream lake ecosystem.',
    location: 'Bellandur Lake Feeder Drain, Bengaluru',
    hotspotZone: 'Bellandur Lake Basin',
    createdAt: '2026-12-04T14:20:00.000Z',
    severity: 'High',
    confidence: 91,
    status: 'Verified',
    sourceType: 'Photo + Text',
    imageUrl: makeDemoIllustration({
      bgTop: '#f0fdf4',
      bgBottom: '#bbf7d0',
      accent: '#ea580c',
      label: 'Plastic Pollution — Feeder Inlet',
      badge: 'DEMO SNAPSHOT #102',
    }),
    recommendedActions: [
      {
        id: 'act-1',
        title: 'Deploy floating trash boom and manual skimming team at the inlet screen.',
        priority: 'Immediate',
        department: 'Lakes & Waterbodies Authority',
      },
      {
        id: 'act-2',
        title: 'Channel recovered PET & HDPE waste to authorized dry-waste collection center.',
        priority: 'Short-term',
        department: 'Material Recovery Facility',
      },
      {
        id: 'act-3',
        title: 'Conduct plastic ban compliance inspection at adjacent weekend market stalls.',
        priority: 'Preventive',
        department: 'Pollution Control Taskforce',
      },
    ],
  },
  {
    id: 'ECO-DEMO-103',
    isDemoData: true,
    title: 'Overflowing Commercial Market Community Bins',
    category: 'Overflowing Dustbins',
    description:
      'Three twin-bin community containers outside the vegetable market have been overflowing onto the sidewalk since yesterday morning, attracting stray animals and creating odor.',
    aiSummary:
      'Capacity overflow in high-footfall commercial zone indicates missed collection frequency and insufficient wet-waste bin volume.',
    location: 'Dadar West Market Lane, Mumbai',
    hotspotZone: 'Dadar Commercial Hub',
    createdAt: '2026-12-03T11:15:00.000Z',
    severity: 'High',
    confidence: 89,
    status: 'Resolved',
    sourceType: 'Photo + Text',
    imageUrl: makeDemoIllustration({
      bgTop: '#ecfeff',
      bgBottom: '#a5f3fc',
      accent: '#059669',
      label: 'Overflowing Dustbins — Market Lane',
      badge: 'DEMO SNAPSHOT #103',
    }),
    recommendedActions: [
      {
        id: 'act-1',
        title: 'Increase compactor collection schedule from once daily to twice daily during market hours.',
        priority: 'Immediate',
        department: 'Ward Sanitation Office',
      },
      {
        id: 'act-2',
        title: 'Add dedicated green organic-waste bins for vendor vegetable trimmings.',
        priority: 'Short-term',
        department: 'Market Committee & SWM',
      },
    ],
  },
  {
    id: 'ECO-DEMO-104',
    isDemoData: true,
    title: 'Chemical Frothing & Dark Effluent Discharge in River Channel',
    category: 'Water Pollution',
    description:
      'Noticeable white foam and dark discolored water flowing from an unmarked side culvert into the urban river stretch with strong chemical odor.',
    aiSummary:
      'Potential untreated industrial or commercial effluent discharge flagged as high environmental priority requiring water sampling and upstream source tracing.',
    location: 'Sabarmati Downstream Culvert 4, Ahmedabad',
    hotspotZone: 'Sabarmati South Stretch',
    createdAt: '2026-12-02T07:50:00.000Z',
    severity: 'Critical',
    confidence: 96,
    status: 'Verified',
    sourceType: 'Photo + Text',
    imageUrl: makeDemoIllustration({
      bgTop: '#eff6ff',
      bgBottom: '#bfdbfe',
      accent: '#dc2626',
      label: 'Water Pollution — Effluent Culvert',
      badge: 'DEMO SNAPSHOT #104',
    }),
    recommendedActions: [
      {
        id: 'act-1',
        title: 'Collect water samples immediately for BOD, COD, and heavy metal lab testing.',
        priority: 'Immediate',
        department: 'State Pollution Control Board',
      },
      {
        id: 'act-2',
        title: 'Trace culvert connection to upstream commercial/dyeing units and verify ETP logs.',
        priority: 'Immediate',
        department: 'Industrial Compliance Cell',
      },
      {
        id: 'act-3',
        title: 'Issue public advisory against downstream water contact until test results clear.',
        priority: 'Short-term',
        department: 'Municipal Health & Safety',
      },
    ],
  },
  {
    id: 'ECO-DEMO-105',
    isDemoData: true,
    title: 'Unsegregated E-Waste & Biomedical Wrappers Near Clinic',
    category: 'Improper Waste Disposal',
    description:
      'Discarded packaging, expired blister packs, and broken electronic cables mixed into regular residential dry waste bags beside the corner transformer.',
    aiSummary:
      'Hazardous and electronic waste co-mingled with municipal solid waste creates toxic leaching risk and occupational hazards for sanitation workers.',
    location: 'Koramangala 4th Block Cross Road, Bengaluru',
    hotspotZone: 'Koramangala Civic Zone',
    createdAt: '2026-12-01T16:10:00.000Z',
    severity: 'Medium',
    confidence: 86,
    status: 'Pending Review',
    sourceType: 'Photo + Text',
    imageUrl: makeDemoIllustration({
      bgTop: '#f8fafc',
      bgBottom: '#cbd5e1',
      accent: '#d97706',
      label: 'Improper Waste Disposal — Mixed E-Waste',
      badge: 'DEMO SNAPSHOT #105',
    }),
    recommendedActions: [
      {
        id: 'act-1',
        title: 'Route specialized hazardous-waste pickup team to prevent compaction with regular trash.',
        priority: 'Immediate',
        department: 'Hazardous & E-Waste Cell',
      },
      {
        id: 'act-2',
        title: 'Audit nearby commercial establishments for mandatory waste-segregation compliance.',
        priority: 'Short-term',
        department: 'Zone Health Inspector',
      },
    ],
  },
  {
    id: 'ECO-DEMO-106',
    isDemoData: true,
    title: 'Post-Event Plastic Cups & Food Containers in Public Park',
    category: 'Plastic Pollution',
    description:
      'Public lawn littered with disposable plastic plates, water pouches, and wrappers following an unpermitted evening gathering; bins at north gate untouched.',
    aiSummary:
      'Dispersed lightweight plastic litter in an urban green space requiring rapid manual sweep before wind dispersion.',
    location: 'Lodhi Sector Community Park, New Delhi',
    hotspotZone: 'Central Green Belt',
    createdAt: '2026-11-29T09:05:00.000Z',
    severity: 'Low',
    confidence: 88,
    status: 'Resolved',
    sourceType: 'Photo + Text',
    imageUrl: makeDemoIllustration({
      bgTop: '#f0fdf4',
      bgBottom: '#dcfce7',
      accent: '#10b981',
      label: 'Plastic Pollution — Community Park Lawn',
      badge: 'DEMO SNAPSHOT #106',
    }),
    recommendedActions: [
      {
        id: 'act-1',
        title: 'Assign morning park sanitation crew for full perimeter litter sweep and sorting.',
        priority: 'Immediate',
        department: 'Horticulture & Parks Dept.',
      },
      {
        id: 'act-2',
        title: 'Place high-visibility dual-stream bins near central lawn seating clusters.',
        priority: 'Preventive',
        department: 'Civic Amenities Division',
      },
    ],
  },
];
