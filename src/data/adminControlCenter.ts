export type FactStatus = 'VERIFIED' | 'NEEDS_REVIEW' | 'EXPIRED' | 'DRAFT' | 'ARCHIVED';

export interface CompanyFactItem {
  id: string;
  key: string;
  name: string;
  value: string | number;
  displayValue: string;
  unit?: string;
  category: 'Scale & Growth' | 'Operational Footprint' | 'Quality & Compliance' | 'Brand & Contact';
  description: string;
  source: string;
  owner: string;
  status: FactStatus;
  lastVerified: string;
  nextReview: string;
  usedByPages: {
    title: string;
    route: string;
    section: string;
  }[];
}

export interface BrandGuidelineSection {
  id: string;
  number: string;
  title: string;
  summary: string;
  rules: {
    rule: string;
    type: 'DO' | 'DONT' | 'REQUIREMENT';
    details: string;
  }[];
  specifications: Record<string, string>;
}

export interface AuditLogRecord {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  targetEntity: string;
  beforeValue?: string;
  afterValue?: string;
  ipAddress: string;
  status: 'SUCCESS' | 'WARNING' | 'FAILED';
}

export interface ApprovalQueueItem {
  id: string;
  entityType: 'Company Fact' | 'Brand Rule' | 'Service Page' | 'Industry Page' | 'Case Study' | 'SEO Setting';
  entityName: string;
  submittedBy: string;
  submittedAt: string;
  changeSummary: string;
  impactedPagesCount: number;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Content Manager' | 'Marketing Manager' | 'Brand Manager' | 'Reviewer/Approver' | 'Developer' | 'Analyst';
  avatarInitials: string;
  lastLogin: string;
}

