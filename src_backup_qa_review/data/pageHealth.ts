export interface PageHealthMetric {
  id: string;
  route: string;
  pageTitle: string;
  category: 'SERVICE' | 'INDUSTRY' | 'TRUST' | 'HOMEPAGE';
  contentStatus: 'PASS' | 'NEEDS_REVIEW' | 'FLAGGED';
  seoStatus: 'PASS' | 'NEEDS_REVIEW';
  accessibilityStatus: 'PASS' | 'WARNING';
  linkIntegrity: 'PASS' | 'BROKEN_DETECTED';
  governanceParity: 'PASS' | 'OUTDATED_CLAIM';
  lastReviewedDate: string;
  ownerRole: string;
  compositeScore: number; // 0 - 100
}

export const INITIAL_PAGE_HEALTH: PageHealthMetric[] = [
  {
    id: 'health-homepage',
    route: '/',
    pageTitle: 'HexaLearn Enterprise Homepage (Frozen)',
    category: 'HOMEPAGE',
    contentStatus: 'PASS',
    seoStatus: 'PASS',
    accessibilityStatus: 'PASS',
    linkIntegrity: 'PASS',
    governanceParity: 'PASS',
    lastReviewedDate: '2026-08-21',
    ownerRole: 'Executive Super Admin',
    compositeScore: 100
  },
  {
    id: 'health-healthcare',
    route: '/industries/healthcare-life-sciences',
    pageTitle: 'Healthcare & Life Sciences Solutions',
    category: 'INDUSTRY',
    contentStatus: 'PASS',
    seoStatus: 'PASS',
    accessibilityStatus: 'PASS',
    linkIntegrity: 'PASS',
    governanceParity: 'PASS',
    lastReviewedDate: '2026-08-20',
    ownerRole: 'Healthcare Practice Lead',
    compositeScore: 98
  },
  {
    id: 'health-custom-elearning',
    route: '/services/elearning/custom-elearning',
    pageTitle: 'Custom eLearning & LXD Engineering',
    category: 'SERVICE',
    contentStatus: 'PASS',
    seoStatus: 'PASS',
    accessibilityStatus: 'PASS',
    linkIntegrity: 'PASS',
    governanceParity: 'PASS',
    lastReviewedDate: '2026-08-19',
    ownerRole: 'eLearning Practice Lead',
    compositeScore: 96
  },
  {
    id: 'health-quality-sec',
    route: '/quality-security-compliance',
    pageTitle: 'Quality, Security & ISO Compliance',
    category: 'TRUST',
    contentStatus: 'PASS',
    seoStatus: 'PASS',
    accessibilityStatus: 'PASS',
    linkIntegrity: 'PASS',
    governanceParity: 'PASS',
    lastReviewedDate: '2026-08-21',
    ownerRole: 'Compliance Lead',
    compositeScore: 100
  }
];
