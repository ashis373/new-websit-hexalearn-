export type ValidationCategory = 
  | 'CONTENT_VERIFICATION' 
  | 'DEPENDENCY_AUDIT' 
  | 'SEO_INTEGRITY' 
  | 'ACCESSIBILITY_WCAG' 
  | 'TECHNICAL_BUILD' 
  | 'VISUAL_REGRESSION';

export type GateStatus = 'PASSED' | 'WARNING' | 'FAILED' | 'RUNNING';

export interface ReleaseValidationGate {
  id: string;
  category: ValidationCategory;
  name: string;
  description: string;
  status: GateStatus;
  metrics: string;
  lastChecked: string;
  details: string[];
}

export interface ReleaseCandidate {
  id: string;
  releaseTag: string;
  targetEnvironment: 'PRODUCTION' | 'STAGING';
  createdAt: string;
  createdBy: string;
  approvalStatus: 'APPROVED' | 'PENDING' | 'REJECTED';
  approvedBy?: string;
  approvedAt?: string;
  validationScore: number; // 0 - 100%
  status: 'READY_FOR_DEPLOY' | 'DEPLOYED' | 'FAILED' | 'ROLLED_BACK';
  summary: string;
  changesIncluded: string[];
}

export interface ObservabilityMetric {
  id: string;
  name: string;
  currentValue: string;
  threshold: string;
  status: 'OPTIMAL' | 'DEGRADED' | 'CRITICAL';
  telemetryType: 'PERFORMANCE' | 'ACCESSIBILITY' | 'INTEGRITY' | 'UPTIME';
  description: string;
}

export const INITIAL_VALIDATION_GATES: ReleaseValidationGate[] = [
  {
    id: 'gate-content',
    category: 'CONTENT_VERIFICATION',
    name: 'Business Facts & Verified Claims Audit',
    description: 'Verifies 100% of numerical statistics and certifications against the Content Registry.',
    status: 'PASSED',
    metrics: '6/6 Facts Verified',
    lastChecked: '2026-08-21 14:52:00',
    details: [
      '15+ Years Heritage verified against Certificate of Incorporation.',
      '120+ Clients verified against active MSA registry.',
      'ISO 9001:2015 & ISO 27001:2022 cert numbers matched with audit records.',
      'Zero unverified ROI claims detected across all 28 service pages.'
    ]
  },
  {
    id: 'gate-dependencies',
    category: 'DEPENDENCY_AUDIT',
    name: 'Multi-Page Blast Radius & Internal Linking',
    description: 'Ensures zero broken internal links between services, industries, and case studies.',
    status: 'PASSED',
    metrics: '38/38 Routes Mapped',
    lastChecked: '2026-08-21 14:52:00',
    details: [
      'All 28 Phase 3B canonical service URLs resolve cleanly.',
      'All 10 Phase 3D industry vertical routes verified.',
      'Case study cross-links mapped to corresponding practice templates.',
      'Zero orphaned navigation paths detected in MegaMenu.tsx.'
    ]
  },
  {
    id: 'gate-seo',
    category: 'SEO_INTEGRITY',
    name: 'Semantic Hierarchy & Canonical Metadata',
    description: 'Validates title tags, meta descriptions, single H1 usage, and OpenGraph tokens.',
    status: 'PASSED',
    metrics: '100% Validated',
    lastChecked: '2026-08-21 14:52:00',
    details: [
      'Single H1 per page strictly enforced.',
      'Canonical URLs match route definitions without query parameter pollution.',
      'Breadcrumb schema structured data validated for all child routes.',
      'Descriptive anchor text verified across all cross-practice links.'
    ]
  },
  {
    id: 'gate-accessibility',
    category: 'ACCESSIBILITY_WCAG',
    name: 'Universal WCAG 2.1 AA & Keyboard Navigation',
    description: 'Automated axe-core regression testing and focus state trap verification.',
    status: 'PASSED',
    metrics: '0 Critical Violations',
    lastChecked: '2026-08-21 14:52:00',
    details: [
      'Color contrast ratio ≥ 4.5:1 on all text elements across dark and light sections.',
      'Full keyboard tab-traversal confirmed with visible focus rings.',
      'ARIA expanded / controls attributes synchronized on all navigation accordions.',
      'Screen reader labels present on all interactive modal triggers.'
    ]
  },
  {
    id: 'gate-technical',
    category: 'TECHNICAL_BUILD',
    name: 'TypeScript Compilation & PHP Backend Linting',
    description: 'Executes strict type checks (npm run build) and PHP syntax validation (php -l).',
    status: 'PASSED',
    metrics: '0 Errors / 0 Warnings',
    lastChecked: '2026-08-21 14:52:00',
    details: [
      'tsc & vite build completed with 0 errors.',
      'backend/index.php, contact.php, newsletter.php passed php -l linting.',
      'Zero runtime console exceptions detected in production bundle.'
    ]
  },
  {
    id: 'gate-visual',
    category: 'VISUAL_REGRESSION',
    name: 'Design Freeze & Component Drift Check',
    description: 'Pixel-level and token comparison against the approved Homepage Freeze baseline.',
    status: 'PASSED',
    metrics: '0% Drift from Baseline',
    lastChecked: '2026-08-21 14:52:00',
    details: [
      'Homepage hero, capability visualizer, and sine wave line graphic match frozen baseline.',
      'Brand Blue (#004593), Cyan (#00d2d4), Gold (#ffcd26) tokens 100% aligned.',
      'Zero unauthorized AI-style neon gradients or layout regressions detected.'
    ]
  }
];

