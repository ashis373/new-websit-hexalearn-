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
    viewAllLabel: 'Explore All eLearning Services',
    groups: [
      {
        groupName: 'LEARNING DESIGN',
        items: [
          { id: 'custom-elearning', name: 'Custom eLearning', slug: '/services/elearning/custom-elearning' },
          { id: 'scenario-based', name: 'Scenario-Based eLearning', slug: '/services/elearning/scenario-based' },
          { id: 'lxd', name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design' },
          { id: 'blended-learning', name: 'Blended Learning Solutions', slug: '/services/elearning/blended-learning' },
          { id: 'microlearning', name: 'Microlearning & Bite-Sized Content', slug: '/services/elearning/microlearning' },
          { id: 'gamified-learning', name: 'Gamified Learning & Serious Games', slug: '/services/elearning/gamified-learning' },
          { id: '360-degree', name: '360-Degree Interactive eLearning', slug: '/services/elearning/360-degree' },
        ]
      },
      {
        groupName: 'LEARNING TECHNOLOGY & STANDARDS',
        items: [
          { id: 'scorm-xapi', name: 'SCORM & xAPI Telemetry', slug: '/services/elearning/scorm-xapi', badge: 'Standards' },
          { id: 'lms-selection', name: 'LMS Selection & Integration', slug: '/services/elearning/lms-integration' },
          { id: 'accessibility-wcag', name: 'Accessibility & WCAG 2.1 AA', slug: '/services/elearning/accessibility', badge: 'Compliance' },
          { id: 'ai-assisted-elearning', name: 'AI-Assisted eLearning Authoring', slug: '/services/elearning/ai-assisted', badge: 'Applied AI' },
        ]
      },
      {
        groupName: 'CONTENT TRANSFORMATION',
        items: [
          { id: 'content-conversion', name: 'Content & Flash Modernization', slug: '/services/elearning/content-conversion' },
          { id: 'course-rebranding', name: 'Course Rebranding & Restyling', slug: '/services/elearning/course-rebranding' },
          { id: 'localization', name: 'Localization & 40+ Translation', slug: '/services/elearning/localization' },
        ]
      }
    ]
  },
  {
    id: 'software',
    name: 'Software Engineering',
    slug: '/services/software-engineering',
    tagline: 'Custom cloud applications, LMS platforms, APIs and EdTech architectures.',
    description: 'Enterprise full-stack engineering, scalable multi-tenant SaaS, and bespoke learning platforms built for high concurrency.',
    icon: 'Code2',
    accentColor: '#004593',
    viewAllLink: '/services/software-engineering',
    viewAllLabel: 'Explore All Software Services',
    groups: [
      {
        groupName: 'SOFTWARE ENGINEERING',
        items: [
          { id: 'custom-software', name: 'Custom Software Development', slug: '/services/software/custom-software' },
          { id: 'web-apps', name: 'Web Application Development', slug: '/services/software/web-applications' },
          { id: 'enterprise-apps', name: 'Enterprise Application Engineering', slug: '/services/software/enterprise-applications' },
          { id: 'saas-development', name: 'SaaS Architecture Development', slug: '/services/software/saas-development' },
        ]
      },
      {
        groupName: 'LEARNING TECHNOLOGY & EDTECH',
        items: [
          { id: 'learning-tech-dev', name: 'Learning Technology Development', slug: '/services/software/learning-technology' },
          { id: 'lms-development', name: 'LMS Development & Multi-Tenant', slug: '/services/software/lms-development', badge: 'Moodle LMS' },
          { id: 'moodle-customization', name: 'Moodle Development & Plugins', slug: '/services/software/moodle' },
          { id: 'authoring-tools', name: 'Course Authoring Tool Development', slug: '/services/software/authoring-tools', badge: 'Hexa Studio' },
        ]
      },
      {
        groupName: 'AI, CLOUD & INTEGRATION',
        items: [
          { id: 'ai-app-dev', name: 'AI Application & RAG Development', slug: '/services/software/ai-applications', badge: 'Applied AI' },
          { id: 'mobile-app-dev', name: 'Mobile App Development (iOS/Android)', slug: '/services/software/mobile-apps' },
          { id: 'api-integration', name: 'API Development & Deep HRIS Sync', slug: '/services/software/apis' },
          { id: 'aws-cloud', name: 'AWS Cloud Services & DevOps', slug: '/services/software/aws-cloud' },
          { id: 'software-modernization', name: 'Legacy Software Modernization', slug: '/services/software/modernization' },
        ]
      }
    ]
  },
  {
    id: 'multimedia',
    name: 'Multimedia & Creative',
    slug: '/services/multimedia-creative',
    tagline: 'High-impact 2D/3D animation, UI/UX prototyping and corporate video.',
    description: 'Translating complex engineering, physical machinery, and brand narratives into captivating visual storytelling.',
    icon: 'Palette',
    accentColor: '#04d1d6',
    viewAllLink: '/services/multimedia-creative',
    viewAllLabel: 'Explore All Multimedia Services',
    groups: [
      {
        groupName: 'CREATIVE DESIGN & UI/UX',
        items: [
          { id: 'graphic-design', name: 'Graphic Design & Visual Identity', slug: '/services/multimedia/graphic-design' },
          { id: 'brand-creative', name: 'Brand Creative & Digital Assets', slug: '/services/multimedia/brand-identity' },
          { id: 'ui-ux-design', name: 'UI/UX Design & Rapid Prototyping', slug: '/services/multimedia/ui-ux', badge: 'Design System' },
        ]
      },
      {
        groupName: 'LEARNING MEDIA & ANIMATION',
        items: [
          { id: 'elearning-media', name: 'eLearning Media Production', slug: '/services/multimedia/elearning-media' },
          { id: 'motion-graphics', name: 'Motion Graphics & Visual FX', slug: '/services/multimedia/motion-graphics' },
          { id: 'explainer-videos', name: 'Animated Explainer Videos', slug: '/services/multimedia/explainer-videos' },
          { id: '2d-animation', name: '2D Character Animation', slug: '/services/multimedia/2d-animation' },
          { id: '3d-animation', name: '3D Product & Industrial Animation', slug: '/services/multimedia/3d-animation', badge: 'Industrial' },
        ]
      },
      {
        groupName: 'VIDEO PRODUCTION',
        items: [
          { id: 'corporate-video', name: 'Corporate Video Production', slug: '/services/multimedia/corporate-video' },
          { id: 'ai-video-prod', name: 'AI-Powered Video Production', slug: '/services/multimedia/ai-video', badge: 'AI Accelerated' },
          { id: 'av-post-prod', name: 'Audio/Video Post-Production', slug: '/services/multimedia/post-production' },
        ]
      }
    ]
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing & Growth',
    slug: '/services/digital-marketing',
    tagline: 'Strategic search visibility, AI discovery, performance marketing and conversion.',
    description: 'Enterprise B2B digital growth strategies designed to capture market demand, optimize discoverability, and scale lead pipelines.',
    icon: 'TrendingUp',
    accentColor: '#ffcd26',
    viewAllLink: '/services/digital-marketing',
    viewAllLabel: 'Explore All Digital Growth Services',
    groups: [
      {
        groupName: 'SEARCH & AI DISCOVERY',
        items: [
          { id: 'seo-enterprise', name: 'Enterprise Technical SEO', slug: '/services/marketing/enterprise-seo', badge: 'Organic' },
          { id: 'ai-search-geo', name: 'AI Search & GEO Optimization', slug: '/services/marketing/ai-search-geo', badge: 'New AI' },
          { id: 'content-thought-leadership', name: 'Content & Thought Leadership', slug: '/services/marketing/content-strategy' },
        ]
      },
      {
        groupName: 'PAID PERFORMANCE & CHANNELS',
        items: [
          { id: 'paid-search-sem', name: 'Paid Search & B2B Performance', slug: '/services/marketing/paid-search' },
          { id: 'social-engagement', name: 'Social & Digital Engagement', slug: '/services/marketing/social-marketing' },
        ]
      },
      {
        groupName: 'AUTOMATION & CONVERSION',
        items: [
          { id: 'marketing-automation', name: 'Lifecycle & Marketing Automation', slug: '/services/marketing/automation' },
          { id: 'cro-optimization', name: 'Conversion & Growth Optimization', slug: '/services/marketing/cro' },
        ]
      }
    ]
  },
  {
    id: 'qa-testing',
    name: 'QA & Quality Engineering',
    slug: '/services/qa-quality-engineering',
    tagline: 'ISO 9001:2015 & 27001:2022 certified quality engineering and security auditing.',
    description: 'Rigorous end-to-end automated test suites, compliance audits, AI model testing, and high-concurrency performance verification.',
    icon: 'ShieldCheck',
    accentColor: '#10b981',
    viewAllLink: '/services/qa-quality-engineering',
    viewAllLabel: 'Explore All QA & Engineering Services',
    groups: [
      {
        groupName: 'CORE QUALITY ENGINEERING',
        items: [
          { id: 'test-automation', name: 'Automated Regression Suites', slug: '/services/qa/test-automation', badge: 'Automated' },
          { id: 'functional-testing', name: 'Functional & Exploratory Testing', slug: '/services/qa/functional-testing' },
          { id: 'mobile-web-testing', name: 'Mobile & Web Application QA', slug: '/services/qa/app-testing' },
        ]
      },
      {
        groupName: 'ADVANCED & AI TESTING',
        items: [
          { id: 'ai-testing', name: 'AI Model & RAG Output Testing', slug: '/services/qa/ai-testing', badge: 'AI Governance' },
          { id: 'performance-load', name: 'Performance & High-Load Testing', slug: '/services/qa/performance-testing' },
          { id: 'ui-ux-testing', name: 'UI/UX Usability & Pixel Audits', slug: '/services/qa/ui-ux-testing' },
        ]
      },
      {
        groupName: 'COMPLIANCE & GOVERNANCE',
        items: [
          { id: 'accessibility-compliance', name: 'Accessibility & WCAG Auditing', slug: '/services/qa/accessibility-testing', badge: 'WCAG 2.1 AA' },
          { id: 'uat-release', name: 'UAT & ISO Release Governance', slug: '/services/qa/uat-governance' },
        ]
      }
    ]
  }
];

