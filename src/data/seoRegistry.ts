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
  keywords?: string;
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

const DEFAULT_OG_IMAGE = 'https://hexalearn.com/live/hexalearn_solutions.png';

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
    defaultDescription: 'Connect with HexaLearn for custom learning design, software engineering, multimedia, digital marketing and QA solutions. Start a conversation with the right practice team.',
    canonicalPath: '/contact',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Contact HexaLearn | Enterprise Learning Technology & Software Consultation',
    ogDescription: 'Connect with HexaLearn for custom learning design, software engineering, multimedia, digital marketing and QA solutions. Start a conversation with the right practice team.',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'Contact HexaLearn | Enterprise Learning Technology & Software Consultation',
    twitterDescription: 'Connect with HexaLearn for custom learning design, software engineering, multimedia, digital marketing and QA solutions.',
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
  '/company/leadership': {
    id: 'seo-leadership',
    route: '/company/leadership',
    pageName: 'Executive Leadership & Practice Heads',
    category: 'COMPANY',
    defaultTitle: 'Leadership Team & Practice Directors | HexaLearn',
    defaultDescription: 'Meet the executive leadership and practice heads steering HexaLearn’s global innovations across eLearning & LXD, Software Engineering, Multimedia, Digital Growth, and QA.',
    canonicalPath: '/company/leadership',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Leadership Team & Practice Directors | HexaLearn',
    ogDescription: 'Meet the executive leadership and practice heads steering HexaLearn’s global innovations across learning, software engineering, and digital transformation.',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/leadership': {
    id: 'seo-leadership-alias',
    route: '/leadership',
    pageName: 'Leadership (Alias)',
    category: 'COMPANY',
    defaultTitle: 'Leadership Team & Practice Directors | HexaLearn',
    defaultDescription: 'Meet the executive leadership and practice heads steering HexaLearn’s global innovations across learning, software engineering, and digital transformation.',
    canonicalPath: '/company/leadership',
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
    defaultTitle: 'Why HexaLearn | Integrated Technology & Digital Solutions',
    defaultDescription: 'Discover why businesses choose HexaLearn for integrated eLearning, custom software, multimedia, digital marketing, and QA solutions backed by 15+ years of expertise.',
    keywords: 'Top 5 eLearning Company in India, Top 10 eLearning Company In India, Best eLearning Company In India, Best eLearning Websites In India, Top custom Software Development Companies',
    canonicalPath: '/why-hexalearn',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Why HexaLearn | Integrated Technology & Digital Solutions',
    ogDescription: 'Discover why businesses choose HexaLearn for integrated eLearning, custom software, multimedia, digital marketing, and QA solutions backed by 15+ years of expertise.',
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'Why HexaLearn | Integrated Technology & Digital Solutions',
    twitterDescription: 'Discover why businesses choose HexaLearn for integrated eLearning, custom software, multimedia, digital marketing, and QA solutions backed by 15+ years of expertise.',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/company/how-we-work': {
    id: 'seo-hww',
    route: '/company/how-we-work',
    pageName: 'How We Work',
    category: 'COMPANY',
    defaultTitle: 'How We Work | Governed Five Stage Delivery System | HexaLearn',
    defaultDescription: "Explore HexaLearn's structured five-stage delivery lifecycle—Discover, Architect, Build, Validate, and Delivery—backed by ISO 9001 governance and 100% client IP ownership.",
    canonicalPath: '/company/how-we-work',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'How We Work | Governed Five Stage Delivery System | HexaLearn',
    ogDescription: "Explore HexaLearn's structured five-stage delivery lifecycle—Discover, Architect, Build, Validate, and Delivery—backed by ISO 9001 governance and 100% client IP ownership.",
    ogImage: DEFAULT_OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: 'How We Work | Governed Five Stage Delivery System | HexaLearn',
    twitterDescription: "Explore HexaLearn's structured five-stage delivery lifecycle—Discover, Architect, Build, Validate, and Delivery—backed by ISO 9001 governance and 100% client IP ownership.",
    twitterImage: DEFAULT_OG_IMAGE,
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/how-we-work': {
    id: 'seo-hww-alias',
    route: '/how-we-work',
    pageName: 'How We Work (Alias)',
    category: 'COMPANY',
    defaultTitle: 'How We Work | Governed Five Stage Delivery System | HexaLearn',
    defaultDescription: "Explore HexaLearn's structured five-stage delivery lifecycle—Discover, Architect, Build, Validate, and Delivery—backed by ISO 9001 governance and 100% client IP ownership.",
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
    defaultTitle: 'Our Expertise | Learning & Digital Solutions | HexaLearn',
    defaultDescription: "Explore HexaLearn's expertise in enterprise learning, instructional design, technology, and digital solutions to modernize operations and accelerate sustainable business growth.",
    keywords: 'elearning company, learning and development company, software development outsourcing companies, top 5 custom software development In india, full stack software development',
    ogTitle: 'Our Expertise | Learning & Digital Solutions | HexaLearn',
    ogDescription: "Explore HexaLearn's expertise in enterprise learning, instructional design, technology, and digital solutions to modernize operations and drive scalable business growth.",
    twitterTitle: 'Our Expertise | Learning & Digital Solutions | HexaLearn',
    twitterDescription: "Explore HexaLearn's expertise in enterprise learning, instructional design, technology, and digital solutions to modernize operations and drive scalable business growth.",
    canonicalPath: '/our-expertise',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/resources/brochures': {
    id: 'seo-brochures',
    route: '/resources/brochures',
    pageName: 'Download Practice & Service Brochures',
    category: 'RESOURCE',
    defaultTitle: 'Download Our Services Brochure: Achieve Your Digital Transformation Goals | HexaLearn',
    defaultDescription: "Download HexaLearn's comprehensive brochures to explore our full range of enterprise services, custom software engineering, eLearning, multimedia, and QA solutions.",
    canonicalPath: '/resources/brochures',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/brochures': {
    id: 'seo-brochures-alias',
    route: '/brochures',
    pageName: 'Download Practice & Service Brochures (Alias)',
    category: 'RESOURCE',
    defaultTitle: 'Download Our Services Brochure: Achieve Your Digital Transformation Goals | HexaLearn',
    defaultDescription: "Download HexaLearn's comprehensive brochures to explore our full range of enterprise services, custom software engineering, eLearning, multimedia, and QA solutions.",
    canonicalPath: '/resources/brochures',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/resources/brochure': {
    id: 'seo-brochure-singular-alias',
    route: '/resources/brochure',
    pageName: 'Download Practice & Service Brochures (Singular Alias)',
    category: 'RESOURCE',
    defaultTitle: 'Download Our Services Brochure: Achieve Your Digital Transformation Goals | HexaLearn',
    defaultDescription: "Download HexaLearn's comprehensive brochures to explore our full range of enterprise services, custom software engineering, eLearning, multimedia, and QA solutions.",
    canonicalPath: '/resources/brochures',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/brochure': {
    id: 'seo-brochure-alias',
    route: '/brochure',
    pageName: 'Download Practice & Service Brochures (Legacy Alias)',
    category: 'RESOURCE',
    defaultTitle: 'Download Our Services Brochure: Achieve Your Digital Transformation Goals | HexaLearn',
    defaultDescription: "Download HexaLearn's comprehensive brochures to explore our full range of enterprise services, custom software engineering, eLearning, multimedia, and QA solutions.",
    canonicalPath: '/resources/brochures',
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
  '/privacy-policy': {
    id: 'seo-privacy-policy',
    route: '/privacy-policy',
    pageName: 'Privacy Policy',
    category: 'CORE',
    defaultTitle: 'Privacy Policy | HexaLearn',
    defaultDescription: 'Information about how HexaLearn Solutions Private Limited collects, uses, handles, and protects information gathered through our website and business inquiries.',
    canonicalPath: '/privacy-policy',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Privacy Policy | HexaLearn',
    ogDescription: 'Information about how HexaLearn Solutions Private Limited collects, uses, handles, and protects information gathered through our website and business inquiries.',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/terms': {
    id: 'seo-terms',
    route: '/terms',
    pageName: 'Terms of Service',
    category: 'CORE',
    defaultTitle: 'Terms of Service | HexaLearn',
    defaultDescription: 'Terms of Service and website acceptable use conditions governing access to the HexaLearn website.',
    canonicalPath: '/terms',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Terms of Service | HexaLearn',
    ogDescription: 'Terms of Service and website acceptable use conditions governing access to the HexaLearn website.',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/disclaimer': {
    id: 'seo-disclaimer',
    route: '/disclaimer',
    pageName: 'Disclaimer',
    category: 'CORE',
    defaultTitle: 'Disclaimer | HexaLearn',
    defaultDescription: 'Legal disclaimer, informational notices, and trademark acknowledgments for the HexaLearn website.',
    canonicalPath: '/disclaimer',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Disclaimer | HexaLearn',
    ogDescription: 'Legal disclaimer, informational notices, and trademark acknowledgments for the HexaLearn website.',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/sitemap': {
    id: 'seo-sitemap',
    route: '/sitemap',
    pageName: 'Sitemap',
    category: 'CORE',
    defaultTitle: 'Sitemap & Enterprise Directory | HexaLearn',
    defaultDescription: 'Comprehensive navigation directory and sitemap indexing all capabilities, services, vertical industries, and resources across HexaLearn.',
    canonicalPath: '/sitemap',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    ogTitle: 'Sitemap & Enterprise Directory | HexaLearn',
    ogDescription: 'Comprehensive navigation directory and sitemap indexing all capabilities, services, vertical industries, and resources across HexaLearn.',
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
  '/industries/bfsi': {
    id: 'seo-ind-bfsi-canonical',
    route: '/industries/bfsi',
    pageName: 'Banking & Financial Services (BFSI)',
    category: 'INDUSTRY',
    defaultTitle: 'BFSI Solutions & Architecture | HexaLearn',
    defaultDescription: 'High-security compliance courseware, AML training simulations, and core banking application onboarding solutions.',
    canonicalPath: '/industries/bfsi',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/industries/bfsi-banking': {
    id: 'seo-ind-bfsi',
    route: '/industries/bfsi-banking',
    pageName: 'Banking & Financial Services (BFSI)',
    category: 'INDUSTRY',
    defaultTitle: 'Banking & Financial Services (BFSI) Digital Learning & Compliance Software | HexaLearn',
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
    pageName: 'Custom learning development',
    category: 'SERVICE',
    defaultTitle: 'Custom learning development | HexaLearn',
    defaultDescription: 'Turn organization processes and performance requirements into custom digital learning. HexaLearn combines instructional design, interactive development and technical LMS delivery.',
    keywords: 'Top 5 e-Learning Company in India, Top 10 e-Learning Company In India, Best e-Learning Company In India, Top e-Learning management system In India, learning experience platform, e-Learning Company, best online e-Learning Company, best e-Learning management company, Lest Of eLearning Company, Best e-Learning lms Company, Top 1 eLearning management systems in Bhubaneswar, Learning companies, Top eLearning content development companies, Best eLearning websites for students, Top 10 online learning websites, eLearning company, eLearning for companies, Custom eLearning Development, elearning provider, custom eLearning services',
    canonicalPath: '/services/elearning/custom-elearning',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/learning-experience-design': {
    id: 'seo-srv-elearn-lxd',
    route: '/services/elearning/learning-experience-design',
    pageName: 'Learning Experience Design',
    category: 'SERVICE',
    defaultTitle: 'Learning Experience Design | HexaLearn',
    defaultDescription: 'Design learning around learner needs, workplace performance, and practical feedback. HexaLearn connects objectives, practice, and assessment into effective learning experiences.',
    keywords: 'Best Learning Experience Design Company, Top Learning Experience Design Services, Leading Learning Experience Design Company, Professional Learning Experience Design Services, Expert Learning Experience Design Solutions, Trusted Learning Experience Design Provider, Custom Learning Experience Design Services, Enterprise Learning Experience Design Solutions, Affordable Learning Experience Design Services, Learning Experience Design Services for Businesses, Custom Learning Experience Design for Enterprises, Best Learning Experience Design Solutions for Corporate Training, Professional LXD Services for Employee Training, Digital Learning Experience Design Solutions, Learner-Centered eLearning Experience Design Services, Learning Experience Design for Online Training Programs',
    canonicalPath: '/services/elearning/learning-experience-design',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/blended-learning': {
    id: 'seo-srv-elearn-blended',
    route: '/services/elearning/blended-learning',
    pageName: 'Blended Learning Solutions',
    category: 'SERVICE',
    defaultTitle: 'Blended Learning Solutions | HexaLearn',
    defaultDescription: 'Combine digital modules, facilitated sessions, and workplace application. HexaLearn designs connected learning journeys tailored to your objectives and delivery constraints.',
    keywords: 'Blended Learning Solutions, Blended Learning Company, Best Blended Learning Company In India, Blended eLearning Solutions, Blended Training Company, Solution For Blended Learning, Best Blended Learning Solutions, Top Blended Learning Company, Leading Blended Learning Services, Professional Blended Learning Solutions, Custom Blended Learning Solutions, Enterprise Blended Learning Solutions, Best Blended Learning Services for Businesses, Trusted Blended Learning Provider, Corporate Blended Learning Solutions, Affordable Blended Learning Services',
    canonicalPath: '/services/elearning/blended-learning',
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
    defaultTitle: 'Scenario-Based eLearning | HexaLearn',
    defaultDescription: 'Help employees practise critical workplace decisions before facing them on the job with realistic scenario-based learning, branching pathways and consequence feedback.',
    keywords: 'Best eLearning Scenarios Company In India, Top 5 scenario based learning solutions, Top 10 scenario learning In USA, scenarios for training, scenario based learning software, scenario based learning tools',
    canonicalPath: '/services/elearning/scenario-based',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/microlearning': {
    id: 'seo-srv-elearn-micro',
    route: '/services/elearning/microlearning',
    pageName: 'Microlearning and Bite-Sized Content',
    category: 'SERVICE',
    defaultTitle: 'Microlearning and Bite-Sized Content | HexaLearn',
    defaultDescription: 'Break complex topics into focused, single-objective learning units. HexaLearn develops short digital learning experiences for targeted training and performance support.',
    keywords: 'Top microlearning courses In India, micro learning benefits, Best microlearning Company In India, microlearning, what is microlearning, what is micro learning, microlearning examples, examples of microlearning, microlearning definition, define micro learning, example of microlearning, examples of micro learning, microlearning example, define microlearning, definition of microlearning, microlearning benefits, micro learning examples',
    canonicalPath: '/services/elearning/microlearning',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/gamified-learning': {
    id: 'seo-srv-elearn-gamified',
    route: '/services/elearning/gamified-learning',
    pageName: 'Gamified Learning and Serious Games',
    category: 'SERVICE',
    defaultTitle: 'Gamified Learning and Serious Games | HexaLearn',
    defaultDescription: 'Make learning participatory with meaningful challenges, decisions, and progression. HexaLearn designs gamified experiences and serious games aligned with workplace goals.',
    keywords: 'gamified learning examples, gamification vs serious games, what is the difference between game based learning and gamification, gamified learning course, gamified learning programs, gamified learning in school, gamified learning websites, gamified learning education, gamification vs game based learning',
    canonicalPath: '/services/elearning/gamified-learning',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/360-degree': {
    id: 'seo-srv-elearn-360',
    route: '/services/elearning/360-degree',
    pageName: '360-Degree Interactive eLearning',
    category: 'SERVICE',
    defaultTitle: '360-Degree Interactive eLearning | HexaLearn',
    defaultDescription: 'Explore physical environments, equipment, and workflows through interactive panoramic scenes. HexaLearn develops 360-degree learning experiences with embedded hotspots and assessments.',
    canonicalPath: '/services/elearning/360-degree',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/scorm-xapi': {
    id: 'seo-srv-elearn-scorm',
    route: '/services/elearning/scorm-xapi',
    pageName: 'SCORM and xAPI Course Integration',
    category: 'SERVICE',
    defaultTitle: 'SCORM and xAPI Course Integration | HexaLearn',
    defaultDescription: 'Prepare digital learning for your organization\'s tracking environment. HexaLearn configures and validates course packages for LMS tracking and scoped xAPI event reporting.',
    canonicalPath: '/services/elearning/scorm-xapi',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/ai-assisted': {
    id: 'seo-srv-elearn-ai',
    route: '/services/elearning/ai-assisted',
    pageName: 'AI-Assisted eLearning Authoring',
    category: 'SERVICE',
    defaultTitle: 'AI-Assisted eLearning Authoring | HexaLearn',
    defaultDescription: 'Support digital learning production with AI-assisted drafting, outlines, and assessment suggestions while keeping instructional design and expert review in human hands.',
    canonicalPath: '/services/elearning/ai-assisted',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/course-rebranding': {
    id: 'seo-srv-elearn-rebrand',
    route: '/services/elearning/course-rebranding',
    pageName: 'eLearning Course Rebranding & Restyling',
    category: 'SERVICE',
    defaultTitle: 'eLearning Course Rebranding & Restyling | HexaLearn',
    defaultDescription: 'Bring existing digital courses into line with current brand guidelines, typography, color palettes, and interface layouts while preserving verified learning content.',
    canonicalPath: '/services/elearning/course-rebranding',
    robotsDirective: 'index, follow',
    googlebotDirective: 'index, follow',
    schemaType: 'WebPage',
    isIndexable: true
  },
  '/services/elearning/localization': {
    id: 'seo-srv-elearn-loc',
    route: '/services/elearning/localization',
    pageName: 'eLearning Localization and Translation',
    category: 'SERVICE',
    defaultTitle: 'eLearning Localization & Translation | HexaLearn',
    defaultDescription: 'Adapt digital learning courses for international workforces. HexaLearn delivers scoped translation, terminology management, layout adaptation, media localization, and functional QA testing.',
    canonicalPath: '/services/elearning/localization',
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
    defaultDescription: 'End-to-end LMS evaluation, zero-downtime transcript migration, and automated HR system and SSO synchronization.',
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
    defaultTitle: 'API Development & Enterprise HR System Integration | HexaLearn',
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
  },
  '/cocraf': {
    id: 'seo-cocraf',
    route: '/cocraf',
    pageName: 'CoCraf Authoring Studio',
    category: 'CORE',
    defaultTitle: 'CoCraf | Publish. Teach. Inspire. | HexaLearn',
    defaultDescription: 'A powerful, intuitive course authoring platform to build engaging eLearning experiences — faster and easier.',
    canonicalPath: '/cocraf',
    robotsDirective: 'noindex, nofollow',
    googlebotDirective: 'noindex, nofollow',
    schemaType: 'WebPage',
    isIndexable: false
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
    .map(w => (w.toLowerCase() === 'bfsi' ? 'BFSI' : w.charAt(0).toUpperCase() + w.slice(1)))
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
