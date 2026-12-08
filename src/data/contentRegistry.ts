export type ContentType = 
  | 'COMPANY_FACT' 
  | 'BRAND_STANDARD' 
  | 'SERVICE_DEFINITION' 
  | 'INDUSTRY_VERTICAL' 
  | 'CASE_STUDY_RECORD' 
  | 'COMPLIANCE_CERTIFICATION' 
  | 'GLOBAL_OFFICE'
  | 'GLOBAL_CTA';

export type LifecycleStatus = 'DRAFT' | 'IN_REVIEW' | 'APPROVED' | 'PUBLISHED' | 'ARCHIVED';

export type VerificationState = 'VERIFIED' | 'NEEDS_REVIEW' | 'EXPIRED' | 'UNVERIFIED';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface ContentVersionRecord {
  versionNumber: number;
  timestamp: string;
  modifiedBy: string;
  changeSummary: string;
  valueSnapshot: any;
  approvalStatus: 'APPROVED' | 'PENDING' | 'ROLLED_BACK';
  approvedBy?: string;
}

export interface GovernedContentItem {
  id: string;
  contentType: ContentType;
  title: string;
  key: string;
  currentValue: any;
  displayValue: string;
  description: string;
  category: string;
  owner: string;
  status: LifecycleStatus;
  verificationStatus: VerificationState;
  verificationSource: string;
  lastVerified: string;
  lastModified: string;
  modifiedBy: string;
  approvalRequired: boolean;
  approvedBy?: string;
  approvedAt?: string;
  version: number;
  publishedVersion: number;
  dependencies: {
    pageTitle: string;
    route: string;
    section: string;
  }[];
  riskLevel: RiskLevel;
  versionHistory: ContentVersionRecord[];
}

