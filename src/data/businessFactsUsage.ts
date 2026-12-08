/**
 * HexaLearn Enterprise Business Facts Usage & "Where Used" Intelligence Registry
 * Phase 3 Integration Contract:
 *
 * Tracks curated integration mapping by canonical semantic key.
 *
 * Rules:
 * 1. ONLY label 'MIGRATED_LIVE' / 'PROVIDER_HOOK' if the component source code actively calls useBusinessFact() or useBusinessFacts().
 * 2. Label 'PENDING_MIGRATION' / 'CANDIDATE_UNMIGRATED' for candidate locations that currently use static copy or local constants.
 * 3. Label 'UNCONSUMED' / 'INTERNAL_ONLY' for metrics that have no public website consumer.
 * 4. Transparently state that this is a curated enterprise registry mapping canonical keys to codebase locations, not an ad-hoc regex search.
 */

export interface FactUsageEntry {
  pageTitle: string;
  route: string;
  component: string;
  section: string;
  usageType: 'PROVIDER_HOOK' | 'STATIC_FALLBACK' | 'CANDIDATE_UNMIGRATED' | 'INTERNAL_ONLY';
  migrationState: 'MIGRATED_LIVE' | 'PENDING_MIGRATION' | 'UNCONSUMED';
  detail: string;
}

export interface FactUsageSummary {
  key: string;
  totalUsages: number;
  liveConsumersCount: number;
  candidateConsumersCount: number;
  migrationStatus: 'LIVE_IN_PRODUCTION' | 'PARTIALLY_MIGRATED' | 'CANDIDATE_TARGET' | 'NO_CONSUMER';
  usages: FactUsageEntry[];
}

