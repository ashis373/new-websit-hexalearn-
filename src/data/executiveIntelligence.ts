export type DataSourceStatus = 'CONNECTED' | 'LIVE' | 'DEMO_DATA' | 'NOT_CONFIGURED';

export interface IntelligenceMetric {
  id: string;
  label: string;
  value: string | number;
  changePercent: string;
  trend: 'UP' | 'DOWN' | 'NEUTRAL';
  category: 'TRAFFIC' | 'INTENT' | 'CONVERSION' | 'ENGAGEMENT';
  description: string;
  source: string;
  sourceStatus: DataSourceStatus;
}

export interface IndustryIntelligenceItem {
  id: string;
  name: string;
  slug: string;
  sessionsShare: string;
  avgEngagementTime: string;
  highIntentExplorations: number;
  topRequestedService: string;
  growthTrend: '+18%' | '+24%' | '+12%' | '+8%' | '+5%';
}

export interface ServiceIntelligenceItem {
  id: string;
  name: string;
  practice: string;
  slug: string;
  pageViews: number;
  avgTimeOnPage: string;
  ctaIntentClicks: number;
  conversionRate: string;
}

export interface SearchQueryOpportunity {
  query: string;
  impressions: number;
  clicks: number;
  ctr: string;
  avgPosition: number;
  classification: 'COMMERCIAL_INTENT' | 'HIGH_OPPORTUNITY' | 'GROWING' | 'DECLINING';
  recommendedAction: string;
}

export interface ExecutiveRecommendation {
  id: string;
  actionType: 'IMPROVE' | 'EXPAND' | 'CREATE' | 'UPDATE' | 'STRENGTHEN';
  title: string;
  targetEntity: string;
  reasoning: string;
  urgency: 'HIGH' | 'MEDIUM' | 'LOW';
  sourceEngine: 'RULE_BASED_ANALYTICS_ENGINE';
}

export interface ExecutiveAlert {
  id: string;
  level: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'INFORMATIONAL';
  title: string;
  timestamp: string;
  impactDescription: string;
  actionRequired: string;
}

export const INITIAL_INTELLIGENCE_METRICS: IntelligenceMetric[] = [
  {
    id: 'kpi-sessions',
    label: 'Qualified Enterprise Sessions',
    value: '14,820',
    changePercent: '+16.4%',
    trend: 'UP',
    category: 'TRAFFIC',
    description: 'B2B enterprise traffic excluding web crawler and bot traffic.',
    source: 'GA4 Enterprise Integration',
    sourceStatus: 'CONNECTED'
  },
  {
    id: 'kpi-high-intent',
    label: 'High-Intent Explorations',
    value: '3,240',
    changePercent: '+22.1%',
    trend: 'UP',
    category: 'INTENT',
    description: 'Visitors navigating from Industry → Service → Proof → Consultation.',
    source: 'Internal Telemetry Engine',
    sourceStatus: 'LIVE'
  },
  {
    id: 'kpi-consultations',
    label: 'Consultation Inquiries',
    value: '84',
    changePercent: '+12.5%',
    trend: 'UP',
    category: 'CONVERSION',
    description: 'Completed executive consultation requests logged in CRM.',
    source: 'PHP Backend Contact API',
    sourceStatus: 'LIVE'
  },
  {
    id: 'kpi-cta-rate',
    label: 'Global CTA Conversion Rate',
    value: '3.82%',
    changePercent: '+0.4%',
    trend: 'UP',
    category: 'CONVERSION',
    description: 'Percentage of visitors triggering consultation modal or contact forms.',
    source: 'Internal Telemetry Engine',
    sourceStatus: 'LIVE'
  }
];

export const INITIAL_INDUSTRY_INTELLIGENCE: IndustryIntelligenceItem[] = [
  { id: 'ind-health', name: 'Healthcare & Life Sciences', slug: '/industries/healthcare-life-sciences', sessionsShare: '24.2%', avgEngagementTime: '3m 45s', highIntentExplorations: 820, topRequestedService: 'WCAG 2.1 AA Accessibility Testing', growthTrend: '+24%' },
  { id: 'ind-bfsi', name: 'Banking & Financial Services (BFSI)', slug: '/industries/bfsi', sessionsShare: '21.5%', avgEngagementTime: '3m 12s', highIntentExplorations: 710, topRequestedService: 'AML/KYC Scenario Simulations', growthTrend: '+18%' },
  { id: 'ind-tech', name: 'Technology & Software', slug: '/industries/technology-software', sessionsShare: '18.4%', avgEngagementTime: '2m 55s', highIntentExplorations: 590, topRequestedService: 'QA Test Automation Engineering', growthTrend: '+12%' },
  { id: 'ind-auto', name: 'Automotive & Manufacturing', slug: '/industries/automotive-manufacturing', sessionsShare: '14.1%', avgEngagementTime: '2m 40s', highIntentExplorations: 430, topRequestedService: '3D Industrial Assembly Visuals', growthTrend: '+8%' },
  { id: 'ind-edtech', name: 'Education & EdTech', slug: '/industries/education-edtech', sessionsShare: '12.8%', avgEngagementTime: '3m 20s', highIntentExplorations: 380, topRequestedService: 'Legacy Flash-to-HTML5 Modernization', growthTrend: '+5%' }
];