export const INITIAL_RELEASE_CANDIDATES: ReleaseCandidate[] = [
  {
    id: 'rc-v3.7.0',
    releaseTag: 'v3.7.0-prod',
    targetEnvironment: 'PRODUCTION',
    createdAt: '2026-08-21 14:50:00',
    createdBy: 'Release Engineer',
    approvalStatus: 'APPROVED',
    approvedBy: 'Executive Leadership Board',
    approvedAt: '2026-08-21 14:51:30',
    validationScore: 100,
    status: 'DEPLOYED',
    summary: 'Full Enterprise Architecture Release (Phases 3A through 3G complete).',
    changesIncluded: [
      'Phase 3A: Enterprise MegaMenu Navigation & Practice Taxonomies',
      'Phase 3B: 28 Canonical Service Pages Architecture',
      'Phase 3C: Enterprise Case Studies, Why HexaLearn & ISO Governance',
      'Phase 3D: 10 Priority Industry Vertical Solutions',
      'Phase 3E: Internal Control Center Platform',
      'Phase 3F: Governed Content Registry & Version Rollback',
      'Phase 3G: 6-Gate Release Validation & Observability Telemetry'
    ]
  }
];

export const INITIAL_OBSERVABILITY_METRICS: ObservabilityMetric[] = [
  {
    id: 'obs-uptime',
    name: 'Production Website Availability',
    currentValue: '99.99%',
    threshold: '≥ 99.9%',
    status: 'OPTIMAL',
    telemetryType: 'UPTIME',
    description: 'Continuous HTTP 200 response telemetry across global CDN edges.'
  },
  {
    id: 'obs-ttfb',
    name: 'Edge Time to First Byte (TTFB)',
    currentValue: '185ms',
    threshold: '< 300ms',
    status: 'OPTIMAL',
    telemetryType: 'PERFORMANCE',
    description: 'Sub-second server response times from North America, Europe, and Asia.'
  },
  {
    id: 'obs-content-parity',
    name: 'Public Content vs. Registry Parity',
    currentValue: '100% Match',
    threshold: '100%',
    status: 'OPTIMAL',
    telemetryType: 'INTEGRITY',
    description: 'Zero drift between public DOM display values and approved registry records.'
  },
  {
    id: 'obs-wcag-score',
    name: 'Automated Accessibility Score',
    currentValue: '100 / 100',
    threshold: '≥ 98',
    status: 'OPTIMAL',
    telemetryType: 'ACCESSIBILITY',
    description: 'Automated axe-core compliance score across all 38 public page routes.'
  }
];
