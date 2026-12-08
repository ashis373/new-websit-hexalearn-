export interface InsightPerspective {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  readTime: string;
  publicationDate: string;
  featured?: boolean;
  strategicTheme: string;
  relatedPractices: string[];
  relatedServices?: {
    name: string;
    slug: string;
  }[];
  strategicTakeaways?: string[];
  executiveQuote?: string;
  href?: string;
}

export interface StrategicTopicArea {
  id: string;
  title: string;
  description: string;
  themeTag: string;
  associatedPractices: string[];
  exploreSlug: string;
}

export const INSIGHTS_PERSPECTIVES_DATA: InsightPerspective[] = [
  {
    id: 'ai-governance-learning',
    slug: 'governed-ai-corporate-learning',
    title: 'Governed AI in corporate learning: From risk management to responsible adoption',
    category: 'Applied AI & Strategy',
    summary: 'Why enterprise AI adoption in mission-critical learning requires deterministic Retrieval-augmented generation (RAG), strict human-in-the-loop validation, and continuous output compliance controls.',
    readTime: '5 min read',
    publicationDate: 'August 2026',
    featured: true,
    strategicTheme: 'AI Governance & Architecture',
    relatedPractices: ['Software Engineering', 'Learning/LXD', 'QA & Testing'],
    relatedServices: [
      { name: 'AI-Enhanced learning solutions', slug: '/services/elearning/ai-enhanced' },
      { name: 'Enterprise AI output QA', slug: '/services/qa/ai-testing' }
    ],
    strategicTakeaways: [
      'Unconstrained LLM generation creates compliance liabilities in regulated sectors.',
      'Retrieval-augmented generation (RAG) paired with human subject-matter review delivers 3x velocity with zero audit risk.',
      'AI governance must be treated as an enterprise infrastructure layer, not an ad-hoc authoring feature.'
    ],
    executiveQuote: 'The competitive differentiator in enterprise learning is not how quickly you generate content, but how reliably you govern its accuracy.'
  },
  {
    id: 'scorm-xapi-telemetry',
    slug: 'modern-learning-telemetry-scorm-xapi-cmi5',
    title: 'The architecture of modern learning telemetry: From SCORM to xAPI and cmi5',
    category: 'Learning Technology',
    summary: 'A strategic blueprint for CTOs and Chief Learning Officers on transitioning legacy SCORM completion silos into high-fidelity, real-time competency telemetry streams.',
    readTime: '6 min read',
    publicationDate: 'July 2026',
    featured: false,
    strategicTheme: 'Learning Architecture',
    relatedPractices: ['Software Engineering', 'Learning/LXD'],
    relatedServices: [
      { name: 'Custom software & APIs', slug: '/services/software/custom-software' },
      { name: 'xAPI & telemetry implementation', slug: '/services/elearning/custom-elearning' }
    ],
    strategicTakeaways: [
      'SCORM 1.2/2004 provides basic pass/fail data but hides frontline hesitation and behavioral struggle points.',
      'cmi5 bridges modern LMS launch constraints with rich xAPI statement flexibility.',
      'Granular telemetry enables predictive skills gap intervention before compliance audit failures occur.'
    ]
  },
  {
    id: 'wcag-accessibility-enterprise',
    slug: 'inclusive-digital-learning-wcag-scale',
    title: 'Building inclusive digital learning: WCAG, ADA, and 508 compliance at enterprise scale',
    category: 'Quality & Accessibility',
    summary: 'Practical governance frameworks for embedding WCAG, ADA, and 508 compliance, keyboard navigation, and screen-reader parity into instructional design systems from day one.',
    readTime: '4 min read',
    publicationDate: 'June 2026',
    featured: false,
    strategicTheme: 'Accessibility & Quality',
    relatedPractices: ['QA & Testing', 'Multimedia/3D', 'Learning/LXD'],
    relatedServices: [
      { name: 'WCAG, ADA, and 508 compliance QA', slug: '/services/qa/accessibility-testing' },
      { name: 'UI/UX design systems', slug: '/services/multimedia/ui-ux' }
    ],
    strategicTakeaways: [
      'Retrofitting accessibility at the end of a project increases remediation costs by up to 400%.',
      'True digital equity requires automated axe-core pipeline testing paired with certified human assistive-tech evaluations.',
      'Accessible learning design consistently enhances usability and engagement for 100% of the workforce.'
    ]
  },
  {
    id: 'custom-lms-build-vs-buy',
    slug: 'build-vs-buy-custom-lms-architectures',
    title: 'Build vs. Buy: Why global enterprises are choosing custom LMS architectures',
    category: 'Enterprise Technology',
    summary: 'An executive analysis of multi-tenant cloud scalability, data sovereignty, proprietary IP retention, and long-term TCO when replacing monolithic SaaS platforms.',
    readTime: '7 min read',
    publicationDate: 'May 2026',
    featured: false,
    strategicTheme: 'Enterprise Software',
    relatedPractices: ['Software Engineering', 'QA & Testing'],
    relatedServices: [
      { name: 'Web application development', slug: '/services/software/web-applications' },
      { name: 'Cloud architecture & DevOps', slug: '/services/software/enterprise-applications' }
    ],
    strategicTakeaways: [
      'Off-the-shelf SaaS LMS subscriptions scale costs linearly with seat counts while constraining custom integrations.',
      'Modular headless learning architectures allow enterprises to own their core IP while swapping microservices freely.',
      'Data sovereignty and strict ISO 27001 isolation require purpose-built database boundaries.'
    ]
  }
];