export const BUSINESS_FACTS_USAGE_REGISTRY: Record<string, FactUsageSummary> = {
  // 1. Heritage & Years (15+)
  'company.experience_years': {
    key: 'company.experience_years',
    totalUsages: 12,
    liveConsumersCount: 12,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/Hero.tsx',
        section: 'Hero Stat Tag Pill',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live value in rotating hero pill.'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/CredibilityStrip.tsx',
        section: 'Credibility Strip Metric #1',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live value and unit "Years".'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/DeliveryScaleMetrics.tsx',
        section: 'Scale & Heritage Subtitle',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live years in scale narrative.'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/CaseStudies.tsx',
        section: 'Case Studies Authority Metric',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live heritage figure.'
      },
      {
        pageTitle: 'Why HexaLearn',
        route: '/why-hexalearn',
        component: 'src/pages/why-hexalearn/WhyHexaLearn.tsx',
        section: 'Bento Grid Card 6 Horizon Stat',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live value in domain breadth card.'
      },
      {
        pageTitle: 'About HexaLearn',
        route: '/about-hexalearn',
        component: 'src/pages/company/AboutHexaLearn.tsx',
        section: 'Hero Badge, Metric Rail & Commitment 03',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live value in authority badge, rail, and delivery commitment.'
      },
      {
        pageTitle: 'Contact Us',
        route: '/contact',
        component: 'src/pages/contact/Contact.tsx',
        section: 'Trust Credential #1',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live delivery excellence credential.'
      },
      {
        pageTitle: 'Life at HexaLearn',
        route: '/company/life-at-hexalearn',
        component: 'src/pages/company/life-at-hexalearn/LifeAtHexaLearnLeadership.tsx',
        section: 'Leadership Experience Lead',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live leadership tenure.'
      },
      {
        pageTitle: 'eLearning Practice Landing',
        route: '/services/elearning',
        component: 'src/services/elearning/pages/ElearningLandingPage.tsx',
        section: 'Assurance Pillar 01',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live legacy stability title.'
      },
      {
        pageTitle: 'Web Application Development',
        route: '/services/software/web-application-development',
        component: 'src/services/software/components/web-application-development/WebAppHero.tsx',
        section: 'Hero Metric #1',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live enterprise experience.'
      },
      {
        pageTitle: 'Global Header Navigation',
        route: 'All Pages',
        component: 'src/components/layout/CompanyDropdown.tsx',
        section: 'About HexaLearn Menu Item',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Formatter: Calls useFactFormatter(). Dynamically interpolates years of legacy.'
      },
      {
        pageTitle: 'Global Footer',
        route: 'All Pages',
        component: 'src/components/layout/Footer.tsx',
        section: 'Footer Brand Column Description',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.experience_years"). Renders live value in brand description.'
      }
    ]
  },

  // 2. Enterprise Clients (120+)
  'company.enterprise_clients': {
    key: 'company.enterprise_clients',
    totalUsages: 6,
    liveConsumersCount: 6,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/Hero.tsx',
        section: 'Hero Stat Tag Pill',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.enterprise_clients"). Renders live value in rotating hero pill.'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/CredibilityStrip.tsx',
        section: 'Credibility Strip Metric #2',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.enterprise_clients"). Renders live value and unit "Clients".'
      },
      {
        pageTitle: 'Why HexaLearn',
        route: '/why-hexalearn',
        component: 'src/pages/why-hexalearn/WhyHexaLearn.tsx',
        section: 'Hero Graphic Stat Rail & Bento Card 6',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.enterprise_clients"). Renders live value in Hero Graphic and Bento Stat Card.'
      },
      {
        pageTitle: 'About HexaLearn',
        route: '/about-hexalearn',
        component: 'src/pages/company/AboutHexaLearn.tsx',
        section: 'Horizontal Metric Rail #2',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.enterprise_clients"). Renders live enterprise client count.'
      },
      {
        pageTitle: 'Global Presence',
        route: '/global-reach',
        component: 'src/pages/company/GlobalPresence.tsx',
        section: 'International at a Glance Stat #2',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.enterprise_clients"). Renders live enterprise client count.'
      },
      {
        pageTitle: 'Contact Us',
        route: '/contact',
        component: 'src/pages/contact/Contact.tsx',
        section: 'Hero Telemetry Graphic',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.enterprise_clients"). Renders live happy client metric in SVG card.'
      }
    ]
  },

  // 3. Projects Delivered (7,290+)
  'company.projects_delivered': {
    key: 'company.projects_delivered',
    totalUsages: 2,
    liveConsumersCount: 2,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/CredibilityStrip.tsx',
        section: 'Credibility Strip Metric #3',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.projects_delivered"). Renders live value "7,290+".'
      },
      {
        pageTitle: 'Why HexaLearn',
        route: '/why-hexalearn',
        component: 'src/pages/why-hexalearn/WhyHexaLearn.tsx',
        section: 'Hero Graphic Stat Rail #1',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.projects_delivered"). Renders live value in Hero Graphic.'
      }
    ]
  },

  // 4. Interactive Learning Modules (14,306+)
  'learning.modules_created': {
    key: 'learning.modules_created',
    totalUsages: 2,
    liveConsumersCount: 2,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/CredibilityStrip.tsx',
        section: 'Credibility Strip Metric #4',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("learning.modules_created"). Renders live value "14,306+".'
      },
      {
        pageTitle: 'Why HexaLearn',
        route: '/why-hexalearn',
        component: 'src/pages/why-hexalearn/WhyHexaLearn.tsx',
        section: 'Hero Graphic Stat Rail #2',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("learning.modules_created"). Renders live value in Hero Graphic.'
      }
    ]
  },

  // 5. Flash Conversions (7,400+)
  'learning.modules_converted': {
    key: 'learning.modules_converted',
    totalUsages: 1,
    liveConsumersCount: 1,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'eLearning Practice Landing',
        route: '/services/elearning',
        component: 'src/services/elearning/pages/ElearningLandingPage.tsx',
        section: 'Child Service 08 Content Modernization Badge',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("learning.modules_converted"). Renders live conversion badge.'
      }
    ]
  },

  // 6. Interactive HTML5 Widgets (1,544)
  'software.widgets_built': {
    key: 'software.widgets_built',
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: []
  },

  // 7. Creative Assets (8,590)
  'creative.assets_produced': {
    key: 'creative.assets_produced',
    totalUsages: 1,
    liveConsumersCount: 1,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Multimedia Production',
        route: '/services/multimedia-creative',
        component: 'src/components/sections/services/MultimediaProduction.tsx',
        section: 'Portfolio Showcase 2D Animation Stat',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("creative.assets_produced"). Renders live visuals delivered count.'
      }
    ]
  },

  // 8. Translations Delivered (9,923)
  'growth.translations_delivered': {
    key: 'growth.translations_delivered',
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: []
  },

  // 9. Satisfaction Score (98%)
  'quality.satisfaction_score': {
    key: 'quality.satisfaction_score',
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: []
  },

  // 10. ISO 9001:2015
  'compliance.iso_9001': {
    key: 'compliance.iso_9001',
    totalUsages: 11,
    liveConsumersCount: 11,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Global Header Top Bar',
        route: 'All Pages',
        component: 'src/components/layout/Header.tsx',
        section: 'Top Credibility Bar',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live ISO 9001 certification.'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/QualityAssurance.tsx',
        section: 'ISO Certified Process Maturity Card',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live certification heading.'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/LayeredTechnologyArchitecture.tsx',
        section: 'Security & Quality Certifications Strip',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live certification credential.'
      },
      {
        pageTitle: 'Quality, Security & Compliance',
        route: '/company/quality-security',
        component: 'src/services/qa/pages/QualitySecurity.tsx',
        section: 'Assurance Pillar 01 & Compliance List',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live ISO 9001 standard tag.'
      },
      {
        pageTitle: 'About HexaLearn',
        route: '/about-hexalearn',
        component: 'src/pages/company/AboutHexaLearn.tsx',
        section: 'Governance Pillars & Audited Compliance Ledger',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live certification status.'
      },
      {
        pageTitle: 'Global Presence',
        route: '/global-reach',
        component: 'src/pages/company/GlobalPresence.tsx',
        section: 'Enterprise Assurance Grid',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live certificate tag.'
      },
      {
        pageTitle: 'How We Work',
        route: '/company/how-we-work',
        component: 'src/pages/company/HowWeWork.tsx',
        section: 'Governance & Audit Gates',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live review protocol standard.'
      },
      {
        pageTitle: 'Contact & Consultation Forms',
        route: 'All Forms & /contact',
        component: 'src/components/forms/EnterpriseConversionForm.tsx',
        section: 'Compliance Standards & Trust Credentials',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live compliance credential.'
      },
      {
        pageTitle: 'All Service Detail Pages',
        route: '/services/*',
        component: 'src/components/templates/ServicePageTemplate.tsx',
        section: 'Section 05 Technical Standards & ISO Governance',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live standard compliance reference.'
      },
      {
        pageTitle: 'All Industry Detail Pages',
        route: '/industries/*',
        component: 'src/components/templates/IndustryPageTemplate.tsx',
        section: 'Standards & Compliance Badges',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Formatter: Calls useFactFormatter(). Interpolates live ISO 9001 standard across industry pages.'
      },
      {
        pageTitle: 'Practice Landing Pages',
        route: '/services/elearning, /services/software, /services/qa',
        component: 'src/services/*/pages/*LandingPage.tsx',
        section: 'Governance & Assurance Sections',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_9001"). Renders live ISO 9001 governance copy.'
      }
    ]
  },

  // 11. ISO 27001:2022
  'compliance.iso_27001': {
    key: 'compliance.iso_27001',
    totalUsages: 12,
    liveConsumersCount: 12,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Global Header Top Bar',
        route: 'All Pages',
        component: 'src/components/layout/Header.tsx',
        section: 'Top Credibility Bar',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live ISMS certification.'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/QualityAssurance.tsx',
        section: 'ISO Certified Process Maturity Card',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live certification heading.'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/LayeredTechnologyArchitecture.tsx',
        section: 'Security & Quality Certifications Strip',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live ISMS credential.'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/CaseStudies.tsx',
        section: 'Global Delivery Credibility Footer',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live data governance notice.'
      },
      {
        pageTitle: 'Quality, Security & Compliance',
        route: '/company/quality-security',
        component: 'src/services/qa/pages/QualitySecurity.tsx',
        section: 'Assurance Pillar 02 & Compliance List',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live ISO 27001 standard tag.'
      },
      {
        pageTitle: 'About HexaLearn',
        route: '/about-hexalearn',
        component: 'src/pages/company/AboutHexaLearn.tsx',
        section: 'Governance Pillars & Audited Compliance Ledger',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live ISMS badge.'
      },
      {
        pageTitle: 'Global Presence',
        route: '/global-reach',
        component: 'src/pages/company/GlobalPresence.tsx',
        section: 'Enterprise Assurance & NDA Banner',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live ISMS certificate reference.'
      },
      {
        pageTitle: 'Contact & Consultation Forms',
        route: 'All Forms & /contact',
        component: 'src/components/forms/EnterpriseConversionForm.tsx',
        section: 'Security & Compliance Notices',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live data governance assurance.'
      },
      {
        pageTitle: 'All Service Detail Pages',
        route: '/services/*',
        component: 'src/components/templates/ServicePageTemplate.tsx',
        section: 'Section 05 Technical Standards & ISO Governance',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live ISMS compliance reference.'
      },
      {
        pageTitle: 'All Industry Detail Pages',
        route: '/industries/*',
        component: 'src/components/templates/IndustryPageTemplate.tsx',
        section: 'Standards & Compliance Badges',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Formatter: Calls useFactFormatter(). Interpolates live ISMS standard across industry pages.'
      },
      {
        pageTitle: 'All Practice Landing & Demo Pages',
        route: '/services/*',
        component: 'src/services/*LandingPage.tsx',
        section: 'Security & Architecture Sections',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live ISMS standard across all 5 practices.'
      },
      {
        pageTitle: 'Specialized Software Engineering Pages',
        route: '/services/software/*',
        component: 'src/services/software/components/*',
        section: 'Architecture, FAQ & Hero Diagrams',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("compliance.iso_27001"). Renders live ISMS certification across software modules.'
      }
    ]
  },

  // 12. Master Brand Positioning
  'brand.positioning_statement': {
    key: 'brand.positioning_statement',
    totalUsages: 2,
    liveConsumersCount: 2,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Enterprise Route SEO & Meta Engine',
        route: 'All Pages',
        component: 'src/services/seo.ts',
        section: 'Dynamic Title, Description & Social Meta',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Synchronizer: Calls interpolateBusinessFacts() via RouteSeoSynchronizer in App.tsx.'
      },
      {
        pageTitle: 'Enterprise Governed Content Registry',
        route: '/admin?tab=content-registry',
        component: 'src/components/admin/AdminControlCenter.tsx',
        section: 'Master Brand Strategy Standard',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Registry Sync: Synced between Business Facts DB and Enterprise Governed Content Registry.'
      }
    ]
  },

  // 13. Client IP Ownership (100%)
  'legal.client_ip_ownership': {
    key: 'legal.client_ip_ownership',
    totalUsages: 2,
    liveConsumersCount: 2,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/CaseStudies.tsx',
        section: 'Case Studies Governance Footer',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("legal.client_ip_ownership"). Renders live IP ownership guarantee.'
      },
      {
        pageTitle: 'About HexaLearn',
        route: '/about-hexalearn',
        component: 'src/pages/company/AboutHexaLearn.tsx',
        section: 'Horizontal Metric Rail #4',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("legal.client_ip_ownership"). Renders live 100% IP metric.'
      }
    ]
  },

  // 14. Client Retention Rate (99.2%)
  'business.client_retention_rate': {
    key: 'business.client_retention_rate',
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: []
  },

  // 15. On-Time SLA (99.8%)
  'delivery.on_time_sla': {
    key: 'delivery.on_time_sla',
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: []
  },

  // 16. Languages Supported (35+)
  'global.languages_supported': {
    key: 'global.languages_supported',
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: []
  },

  // 17. Industry Sectors (56+)
  'company.industry_sectors': {
    key: 'company.industry_sectors',
    totalUsages: 4,
    liveConsumersCount: 4,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/CredibilityStrip.tsx',
        section: 'Credibility Strip Metric #5',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.industry_sectors"). Renders live value "56+".'
      },
      {
        pageTitle: 'Why HexaLearn',
        route: '/why-hexalearn',
        component: 'src/pages/why-hexalearn/WhyHexaLearn.tsx',
        section: 'Bento Grid Card 6 Horizon Stat',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.industry_sectors"). Renders live value in domain breadth card.'
      },
      {
        pageTitle: 'Our Expertise',
        route: '/our-expertise',
        component: 'src/pages/expertise/Expertise.tsx',
        section: 'Industry Breadth 56+ Stat',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.industry_sectors"). Renders live sector count stat.'
      },
      {
        pageTitle: 'Industries Directory',
        route: '/industries',
        component: 'src/pages/industries/Industries.tsx',
        section: 'Hero Telemetry Ribbon',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.industry_sectors"). Renders live cumulative domain sector count.'
      }
    ]
  },

  // 18. Personnel Trained (10,000+)
  'proof.personnel_trained': {
    key: 'proof.personnel_trained',
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: []
  },

  // 19. Cloud LMS Uptime SLA (99.9%)
  'quality.cloud_uptime_sla': {
    key: 'quality.cloud_uptime_sla',
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: []
  },

  // 20. Corporate Geographic Reach (India, North America, EMEA, and APAC)
  'company.global_regions': {
    key: 'company.global_regions',
    totalUsages: 2,
    liveConsumersCount: 2,
    candidateConsumersCount: 0,
    migrationStatus: 'LIVE_IN_PRODUCTION',
    usages: [
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/GlobalIntelligenceField.tsx',
        section: 'Reach Continuum & Market Coverage',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.global_regions"). Renders live region continuum badges.'
      },
      {
        pageTitle: 'Enterprise Homepage',
        route: '/',
        component: 'src/components/sections/home/GlobalIntelligenceField.tsx',
        section: 'Proof & SLA Strip Narrative',
        usageType: 'PROVIDER_HOOK',
        migrationState: 'MIGRATED_LIVE',
        detail: 'Active Hook: Calls useBusinessFact("company.global_regions"). Composes live delivery reach sentence with client count fact.'
      }
    ]
  },

  // 21. Quality Test Stability (99.4% DRAFT - Internal)
  'quality.test_stability': {
    key: 'quality.test_stability',
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: [
      {
        pageTitle: 'Internal QA Dashboard',
        route: '/admin?tab=quality-control',
        component: 'Internal Admin Control Center',
        section: 'Internal Test Suite Metric',
        usageType: 'INTERNAL_ONLY',
        migrationState: 'UNCONSUMED',
        detail: 'Internal Metric: Strictly excluded from public website. No public consumers.'
      }
    ]
  }
};

/**
 * Helper to fetch usage intelligence for a fact key safely
 */
export function getFactUsage(key: string): FactUsageSummary {
  return BUSINESS_FACTS_USAGE_REGISTRY[key] || {
    key,
    totalUsages: 0,
    liveConsumersCount: 0,
    candidateConsumersCount: 0,
    migrationStatus: 'NO_CONSUMER',
    usages: []
  };
}