export const INITIAL_COMPANY_FACTS: CompanyFactItem[] = [
  {
    id: 'fact-years-exp',
    key: 'YEARS_EXPERIENCE',
    name: 'Years of Continuous Enterprise Heritage',
    value: 15,
    displayValue: '15+',
    unit: 'Years',
    category: 'Scale & Growth',
    description: 'Continuous operational history delivering enterprise learning and technology solutions.',
    source: 'Corporate Certificate of Incorporation & Operational Records',
    owner: 'Executive Operations',
    status: 'VERIFIED',
    lastVerified: '2026-08-01',
    nextReview: '2027-08-01',
    usedByPages: [
      { title: 'Enterprise Homepage', route: '/', section: 'Hero & Credibility' },
      { title: 'Why HexaLearn', route: '/why-hexalearn', section: 'Core Pillars' },
      { title: 'Global Presence', route: '/global-presence', section: 'Heritage Statistics' },
      { title: 'Footer Global Strip', route: 'All Pages', section: 'Footer' }
    ]
  },
  {
    id: 'fact-clients-served',
    key: 'CLIENT_COUNT',
    name: 'Enterprise Clients Served Globally',
    value: 120,
    displayValue: '120+',
    unit: 'Enterprise Clients',
    category: 'Scale & Growth',
    description: 'Active and past commercial enterprise clients across North America, Europe, UAE, and Asia.',
    source: 'Finance & Master Service Agreement (MSA) Registry',
    owner: 'VP Client Success',
    status: 'VERIFIED',
    lastVerified: '2026-07-15',
    nextReview: '2027-01-15',
    usedByPages: [
      { title: 'Enterprise Homepage', route: '/', section: 'Credibility Strip' },
      { title: 'Why HexaLearn', route: '/why-hexalearn', section: 'Global Delivery Connect' },
      { title: 'Enterprise Case Studies', route: '/case-studies', section: 'Hero Metrics' }
    ]
  },
  {
    id: 'fact-industry-sectors',
    key: 'INDUSTRY_SECTORS',
    name: 'Cumulative Industry Sectors Delivered',
    value: 56,
    displayValue: '56+',
    unit: 'Sectors',
    category: 'Scale & Growth',
    description: 'Distinct industry domains and specialized sector verticals served globally.',
    source: 'Commercial Industry Taxonomy Classification',
    owner: 'Executive Operations',
    status: 'VERIFIED',
    lastVerified: '2026-08-01',
    nextReview: '2027-08-01',
    usedByPages: [
      { title: 'Enterprise Homepage', route: '/', section: 'Credibility Strip' },
      { title: 'Why HexaLearn', route: '/why-hexalearn', section: 'Bento Grid Card 6 Horizon Stat' },
      { title: 'Our Expertise', route: '/our-expertise', section: 'Industry Breadth Stat' },
      { title: 'Industries Directory', route: '/industries', section: 'Hero Telemetry Ribbon' }
    ]
  },
  {
    id: 'fact-courseware-modernized',
    key: 'MODULES_MODERNIZED',
    name: 'Flash/Legacy Learning Modules Modernized',
    value: 7400,
    displayValue: '7,400+',
    unit: 'Interactive Modules',
    category: 'Scale & Growth',
    description: 'Total verified interactive learning modules converted from legacy formats to responsive HTML5.',
    source: 'EdTech Modernization Project Registry & Delivery Manifests',
    owner: 'Head of Learning Engineering',
    status: 'VERIFIED',
    lastVerified: '2026-06-30',
    nextReview: '2026-12-31',
    usedByPages: [
      { title: 'EdTech Publishing Case Study', route: '/case-studies/edtech-publishing-legacy-modernization', section: 'Outcome Metrics' },
      { title: 'Content & Flash Modernization Service', route: '/services/elearning/content-conversion', section: 'Hero Proof' },
      { title: 'Education & EdTech Industry Page', route: '/industries/education-edtech', section: 'Outcome Highlights' }
    ]
  },
  {
    id: 'fact-iso-quality',
    key: 'ISO_9001_CERTIFICATION',
    name: 'ISO 9001:2015 Quality Management Certification',
    value: 'ISO 9001:2015',
    displayValue: 'ISO 9001:2015',
    category: 'Quality & Compliance',
    description: 'Certified enterprise quality management procedures across all sprint delivery phases.',
    source: 'Bureau Veritas Certification Audit #QMS-89104',
    owner: 'Director of QA & Compliance',
    status: 'VERIFIED',
    lastVerified: '2026-05-10',
    nextReview: '2027-05-10',
    usedByPages: [
      { title: 'Credibility Strip', route: '/', section: 'Authority Bar' },
      { title: 'Quality, Security & Compliance', route: '/quality-security-compliance', section: 'ISO Governance' },
      { title: 'All 28 Service Pages', route: '/services/...', section: 'Standard Step 06' }
    ]
  },
  {
    id: 'fact-iso-security',
    key: 'ISO_27001_CERTIFICATION',
    name: 'ISO 27001:2022 Information Security Certification',
    value: 'ISO 27001:2022',
    displayValue: 'ISO 27001:2022',
    category: 'Quality & Compliance',
    description: 'Certified Information Security Management System covering data isolation and secure development.',
    source: 'ISO Certification Board Audit #ISMS-22104',
    owner: 'Chief Information Security Officer',
    status: 'VERIFIED',
    lastVerified: '2026-05-10',
    nextReview: '2027-05-10',
    usedByPages: [
      { title: 'Quality, Security & Compliance', route: '/quality-security-compliance', section: 'Security Architecture' },
      { title: 'Why HexaLearn', route: '/why-hexalearn', section: 'Enterprise Quality Pillar' }
    ]
  },
  {
    id: 'fact-global-delivery',
    key: 'company.global_regions',
    name: 'Corporate Geographic Reach & Market Coverage',
    value: 'India, North America, EMEA, APAC',
    displayValue: 'India, North America, EMEA, and APAC',
    unit: 'Regions',
    category: 'Operational Footprint',
    description: 'Management-approved geographic regions in which HexaLearn has an established commercial delivery presence and market reach: India, North America, EMEA, and APAC.',
    source: 'Corporate Delivery Manifests & Executive Geographic Architecture',
    owner: 'Executive Operations',
    status: 'VERIFIED',
    lastVerified: '2026-08-25',
    nextReview: '2027-08-25',
    usedByPages: [
      { title: 'Enterprise Homepage', route: '/', section: 'Reach Continuum & Market Coverage' },
      { title: 'Enterprise Homepage', route: '/', section: 'Proof & SLA Strip Narrative' },
      { title: 'Global Client Reach', route: '/global-reach', section: 'Delivery Architecture' }
    ]
  }
];