// 2. INDUSTRIES NAVIGATION ARCHITECTURE
export const NAV_INDUSTRIES_ARCHITECTURE: NavIndustryItem[] = [
  {
    id: 'bfsi',
    name: 'BFSI & Banking',
    slug: '/industries/bfsi-banking',
    icon: 'Landmark',
    tagline: 'Regulatory compliance modules, secure digital platforms, and audit workflows.',
    coverage: 'SOX / Basel III Regulatory Standards'
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Pharma',
    slug: '/industries/healthcare-pharma',
    icon: 'Activity',
    tagline: 'Clinical protocol simulations, GCP compliance, and WCAG patient portal software.',
    coverage: 'FDA / GCP Clinical Standards'
  },
  {
    id: 'education',
    name: 'Education & EdTech',
    slug: '/industries/education-edtech',
    icon: 'GraduationCap',
    tagline: 'Curriculum-aligned digital learning, interactive science widgets, and LMS portals.',
    coverage: 'LTI / SCORM / cmi5 Conformance'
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
    id: 'automotive',
    name: 'Automotive & DMS',
    slug: '/industries/automotive-dms',
    icon: 'Car',
    tagline: 'Dealer management software UI/UX, 3D industrial assembly, and technician training.',
    coverage: 'Dealer Systems · 3D Interactive Sim'
  },
  {
    id: 'energy',
    name: 'Energy & Utilities',
    slug: '/industries/energy-utilities',
    icon: 'Zap',
    tagline: 'Plant operations 3D animations, OSHA safety training, and compliance tracking.',
    coverage: 'High-Hazard Sites · OSHA Standards'
  }
];