export const INITIAL_CONTENT_REGISTRY: GovernedContentItem[] = [
  {
    id: 'gov-fact-years',
    contentType: 'COMPANY_FACT',
    title: 'Years of Continuous Enterprise Heritage',
    key: 'YEARS_EXPERIENCE',
    currentValue: 15,
    displayValue: '15+',
    description: 'Continuous operational history delivering enterprise learning and technology solutions.',
    category: 'Scale & Growth',
    owner: 'Executive Operations',
    status: 'PUBLISHED',
    verificationStatus: 'VERIFIED',
    verificationSource: 'Corporate Certificate of Incorporation & Operational Records',
    lastVerified: '2026-08-01',
    lastModified: '2026-08-01 10:00:00',
    modifiedBy: 'Admin Lead',
    approvalRequired: true,
    approvedBy: 'VP Operations',
    approvedAt: '2026-08-01 11:30:00',
    version: 4,
    publishedVersion: 4,
    riskLevel: 'HIGH',
    dependencies: [
      { pageTitle: 'Enterprise Homepage', route: '/', section: 'Hero & Credibility' },
      { pageTitle: 'Why HexaLearn', route: '/why-hexalearn', section: 'Core Pillars' },
      { pageTitle: 'Global Client Reach', route: '/global-reach', section: 'Heritage Statistics' },
      { pageTitle: 'Footer Global Strip', route: 'All Pages', section: 'Footer' }
    ],
    versionHistory: [
      {
        versionNumber: 4,
        timestamp: '2026-08-01 10:00:00',
        modifiedBy: 'Admin Lead',
        changeSummary: 'Verified 15+ years milestone for Q3 enterprise reporting.',
        valueSnapshot: '15+',
        approvalStatus: 'APPROVED',
        approvedBy: 'VP Operations'
      },
      {
        versionNumber: 3,
        timestamp: '2025-08-01 09:15:00',
        modifiedBy: 'Operations Specialist',
        changeSummary: 'Annual verification update.',
        valueSnapshot: '14+',
        approvalStatus: 'APPROVED',
        approvedBy: 'VP Operations'
      }
    ]
  },
  {
    id: 'gov-fact-clients',
    contentType: 'COMPANY_FACT',
    title: 'Enterprise Clients Served Globally',
    key: 'CLIENT_COUNT',
    currentValue: 120,
    displayValue: '120+',
    description: 'Active and past commercial enterprise clients across North America, Europe, UAE, and Asia.',
    category: 'Scale & Growth',
    owner: 'VP Client Success',
    status: 'PUBLISHED',
    verificationStatus: 'VERIFIED',
    verificationSource: 'Finance & Master Service Agreement (MSA) Registry',
    lastVerified: '2026-07-15',
    lastModified: '2026-07-15 14:20:00',
    modifiedBy: 'VP Client Success',
    approvalRequired: true,
    approvedBy: 'Managing Director',
    approvedAt: '2026-07-15 16:00:00',
    version: 3,
    publishedVersion: 3,
    riskLevel: 'HIGH',
    dependencies: [
      { pageTitle: 'Enterprise Homepage', route: '/', section: 'Credibility Strip' },
      { pageTitle: 'Why HexaLearn', route: '/why-hexalearn', section: 'Global Delivery Connect' },
      { pageTitle: 'Enterprise Case Studies', route: '/case-studies', section: 'Hero Metrics' }
    ],
    versionHistory: [
      {
        versionNumber: 3,
        timestamp: '2026-07-15 14:20:00',
        modifiedBy: 'VP Client Success',
        changeSummary: 'Updated verified client roster following European DMS rollout.',
        valueSnapshot: '120+',
        approvalStatus: 'APPROVED',
        approvedBy: 'Managing Director'
      }
    ]
  },
  {
    id: 'gov-fact-sectors',
    contentType: 'COMPANY_FACT',
    title: 'Cumulative Industry Sectors Delivered',
    key: 'INDUSTRY_SECTORS',
    currentValue: 56,
    displayValue: '56+',
    description: 'Distinct industry domains and specialized sector verticals served across global markets.',
    category: 'Scale & Growth',
    owner: 'Executive Operations',
    status: 'PUBLISHED',
    verificationStatus: 'VERIFIED',
    verificationSource: 'Commercial Industry Taxonomy Classification',
    lastVerified: '2026-08-01',
    lastModified: '2026-08-01 10:00:00',
    modifiedBy: 'Executive Operations',
    approvalRequired: true,
    approvedBy: 'Executive Leadership Board',
    approvedAt: '2026-08-01 11:30:00',
    version: 1,
    publishedVersion: 1,
    riskLevel: 'MEDIUM',
    dependencies: [
      { pageTitle: 'Enterprise Homepage', route: '/', section: 'Credibility Strip' },
      { pageTitle: 'Why HexaLearn', route: '/why-hexalearn', section: 'Bento Grid Card 6 Horizon Stat' },
      { pageTitle: 'Our Expertise', route: '/our-expertise', section: 'Industry Breadth Stat' },
      { pageTitle: 'Industries Directory', route: '/industries', section: 'Hero Telemetry Ribbon' }
    ],
    versionHistory: [
      {
        versionNumber: 1,
        timestamp: '2026-08-01 10:00:00',
        modifiedBy: 'Executive Operations',
        changeSummary: 'Registered 56+ specialized industry sectors in governed enterprise registry.',
        valueSnapshot: '56+',
        approvalStatus: 'APPROVED',
        approvedBy: 'Executive Leadership Board'
      }
    ]
  },
  {
    id: 'gov-cert-iso9001',
    contentType: 'COMPLIANCE_CERTIFICATION',
    title: 'ISO 9001:2015 Quality Management Certification',
    key: 'ISO_9001_CERTIFICATION',
    currentValue: 'ISO 9001:2015',
    displayValue: 'ISO 9001:2015',
    description: 'Certified enterprise quality management procedures across all sprint delivery phases.',
    category: 'Governance & Security',
    owner: 'Director of QA & Compliance',
    status: 'PUBLISHED',
    verificationStatus: 'VERIFIED',
    verificationSource: 'Bureau Veritas Certification Audit #QMS-89104',
    lastVerified: '2026-05-10',
    lastModified: '2026-05-10 11:00:00',
    modifiedBy: 'Compliance Lead',
    approvalRequired: true,
    approvedBy: 'Chief Information Security Officer',
    approvedAt: '2026-05-10 15:00:00',
    version: 2,
    publishedVersion: 2,
    riskLevel: 'CRITICAL',
    dependencies: [
      { pageTitle: 'Credibility Strip', route: '/', section: 'Authority Bar' },
      { pageTitle: 'Quality, Security & Compliance', route: '/quality-security-compliance', section: 'ISO Governance' },
      { pageTitle: 'All 28 Service Pages', route: '/services/...', section: 'Standard Step 06' }
    ],
    versionHistory: [
      {
        versionNumber: 2,
        timestamp: '2026-05-10 11:00:00',
        modifiedBy: 'Compliance Lead',
        changeSummary: 'Annual recertification audit pass confirmed.',
        valueSnapshot: 'ISO 9001:2015',
        approvalStatus: 'APPROVED',
        approvedBy: 'Chief Information Security Officer'
      }
    ]
  },
  {
    id: 'gov-cert-iso27001',
    contentType: 'COMPLIANCE_CERTIFICATION',
    title: 'ISO 27001:2022 Information Security Certification',
    key: 'ISO_27001_CERTIFICATION',
    currentValue: 'ISO 27001:2022',
    displayValue: 'ISO 27001:2022',
    description: 'Certified Information Security Management System covering data isolation and secure development.',
    category: 'Governance & Security',
    owner: 'Chief Information Security Officer',
    status: 'PUBLISHED',
    verificationStatus: 'VERIFIED',
    verificationSource: 'ISO Certification Board Audit #ISMS-22104',
    lastVerified: '2026-05-10',
    lastModified: '2026-05-10 11:30:00',
    modifiedBy: 'Security Lead',
    approvalRequired: true,
    approvedBy: 'Chief Information Security Officer',
    approvedAt: '2026-05-10 15:30:00',
    version: 2,
    publishedVersion: 2,
    riskLevel: 'CRITICAL',
    dependencies: [
      { pageTitle: 'Quality, Security & Compliance', route: '/quality-security-compliance', section: 'Security Architecture' },
      { pageTitle: 'Why HexaLearn', route: '/why-hexalearn', section: 'Enterprise Quality Pillar' }
    ],
    versionHistory: [
      {
        versionNumber: 2,
        timestamp: '2026-05-10 11:30:00',
        modifiedBy: 'Security Lead',
        changeSummary: 'Updated ISMS scope to include enterprise vector database AI isolation.',
        valueSnapshot: 'ISO 27001:2022',
        approvalStatus: 'APPROVED',
        approvedBy: 'Chief Information Security Officer'
      }
    ]
  },
  {
    id: 'gov-brand-pos',
    contentType: 'BRAND_STANDARD',
    title: 'Master Enterprise Positioning Statement',
    key: 'BRAND_POSITIONING_STATEMENT',
    currentValue: 'Global Enterprise Learning Technology & Digital Solutions Partner',
    displayValue: 'Global Enterprise Learning Technology & Digital Solutions Partner',
    description: 'The single authorized corporate categorization for HexaLearn.',
    category: 'Brand Strategy',
    owner: 'VP Marketing & Brand',
    status: 'PUBLISHED',
    verificationStatus: 'VERIFIED',
    verificationSource: 'Executive Leadership Board Minutes Q1',
    lastVerified: '2026-08-01',
    lastModified: '2026-08-01 08:30:00',
    modifiedBy: 'VP Marketing & Brand',
    approvalRequired: true,
    approvedBy: 'Executive Leadership Board',
    approvedAt: '2026-08-01 09:00:00',
    version: 5,
    publishedVersion: 5,
    riskLevel: 'CRITICAL',
    dependencies: [
      { pageTitle: 'Navigation Mega Menu', route: 'Global Header', section: 'Master Eyebrow' },
      { pageTitle: 'Homepage Hero', route: '/', section: 'Positioning Lead' },
      { pageTitle: 'Why HexaLearn', route: '/why-hexalearn', section: 'Hero Lead' },
      { pageTitle: 'Enterprise Services', route: '/services/...', section: 'All 28 Service Headers' }
    ],
    versionHistory: [
      {
        versionNumber: 5,
        timestamp: '2026-08-01 08:30:00',
        modifiedBy: 'VP Marketing & Brand',
        changeSummary: 'Established 5-practice integrated partner positioning.',
        valueSnapshot: 'Global Enterprise Learning Technology & Digital Solutions Partner',
        approvalStatus: 'APPROVED',
        approvedBy: 'Executive Leadership Board'
      }
    ]
  }
];