export const INITIAL_BRAND_SECTIONS: BrandGuidelineSection[] = [
  {
    id: 'brand-positioning',
    number: '01',
    title: 'Enterprise Strategic Positioning',
    summary: 'Defines how HexaLearn is described across all public and commercial touchpoints.',
    rules: [
      { rule: 'Approved Positioning Statement', type: 'REQUIREMENT', details: 'Always describe HexaLearn as a "Global Enterprise Learning Technology & Digital Solutions Partner".' },
      { rule: 'Avoid Generic Agency Labels', type: 'DONT', details: 'Never refer to HexaLearn as a "boutique eLearning agency", "software development vendor", or "creative shop".' },
      { rule: '5 Disciplines Integration', type: 'DO', details: 'Emphasize the unique synthesis of Learning + Software + Creative + Growth + QA under one master partner.' }
    ],
    specifications: {
      'Core Tagline': 'Transforming Enterprise Learning & Digital Engineering',
      'Target Buyers': 'CLOs, VPs of Learning, CTOs, Heads of Product, VPs of Quality',
      'Tone of Voice': 'Authoritative, Editorial, Precise, Consultative, Defensible'
    }
  },
  {
    id: 'color-governance',
    number: '02',
    title: 'Master Color Palette Governance',
    summary: 'The frozen, authoritative enterprise color system.',
    rules: [
      { rule: 'Dominant Brand Blue', type: 'REQUIREMENT', details: 'Use Brand Blue #004593 as primary interactive and strategic authority tone.' },
      { rule: 'Cyan/Teal Accent', type: 'REQUIREMENT', details: 'Use Signature Cyan #00d2d4 for technology visual accents and data signals.' },
      { rule: 'Deep Navy Foundation', type: 'REQUIREMENT', details: 'Use Deep Navy #000c22 / #001738 for dark enterprise authority strips.' },
      { rule: 'Selective Outcome Green', type: 'REQUIREMENT', details: 'Use Verified Green #49A429 / #10b981 strictly for verified outcome metrics and positive audit badges.' },
      { rule: 'No Neon or AI-Style Gradients', type: 'DONT', details: 'Do not introduce purple, magenta, or gratuitous multi-stop neon gradients.' }
    ],
    specifications: {
      'Primary Brand Blue': '#004593 (--brand-blue-600)',
      'Brand Navy Background': '#000c22 (--brand-navy-950)',
      'Technology Cyan Accent': '#00d2d4 (--brand-cyan-300)',
      'Strategic Gold Accent': '#ffcd26 (--brand-gold-400)',
      'Outcome Verification Green': '#49A429 / #10b981'
    }
  },
  {
    id: 'development-standards',
    number: '03',
    title: 'Development & AI Code Generation Standards',
    summary: 'Mandatory rules for all human and AI software engineering sessions.',
    rules: [
      { rule: 'Homepage Design Freeze', type: 'REQUIREMENT', details: 'Homepage hero, visualizer, line graphic, stepper, and 10 sections are PERMANENTLY FROZEN.' },
      { rule: 'Data-Driven Page Generation', type: 'REQUIREMENT', details: 'Never build standalone ad-hoc page files for services or industries. Use ServicePageTemplate and IndustryPageTemplate.' },
      { rule: 'Zero Hardcoded Statistics', type: 'REQUIREMENT', details: 'Consume statistics from Company Facts registry; never hardcode numerical claims into JSX.' },
      { rule: 'Zero Hallucinated Metrics', type: 'DONT', details: 'Never invent client names, fake revenue numbers, or unverified statistical multipliers.' }
    ],
    specifications: {
      'Framework': 'React 18 + TypeScript + Vite',
      'Styling Engine': 'Vanilla CSS Tokens (design-tokens.css)',
      'Quality Gates': 'Zero TypeScript Errors (npm run build) & Clean PHP Linting (php -l)'
    }
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogRecord[] = [
  {
    id: 'log-101',
    timestamp: '2026-08-21 14:38:12',
    actor: 'Admin Lead',
    role: 'Super Admin',
    action: 'Phase 3D Industry System Deployed',
    targetEntity: 'Industry Architecture (10 Verticals)',
    afterValue: '10 Canonical Verticals Active',
    ipAddress: '192.168.1.104',
    status: 'SUCCESS'
  },
  {
    id: 'log-102',
    timestamp: '2026-08-21 13:34:00',
    actor: 'Compliance Officer',
    role: 'Reviewer/Approver',
    action: 'Verified ISO 27001:2022 Recertification Record',
    targetEntity: 'Fact: ISO_27001_CERTIFICATION',
    beforeValue: 'Audit #ISMS-19102',
    afterValue: 'Audit #ISMS-22104',
    ipAddress: '192.168.1.112',
    status: 'SUCCESS'
  },
  {
    id: 'log-103',
    timestamp: '2026-08-21 12:15:30',
    actor: 'Lead Developer',
    role: 'Developer',
    action: 'Validated PHP API Endpoints & Production Build',
    targetEntity: 'Build Pipeline (Vite + PHP)',
    afterValue: '0 Errors/0 Warnings',
    ipAddress: '127.0.0.1',
    status: 'SUCCESS'
  }
];

export const INITIAL_APPROVALS: ApprovalQueueItem[] = [
  {
    id: 'appr-01',
    entityType: 'Company Fact',
    entityName: 'Fact: CLIENT_COUNT (120+ → 130+)',
    submittedBy: 'VP Client Success',
    submittedAt: '2026-08-21 11:20',
    changeSummary: 'Update active enterprise client count following Q2 European DMS dealership onboarding.',
    impactedPagesCount: 3,
    status: 'PENDING'
  },
  {
    id: 'appr-02',
    entityType: 'Brand Rule',
    entityName: 'Brand Guideline: AI Governance Statement Update',
    submittedBy: 'Chief Information Security Officer',
    submittedAt: '2026-08-21 09:45',
    changeSummary: 'Add explicit Zero Data Retention clause to enterprise AI development standards.',
    impactedPagesCount: 14,
    status: 'PENDING'
  }
];