export const STRATEGIC_TOPIC_AREAS: StrategicTopicArea[] = [
  {
    id: 'ai-governance',
    title: 'AI & learning governance',
    description: 'Responsible AI adoption, deterministic RAG pipelines, verification gates, and enterprise risk containment.',
    themeTag: 'Governance & AI',
    associatedPractices: ['Software Engineering', 'Learning/LXD'],
    exploreSlug: '/our-expertise'
  },
  {
    id: 'learning-architecture',
    title: 'Learning architecture',
    description: 'SCORM, xAPI, cmi5, distributed telemetry engines, and enterprise competency mapping.',
    themeTag: 'Standards & Telemetry',
    associatedPractices: ['Learning/LXD', 'Software Engineering'],
    exploreSlug: '/services/elearning'
  },
  {
    id: 'enterprise-software',
    title: 'Enterprise software',
    description: 'Custom LMS platforms, cloud microservices, API integrations, and strategic build-vs-buy economics.',
    themeTag: 'Engineering & TCO',
    associatedPractices: ['Software Engineering', 'QA & Testing'],
    exploreSlug: '/services/software-engineering'
  },
  {
    id: 'accessibility-quality',
    title: 'Accessibility & quality',
    description: 'WCAG, ADA, and 508 compliance auditing, automated regression test suites, and ISO 9001 gates.',
    themeTag: 'Compliance & Equity',
    associatedPractices: ['QA & Testing', 'Multimedia/3D'],
    exploreSlug: '/company/quality-security'
  },
  {
    id: 'digital-experience',
    title: 'Digital experience',
    description: 'Multi-device learner journeys, behavioral UX design, high-DPI multimedia, and measurable engagement.',
    themeTag: 'Experience & UX',
    associatedPractices: ['Multimedia/3D', 'Learning/LXD'],
    exploreSlug: '/services/multimedia-creative'
  },
  {
    id: 'data-analytics',
    title: 'Learning analytics & ROI',
    description: 'Real-time telemetry pipelines, competency heatmaps, predictive skill gap models, and executive ROI dashboards.',
    themeTag: 'Analytics & Telemetry',
    associatedPractices: ['Software Engineering', 'Learning/LXD'],
    exploreSlug: '/services/elearning'
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud & zero-trust security',
    description: 'Multi-tenant cloud scalability, ISO 27001 data sovereignty, SSO / HR system integration, and zero-trust controls.',
    themeTag: 'Cloud & Security',
    associatedPractices: ['Software Engineering', 'QA & Testing'],
    exploreSlug: '/services/software-engineering'
  },
  {
    id: 'immersive-xr',
    title: 'Immersive XR & spatial learning',
    description: 'Interactive 3D simulations, WebXR digital twins, high-risk procedure drills, and spatial spatial retention engines.',
    themeTag: 'XR & 3D Simulation',
    associatedPractices: ['Multimedia/3D', 'Learning/LXD'],
    exploreSlug: '/services/multimedia-creative'
  }
];
