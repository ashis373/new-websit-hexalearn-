/**
 * HexaLearn Enterprise Canonical Route SEO Registry
 * Phase 3AY: Central Audited Application Fallback Registry
 * 
 * Provides default, audited metadata for all canonical website routes.
 * Used when no custom database record has been published via the Admin Studio.
 * CRITICAL RULE: Every entry is strictly route-aware and NEVER leaks Homepage canonical/title.
 */

export interface CanonicalSEORecord {
  id: string;
  route: string;
  pageName: string;
  category: 'CORE' | 'COMPANY' | 'SERVICE' | 'INDUSTRY' | 'CASE_STUDY' | 'RESOURCE' | 'CAREER';
  defaultTitle: string;
  defaultDescription: string;
  canonicalPath: string;
  robotsDirective: string;
  googlebotDirective: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  schemaType?: string;
  isIndexable: boolean;
}

const DEFAULT_OG_IMAGE = 'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg';

export const CANONICAL_SEO_REGISTRY: Record<string, CanonicalSEORecord> = {
  // =========================================================================
  // 1. CORE & INSTITUTIONAL PAGES
  // =========================================================================
  '/': {
    id: 'seo-home',
    route: '/',
    pageName: 'Enterprise Homepage',
    category: 'CORE',
    defaultTitle: 'HexaLearn | Learning Technology, Software & Digital Solutions',
    defaultDescription: 'HexaLearn delivers enterprise learning technology, custom software development, multimedia, and QA solutions for global organizations with 15+ years experience.',
    canonicalPath: '/',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'HexaLearn | Learning Technology, Software & Digital Solutions',
    ogDescription: 'Global learning technology and enterprise digital solutions partner. 15+ years of delivering high-consequence digital learning, software engineering, and certified quality.',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'HexaLearn | Learning Technology, Software & Digital Solutions',
    twitterDescription: 'Global learning technology and enterprise digital solutions partner with verified delivery across US, Europe, and Asia.',
    twitterImage: DEFAULT_OG_IMAGE,
    schemaType: 'WebSite',
    isIndexable: true
  },
  '/contact': {
    id: 'seo-contact',
    route: '/contact',
    pageName: 'Contact HexaLearn',
    category: 'CORE',
    defaultTitle: 'Contact HexaLearn | Enterprise Learning Technology & Software Consultation',
    defaultDescription: 'Connect with HexaLearn for custom eLearning design, software engineering, multimedia, digital marketing and QA solutions. Start a conversation with the right practice team.',
    canonicalPath: '/contact',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Contact HexaLearn | Enterprise Learning Technology & Software Consultation',
    ogDescription: 'Connect with HexaLearn for custom eLearning design, software engineering, multimedia, digital marketing and QA solutions. Start a conversation with the right practice team.',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'Contact HexaLearn | Enterprise Learning Technology & Software Consultation',
    twitterDescription: 'Connect with HexaLearn for custom eLearning design, software engineering, multimedia, digital marketing and QA solutions.',
    twitterImage: DEFAULT_OG_IMAGE,
    schemaType: 'ContactPage',
    isIndexable: true
  },
  '/about-hexalearn': {
    id: 'seo-about',
    route: '/about-hexalearn',
    pageName: 'About HexaLearn',
    category: 'COMPANY',
    defaultTitle: 'About HexaLearn | Learning, Technology & Digital Solutions',
    defaultDescription: "Discover HexaLearn's experience, capabilities and approach to delivering learning, technology and digital solutions for organizations worldwide.",
    canonicalPath: '/about-hexalearn',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'About HexaLearn | Learning, Technology & Digital Solutions',
    ogDescription: "Discover HexaLearn's experience, capabilities and approach to delivering learning, technology and digital solutions for organizations worldwide.",
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'About HexaLearn | Learning, Technology & Digital Solutions',
    twitterDescription: "Discover HexaLearn's experience, capabilities and approach to delivering learning, technology and digital solutions for organizations worldwide.",
    twitterImage: DEFAULT_OG_IMAGE,
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/company/about': {
    id: 'seo-about-alias',
    route: '/company/about',
    pageName: 'About HexaLearn (Alias)',
    category: 'COMPANY',
    defaultTitle: 'About HexaLearn | Learning, Technology & Digital Solutions',
    defaultDescription: "Discover HexaLearn's experience, capabilities and approach to delivering learning, technology and digital solutions for organizations worldwide.",
    canonicalPath: '/about-hexalearn',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/why-hexalearn': {
    id: 'seo-why',
    route: '/why-hexalearn',
    pageName: 'Why HexaLearn',
    category: 'COMPANY',
    defaultTitle: 'Why HexaLearn | Connected Enterprise Learning & Technology Partner',
    defaultDescription: 'Discover why Fortune 500 enterprises partner with HexaLearn for zero-friction multi-disciplinary learning design, software platforms, and certified quality.',
    canonicalPath: '/why-hexalearn',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Why HexaLearn | Connected Enterprise Learning & Technology Partner',
    ogDescription: 'Discover why Fortune 500 enterprises partner with HexaLearn for zero-friction multi-disciplinary learning design, software platforms, and certified quality.',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/company/how-we-work': {
    id: 'seo-hww',
    route: '/company/how-we-work',
    pageName: 'How We Work',
    category: 'COMPANY',
    defaultTitle: 'How We Work | Governed 5-Stage Delivery System | HexaLearn',
    defaultDescription: "Explore HexaLearn's structured five-stage delivery lifecycle—Discover, Architect, Build, Validate, and Transfer—backed by ISO 9001 governance and 100% client IP ownership.",
    canonicalPath: '/company/how-we-work',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'How We Work | Governed 5-Stage Delivery System | HexaLearn',
    ogDescription: "Explore HexaLearn's structured five-stage delivery lifecycle—Discover, Architect, Build, Validate, and Transfer—backed by ISO 9001 governance and 100% client IP ownership.",
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'How We Work | Governed 5-Stage Delivery System | HexaLearn',
    twitterDescription: "Explore HexaLearn's structured five-stage delivery lifecycle—Discover, Architect, Build, Validate, and Transfer—backed by ISO 9001 governance and 100% client IP ownership.",
    twitterImage: DEFAULT_OG_IMAGE,
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/how-we-work': {
    id: 'seo-hww-alias',
    route: '/how-we-work',
    pageName: 'How We Work (Alias)',
    category: 'COMPANY',
    defaultTitle: 'How We Work | Governed 5-Stage Delivery System | HexaLearn',
    defaultDescription: "Explore HexaLearn's structured five-stage delivery lifecycle—Discover, Architect, Build, Validate, and Transfer—backed by ISO 9001 governance and 100% client IP ownership.",
    canonicalPath: '/company/how-we-work',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/company/quality-security': {
    id: 'seo-qs',
    route: '/company/quality-security',
    pageName: 'Quality, Security & ISO Compliance',
    category: 'COMPANY',
    defaultTitle: 'Quality & Security Governance | ISO 9001 & ISO 27001 Certified | HexaLearn',
    defaultDescription: 'Enterprise data protection, ISO 9001:2015 process excellence, ISO 27001:2022 information security, and WCAG 2.1 AA accessibility governance.',
    canonicalPath: '/company/quality-security',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/quality-security-compliance': {
    id: 'seo-qs-alias',
    route: '/quality-security-compliance',
    pageName: 'Quality & Security (Alias)',
    category: 'COMPANY',
    defaultTitle: 'Quality & Security Governance | ISO 9001 & ISO 27001 Certified | HexaLearn',
    defaultDescription: 'Enterprise data protection, ISO 9001:2015 process excellence, ISO 27001:2022 information security, and WCAG 2.1 AA accessibility governance.',
    canonicalPath: '/company/quality-security',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/global-reach': {
    id: 'seo-global-reach',
    route: '/global-reach',
    pageName: 'Global Client Reach',
    category: 'COMPANY',
    defaultTitle: 'Global Client Reach & International Delivery Experience | HexaLearn',
    defaultDescription: "Explore HexaLearn's international client reach, timezone-aligned collaboration, and enterprise delivery experience supporting organizations across North America, Europe, Middle East, and APAC.",
    canonicalPath: '/global-reach',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Global Client Reach & International Delivery Experience | HexaLearn',
    ogDescription: "Explore HexaLearn's international client reach, timezone-aligned collaboration, and enterprise delivery experience supporting organizations across North America, Europe, Middle East, and APAC.",
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'Global Client Reach & International Delivery Experience | HexaLearn',
    twitterDescription: "Explore HexaLearn's international client reach, timezone-aligned collaboration, and enterprise delivery experience supporting organizations across North America, Europe, Middle East, and APAC.",
    twitterImage: DEFAULT_OG_IMAGE,
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/global-presence': {
    id: 'seo-gp',
    route: '/global-presence',
    pageName: 'Global Client Reach (Alias)',
    category: 'COMPANY',
    defaultTitle: 'Global Client Reach & International Delivery Experience | HexaLearn',
    defaultDescription: "Explore HexaLearn's international client reach, timezone-aligned collaboration, and enterprise delivery experience supporting organizations across North America, Europe, Middle East, and APAC.",
    canonicalPath: '/global-reach',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/company/global-presence': {
    id: 'seo-gp-alias',
    route: '/company/global-presence',
    pageName: 'Global Presence (Alias)',
    category: 'COMPANY',
    defaultTitle: 'Global Client Reach & International Delivery Experience | HexaLearn',
    defaultDescription: "Explore HexaLearn's international client reach, timezone-aligned collaboration, and enterprise delivery experience supporting organizations across North America, Europe, Middle East, and APAC.",
    canonicalPath: '/global-reach',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/company/careers': {
    id: 'seo-careers',
    route: '/company/careers',
    pageName: 'Careers & Culture',
    category: 'CAREER',
    defaultTitle: 'Careers at HexaLearn | Learning, Technology & Creative Careers',
    defaultDescription: 'Explore careers at HexaLearn across eLearning, software engineering, multimedia, 3D and QA. Join teams building digital learning and technology solutions for global clients.',
    canonicalPath: '/company/careers',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/careers': {
    id: 'seo-careers-alias',
    route: '/careers',
    pageName: 'Careers (Alias)',
    category: 'CAREER',
    defaultTitle: 'Careers at HexaLearn | Learning, Technology & Creative Careers',
    defaultDescription: 'Explore careers at HexaLearn across eLearning, software engineering, multimedia, 3D and QA. Join teams building digital learning and technology solutions for global clients.',
    canonicalPath: '/company/careers',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/our-expertise': {
    id: 'seo-expertise',
    route: '/our-expertise',
    pageName: 'Enterprise Capabilities & Expertise',
    category: 'CORE',
    defaultTitle: 'Enterprise Capabilities & Integrated Solutions | HexaLearn',
    defaultDescription: 'Explore HexaLearn’s 5 unified disciplines: Custom eLearning, Software Engineering, Multimedia, Digital Growth, and QA Quality Engineering.',
    canonicalPath: '/our-expertise',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/resources/insights': {
    id: 'seo-insights',
    route: '/resources/insights',
    pageName: 'Insights & Strategic Perspectives',
    category: 'RESOURCE',
    defaultTitle: 'Enterprise Learning Insights & Strategic Perspectives | HexaLearn',
    defaultDescription: 'Executive perspectives on enterprise learning architecture, AI governance, learning technology, accessibility, custom LMS strategy, and digital transformation from HexaLearn.',
    canonicalPath: '/resources/insights',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/insights': {
    id: 'seo-insights-alias',
    route: '/insights',
    pageName: 'Insights & Strategic Perspectives (Alias)',
    category: 'RESOURCE',
    defaultTitle: 'Enterprise Learning Insights & Strategic Perspectives | HexaLearn',
    defaultDescription: 'Executive perspectives on enterprise learning architecture, AI governance, learning technology, accessibility, custom LMS strategy, and digital transformation from HexaLearn.',
    canonicalPath: '/resources/insights',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/resources/glossary': {
    id: 'seo-glossary',
    route: '/resources/glossary',
    pageName: 'Industry Glossary & Standards',
    category: 'RESOURCE',
    defaultTitle: 'Industry Glossary & Standards | Enterprise Learning Technology | HexaLearn',
    defaultDescription: 'Authoritative reference definitions and technical architecture for enterprise learning standards, SCORM, xAPI, cmi5, LMS, WCAG 2.1 AA, LTI, RAG, and SAML identity.',
    canonicalPath: '/resources/glossary',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/glossary': {
    id: 'seo-glossary-alias',
    route: '/glossary',
    pageName: 'Industry Glossary & Standards (Alias)',
    category: 'RESOURCE',
    defaultTitle: 'Industry Glossary & Standards | Enterprise Learning Technology | HexaLearn',
    defaultDescription: 'Authoritative reference definitions and technical architecture for enterprise learning standards, SCORM, xAPI, cmi5, LMS, WCAG 2.1 AA, LTI, RAG, and SAML identity.',
    canonicalPath: '/resources/glossary',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/case-studies': {
    id: 'seo-cs-hub',
    route: '/case-studies',
    pageName: 'Enterprise Case Studies Hub',
    category: 'RESOURCE',
    defaultTitle: 'Enterprise Case Studies & Verified Client Transformations | HexaLearn',
    defaultDescription: 'Explore verified enterprise case studies detailing measurable ROI, custom LMS architectures, 3D simulations, and workforce capability outcomes.',
    canonicalPath: '/case-studies',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries': {
    id: 'seo-ind-hub',
    route: '/industries',
    pageName: 'Industry Solutions Hub',
    category: 'INDUSTRY',
    defaultTitle: 'Industry Solutions & Sector-Specific Learning Tech | HexaLearn',
    defaultDescription: 'Tailored digital learning, regulatory compliance frameworks, and enterprise software engineering across 12+ global industries including BFSI, Healthcare, Pharma, Aviation, Automotive, Retail, EdTech, Logistics, Energy, and Real Estate.',
    canonicalPath: '/industries',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },

  // =========================================================================
  // 2. INDUSTRY VERTICALS (7 Priority Sectors)
  // =========================================================================
  '/industries/healthcare-life-sciences': {
    id: 'seo-ind-hc',
    route: '/industries/healthcare-life-sciences',
    pageName: 'Healthcare & Life Sciences',
    category: 'INDUSTRY',
    defaultTitle: 'Healthcare & Life Sciences Learning Technology | HexaLearn',
    defaultDescription: 'Accelerate medical compliance, clinical onboarding, and WCAG 2.1 AA accessible healthcare digital learning architectures.',
    canonicalPath: '/industries/healthcare-life-sciences',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries/bfsi-banking': {
    id: 'seo-ind-bfsi',
    route: '/industries/bfsi-banking',
    pageName: 'BFSI & Financial Services',
    category: 'INDUSTRY',
    defaultTitle: 'BFSI & Banking Digital Learning & Compliance Software | HexaLearn',
    defaultDescription: 'High-security compliance courseware, AML training simulations, and core banking application onboarding solutions.',
    canonicalPath: '/industries/bfsi-banking',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries/education-edtech': {
    id: 'seo-ind-edtech',
    route: '/industries/education-edtech',
    pageName: 'Education & EdTech',
    category: 'INDUSTRY',
    defaultTitle: 'Education & EdTech Digital Publishing & LMS Engineering | HexaLearn',
    defaultDescription: 'Curriculum-aligned digital learning, interactive STEM widgets, and custom multi-tenant LMS portals for global institutions.',
    canonicalPath: '/industries/education-edtech',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries/logistics-supply-chain': {
    id: 'seo-ind-logistics',
    route: '/industries/logistics-supply-chain',
    pageName: 'Logistics & Supply Chain',
    category: 'INDUSTRY',
    defaultTitle: 'Logistics & Supply Chain Safety Simulations & Microlearning | HexaLearn',
    defaultDescription: 'High-consequence OSHA safety simulations, mobile frontline training, and supply chain ERP digital adoption platforms.',
    canonicalPath: '/industries/logistics-supply-chain',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries/automotive-manufacturing': {
    id: 'seo-ind-auto',
    route: '/industries/automotive-manufacturing',
    pageName: 'Automotive & Manufacturing',
    category: 'INDUSTRY',
    defaultTitle: 'Automotive & Manufacturing 3D Technical Training | HexaLearn',
    defaultDescription: 'Interactive 3D assembly animations, dealership onboarding software, and plant floor safety simulations.',
    canonicalPath: '/industries/automotive-manufacturing',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries/technology-telecom': {
    id: 'seo-ind-tech',
    route: '/industries/technology-telecom',
    pageName: 'Technology & Telecom',
    category: 'INDUSTRY',
    defaultTitle: 'Technology & Telecom SaaS Training & Developer Portals | HexaLearn',
    defaultDescription: 'Interactive software sandbox training, cloud certification courseware, and API customer onboarding academies.',
    canonicalPath: '/industries/technology-telecom',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries/energy-utilities': {
    id: 'seo-ind-energy',
    route: '/industries/energy-utilities',
    pageName: 'Energy & Utilities',
    category: 'INDUSTRY',
    defaultTitle: 'Energy & Utilities Plant Safety & Technical Simulations | HexaLearn',
    defaultDescription: 'Plant operations 3D simulations, high-hazard safety training, and regulatory environmental compliance modules.',
    canonicalPath: '/industries/energy-utilities',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries/aviation-aerospace': {
    id: 'seo-ind-aviation',
    route: '/industries/aviation-aerospace',
    pageName: 'Aviation, Aerospace & Defense',
    category: 'INDUSTRY',
    defaultTitle: 'Aviation, Aerospace & Defense Flight Operations & Simulators | HexaLearn',
    defaultDescription: 'Cockpit navigation software UI/UX, avionics simulations, FAA/EASA flight crew compliance, and high-precision optics training.',
    canonicalPath: '/industries/aviation-aerospace',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries/real-estate-infrastructure': {
    id: 'seo-ind-real-estate',
    route: '/industries/real-estate-infrastructure',
    pageName: 'Real Estate, Construction & Infrastructure',
    category: 'INDUSTRY',
    defaultTitle: 'Real Estate & Construction Academies & Jobsite Safety | HexaLearn',
    defaultDescription: 'Broker onboarding academies, building materials 3D guides, urban development portals, and jobsite OSHA safety modules.',
    canonicalPath: '/industries/real-estate-infrastructure',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },

  // =========================================================================
  // 3. PRIORITY SERVICES (28 Canonical Enterprise Services)
  // =========================================================================
  // 3.0 eLearning & LXD Practice Hub & Demos Showcase
  '/services/elearning': {
    id: 'seo-srv-elearn-hub',
    route: '/services/elearning',
    pageName: 'eLearning & Learning Experience Design Practice',
    category: 'SERVICE',
    defaultTitle: 'eLearning & Learning Experience Design Services | HexaLearn',
    defaultDescription: 'Enterprise eLearning and Learning Experience Design services from HexaLearn, combining instructional design, interactive learning, modernization, technology and quality engineering.',
    canonicalPath: '/services/elearning',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'eLearning & Learning Experience Design Services | HexaLearn',
    ogDescription: 'Enterprise eLearning and Learning Experience Design services from HexaLearn, combining instructional design, interactive learning, modernization, technology and quality engineering.',
    schemaType: 'Service',
    isIndexable: true
  },
  '/elearning/demos': {
    id: 'seo-elearn-demos',
    route: '/elearning/demos',
    pageName: 'eLearning Course Demos Showcase',
    category: 'SERVICE',
    defaultTitle: 'eLearning Course Demos & Learning Showcase | HexaLearn',
    defaultDescription: 'Explore selected learning experiences across scenarios, simulations, gamification, microlearning, interactive content and modernized learning experiences.',
    canonicalPath: '/elearning/demos',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'eLearning Course Demos & Learning Showcase | HexaLearn',
    ogDescription: 'Explore selected learning experiences across scenarios, simulations, gamification, microlearning, interactive content and modernized learning experiences.',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'eLearning Course Demos & Learning Showcase | HexaLearn',
    twitterDescription: 'Explore selected learning experiences across scenarios, simulations, gamification, microlearning, interactive content and modernized learning experiences.',
    schemaType: 'CollectionPage',
    isIndexable: true
  },
  // 3.1 eLearning & LXD (8 Services)
  '/services/elearning/custom-elearning': {
    id: 'seo-srv-elearn-custom',
    route: '/services/elearning/custom-elearning',
    pageName: 'Custom eLearning Development',
    category: 'SERVICE',
    defaultTitle: 'Custom eLearning Development | Bespoke Instructional Architecture | HexaLearn',
    defaultDescription: 'Bespoke instructional courseware, SCORM 2004/xAPI telemetry, and WCAG 2.1 AA accessible digital learning for global enterprises.',
    canonicalPath: '/services/elearning/custom-elearning',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/learning-experience-design': {
    id: 'seo-srv-elearn-lxd',
    route: '/services/elearning/learning-experience-design',
    pageName: 'Learning Experience Design (LXD)',
    category: 'SERVICE',
    defaultTitle: 'Learning Experience Design (LXD) & Cognitive Pedagogy | HexaLearn',
    defaultDescription: 'Human-centered learning journeys combining cognitive load theory, learner personas, and intuitive UI/UX design.',
    canonicalPath: '/services/elearning/learning-experience-design',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/scenario-based': {
    id: 'seo-srv-elearn-scen',
    route: '/services/elearning/scenario-based',
    pageName: 'Scenario-Based eLearning',
    category: 'SERVICE',
    defaultTitle: 'Scenario-Based eLearning & Branching Simulations | HexaLearn',
    defaultDescription: 'Risk-free branching decision environments that cultivate critical thinking, crisis readiness, and situational judgment.',
    canonicalPath: '/services/elearning/scenario-based',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/microlearning': {
    id: 'seo-srv-elearn-micro',
    route: '/services/elearning/microlearning',
    pageName: 'Microlearning & Bite-Sized Content',
    category: 'SERVICE',
    defaultTitle: 'Microlearning Solutions & Mobile Job Aids | HexaLearn',
    defaultDescription: 'High-impact 2–5 minute learning modules, mobile-first performance cards, and interactive decision checklists.',
    canonicalPath: '/services/elearning/microlearning',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/scorm-xapi': {
    id: 'seo-srv-elearn-scorm',
    route: '/services/elearning/scorm-xapi',
    pageName: 'SCORM & xAPI Telemetry Engineering',
    category: 'SERVICE',
    defaultTitle: 'SCORM & xAPI Telemetry Engineering | HexaLearn',
    defaultDescription: 'Enterprise learning standards implementation across SCORM 1.2/2004, xAPI (Tin Can), and cmi5 architectures.',
    canonicalPath: '/services/elearning/scorm-xapi',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/lms-integration': {
    id: 'seo-srv-elearn-lmsint',
    route: '/services/elearning/lms-integration',
    pageName: 'LMS Selection & Integration',
    category: 'SERVICE',
    defaultTitle: 'LMS Selection, Migration & Enterprise Integration | HexaLearn',
    defaultDescription: 'End-to-end LMS evaluation, zero-downtime transcript migration, and automated HRIS/SSO synchronization.',
    canonicalPath: '/services/elearning/lms-integration',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/content-conversion': {
    id: 'seo-srv-elearn-conv',
    route: '/services/elearning/content-conversion',
    pageName: 'Content & Flash Modernization',
    category: 'SERVICE',
    defaultTitle: 'Content & Flash Modernization to HTML5 | HexaLearn',
    defaultDescription: 'High-velocity transformation of legacy Flash, PPT slide decks, and PDF training catalogs into responsive HTML5.',
    canonicalPath: '/services/elearning/content-conversion',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/accessibility': {
    id: 'seo-srv-elearn-access',
    route: '/services/elearning/accessibility',
    pageName: 'Accessibility & WCAG Compliance',
    category: 'SERVICE',
    defaultTitle: 'Accessibility & WCAG 2.1 AA Compliance Courseware | HexaLearn',
    defaultDescription: 'Certified Section 508, ADA Title III, and WCAG 2.1 AA accessible courseware builds and remediation audits.',
    canonicalPath: '/services/elearning/accessibility',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },

  // 3.2 Software Engineering Practice Hub & Services
  '/services/software': {
    id: 'seo-srv-soft-hub',
    route: '/services/software',
    pageName: 'Software Engineering Practice',
    category: 'SERVICE',
    defaultTitle: 'Enterprise Software Engineering Services | Custom Applications & Systems | HexaLearn',
    defaultDescription: 'HexaLearn designs, develops, integrates, modernizes, and validates enterprise software systems engineered around how your business actually operates.',
    canonicalPath: '/services/software',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Enterprise Software Engineering Services | HexaLearn',
    ogDescription: 'Software systems engineered around how your business actually operates. Full-stack development, SaaS architecture, legacy modernization, and system integrations.',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'Enterprise Software Engineering Services | HexaLearn',
    twitterDescription: 'Software systems engineered around how your business actually operates. Full-stack development, SaaS architecture, legacy modernization, and system integrations.',
    twitterImage: DEFAULT_OG_IMAGE,
    schemaType: 'Service',
    isIndexable: true
  },
  '/services/software-engineering': {
    id: 'seo-srv-soft-alias',
    route: '/services/software-engineering',
    pageName: 'Software Engineering Practice (Alias)',
    category: 'SERVICE',
    defaultTitle: 'Enterprise Software Engineering Services | Custom Applications & Systems | HexaLearn',
    defaultDescription: 'HexaLearn designs, develops, integrates, modernizes, and validates enterprise software systems engineered around how your business actually operates.',
    canonicalPath: '/services/software',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'Service',
    isIndexable: true
  },
  '/services/software/custom-software': {
    id: 'seo-srv-soft-custom',
    route: '/services/software/custom-software',
    pageName: 'Custom Software Development',
    category: 'SERVICE',
    defaultTitle: 'Custom Software Development & Cloud Platforms | HexaLearn',
    defaultDescription: 'Enterprise full-stack engineering, scalable multi-tenant SaaS, bespoke LMS platforms, and high-concurrency cloud architectures.',
    canonicalPath: '/services/software/custom-software',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/software/enterprise-applications': {
    id: 'seo-srv-soft-entapp',
    route: '/services/software/enterprise-applications',
    pageName: 'Enterprise Application Development',
    category: 'SERVICE',
    defaultTitle: 'Enterprise Application Development & Modernization | HexaLearn',
    defaultDescription: 'Mission-critical enterprise software systems built for high resilience, event-driven scalability, and SOC2/ISO security.',
    canonicalPath: '/services/software/enterprise-applications',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/software/lms-development': {
    id: 'seo-srv-soft-lmsdev',
    route: '/services/software/lms-development',
    pageName: 'LMS Development & Multi-Tenant Platforms',
    category: 'SERVICE',
    defaultTitle: 'Custom LMS Development & Multi-Tenant Portals | HexaLearn',
    defaultDescription: 'Architecting proprietary LMS platforms, white-label multi-tenant EdTech SaaS, and custom learner analytics dashboards.',
    canonicalPath: '/services/software/lms-development',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/software/apis': {
    id: 'seo-srv-soft-apis',
    route: '/services/software/apis',
    pageName: 'API Development & Deep System Integration',
    category: 'SERVICE',
    defaultTitle: 'API Development & Enterprise HRIS Integration | HexaLearn',
    defaultDescription: 'Secure REST and GraphQL API engineering, webhook pipelines, and automated synchronization with Okta, Workday, and SAP.',
    canonicalPath: '/services/software/apis',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/software/ai-applications': {
    id: 'seo-srv-soft-aiapp',
    route: '/services/software/ai-applications',
    pageName: 'AI Application & RAG Development',
    category: 'SERVICE',
    defaultTitle: 'Enterprise AI Applications & RAG Development | HexaLearn',
    defaultDescription: 'Production retrieval-augmented generation (RAG), domain-specific LLM assistants, and enterprise knowledge graph engineering.',
    canonicalPath: '/services/software/ai-applications',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/software/mobile-apps': {
    id: 'seo-srv-soft-mobile',
    route: '/services/software/mobile-apps',
    pageName: 'Mobile App Development (iOS/Android)',
    category: 'SERVICE',
    defaultTitle: 'Mobile App Development for Enterprise & EdTech | HexaLearn',
    defaultDescription: 'Native and cross-platform mobile apps for iOS and Android featuring offline learning sync, push notifications, and biometric auth.',
    canonicalPath: '/services/software/mobile-apps',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/software/aws-cloud': {
    id: 'seo-srv-soft-aws',
    route: '/services/software/aws-cloud',
    pageName: 'AWS Cloud Services & DevOps Automation',
    category: 'SERVICE',
    defaultTitle: 'AWS Cloud Architecture & DevOps CI/CD Automation | HexaLearn',
    defaultDescription: 'Well-Architected AWS cloud deployments, automated CI/CD pipelines, Kubernetes container orchestration, and serverless architectures.',
    canonicalPath: '/services/software/aws-cloud',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/software/authoring-tools': {
    id: 'seo-srv-soft-author',
    route: '/services/software/authoring-tools',
    pageName: 'Course Authoring Tool Development',
    category: 'SERVICE',
    defaultTitle: 'Custom Course Authoring Tool Engineering | HexaLearn',
    defaultDescription: 'Bespoke web-based authoring engines, drag-and-drop course builders, and automated SCORM/HTML5 packaging platforms.',
    canonicalPath: '/services/software/authoring-tools',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },

  // 3.3 Multimedia & Creative (4 Services)
  '/services/multimedia/3d-animation': {
    id: 'seo-srv-media-3d',
    route: '/services/multimedia/3d-animation',
    pageName: '3D Industrial & Product Animation',
    category: 'SERVICE',
    defaultTitle: '3D Industrial & Product Animation | Engineering Visual FX | HexaLearn',
    defaultDescription: 'Translating complex engineering, physical machinery, and brand narratives into captivating 3D interactive animations.',
    canonicalPath: '/services/multimedia/3d-animation',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/multimedia/explainer-videos': {
    id: 'seo-srv-media-exp',
    route: '/services/multimedia/explainer-videos',
    pageName: 'Animated Explainer Videos & Motion Graphics',
    category: 'SERVICE',
    defaultTitle: 'Animated Explainer Videos & 2D Motion Graphics | HexaLearn',
    defaultDescription: 'High-retention 2D character animation, infographic explainers, and corporate product motion graphics.',
    canonicalPath: '/services/multimedia/explainer-videos',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/multimedia/ui-ux': {
    id: 'seo-srv-media-uiux',
    route: '/services/multimedia/ui-ux',
    pageName: 'UI/UX Design & Rapid Prototyping',
    category: 'SERVICE',
    defaultTitle: 'Enterprise UI/UX Design & Design Systems | HexaLearn',
    defaultDescription: 'Human-centered UI/UX design, enterprise design token systems, wireframing, and high-fidelity Figma prototyping.',
    canonicalPath: '/services/multimedia/ui-ux',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/multimedia/corporate-video': {
    id: 'seo-srv-media-corpvid',
    route: '/services/multimedia/corporate-video',
    pageName: 'Corporate Video & A/V Post-Production',
    category: 'SERVICE',
    defaultTitle: 'Corporate Video Production & Post-Production | HexaLearn',
    defaultDescription: 'Executive broadcast video, professional voiceovers, studio audio mastering, and color grading for enterprise communications.',
    canonicalPath: '/services/multimedia/corporate-video',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },

  // 3.4 Digital Marketing & Growth (3 Services)
  '/services/marketing/enterprise-seo': {
    id: 'seo-srv-mkt-seo',
    route: '/services/marketing/enterprise-seo',
    pageName: 'Enterprise Technical SEO & Growth',
    category: 'SERVICE',
    defaultTitle: 'Enterprise Technical SEO & B2B Growth Strategy | HexaLearn',
    defaultDescription: 'Strategic search visibility, AI search (GEO) optimization, technical indexing audits, and high-conversion B2B growth funnels.',
    canonicalPath: '/services/marketing/enterprise-seo',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/marketing/content-strategy': {
    id: 'seo-srv-mkt-content',
    route: '/services/marketing/content-strategy',
    pageName: 'Content & Thought Leadership',
    category: 'SERVICE',
    defaultTitle: 'B2B Thought Leadership & Content Strategy | HexaLearn',
    defaultDescription: 'Authoritative whitepapers, executive industry reports, and research-backed thought leadership that nurtures enterprise buyers.',
    canonicalPath: '/services/marketing/content-strategy',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/marketing/cro': {
    id: 'seo-srv-mkt-cro',
    route: '/services/marketing/cro',
    pageName: 'Conversion & Growth Optimization (CRO)',
    category: 'SERVICE',
    defaultTitle: 'Conversion Rate Optimization (CRO) & Funnel UX | HexaLearn',
    defaultDescription: 'Scientific A/B testing, user journey heatmaps, and high-conversion landing page architectures that maximize lead pipeline.',
    canonicalPath: '/services/marketing/cro',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },

  // 3.5 QA & Quality Engineering (5 Services)
  '/services/qa/test-automation': {
    id: 'seo-srv-qa-auto',
    route: '/services/qa/test-automation',
    pageName: 'QA Automated Regression Suites',
    category: 'SERVICE',
    defaultTitle: 'Automated QA Testing & ISO Quality Engineering | HexaLearn',
    defaultDescription: 'ISO 9001:2015 and ISO 27001:2022 certified automated test suites, accessibility audits, and high-concurrency performance verification.',
    canonicalPath: '/services/qa/test-automation',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/qa/functional-testing': {
    id: 'seo-srv-qa-func',
    route: '/services/qa/functional-testing',
    pageName: 'Functional & Exploratory Testing',
    category: 'SERVICE',
    defaultTitle: 'Functional QA & Exploratory Testing Services | HexaLearn',
    defaultDescription: 'ISTQB-certified functional testing, edge-case analysis, user permission testing, and comprehensive defect triage.',
    canonicalPath: '/services/qa/functional-testing',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/qa/app-testing': {
    id: 'seo-srv-qa-app',
    route: '/services/qa/app-testing',
    pageName: 'Mobile & Web Application QA',
    category: 'SERVICE',
    defaultTitle: 'Mobile & Web Application QA Testing Across Devices | HexaLearn',
    defaultDescription: 'Real-hardware matrix testing across iOS, Android, and web browsers, ensuring flawless cross-device performance and battery optimization.',
    canonicalPath: '/services/qa/app-testing',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/qa/ai-testing': {
    id: 'seo-srv-qa-ai',
    route: '/services/qa/ai-testing',
    pageName: 'AI Model & RAG Output Testing',
    category: 'SERVICE',
    defaultTitle: 'Enterprise AI Model & RAG Output Quality Testing | HexaLearn',
    defaultDescription: 'Hallucination testing, adversarial prompt injection security, and semantic output accuracy verification for LLM systems.',
    canonicalPath: '/services/qa/ai-testing',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/qa/accessibility-testing': {
    id: 'seo-srv-qa-access',
    route: '/services/qa/accessibility-testing',
    pageName: 'Accessibility & WCAG 2.1 AA Auditing',
    category: 'SERVICE',
    defaultTitle: 'Accessibility & WCAG 2.1 AA Auditing & VPAT Certification | HexaLearn',
    defaultDescription: 'Certified Section 508 and WCAG 2.1 AA auditing with screen readers (JAWS/NVDA/VoiceOver) and legally compliant VPAT reporting.',
    canonicalPath: '/services/qa/accessibility-testing',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  }
};

