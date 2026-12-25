export type ProductCategory = 'All' | 'Finance & Data' | 'AI & Research' | 'Platforms' | 'IoT & Tools';

export interface SalneraProduct {
  id: string;
  code: string;
  title: string;
  category: Exclude<ProductCategory, 'All'>;
  status: 'Flagship' | 'Production' | 'Prototype' | 'Research';
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Pillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
}

export interface Principle {
  code: string;
  title: string;
  description: string;
}

export const COMPANY = {
  name: 'SALNERA',
  tagline: 'Data · Automation · AI · Engineering',
  headline: 'Practical sovereign technology for real-world workflows.',
  subheadline:
    'SALNERA designs, engineers, and deploys resilient systems connecting financial data, intelligent automation, applied AI, and physical hardware — built private-first for real organizations.',
  location: 'Nigeria · Operating Globally',
  email: 'abubakarrabiusalihawa@gmail.com',
  phone: '+234 806 170 0916',
  whatsappUrl: 'https://wa.me/2348061700916',
  githubUrl: 'https://github.com/abubakar-r-salihawa',
  linkedinUrl: 'https://www.linkedin.com/in/abubakar-rabiu-salihawa-540150324/',
  founderUrl: 'https://abubakar-salihawa.vercel.app',
  founderName: 'Abubakar Rabiu Salihawa',
  founderRole: 'Founder & Principal Systems Engineer',
};

export const METRICS = [
  { value: '04', label: 'Core Operating Pillars', detail: 'Data · Automation · AI · Engineering' },
  { value: '08+', label: 'Built Systems & Products', detail: 'Finance, AI, web platforms & IoT' },
  { value: '100%', label: 'Offline-Ready Core', detail: 'Local execution for sensitive ledgers' },
  { value: '2025', label: 'Founded', detail: 'Engineered in Nigeria for global scale' },
];

export const PILLARS: Pillar[] = [
  {
    index: '01',
    title: 'Data & Financial Automation',
    subtitle: 'Reconciliation, payroll & ledger integrity',
    description:
      'High-accuracy matching engines, Nigerian PAYE tax calculators, and automated variance reporting built to run privately offline without leaking sensitive records.',
    capabilities: ['Bank-to-Ledger Recon', 'PAYE & Payroll Engines', 'Variance Auditing', 'Excel / CSV Pipelines'],
  },
  {
    index: '02',
    title: 'Applied AI & Intelligence',
    subtitle: 'Practical models for safety & decisions',
    description:
      'Goal-driven machine learning, local AI workflows, route-safety prediction, and quantitative calibration priors engineered for reliability rather than hype.',
    capabilities: ['Local LLM Workflows', 'Anomaly & Fraud Detection', 'Route-Safety AI', 'Calibration Research'],
  },
  {
    index: '03',
    title: 'Full-Stack Platforms',
    subtitle: 'Production web & mobile software',
    description:
      'End-to-end commercial platforms, enterprise portals, and API-backed applications built with modern TypeScript, React, Next.js, FastAPI, and PostgreSQL.',
    capabilities: ['Web & Mobile Commerce', 'FastAPI Microservices', 'PostgreSQL / Supabase', 'Admin Dashboards'],
  },
  {
    index: '04',
    title: 'Engineering & IoT Systems',
    subtitle: 'Hardware meets intelligent software',
    description:
      'Bridging mechanical and marine engineering discipline with embedded firmware, ESP32 automation, telemetry acquisition, and real-time physics tooling.',
    capabilities: ['ESP32 Automation', 'Voice & BLE Control', 'Telemetry Tooling', 'Industrial Workflows'],
  },
];

