/**
 * HexaLearn Enterprise Website Quality Gate — Canonical Page Registry
 * Automatically collects all testable public routes across the website.
 */

export type PageLifecycleState = 'DEVELOPER_COMPLETE' | 'CONTENT_QA' | 'DESIGN_QA' | 'APPROVED';

export interface WebsiteRoute {
  path: string;
  name: string;
  category: 'CORE' | 'COMPANY' | 'SERVICE' | 'INDUSTRY' | 'CASE_STUDY' | 'RESOURCE' | 'LEGAL' | 'CAREER';
  isIndexable: boolean;
  expectedH1?: string;
  lifecycleStatus?: PageLifecycleState;
  ownerRole?: string;
  lastReviewedDate?: string;
}

// 1. Core & Institutional Pages (4 Canonical Routes)
export const CORE_ROUTES: WebsiteRoute[] = [
  { path: '/', name: 'Enterprise Homepage', category: 'CORE', isIndexable: true, lifecycleStatus: 'APPROVED', ownerRole: 'Executive Lead', lastReviewedDate: '2026-09-16' },
  { path: '/contact', name: 'Contact HexaLearn', category: 'CORE', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Client Success Lead' },
  { path: '/our-expertise', name: 'Multidisciplinary Expertise', category: 'CORE', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Practice Operations' },
  { path: '/why-hexalearn', name: 'Why HexaLearn', category: 'CORE', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Brand & QA Lead', lastReviewedDate: '2026-09-16' }
];

// 2. Company & Trust Pages (5 Canonical Routes)
export const COMPANY_ROUTES: WebsiteRoute[] = [
  { path: '/about-hexalearn', name: 'About HexaLearn', category: 'COMPANY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Corporate Communications' },
  { path: '/quality-security-compliance', name: 'Quality, Security & Compliance', category: 'COMPANY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Compliance Officer' },
  { path: '/global-reach', name: 'Global Client Reach', category: 'COMPANY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Global Delivery Lead' },
  { path: '/how-we-work', name: 'How We Work', category: 'COMPANY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Delivery Operations' },
  { path: '/careers', name: 'Careers & Culture', category: 'COMPANY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' }
];

// 3. Service Landing & 33 Priority Service Pages (35 Canonical Routes)
export const SERVICE_ROUTES: WebsiteRoute[] = [
  // Service Hubs (2)
  { path: '/services/elearning', name: 'eLearning Solutions Hub', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'eLearning Practice Lead' },
  { path: '/services/software', name: 'Software Engineering Hub', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Software Practice Lead' },
  
  // eLearning (11 Services)
  { path: '/services/elearning/custom-elearning', name: 'Custom eLearning Development', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'eLearning Practice Lead' },
  { path: '/services/elearning/scenario-based', name: 'Scenario-Based eLearning', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'eLearning Practice Lead' },
  { path: '/services/elearning/learning-experience-design', name: 'Learning Experience Design (LXD)', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'LXD Practice Lead' },
  { path: '/services/elearning/blended-learning', name: 'Blended Learning Solutions', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'eLearning Practice Lead' },
  { path: '/services/elearning/microlearning', name: 'Microlearning & Bite-Sized Content', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'eLearning Practice Lead' },
  { path: '/services/elearning/gamified-learning', name: 'Gamified Learning & Serious Games', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Interactive Practice Lead' },
  { path: '/services/elearning/360-degree', name: '360-Degree Interactive Learning', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Interactive Practice Lead' },
  { path: '/services/elearning/scorm-xapi', name: 'SCORM & xAPI Telemetry', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Learning Tech Lead' },
  { path: '/services/elearning/ai-assisted', name: 'AI-Assisted eLearning Authoring', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'AI Practice Lead' },
  { path: '/services/elearning/course-rebranding', name: 'eLearning Course Rebranding & Restyling', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'eLearning Practice Lead' },
  { path: '/services/elearning/localization', name: 'eLearning Localization and Translation', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'eLearning Practice Lead' },

  // Software Engineering (13 Services)
  { path: '/services/software/custom-software', name: 'Custom Software Development', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Software Practice Lead' },
  { path: '/services/software/web-applications', name: 'Enterprise Web Applications', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Web Engineering Lead' },
  { path: '/services/software/enterprise-applications', name: 'Enterprise Application Development', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Software Practice Lead' },
  { path: '/services/software/saas-development', name: 'SaaS Platform Development', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Software Practice Lead' },
  { path: '/services/software/learning-technology', name: 'Learning Technology Development', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Learning Tech Lead' },
  { path: '/services/software/lms-development', name: 'Custom LMS & Portal Development', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Learning Tech Lead' },
  { path: '/services/software/moodle', name: 'Moodle LMS Customization', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Learning Tech Lead' },
  { path: '/services/software/authoring-tools', name: 'Course Authoring Tool Development', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Learning Tech Lead' },
  { path: '/services/software/ai-applications', name: 'Enterprise AI & Machine Learning', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'AI Practice Lead' },
  { path: '/services/software/mobile-apps', name: 'Cross-Platform Mobile Apps', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Mobile Engineering Lead' },
  { path: '/services/software/apis', name: 'API Engineering & Integration', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Backend Engineering Lead' },
  { path: '/services/software/aws-cloud', name: 'Cloud Architecture & DevOps', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'DevOps Lead' },
  { path: '/services/software/modernization', name: 'Legacy System Modernization', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Software Practice Lead' },

  // Multimedia & Creative (4 Services)
  { path: '/services/multimedia/elearning-media', name: 'eLearning Media Production', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Creative Director' },
  { path: '/services/multimedia/motion-graphics', name: 'Corporate Motion Graphics', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Creative Director' },
  { path: '/services/multimedia/explainer-videos', name: 'Animated Explainer Videos', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Creative Director' },
  { path: '/services/multimedia/corporate-video', name: 'Instructional Video Production', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Creative Director' },

  // Digital Marketing & Growth (3 Services)
  { path: '/services/marketing/enterprise-seo', name: 'Enterprise Technical SEO', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Growth Lead' },
  { path: '/services/marketing/content-strategy', name: 'B2B Content & Strategy', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Growth Lead' },
  { path: '/services/marketing/cro', name: 'Conversion Rate Optimization (CRO)', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Growth Lead' },

  // QA & Quality Engineering (5 Services)
  { path: '/services/qa/test-automation', name: 'Automated QA & CI/CD Testing', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'QA Engineering Lead' },
  { path: '/services/qa/functional-testing', name: 'Functional & Exploratory Testing', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'QA Engineering Lead' },
  { path: '/services/qa/app-testing', name: 'Mobile & Web Application Testing', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'QA Engineering Lead' },
  { path: '/services/qa/ai-testing', name: 'AI Model & Telemetry Testing', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Security Lead' },
  { path: '/services/qa/accessibility-testing', name: 'WCAG, ADA, and 508 compliance QA', category: 'SERVICE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Accessibility Lead' }
];

// 4. Industry Pages (13 Canonical Routes)
export const INDUSTRY_ROUTES: WebsiteRoute[] = [
  { path: '/industries', name: 'Industries Overview', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Industry Strategy Lead' },
  { path: '/industries/bfsi', name: 'Banking & Financial Services (BFSI)', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'BFSI Practice Lead' },
  { path: '/industries/healthcare-life-sciences', name: 'Healthcare & Life Sciences', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Healthcare Practice Lead' },
  { path: '/industries/pharmaceuticals', name: 'Pharmaceuticals & GCP Compliance', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Healthcare Practice Lead' },
  { path: '/industries/automotive-manufacturing', name: 'Automotive & Manufacturing', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Industrial Practice Lead' },
  { path: '/industries/technology-software', name: 'Technology & Enterprise SaaS', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Technology Practice Lead' },
  { path: '/industries/education-edtech', name: 'Education, Higher Ed & EdTech', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Education Practice Lead' },
  { path: '/industries/retail-consumer', name: 'Retail & Consumer Goods', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Retail Practice Lead' },
  { path: '/industries/logistics-supply-chain', name: 'Logistics & Supply Chain', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Logistics Practice Lead' },
  { path: '/industries/energy-utilities', name: 'Energy, Oil & Gas Utilities', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Energy Practice Lead' },
  { path: '/industries/professional-services', name: 'Professional & Legal Services', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Professional Services Lead' },
  { path: '/industries/aviation-aerospace', name: 'Aviation, Aerospace & Defense', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Aviation Practice Lead' },
  { path: '/industries/real-estate-infrastructure', name: 'Real Estate & Infrastructure', category: 'INDUSTRY', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Infrastructure Practice Lead' }
];

// 5. Case Studies (9 Canonical Routes)
export const CASE_STUDY_ROUTES: WebsiteRoute[] = [
  { path: '/case-studies', name: 'Enterprise Case Studies Index', category: 'CASE_STUDY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Client Success Lead' },
  { path: '/case-studies/amazon-systems-training-atrops', name: 'Amazon Transportation ATROPS Training', category: 'CASE_STUDY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'eLearning Practice Lead' },
  { path: '/case-studies/ikea-300-course-conversion', name: 'IKEA 300+ Course Modularization', category: 'CASE_STUDY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'eLearning Practice Lead' },
  { path: '/case-studies/usc-responsive-learning-dominknow', name: 'USC Responsive Learning & DominKnow', category: 'CASE_STUDY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'eLearning Practice Lead' },
  { path: '/case-studies/global-logistics-compliance-simulation', name: 'Global Logistics Compliance Simulation', category: 'CASE_STUDY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'eLearning Practice Lead' },
  { path: '/case-studies/healthcare-mobile-health-platform', name: 'Healthcare Mobile Health Platform', category: 'CASE_STUDY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Healthcare Practice Lead' },
  { path: '/case-studies/automotive-dealer-management-software', name: 'Automotive Dealer Management Software', category: 'CASE_STUDY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Software Practice Lead' },
  { path: '/case-studies/edtech-publishing-legacy-modernization', name: 'EdTech Publishing Legacy Modernization', category: 'CASE_STUDY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Software Practice Lead' },
  { path: '/case-studies/navala-travel-health', name: 'Navala Travel Health Web Platform', category: 'CASE_STUDY', isIndexable: true, lifecycleStatus: 'CONTENT_QA', ownerRole: 'Software Practice Lead' }
];

// 6. Career Job Detail Pages (10 Canonical Routes)
export const CAREER_ROUTES: WebsiteRoute[] = [
  { path: '/company/careers/instructional-designer', name: 'Instructional Designer', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' },
  { path: '/company/careers/junior-elearning-developer', name: 'Jr. eLearning Developer', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' },
  { path: '/company/careers/graphic-designer', name: 'Graphic Designer', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' },
  { path: '/company/careers/motion-graphic-designer', name: 'Motion Graphic Designer', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' },
  { path: '/company/careers/content-writer', name: 'Content Writer', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' },
  { path: '/company/careers/qa-executive', name: 'QA Executive', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' },
  { path: '/company/careers/market-research-analyst', name: 'Market Research Analyst', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' },
  { path: '/company/careers/lead-generation-manager', name: 'Lead Generation Manager', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' },
  { path: '/company/careers/business-development-manager', name: 'Business Development Manager', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' },
  { path: '/company/careers/marketing-executive-field', name: 'Marketing Executive (Field)', category: 'CAREER', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'People Operations' }
];

// 7. Resources & Interactive Pages (3 Canonical Routes)
export const RESOURCE_ROUTES: WebsiteRoute[] = [
  { path: '/resources/insights', name: 'Executive Insights & Perspectives', category: 'RESOURCE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Editorial Lead' },
  { path: '/resources/glossary', name: 'Enterprise Industry Glossary', category: 'RESOURCE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Editorial Lead' },
  { path: '/elearning/demos', name: 'Interactive eLearning Demonstrations', category: 'RESOURCE', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Creative Director' }
];

// 8. Legal & Compliance Pages (4 Canonical Routes)
export const LEGAL_ROUTES: WebsiteRoute[] = [
  { path: '/privacy-policy', name: 'Privacy Policy', category: 'LEGAL', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Legal Counsel' },
  { path: '/terms', name: 'Terms of Service', category: 'LEGAL', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Legal Counsel' },
  { path: '/disclaimer', name: 'Corporate Disclaimer', category: 'LEGAL', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'Legal Counsel' },
  { path: '/sitemap', name: 'HTML Sitemap', category: 'LEGAL', isIndexable: true, lifecycleStatus: 'DEVELOPER_COMPLETE', ownerRole: 'SEO Lead' }
];

// Master Aggregated Public Routes Registry (Exactly 79 Canonical Active Routes)
export const ALL_WEBSITE_ROUTES: WebsiteRoute[] = [
  ...CORE_ROUTES,
  ...COMPANY_ROUTES,
  ...SERVICE_ROUTES,
  ...INDUSTRY_ROUTES,
  ...CASE_STUDY_ROUTES,
  ...CAREER_ROUTES,
  ...RESOURCE_ROUTES,
  ...LEGAL_ROUTES
];
