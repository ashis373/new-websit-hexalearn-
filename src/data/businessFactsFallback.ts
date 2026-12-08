/**
 * HexaLearn Enterprise Business Facts Fallback Seed
 * Phase 1 & 2 Integration Contract
 * 
 * Provides compile-time typed static fallback definitions for instant initial render
 * and transparent offline development resilience without layout shifts.
 * 
 * Total Public Canonical Fallbacks: 20
 * (Internal DRAFT records such as quality.test_stability are strictly excluded)
 */

export interface BusinessFactRecord {
  display: string;
  value: number | string;
  raw_numeric?: number | null;
  data_type?: 'STRING' | 'NUMBER' | 'BOOLEAN' | 'JSON';
  prefix?: string;
  qualifier?: string;
  suffix?: string;
  unit?: string;
  display_override?: string | null;
  category: string;
  version: number;
}

export type BusinessFactMap = Record<string, BusinessFactRecord>;

export const FALLBACK_BUSINESS_FACTS: BusinessFactMap = {
  // 1. Heritage & Years
  'company.experience_years': {
    display: '15+',
    value: 15,
    raw_numeric: 15,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '+',
    unit: 'Years',
    display_override: null,
    category: 'CORPORATE_FACT',
    version: 4
  },

  // 2. Enterprise Clients
  'company.enterprise_clients': {
    display: '120+',
    value: 120,
    raw_numeric: 120,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '+',
    unit: 'Clients',
    display_override: null,
    category: 'CORPORATE_FACT',
    version: 4
  },

  // 3. Completed Deliverables / Projects
  'company.projects_delivered': {
    display: '7,290+',
    value: 7290,
    raw_numeric: 7290,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '+',
    unit: 'Projects',
    display_override: null,
    category: 'SCALE_METRICS',
    version: 3
  },

  // 4. Interactive Learning Modules
  'learning.modules_created': {
    display: '14,306+',
    value: 14306,
    raw_numeric: 14306,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '+',
    unit: 'eLearning Modules',
    display_override: null,
    category: 'SCALE_METRICS',
    version: 3
  },

  // 5. Flash / Legacy Conversions
  'learning.modules_converted': {
    display: '7,400+',
    value: 7400,
    raw_numeric: 7400,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '+',
    unit: 'Modules',
    display_override: null,
    category: 'SCALE_METRICS',
    version: 2
  },

  // 6. Interactive Widgets / Simulations
  'software.widgets_built': {
    display: '1,544',
    value: 1544,
    raw_numeric: 1544,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '',
    unit: 'HTML5 Widgets',
    display_override: null,
    category: 'SCALE_METRICS',
    version: 2
  },

  // 7. Digital Media & Visuals
  'creative.assets_produced': {
    display: '8,590',
    value: 8590,
    raw_numeric: 8590,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '',
    unit: 'Assets',
    display_override: null,
    category: 'SCALE_METRICS',
    version: 2
  },

  // 8. Global Translations
  'growth.translations_delivered': {
    display: '9,923',
    value: 9923,
    raw_numeric: 9923,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '',
    unit: 'Deliverables',
    display_override: null,
    category: 'SCALE_METRICS',
    version: 2
  },

  // 9. Quality Satisfaction
  'quality.satisfaction_score': {
    display: '98%',
    value: 98,
    raw_numeric: 98,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '%',
    unit: 'Percent',
    display_override: null,
    category: 'QUALITY_METRICS',
    version: 2
  },

  // 10. Compliance & ISO Certifications
  'compliance.iso_9001': {
    display: 'ISO 9001:2015',
    value: 'ISO 9001:2015',
    raw_numeric: null,
    data_type: 'STRING',
    prefix: '',
    qualifier: '',
    suffix: '',
    unit: '',
    display_override: null,
    category: 'CERTIFICATION',
    version: 2
  },
  'compliance.iso_27001': {
    display: 'ISO/IEC 27001:2022',
    value: 'ISO/IEC 27001:2022',
    raw_numeric: null,
    data_type: 'STRING',
    prefix: '',
    qualifier: '',
    suffix: '',
    unit: '',
    display_override: null,
    category: 'CERTIFICATION',
    version: 2
  },

  // 11. Master Brand Positioning
  'brand.positioning_statement': {
    display: 'Global Enterprise Learning Technology & Digital Solutions Partner',
    value: 'Global Enterprise Learning Technology & Digital Solutions Partner',
    raw_numeric: null,
    data_type: 'STRING',
    prefix: '',
    qualifier: '',
    suffix: '',
    unit: '',
    display_override: null,
    category: 'BRAND_STANDARD',
    version: 5
  },

  // 12. Legal IP Ownership
  'legal.client_ip_ownership': {
    display: '100% Client IP Ownership',
    value: 100,
    raw_numeric: 100,
    data_type: 'STRING',
    prefix: '',
    qualifier: '',
    suffix: '%',
    unit: 'Ownership',
    display_override: null,
    category: 'LEGAL_STANDARD',
    version: 1
  },

  // 13. Client Retention Rate
  'business.client_retention_rate': {
    display: '99.2%',
    value: 99.2,
    raw_numeric: 99.2,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '%',
    unit: 'Percent',
    display_override: null,
    category: 'QUALITY_METRICS',
    version: 1
  },

  // 14. On-Time SLA
  'delivery.on_time_sla': {
    display: '99.8%',
    value: 99.8,
    raw_numeric: 99.8,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '%',
    unit: 'Percent',
    display_override: null,
    category: 'QUALITY_METRICS',
    version: 1
  },

  // 15. Global Languages Supported
  'global.languages_supported': {
    display: '35+',
    value: 35,
    raw_numeric: 35,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '+',
    unit: 'Languages',
    display_override: null,
    category: 'SCALE_METRICS',
    version: 1
  },

  // 16. Cumulative Industry Sectors Delivered
  'company.industry_sectors': {
    display: '56+',
    value: 56,
    raw_numeric: 56,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '+',
    unit: 'Sectors',
    display_override: null,
    category: 'CORPORATE_FACT',
    version: 1
  },

  // 17. Logistics Field Personnel Trained (Case Study Metric)
  'proof.personnel_trained': {
    display: '10,000+',
    value: 10000,
    raw_numeric: 10000,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '+',
    unit: 'Personnel',
    display_override: null,
    category: 'CASE_STUDY_METRIC',
    version: 1
  },

  // 18. Cloud LMS Target Uptime SLA (Hosting Metric)
  'quality.cloud_uptime_sla': {
    display: '99.9%',
    value: 99.9,
    raw_numeric: 99.9,
    data_type: 'NUMBER',
    prefix: '',
    qualifier: '',
    suffix: '%',
    unit: 'Percent',
    display_override: null,
    category: 'QUALITY_METRICS',
    version: 1
  },

  // 19. Corporate Geographic Reach & Market Coverage
  'company.global_regions': {
    display: 'India, North America, EMEA, and APAC',
    value: 'India, North America, EMEA, APAC',
    raw_numeric: null,
    data_type: 'STRING',
    prefix: '',
    qualifier: '',
    suffix: '',
    unit: 'Regions',
    display_override: null,
    category: 'CORPORATE_FACT',
    version: 1
  }
};
