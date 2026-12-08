/**
 * HexaLearn Enterprise Information Architecture & Navigation Hierarchy
 * Phase 3A: Complete Service, Industry, Expertise, Resources, and Company Tree
 */

export interface NavServiceItem {
  id: string;
  name: string;
  slug: string;
  description?: string;
  badge?: string;
}

export interface NavServiceGroup {
  groupName: string;
  items: NavServiceItem[];
}

export interface NavServiceCategory {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  icon: string;
  accentColor: string;
  groups: NavServiceGroup[];
  viewAllLink: string;
  viewAllLabel: string;
}

export interface NavIndustryItem {
  id: string;
  name: string;
  slug: string;
  icon: string;
  tagline: string;
  coverage: string;
}

export interface NavResourceItem {
  title: string;
  slug: string;
  description: string;
  badge?: string;
  type: 'hub' | 'blog' | 'glossary' | 'report';
  isExternal?: boolean;
  externalUrl?: string;
}

export interface NavCompanyItem {
  title: string;
  slug: string;
  description: string;
  icon: string;
}

// 1. SERVICES MEGA MENU HIERARCHY (5 Core Enterprise Practices)
export const NAV_SERVICES_ARCHITECTURE: NavServiceCategory[] = [
  {
    id: 'elearning',
    name: 'eLearning & LXD',
    slug: '/services/elearning',
    tagline: 'Custom learning architecture, microlearning & modern LMS-ready courseware.',
    description: 'Transforming complex curriculum into high-retention interactive digital learning experiences for global workforces.',
    icon: 'GraduationCap',
    accentColor: '#00d2d4',
    viewAllLink: '/services/elearning',
    viewAllLabel: 'Explore all eLearning services',
    groups: [
      {
        groupName: 'Learning design',
        items: [
          { id: 'custom-elearning', name: 'Custom learning', slug: '/services/elearning/custom-elearning' },
          { id: 'scenario-based', name: 'Scenario-based eLearning', slug: '/services/elearning/scenario-based' },
          { id: 'lxd', name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design' },
          { id: 'blended-learning', name: 'Blended learning solutions', slug: '/services/elearning/blended-learning' },
          { id: 'microlearning', name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning' },
          { id: 'gamified-learning', name: 'Gamified learning & serious games', slug: '/services/elearning/gamified-learning' },
          { id: '360-degree', name: '360-degree interactive eLearning', slug: '/services/elearning/360-degree' },
        ]
      },
      {
        groupName: 'Learning technology & standards',
        items: [
          { id: 'scorm-xapi', name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi' },
          { id: 'lms-selection', name: 'LMS selection & integration', slug: '/services/elearning/lms-integration' },
          { id: 'accessibility-wcag', name: 'WCAG, ADA, and 508 compliance', slug: '/services/elearning/accessibility' },
          { id: 'ai-assisted-elearning', name: 'AI-assisted eLearning authoring', slug: '/services/elearning/ai-assisted' },
        ]
      },
      {
        groupName: 'Content transformation',
        items: [
          { id: 'content-conversion', name: 'Content & Flash modernization', slug: '/services/elearning/content-conversion' },
          { id: 'course-rebranding', name: 'Course rebranding & restyling', slug: '/services/elearning/course-rebranding' },
          { id: 'localization', name: 'Localization & translation', slug: '/services/elearning/localization' },
        ]
      }
    ]
  },
  {
    id: 'software',
    name: 'Software Engineering',
    slug: '/services/software-engineering',
    tagline: 'Custom cloud applications, LMS platforms, APIs & EdTech architectures.',
    description: 'Enterprise full-stack engineering, scalable multi-tenant SaaS, and bespoke learning platforms built for high concurrency.',
    icon: 'Code2',
    accentColor: '#004593',
    viewAllLink: '/services/software-engineering',
    viewAllLabel: 'Explore all software services',
    groups: [
      {
        groupName: 'Custom applications & development',
        items: [
          { id: 'custom-software', name: 'Custom software development', slug: '/services/software/custom-software' },
          { id: 'web-apps', name: 'Web application development', slug: '/services/software/web-applications' },
          { id: 'website-design-development', name: 'Website design & development', slug: '/services/software/website-design-development' },
          { id: 'enterprise-apps', name: 'Enterprise application development', slug: '/services/software/enterprise-applications' },
          { id: 'saas-development', name: 'SaaS architecture development', slug: '/services/software/saas-development' },
        ]
      },
      {
        groupName: 'Learning technology & EdTech',
        items: [
          { id: 'learning-tech-dev', name: 'Learning technology development', slug: '/services/software/learning-technology' },
          { id: 'lms-development', name: 'LMS development & multi-tenant portals', slug: '/services/software/lms-development' },
          { id: 'moodle-customization', name: 'Moodle LMS customization & plugins', slug: '/services/software/moodle' },
        ]
      },
      {
        groupName: 'Cloud & integration, AI & DevOps',
        items: [
          { id: 'ai-app-dev', name: 'AI application & RAG development', slug: '/services/software/ai-applications' },
          { id: 'mobile-app-dev', name: 'Mobile app development (iOS/Android)', slug: '/services/software/mobile-apps' },
          { id: 'api-integration', name: 'API development & deep HR system sync', slug: '/services/software/apis' },
          { id: 'aws-cloud', name: 'AWS cloud services & DevOps', slug: '/services/software/aws-cloud' },
          { id: 'software-modernization', name: 'Legacy software modernization', slug: '/services/software/modernization' },
        ]
      }
    ]
  },
  {
    id: 'multimedia',
    name: 'Multimedia',
    slug: '/services/multimedia-creative',
    tagline: 'High-impact 2D/3D animation, UI/UX prototyping & corporate video.',
    description: 'Translating complex engineering, physical machinery, and brand narratives into captivating visual storytelling.',
    icon: 'Palette',
    accentColor: '#04d1d6',
    viewAllLink: '/services/multimedia-creative',
    viewAllLabel: 'Explore all multimedia services',
    groups: [
      {
        groupName: 'Creative design & UI/UX',
        items: [
          { id: 'graphic-design', name: 'Graphic design & visual identity', slug: '/services/multimedia/graphic-design' },
          { id: 'brand-creative', name: 'Brand creative & digital assets', slug: '/services/multimedia/brand-identity' },
          { id: 'ui-ux-design', name: 'UI/UX design & rapid prototyping', slug: '/services/multimedia/ui-ux' },
        ]
      },
      {
        groupName: 'Learning media & animation',
        items: [
          { id: 'elearning-media', name: 'eLearning media production', slug: '/services/multimedia/elearning-media' },
          { id: 'motion-graphics', name: 'Motion graphics & visual FX', slug: '/services/multimedia/motion-graphics' },
          { id: 'explainer-videos', name: 'Animated explainer videos', slug: '/services/multimedia/explainer-videos' },
          { id: '2d-animation', name: '2D character animation', slug: '/services/multimedia/2d-animation' },
          { id: '3d-animation', name: '3D product & industrial animation', slug: '/services/multimedia/3d-animation' },
        ]
      },
      {
        groupName: 'AV production',
        items: [
          { id: 'corporate-video', name: 'Corporate video production', slug: '/services/multimedia/corporate-video' },
          { id: 'ai-video-prod', name: 'AI-powered video production', slug: '/services/multimedia/ai-video' },
          { id: 'av-post-prod', name: 'Audio/video post-production', slug: '/services/multimedia/post-production' },
        ]
      }
    ]
  },
  {
    id: 'digital-marketing',
    name: 'Digital Growth',
    slug: '/services/digital-marketing',
    tagline: 'Strategic search visibility, AI discovery, performance marketing & conversion.',
    description: 'Enterprise B2B digital growth strategies designed to capture market demand, optimize discoverability, and scale lead pipelines.',
    icon: 'TrendingUp',
    accentColor: '#ffcd26',
    viewAllLink: '/services/digital-marketing',
    viewAllLabel: 'Explore all digital growth services',
    groups: [
      {
        groupName: 'Search & AI discovery',
        items: [
          { id: 'seo-enterprise', name: 'Enterprise technical SEO', slug: '/services/marketing/enterprise-seo' },
          { id: 'ai-search-geo', name: 'AI search & GEO optimization', slug: '/services/marketing/ai-search-geo' },
          { id: 'content-thought-leadership', name: 'Content & thought leadership', slug: '/services/marketing/content-strategy' },
        ]
      },
      {
        groupName: 'Paid performance & channels',
        items: [
          { id: 'paid-search-sem', name: 'Paid search & B2B/B2C performance', slug: '/services/marketing/paid-search' },
          { id: 'social-engagement', name: 'Social & digital engagement', slug: '/services/marketing/social-marketing' },
        ]
      },
      {
        groupName: 'Automation & conversion',
        items: [
          { id: 'marketing-automation', name: 'Lifecycle & marketing automation', slug: '/services/marketing/automation' },
          { id: 'cro-optimization', name: 'Conversion & growth optimization', slug: '/services/marketing/cro' },
        ]
      }
    ]
  },
  {
    id: 'qa-testing',
    name: 'Quality Assurance',
    slug: '/services/qa-quality-engineering',
    tagline: 'ISO 9001:2015 & ISO/IEC 27001:2022 certified quality engineering and security auditing.',
    description: 'Rigorous end-to-end automated test suites, compliance audits, AI model testing, and high-concurrency performance verification.',
    icon: 'ShieldCheck',
    accentColor: '#10b981',
    viewAllLink: '/services/qa-quality-engineering',
    viewAllLabel: 'Explore all Quality Assurance services',
    groups: [
      {
        groupName: 'Core quality engineering',
        items: [
          { id: 'test-automation', name: 'Automated regression testing', slug: '/services/qa/test-automation' },
          { id: 'functional-testing', name: 'Functional & exploratory testing', slug: '/services/qa/functional-testing' },
          { id: 'mobile-web-testing', name: 'Mobile & web application testing', slug: '/services/qa/app-testing' },
        ]
      },
      {
        groupName: 'Advanced & AI testing',
        items: [
          { id: 'ai-testing', name: 'AI model & RAG output testing', slug: '/services/qa/ai-testing' },
          { id: 'performance-load', name: 'Performance & high-load testing', slug: '/services/qa/performance-testing' },
          { id: 'ui-ux-testing', name: 'UI/UX usability & pixel audits', slug: '/services/qa/ui-ux-testing' },
        ]
      },
      {
        groupName: 'Compliance & governance',
        items: [
          { id: 'accessibility-compliance', name: 'Accessibility & WCAG auditing', slug: '/services/qa/accessibility-testing' },
          { id: 'uat-release', name: 'UAT & ISO release governance', slug: '/services/qa/uat-governance' },
        ]
      }
    ]
  }
];

// 2. INDUSTRIES NAVIGATION ARCHITECTURE
export const NAV_INDUSTRIES_ARCHITECTURE: NavIndustryItem[] = [
  {
    id: 'bfsi',
    name: 'Banking & Financial Services',
    slug: '/industries/bfsi',
    icon: 'Landmark',
    tagline: 'Regulatory compliance modules, secure digital platforms, and audit workflows.',
    coverage: 'SOX/Basel III Regulatory Standards'
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    slug: '/industries/healthcare-life-sciences',
    icon: 'Activity',
    tagline: 'Clinical protocol simulations, GCP compliance, and WCAG patient portal software.',
    coverage: 'FDA/GCP Clinical Standards'
  },
  {
    id: 'pharmaceuticals',
    name: 'Pharmaceuticals & Clinical',
    slug: '/industries/pharmaceuticals',
    icon: 'Pill',
    tagline: 'Clinical trials training, drug launch interactive materials, and secure portals.',
    coverage: 'GMP/GLP Manufacturing'
  },
  {
    id: 'automotive',
    name: 'Automotive & Manufacturing',
    slug: '/industries/automotive-manufacturing',
    icon: 'Car',
    tagline: 'Dealer management software UI/UX, 3D industrial assembly, and technician training.',
    coverage: 'Dealer Systems · 3D Interactive Sim'
  },
  {
    id: 'technology',
    name: 'Technology & Software',
    slug: '/industries/technology-software',
    icon: 'MonitorCode',
    tagline: 'Cloud architectures, SaaS onboarding, and API integrations for tech enterprises.',
    coverage: 'SaaS Enablement · API Ecosystems'
  },
  {
    id: 'education',
    name: 'Education & EdTech',
    slug: '/industries/education-edtech',
    icon: 'GraduationCap',
    tagline: 'Curriculum-aligned digital learning, interactive science widgets, and LMS portals.',
    coverage: 'LTI/SCORM/cmi5 Conformance'
  },
  {
    id: 'retail',
    name: 'Retail & Consumer Goods',
    slug: '/industries/retail-consumer',
    icon: 'ShoppingCart',
    tagline: 'Brand immersive training, POS system simulations, and franchise portals.',
    coverage: 'High-Volume Onboarding'
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    slug: '/industries/logistics-supply-chain',
    icon: 'Truck',
    tagline: 'High-consequence safety simulations, logistics tracking, and mobile microlearning.',
    coverage: 'Safety Critical · Multi-Modal Fleet'
  },
  {
    id: 'energy',
    name: 'Energy & Utilities',
    slug: '/industries/energy-utilities',
    icon: 'Zap',
    tagline: 'Plant operations 3D animations, OSHA safety training, and compliance tracking.',
    coverage: 'High-Hazard Sites · OSHA Standards'
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    slug: '/industries/professional-services',
    icon: 'Briefcase',
    tagline: 'Consulting toolkits, leadership development, and secure client extranets.',
    coverage: 'Executive Coaching · B2B Portals'
  },
  {
    id: 'aviation',
    name: 'Aviation & Aerospace',
    slug: '/industries/aviation-aerospace',
    icon: 'Plane',
    tagline: 'Flight operations training, maintenance AR, and high-fidelity cockpit sims.',
    coverage: 'FAA/EASA Compliance'
  },
  {
    id: 'real-estate',
    name: 'Real Estate & Infrastructure',
    slug: '/industries/real-estate-infrastructure',
    icon: 'Building',
    tagline: 'Virtual property tours, BIM interactive training, and broker compliance.',
    coverage: 'Immersive 3D Tours · OSHA'
  }
];

// 3. RESOURCES & THOUGHT LEADERSHIP
export const NAV_RESOURCES_ARCHITECTURE: NavResourceItem[] = [
  {
    title: 'Practice brochures',
    slug: '/resources/brochures',
    description: 'Download official service brochures, engineering frameworks, and capability documentation.',
    type: 'hub',
    badge: 'Downloads'
  },
  {
    title: 'Enterprise learning blog',
    slug: 'https://blog.hexalearn.com',
    description: 'Practical playbooks for LXD, SCORM & xAPI, LMS deployments, and software engineering.',
    type: 'blog',
    isExternal: true,
    externalUrl: 'https://blog.hexalearn.com'
  },
  {
    title: 'Industry standards glossary',
    slug: '/resources/glossary',
    description: 'Authoritative definitions for SCORM, xAPI, cmi5, WCAG, LTI, RAG, and LMS architectures.',
    type: 'glossary'
  },
  {
    title: 'Enterprise case studies',
    slug: '/case-studies',
    description: 'Verified transformations, ROI metrics, and delivery outcomes for global enterprises.',
    type: 'report',
    badge: 'Verified'
  }
];

// 4. COMPANY NAVIGATION
export const NAV_COMPANY_ARCHITECTURE: NavCompanyItem[] = [
  {
    title: 'About HexaLearn',
    slug: '/company/about',
    description: '15+ years of legacy, visionary leadership, and a client-first culture.',
    icon: 'Building2'
  },
  {
    title: 'Leadership',
    slug: '/company/leadership',
    description: 'Meet the executive team and practice heads steering HexaLearn’s global innovation.',
    icon: 'Award'
  },
  {
    title: 'Global client reach',
    slug: '/global-reach',
    description: 'International client partnerships and coordinated delivery experience across global markets.',
    icon: 'Globe2'
  },
  {
    title: 'How we work',
    slug: '/company/how-we-work',
    description: 'A structured five-stage delivery lifecycle, transparent governance checkpoints, and full client ownership of IP.',
    icon: 'Workflow'
  },
  {
    title: 'Quality & security',
    slug: '/company/quality-security',
    description: 'ISO 9001:2015 process excellence & ISO/IEC 27001:2022 enterprise data protection.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Life at HexaLearn',
    slug: '/company/life-at-hexalearn',
    description: 'Where ownership, growth, and work-life balance come together in a collaborative culture.',
    icon: 'HeartHandshake'
  },
  {
    title: 'Careers & culture',
    slug: '/company/careers',
    description: 'Join a world-class team of instructional designers, cloud architects, and animators.',
    icon: 'Users'
  }
];

// 5. ACCELERATORS & SOLUTIONS
export interface NavSolutionItem {
  name: string;
  slug: string;
  tagline: string;
  badge?: string;
}

export const NAV_SOLUTIONS_ARCHITECTURE: NavSolutionItem[] = [
  {
    name: 'Moodle LMS Architecture',
    slug: '/services/software/lms-development',
    tagline: 'Enterprise Moodle LMS customization & multi-tenant portal engines.'
  }
];

// 6. CORE TOP-LEVEL PAGES
export interface NavCoreItem {
  name: string;
  slug: string;
  label: string;
}

export const NAV_CORE_ARCHITECTURE: NavCoreItem[] = [
  { name: 'Home', slug: '/', label: 'Home' },
  { name: 'Why HexaLearn', slug: '/why-hexalearn', label: 'Why HexaLearn' },
  { name: 'Our expertise', slug: '/our-expertise', label: 'Our expertise' },
  { name: 'Industries', slug: '/industries', label: 'Industries' },
  { name: 'Contact', slug: '/contact', label: 'Contact' }
];

// 7. LEGAL & COMPLIANCE LINKS
export interface NavLegalItem {
  title: string;
  url: string;
}

export const NAV_LEGAL_LINKS: NavLegalItem[] = [
  { title: 'Privacy policy', url: '/privacy-policy' },
  { title: 'Terms of service', url: '/terms' },
  { title: 'Disclaimer', url: '/disclaimer' },
  { title: 'Sitemap', url: '/sitemap' }
];

