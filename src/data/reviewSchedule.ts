export interface ReviewScheduleItem {
  id: string;
  entityName: string;
  category: 'BUSINESS_FACT' | 'CERTIFICATION' | 'SERVICE_CONTENT' | 'INDUSTRY_CONTENT' | 'BRAND_GUIDELINE';
  ownerRole: string;
  lastVerifiedDate: string;
  dueDate: string;
  urgency: 'IMMEDIATE' | 'UPCOMING_30_DAYS' | 'SCHEDULED_90_DAYS';
  impactSummary: string;
  actionRequired: string;
}

export const INITIAL_REVIEW_SCHEDULE: ReviewScheduleItem[] = [
  {
    id: 'rev-01',
    entityName: 'ISO 27001:2022 Security Recertification Audit Evidence',
    category: 'CERTIFICATION',
    ownerRole: 'Chief Information Security Officer',
    lastVerifiedDate: '2026-08-15',
    dueDate: '2026-09-15',
    urgency: 'UPCOMING_30_DAYS',
    impactSummary: 'Used on 3 public trust routes including /quality-security-compliance.',
    actionRequired: 'Attach annual surveillance audit report from accreditor.'
  },
  {
    id: 'rev-02',
    entityName: 'Governed Client Count Fact (120+ Active MSAs)',
    category: 'BUSINESS_FACT',
    ownerRole: 'Executive Operations Lead',
    lastVerifiedDate: '2026-08-10',
    dueDate: '2026-10-01',
    urgency: 'UPCOMING_30_DAYS',
    impactSummary: 'Referenced across 6 public routes (Homepage, Why HexaLearn, Case Studies).',
    actionRequired: 'Audit active MSA registry and propose v5 update if count exceeds 130.'
  },
  {
    id: 'rev-03',
    entityName: 'Banking & Financial Services (BFSI) Regulatory Compliance Scenarios',
    category: 'INDUSTRY_CONTENT',
    ownerRole: 'BFSI Vertical Practice Lead',
    lastVerifiedDate: '2026-06-20',
    dueDate: '2026-11-20',
    urgency: 'SCHEDULED_90_DAYS',
    impactSummary: 'Live vertical page: /industries/bfsi with 21.5% traffic share.',
    actionRequired: 'Verify inclusion of latest DORA (Digital Operational Resilience Act) standards.'
  },
  {
    id: 'rev-04',
    entityName: 'HexaLearn Master Brand Design Tokens & Guidelines',
    category: 'BRAND_GUIDELINE',
    ownerRole: 'Brand Creative Lead',
    lastVerifiedDate: '2026-08-20',
    dueDate: '2027-02-20',
    urgency: 'SCHEDULED_90_DAYS',
    impactSummary: 'Foundational CSS tokens (--brand-blue-600, --admin-*).',
    actionRequired: 'Biannual typography and contrast review.'
  }
];