export const PRODUCTS: SalneraProduct[] = [
  {
    id: 'salnera-recon',
    code: 'SLN-01',
    title: 'SALNERA Recon',
    category: 'Finance & Data',
    status: 'Flagship',
    summary:
      'Offline-first Python suite unifying bank-to-ledger reconciliation, Nigerian PAYE tax computation, and beginning-to-ending variance analysis in one private workflow.',
    highlights: [
      'Automatic CSV/Excel statement vs. general ledger matching',
      '100% offline processing — zero external data leakage',
      'Exportable reconciliation & PAYE compliance schedules',
    ],
    stack: ['Python', 'Pandas', 'Excel Engine', 'Automated Tests'],
    githubUrl: 'https://github.com/abubakar-r-salihawa/salnera-recon',
  },
  {
    id: 'ai-guardian',
    code: 'SLN-02',
    title: 'AI Guardian Nigeria',
    category: 'AI & Research',
    status: 'Prototype',
    summary:
      'Applied AI route-safety intelligence system combining risk signals, spatial awareness, and predictive safety advisories for corridor transit.',
    highlights: [
      'Multi-factor route risk evaluation architecture',
      'Structured technical blueprint for real-world deployment',
      'Designed for low-bandwidth mobile environments',
    ],
    stack: ['Python', 'Applied AI', 'Geospatial', 'FastAPI'],
    githubUrl: 'https://github.com/abubakar-r-salihawa/ai-guardian',
  },
  {
    id: 'ecocycle-solutions',
    code: 'SLN-03',
    title: 'EcoCycle Solutions',
    category: 'Platforms',
    status: 'Production',
    summary:
      'Modern full-stack circular-economy platform powering sustainability operations, digital service workflows, and responsive customer engagement.',
    highlights: [
      'Production Next.js App Router architecture',
      'Structured database schema and fast edge delivery',
      'Clean responsive web experience across devices',
    ],
    stack: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/abubakar-r-salihawa/ecocylesolutions-web',
    liveUrl: 'https://ecocylesolutions-web.vercel.app',
  },
  {
    id: 'zarahs-store',
    code: 'SLN-04',
    title: "Zarah's Store",
    category: 'Platforms',
    status: 'Production',
    summary:
      'Full-stack retail storefront and mobile-ready commerce platform built for fast catalog browsing, order management, and real-time inventory control.',
    highlights: [
      'Supabase-backed inventory & order workflows',
      'Cross-platform web and mobile packaging',
      'Optimized checkout and storefront experience',
    ],
    stack: ['React', 'Supabase', 'Capacitor', 'Tailwind CSS'],
    githubUrl: 'https://github.com/abubakar-r-salihawa/zarahs-store',
    liveUrl: 'https://zarahs-store.vercel.app',
  },
  {
    id: 'ocpd-quantum',
    code: 'SLN-05',
    title: 'OCPD Quantum Calibration',
    category: 'AI & Research',
    status: 'Research',
    summary:
      'Optimum-centred protection–damage priors for adaptive virtual quantum calibration under hardware drift, leakage, and incomplete metadata.',
    highlights: [
      'Formal probabilistic calibration framework',
      'Resilient under noisy drift and partial telemetry',
      'Reproducible scientific code & research artifacts',
    ],
    stack: ['Python', 'NumPy', 'SciPy', 'Optimization'],
    githubUrl: 'https://github.com/abubakar-r-salihawa/ocpd-quantum-calibration',
  },
  {
    id: 'mediasniffer-pro',
    code: 'SLN-06',
    title: 'MediaSniffer Pro',
    category: 'IoT & Tools',
    status: 'Production',
    summary:
      'FastAPI-powered media detection and processing application featuring stream inspection, quality selection, and real-time progress tracking.',
    highlights: [
      'Modular asynchronous Python API backend',
      'Granular format & resolution selection pipeline',
      'Live progress telemetry for end-users',
    ],
    stack: ['Python', 'FastAPI', 'REST APIs', 'Async I/O'],
    githubUrl: 'https://github.com/abubakar-r-salihawa/mediasniffer-pro',
  },
  {
    id: 'esp32-smart-home',
    code: 'SLN-07',
    title: 'ESP32 Smart Home',
    category: 'IoT & Tools',
    status: 'Prototype',
    summary:
      'Embedded IoT home automation prototype enabling reliable Bluetooth and voice-driven control of connected electrical appliances.',
    highlights: [
      'Low-latency local ESP32 microcontroller firmware',
      'Dual Bluetooth & voice command dispatch',
      'Direct hardware-to-software bridge',
    ],
    stack: ['ESP32', 'C++ / Arduino', 'Bluetooth', 'IoT'],
    githubUrl: 'https://github.com/abubakar-r-salihawa/esp32-smart-home',
  },
  {
    id: 'elastic-strings-lab',
    code: 'SLN-08',
    title: 'Elastic Strings Lab',
    category: 'IoT & Tools',
    status: 'Production',
    summary:
      'Interactive real-time physics and gesture simulation exploring elastic wave behavior, tension dynamics, and responsive visual feedback.',
    highlights: [
      'Real-time numerical simulation loop',
      'Interactive gesture and parameter controls',
      'Built for visual intuition and engineering demos',
    ],
    stack: ['JavaScript', 'Physics Engine', 'Canvas / Web'],
    githubUrl: 'https://github.com/abubakar-r-salihawa/elastic-strings-lab',
  },
];

export const ARCHITECTURE_LAYERS = [
  {
    tier: 'L4',
    name: 'Applied AI & Decision Layer',
    detail: 'Local LLM agents, anomaly detection, route-safety priors & adaptive calibration.',
    accent: 'gold' as const,
  },
  {
    tier: 'L3',
    name: 'Automation & Workflow Engine',
    detail: 'Deterministic matching rules, PAYE tax schedules, FastAPI orchestration & queues.',
    accent: 'emerald' as const,
  },
  {
    tier: 'L2',
    name: 'Data Integrity & Ledger Store',
    detail: 'Auditable CSV/Excel ingestion, PostgreSQL/Supabase schemas & offline local storage.',
    accent: 'neutral' as const,
  },
  {
    tier: 'L1',
    name: 'Field, Web & Hardware Interface',
    detail: 'ESP32 embedded nodes, responsive web apps, mobile stores & desktop utilities.',
    accent: 'muted' as const,
  },
];

export const PRINCIPLES: Principle[] = [
  {
    code: 'P01',
    title: 'Sovereign & Private by Default',
    description:
      'Sensitive financial records and operational data stay under your control. Core tools like SALNERA Recon execute 100% offline with zero forced cloud lock-in.',
  },
  {
    code: 'P02',
    title: 'Auditable Engineering Rigor',
    description:
      'Influenced by mechanical and marine engineering discipline: clear tolerances, deterministic outputs, automated tests, and traceable variance logs.',
  },
  {
    code: 'P03',
    title: 'Modular, Extensible Stack',
    description:
      'Every product is composed from clean, swappable modules — adapt tax brackets, charts of accounts, APIs, or sensors without rewriting the system.',
  },
  {
    code: 'P04',
    title: 'Built for Real Constraints',
    description:
      'Engineered for real teams, intermittent connectivity, multi-format spreadsheets, and tight operational budgets — practical impact over vanity demos.',
  },
];