/**
 * Generate a safe, deterministic route fallback record
 * Ensures that ANY dynamic route (e.g. new case study or job) receives its own metadata
 * and NEVER falls back to the Homepage title or canonical.
 */
export function getRouteSEOFallback(route: string): CanonicalSEORecord {
  // 1. Clean route
  let cleanRoute = '/' + route.replace(/^\/+|\/+$/g, '');
  if (cleanRoute === '//') cleanRoute = '/';

  // 2. Direct registry match
  if (CANONICAL_SEO_REGISTRY[cleanRoute]) {
    return CANONICAL_SEO_REGISTRY[cleanRoute];
  }

  // 3. Category heuristics
  const parts = cleanRoute.split('/').filter(Boolean);
  const slug = parts[parts.length - 1] || 'page';
  const formattedName = slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  let category: CanonicalSEORecord['category'] = 'CORE';
  let defaultTitle = `${formattedName} | HexaLearn`;
  let defaultDescription = `Explore HexaLearn's enterprise learning technology, software engineering, and digital solutions for ${formattedName}.`;

  if (cleanRoute.startsWith('/services/')) {
    category = 'SERVICE';
    defaultTitle = `${formattedName} Solutions | HexaLearn Enterprise Practices`;
  } else if (cleanRoute.startsWith('/industries/')) {
    category = 'INDUSTRY';
    defaultTitle = `${formattedName} Solutions & Architecture | HexaLearn`;
  } else if (cleanRoute.startsWith('/case-studies/')) {
    category = 'CASE_STUDY';
    defaultTitle = `${formattedName} Case Study | Verified Enterprise ROI | HexaLearn`;
  } else if (cleanRoute.startsWith('/company/careers/')) {
    category = 'CAREER';
    defaultTitle = `${formattedName} Career Opening | Join HexaLearn`;
  }

  return {
    id: `seo-dyn-${slug}`,
    route: cleanRoute,
    pageName: formattedName,
    category,
    defaultTitle,
    defaultDescription,
    canonicalPath: cleanRoute,
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: defaultTitle,
    ogDescription: defaultDescription,
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: defaultTitle,
    twitterDescription: defaultDescription,
    twitterImage: DEFAULT_OG_IMAGE,
    schemaType: 'WebPage',
    isIndexable: true
  };
}