export const INITIAL_SERVICE_INTELLIGENCE: ServiceIntelligenceItem[] = [
  { id: 'srv-custom-elearning', name: 'Custom learning development', practice: 'eLearning & LXD', slug: '/services/elearning/custom-elearning', pageViews: 2450, avgTimeOnPage: '2m 48s', ctaIntentClicks: 142, conversionRate: '5.8%' },
  { id: 'srv-qa-automation', name: 'QA Test Automation Engineering', practice: 'QA & Quality Engineering', slug: '/services/qa/test-automation', pageViews: 1980, avgTimeOnPage: '3m 10s', ctaIntentClicks: 118, conversionRate: '6.0%' },
  { id: 'srv-wcag', name: 'Accessibility & WCAG 2.1 AA Compliance', practice: 'eLearning & LXD', slug: '/services/elearning/accessibility', pageViews: 1820, avgTimeOnPage: '3m 35s', ctaIntentClicks: 104, conversionRate: '5.7%' },
  { id: 'srv-custom-software', name: 'Custom Software Development', practice: 'Software Engineering', slug: '/services/software/custom-software', pageViews: 1640, avgTimeOnPage: '2m 30s', ctaIntentClicks: 88, conversionRate: '5.4%' },
  { id: 'srv-3d-anim', name: '3D Product & Industrial Animation', practice: 'Multimedia & Creative', slug: '/services/multimedia/3d-animation', pageViews: 1420, avgTimeOnPage: '2m 15s', ctaIntentClicks: 64, conversionRate: '4.5%' }
];

export const INITIAL_SEARCH_OPPORTUNITIES: SearchQueryOpportunity[] = [
  { query: 'enterprise compliance scenario training', impressions: 4800, clicks: 320, ctr: '6.67%', avgPosition: 3.2, classification: 'COMMERCIAL_INTENT', recommendedAction: 'Maintain position; enhance CTA in Scenario-Based eLearning service page.' },
  { query: 'flash to html5 curriculum modernization factory', impressions: 3900, clicks: 245, ctr: '6.28%', avgPosition: 2.8, classification: 'COMMERCIAL_INTENT', recommendedAction: 'Highlight 7,400+ modules verified case study metric.' },
  { query: 'wcag 2.1 aa vpat accessibility testing vendor', impressions: 3200, clicks: 190, ctr: '5.94%', avgPosition: 4.1, classification: 'HIGH_OPPORTUNITY', recommendedAction: 'Publish executive briefing on VPAT 2.4 accessibility audits.' },
  { query: 'custom lms microservices cloud architecture', impressions: 2600, clicks: 110, ctr: '4.23%', avgPosition: 6.4, classification: 'GROWING', recommendedAction: 'Expand LMS Development service page with AWS architecture diagrams.' }
];

export const INITIAL_EXECUTIVE_RECOMMENDATIONS: ExecutiveRecommendation[] = [
  {
    id: 'rec-01',
    actionType: 'STRENGTHEN',
    title: 'Amplify Healthcare WCAG Testing Conversion',
    targetEntity: '/industries/healthcare-life-sciences',
    reasoning: 'Healthcare has the highest session share (24.2%) and longest engagement (3m 45s), but CTA clicks skew toward general contact rather than dedicated VPAT scoping.',
    urgency: 'HIGH',
    sourceEngine: 'RULE_BASED_ANALYTICS_ENGINE'
  },
  {
    id: 'rec-02',
    actionType: 'UPDATE',
    title: 'Verify Upcoming Annual ISO 9001 Recertification',
    targetEntity: 'Fact: ISO_9001_CERTIFICATION',
    reasoning: 'Next review milestone is scheduled for May 2027; ensure Bureau Veritas audit logs remain attached.',
    urgency: 'LOW',
    sourceEngine: 'RULE_BASED_ANALYTICS_ENGINE'
  },
  {
    id: 'rec-03',
    actionType: 'CREATE',
    title: 'Publish Dedicated Case Study on EV Powertrain Simulation',
    targetEntity: '/industries/automotive-manufacturing',
    reasoning: 'High search impressions for industrial 3D assembly indicate strong enterprise OEM intent.',
    urgency: 'MEDIUM',
    sourceEngine: 'RULE_BASED_ANALYTICS_ENGINE'
  }
];

export const INITIAL_EXECUTIVE_ALERTS: ExecutiveAlert[] = [
  {
    id: 'alt-01',
    level: 'INFORMATIONAL',
    title: 'Release Candidate v3.7.0 Fully Active on Global CDN',
    timestamp: '2026-08-21 14:52',
    impactDescription: 'All 6 release gates cleared with 100% DOM parity across North America, Europe, and Asia.',
    actionRequired: 'None — Normal Operations'
  },
  {
    id: 'alt-02',
    level: 'MEDIUM',
    title: 'Search Traffic Surge on "Enterprise Compliance Simulations"',
    timestamp: '2026-08-21 12:15',
    impactDescription: '+34% organic traffic increase to BFSI and Logistics compliance pages over past 7 days.',
    actionRequired: 'Ensure practice leads are primed for incoming enterprise consultation requests.'
  }
];