// 3. RESOURCES & THOUGHT LEADERSHIP
export const NAV_RESOURCES_ARCHITECTURE: NavResourceItem[] = [
  {
    title: 'Insights & Strategic Perspectives',
    slug: '/resources/insights',
    description: 'Executive perspectives on enterprise learning architectures, AI governance, and EdTech transformation.',
    type: 'hub',
    badge: 'Executive'
  },
  {
    title: 'Enterprise Learning Blog',
    slug: 'https://blog.hexalearn.com',
    description: 'Practical playbooks for LXD, SCORM/xAPI, LMS deployments, and software engineering.',
    type: 'blog',
    isExternal: true,
    externalUrl: 'https://blog.hexalearn.com'
  },
  {
    title: 'Industry Glossary & Standards',
    slug: '/resources/glossary',
    description: 'Authoritative definitions for SCORM, xAPI, cmi5, WCAG, LTI, RAG, and LMS architectures.',
    type: 'glossary'
  },
  {
    title: 'Enterprise Case Studies',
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
    description: '15+ years of legacy, visionary leadership, and client-first culture.',
    icon: 'Building2'
  },
  {
    title: 'Global Client Reach',
    slug: '/global-reach',
    description: 'International client reach and coordinated delivery experience across global markets.',
    icon: 'Globe2'
  },
  {
    title: 'How We Work',
    slug: '/company/how-we-work',
    description: 'Structured five-stage delivery lifecycle, transparent governance checkpoints, and full client IP ownership.',
    icon: 'Workflow'
  },
  {
    title: 'Quality, Security & ISO Compliance',
    slug: '/company/quality-security',
    description: 'ISO 9001:2015 process excellence & ISO 27001:2022 enterprise data protection.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Careers & Culture',
    slug: '/company/careers',
    description: 'Join a world-class team of instructional designers, cloud architects, and animators.',
    icon: 'Users'
  },
  {
    title: 'Contact Us',
    slug: '/contact',
    description: 'Direct executive consultation, guaranteed 24-hour response SLAs, and NDA assurance.',
    icon: 'Mail'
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
    tagline: 'Enterprise Moodle LMS customization and multi-tenant portal engines.',
    badge: 'LMS Platform'
  },
  {
    name: 'Hexa Studio',
    slug: '/services/software/authoring-tools',
    tagline: 'Proprietary course authoring and digital packaging accelerators.',
    badge: 'Authoring'
  }
];

// 6. CORE TOP-LEVEL PAGES
export interface NavCoreItem {
  name: string;
  slug: string;
  label: string;
}

export const NAV_CORE_ARCHITECTURE: NavCoreItem[] = [
  { name: 'Home', slug: '/', label: 'HOME' },
  { name: 'Why HexaLearn', slug: '/why-hexalearn', label: 'WHY HEXALEARN' },
  { name: 'Our Expertise', slug: '/our-expertise', label: 'OUR EXPERTISE' },
  { name: 'Services', slug: '/services', label: 'SERVICES' },
  { name: 'Industries', slug: '/industries', label: 'INDUSTRIES' },
  { name: 'Contact', slug: '/contact', label: 'CONTACT' }
];

// 7. LEGAL & COMPLIANCE LINKS
export interface NavLegalItem {
  title: string;
  url: string;
}

export const NAV_LEGAL_LINKS: NavLegalItem[] = [
  { title: 'Privacy Policy', url: 'https://hexalearn.com/privacy-policy/' },
  { title: 'Terms of Service', url: 'https://hexalearn.com/terms/' },
  { title: 'Disclaimer', url: 'https://hexalearn.com/disclaimer/' },
  { title: 'Sitemap', url: 'https://hexalearn.com/site-map/' }
];

