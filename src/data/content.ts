export interface DepartmentInfo {
  id: string;
  name: string;
  shortName?: string;
  tagline: string;
  badge: string;
  icon: string;
  accentColor: string;
  description: string;
  highlights: string[];
  capabilities: string[];
  ctaText: string;
  ctaLink: string;
}

export interface MetricItem {
  value: string;
  numValue?: number;
  label: string;
  sublabel: string;
  icon: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  sector: string;
  location: string;
  challenge: string;
  solution: string;
  capabilities: string[];
  outcome: string;
  metrics: string[];
}

export interface TestimonialResultItem {
  metric: string;
  metricLabel: string;
  desc: string;
}

export interface Testimonial {
  quote: string;
  client: string;
  role?: string;
  industry: string;
  country?: string;
  results?: TestimonialResultItem[];
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  date: string;
}

export const VERIFIED_METRICS: MetricItem[] = [
  { value: '15+', numValue: 15, label: 'Years in Business', sublabel: 'Enterprise reliability & 15+ years of legacy', icon: 'Clock' },
  { value: '120+', numValue: 120, label: 'Clients Across Sectors', sublabel: 'Global partnerships & Fortune 500 trusts', icon: 'Users' },
  { value: '7,290+', numValue: 7290, label: 'Projects Delivered', sublabel: 'On-time, within budget & quality assured', icon: 'CheckCircle' },
  { value: '14,306+', numValue: 14306, label: 'eLearning Modules', sublabel: 'High-impact interactive digital learning', icon: 'GraduationCap' },
];

export const SCALE_METRICS: MetricItem[] = [
  { value: '14,306+', numValue: 14306, label: 'eLearning Modules', sublabel: 'High-impact interactive digital learning', icon: 'Layers' },
  { value: '7,496', numValue: 7496, label: 'Course Conversions', sublabel: 'Flash to responsive HTML5 & modern standards', icon: 'RefreshCw' },
  { value: '1,544', numValue: 1544, label: 'HTML5 Widgets', sublabel: 'Custom interactive simulation engines', icon: 'Code' },
  { value: '8,590', numValue: 8590, label: 'Animations & Visuals', sublabel: '2D & 3D high-precision digital assets', icon: 'Film' },
  { value: '9,923', numValue: 9923, label: 'Global Translations', sublabel: 'Multilingual localization & voiceovers', icon: 'Globe' },
  { value: '7,290+', numValue: 7290, label: 'Completed Deliverables', sublabel: 'Enterprise projects with ISO certification', icon: 'Award' }
];

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    id: 'elearning',
    name: 'eLearning & LXD',
    shortName: 'eLearning & LXD',
    tagline: 'Engaging & interactive modern courseware designed around how people learn',
    badge: 'Core expertise',
    icon: 'GraduationCap',
    accentColor: 'var(--dep-elearning)',
    description: 'We transform complex enterprise knowledge into high-retention digital learning programs, scenario-based branching simulations, and accessible microlearning modules engineered for universal LMS deployment across global workforces.',
    highlights: [
      'Custom courseware',
      'Microlearning & scenarios',
      'SCORM & xAPI standards',
      'HTML5 modernization',
      'WCAG, ADA, and 508 compliance'
    ],
    capabilities: [
      'Custom learning courseware',
      'Instructional experience design',
      'Microlearning & bite-sized modules',
      'Scenario-based interactive learning',
      'Flash to responsive HTML5 conversion',
      'SCORM, xAPI & cmi5 development',
      'Multilingual translation (40+ languages)',
      'Accessibility & compliance (WCAG, ADA, and 508 compliance)',
      'Learning management system integration',
      'Gamified & branching learning paths',
      'AI-assisted content authoring',
      '360° interactive media'
    ],
    ctaText: 'Explore eLearning',
    ctaLink: '#elearning-showcase'
  },
  {
    id: 'software',
    name: 'Software Engineering',
    shortName: 'Software Engineering',
    tagline: 'Web, mobile, and custom platforms built to grow with your business',
    badge: 'Engineering depth',
    icon: 'Code2',
    accentColor: 'var(--dep-software)',
    description: 'We architect and engineer resilient cloud web applications, bespoke multi-tenant LMS platforms, and secure API data conduits with seamless SAML SSO and HR system synchronization built for enterprise scale.',
    highlights: [
      'Web & mobile apps',
      'Edtech integrations',
      'API & HR system sync',
      'AWS cloud architecture',
      'Enterprise SaaS'
    ],
    capabilities: [
      'Custom web application development',
      'Mobile app development (iOS & Android)',
      'Enterprise SaaS development',
      'Learning technology engineering',
      'LMS customization & modernization',
      'SCORM & xAPI integration engines',
      'Custom API development & webhooks',
      'HR system & single sign-on (SSO) sync',
      'Cloud migration & AWS infrastructure',
      'Software architecture & SLA support'
    ],
    ctaText: 'Explore software',
    ctaLink: '#software-showcase'
  },
  {
    id: 'multimedia',
    name: 'Multimedia',
    shortName: 'Multimedia',
    tagline: 'Turn complex ideas into clear, engaging visual experiences',
    badge: 'Creative production',
    icon: 'Palette',
    accentColor: 'var(--dep-multimedia)',
    description: 'We bring technical products and intricate industrial workflows to life through high-precision 3D machinery animations, CAD decimation, interactive WebGL simulations, and user-centered UI/UX design systems.',
    highlights: [
      '3D machinery animation',
      'Interactive simulations',
      'UI/UX design systems',
      'Explainer videos',
      'Voiceover & audio'
    ],
    capabilities: [
      'UI/UX design & user research',
      '2D & 3D industrial animation',
      'Interactive simulation development',
      'Motion graphics & explainer videos',
      'Brand identity & design systems',
      'Corporate video production & editing',
      'Audio engineering & voiceover sync',
      'Rapid visual prototyping'
    ],
    ctaText: 'Explore multimedia',
    ctaLink: '#multimedia-showcase'
  },
  {
    id: 'digital-marketing',
    name: 'Digital Growth',
    shortName: 'Digital Growth',
    tagline: 'Strategic visibility, SEO, and content that connect with target audience',
    badge: 'Visibility & growth',
    icon: 'TrendingUp',
    accentColor: 'var(--brand-primary)',
    description: 'We accelerate enterprise market visibility through deep technical SEO architectures, Generative Engine Optimization for AI search platforms, high-authority content strategy, and data-backed conversion rate optimization.',
    highlights: [
      'Technical SEO',
      'B2B/B2C content strategy',
      'Digital campaigns',
      'Conversion optimization',
      'Analytics & reporting'
    ],
    capabilities: [
      'Technical search engine optimization',
      'Content strategy & development',
      'Digital campaign management',
      'Social media & brand visibility',
      'Email marketing automation',
      'Conversion rate optimization (CRO)',
      'Analytics & performance tracking'
    ],
    ctaText: 'Explore digital growth',
    ctaLink: '#contact'
  },
  {
    id: 'qa-testing',
    name: 'Quality Assurance',
    shortName: 'Quality Assurance',
    tagline: 'Deliver digital experiences with complete confidence and reliability',
    badge: 'Quality governed',
    icon: 'ShieldCheck',
    accentColor: 'var(--dep-qa)',
    description: 'We ensure flawless software and courseware performance with automated CI/CD regression test suites, cross-browser compatibility verification, rigorous Section 508 and WCAG screen-reader validation, and end-to-end data security standards.',
    highlights: [
      'Functional validation',
      'WCAG audits',
      'Cross-device testing',
      'Performance profiling',
      'Security governance'
    ],
    capabilities: [
      'Functional & quality validation',
      'Accessibility compliance (WCAG, ADA, and 508 compliance)',
      'Cross-browser testing',
      'Performance & responsive validation',
      'Software testing & QA',
      'eLearning quality assurance',
      'Automated regression testing',
      'Security & data protection checks',
      'User acceptance testing (UAT) support'
    ],
    ctaText: 'Explore QA & testing',
    ctaLink: '#quality-showcase'
  }
];

export const INTEGRATED_SOLUTIONS = [
  {
    title: 'Enterprise learning modernization',
    tagline: 'Transform outdated training into modern, engaging digital learning that delivers results.',
    description: 'We bring instructional design, software development, HTML5 interactivity, and certified QA together to convert legacy courses into modern, mobile-ready microlearning programs.',
    ecosystem: ['eLearning & LXD', 'Software Engineering', 'Multimedia', 'Quality Assurance'],
    benefits: ['60% faster onboarding ramp time', 'Zero LMS migration downtime', '100% WCAG 2.1 AA accessibility']
  },
  {
    title: 'Custom learning technology & integrations',
    tagline: 'Connect your learning platforms with the enterprise systems you use every day.',
    description: 'We integrate, customize, and extend learning systems to ensure smooth connections with your HR systems, single sign-on tools, reporting dashboards, and internal business applications.',
    ecosystem: ['Software Engineering', 'eLearning & LXD', 'Quality Assurance'],
    benefits: ['AWS microservices cloud architecture', 'Universal SCORM & xAPI tracking', 'High availability SLA']
  },
  {
    title: 'Practical, governed enterprise AI',
    tagline: 'Accelerate content creation and search while protecting compliance and accuracy.',
    description: 'We deploy secure internal knowledge assistants, AI-assisted curriculum drafting, and translation workflows, all governed by Human-in-the-Loop review and ISO quality checks.',
    ecosystem: ['Software Engineering', 'eLearning & LXD', 'Multimedia', 'Quality Assurance'],
    benefits: ['3x content production velocity', 'Automated QA & zero hallucination risk', '40+ languages supported']
  },
  {
    title: 'Digital products & custom Web applications',
    tagline: 'Web and mobile solutions designed around your workflows and customers.',
    description: 'We build user-friendly web and mobile applications supported by thoughtful UI/UX design, rich animations, and cloud infrastructure engineered for reliability and growth.',
    ecosystem: ['Software Engineering', 'Multimedia', 'Digital Growth', 'Quality Assurance'],
    benefits: ['Research-backed UI/UX prototypes', 'Enterprise search visibility', 'Streamlined lead pipelines']
  }
];

export const GLOBAL_OFFICES = [
  { city: 'Bhubaneswar', region: 'Odisha, India', type: 'Global Delivery Center & R&D Headquarters', isHQ: true },
  { city: 'Noida', region: 'Uttar Pradesh, India', type: 'Engineering Hub & Creative Center', isHQ: false },
  { city: 'New Jersey', region: 'United States', type: 'North America Client Services & Strategy', isHQ: false },
  { city: 'Dubai', region: 'United Arab Emirates', type: 'Middle East Regional Office & Partnerships', isHQ: false },
];

export const INDUSTRIES = [
  { name: 'Banking & Financial Services (BFSI)', icon: 'Landmark', description: 'Mandatory compliance coursework, AML/KYC interactive simulations, and enterprise core banking software.' },
  { name: 'Healthcare & Pharma', icon: 'Activity', description: 'Clinical protocols, medical device 3D animations, GCP compliance, and patient data systems.' },
  { name: 'Publishing & EdTech', icon: 'GraduationCap', description: 'K-12 and Higher Ed digital curriculum, interactive authoring tools, and LMS integration engines.' },
  { name: 'Logistics & Supply Chain', icon: 'Truck', description: 'Warehouse safety simulations, IoT supply chain UI/UX, and mobile onboarding suites.' },
  { name: 'Information Technology', icon: 'Cpu', description: 'Technical software documentation, developer sandboxes, SaaS architectures, and cloud modernization.' },
  { name: 'Energy & Utilities', icon: 'Zap', description: 'Heavy machinery 3D visualizations, hazard assessment modules, and OSHA compliance paths.' },
  { name: 'Retail & FMCG', icon: 'ShoppingBag', description: 'Product knowledge interactive guides, retail management software, brand multimedia, and POS training.' },
  { name: 'Automotive & Manufacturing', icon: 'Car', description: 'Dealer management software UI/UX, 3D assembly animations, SOP interactive guides, and industrial QA.' },
  { name: 'Fire & Safety', icon: 'Flame', description: 'Critical incident simulations, OSHA compliance coursework, interactive hazard assessments, and widgets.' },
  { name: 'Legal & Compliance', icon: 'Scale', description: 'Anti-bribery, GDPR, ethics training, audit validation tracking, and certified learning records.' }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'amazon-atrops',
    title: 'Systems training program for new employee onboarding',
    client: 'Amazon',
    sector: 'Global Technology & Retail',
    location: 'United States & Global',
    challenge: 'Complex retail IT systems made it difficult for new employees to retain system knowledge within the expected timeline. Inconsistent training approaches and limited engagement also made it difficult for employees to confidently apply their knowledge in real-world situations.',
    solution: 'HexaLearn designed interactive, role-specific eLearning modules using Articulate Storyline, combining system simulations, animation, synchronized audio/video, gamification, and structured learning paths. Complex system functionality was broken into smaller modules aligned to specific job roles, supported by Bronze, Silver, and Gold certification levels.',
    capabilities: ['Role-based learning', 'System simulations', 'Gamified eLearning', 'Certification pathways'],
    outcome: 'Employees could practice complex system workflows in a realistic, risk-free environment before working in live systems, improving knowledge retention, role readiness, and confidence while reducing the risk of operational errors.',
    metrics: ['Role-based learning', 'System simulations', 'Certification pathways']
  },
  {
    id: 'ikea-300-course-conversion',
    title: 'Simplifying 300-course conversion for a European retail company',
    client: 'IKEA',
    sector: 'Multinational Furniture Retail',
    location: 'Sweden & Europe',
    challenge: 'IKEA needed approximately 300 existing courses converted into engaging HTML-based eLearning experiences while preserving the original content. The project also had a demanding delivery timeline.',
    solution: 'HexaLearn rapidly scaled and trained a dedicated production team around an online course authoring platform. A project management system with Kanban-based tracking was introduced to manage development, QA, publishing, and final delivery across the large course portfolio.',
    capabilities: ['300-course conversion', 'Rapid team ramp-up', 'Collaborative authoring', 'Production tracking'],
    outcome: 'The 300-course conversion was streamlined through collaborative authoring, centralized production tracking, rapid team ramp-up, and structured QA, enabling delivery within the required timeline and budget.',
    metrics: ['300-course conversion', 'Rapid team ramp-up', 'Collaborative authoring']
  },
  {
    id: 'usc-responsive-learning',
    title: 'Transitioning to fully responsive courses with dominKnow | One',
    client: 'USC',
    sector: 'Higher Education & Research',
    location: 'United States',
    challenge: 'USC wanted fully responsive eLearning that would provide a better experience across desktop, tablet, and mobile devices. Articulate Storyline did not provide the desired responsive experience, while Articulate Rise lacked the required level of interactivity and customization.',
    solution: 'HexaLearn benchmarked leading authoring platforms, including Adobe Captivate, dominKnow | One, and iSpring. After selecting dominKnow | One for the client requirements, a working Proof of Concept validated its responsive reflow, interactive depth, and customization prior to production transition.',
    capabilities: ['Responsive learning', 'Authoring technology evaluation', 'Mobile-first experience', 'Interactive learning'],
    outcome: 'The client gained fully responsive eLearning courses that adapt seamlessly across devices while supporting richer interactivity and customization, improving the mobile learning experience and learner engagement.',
    metrics: ['Responsive learning', 'Authoring evaluation', 'Mobile-first experience']
  },
  {
    id: 'navala-travel-health',
    title: 'Digital travel healthcare & care coordination platform',
    client: 'Navala Travel Health',
    sector: 'Healthcare & Life Sciences',
    location: 'United States & Global',
    challenge: 'Travel healthcare requires coordination across patients, healthcare professionals, operations teams, locations, payments and medical documentation. The platform needed to make this complex journey structured, visible and manageable.',
    solution: 'Designed and engineered a connected healthcare platform combining role-based portals, location-aware care workflows, telehealth, emergency coordination, payments, medical records, healthcare resources and administrative operations.',
    capabilities: ['Software engineering', 'Healthcare technology', 'Multimedia/UX', 'QA & testing'],
    outcome: 'Connected patient, clinical and operational workflows into a single travel-healthcare ecosystem with role-based access, location-aware care coordination and end-to-end visibility.',
    metrics: ['Role-Based Portals', 'Telehealth Engine', 'Care Coordination']
  },
  {
    id: 'automotive-dms-ui',
    title: 'Automotive Dealer Management Software (DMS) UI/UX & Web portal',
    client: 'Automotive Technology Group',
    sector: 'Automotive & DMS',
    location: 'United Kingdom & Europe',
    challenge: 'Legacy desktop DMS software was clunky, difficult to train new technicians on, and caused multi-minute delays during customer vehicle check-ins.',
    solution: 'Modern, touch-friendly web application with streamlined service scheduling, real-time parts lookup, and automated regression test suites.',
    capabilities: ['Enterprise application development', 'UI/UX design systems', 'Automated QA testing'],
    outcome: 'Dramatically faster customer intake, enthusiastic dealer adoption, and zero critical defects upon commercial launch.',
    metrics: ['60% Faster Intake', 'Zero Critical Defects', '96% Adoption']
  },
  {
    id: 'vaasa-exed-lms-customization',
    title: 'LMS customization and optimization for a top university in Finland',
    client: 'Nordic Executive Education University',
    sector: 'Higher Education & Research',
    location: 'Vaasa, Finland',
    challenge: 'The university needed LMS customization according to branding guidelines, version upgrades, resource optimization, and zero disruption to the live environment.',
    solution: 'Engineered a custom skin and theme within a staging sandbox, executed rigorous QA checklists, and scheduled off-hours deployment to protect active executive learners.',
    capabilities: ['LMS Customization', 'Staging Validation', 'Change Management', 'Zero-Downtime Migration'],
    outcome: 'Delivered a fully branded, modernized LMS operating flawlessly without impacting live executive programs.',
    metrics: ['100% System Uptime', 'Full Brand Parity', 'Latest LMS Upgrades']
  },
  {
    id: 'upliftk12-math-gamified-learning',
    title: 'Turning elementary mathematics into game-based learning',
    client: 'K-12 Digital Learning Provider',
    sector: 'Education & EdTech',
    location: 'United States',
    challenge: 'Converting static math questions across Word, PDF, and non-functional formats into engaging digital courses with scratchpads, erasers, and competitive rankings.',
    solution: 'Developed custom Captivate courses with HTML5 scratchpad and eraser widgets, leaderboards, badges, and SCORM & xAPI compliance.',
    capabilities: ['Gamified Learning', 'Adobe Captivate', 'HTML5 Widgets', 'SCORM & xAPI Packaging'],
    outcome: 'Transformed static math problems into an interactive, gamified journey that elevated student engagement and calculation confidence.',
    metrics: ['K–8th Math Covered', '100% Custom Widgets', 'Gamified Leaderboards']
  },
  {
    id: 'greatminds-edulastic-transformation',
    title: 'Large-scale K-12 question transformation using Edulastic platform',
    client: 'K-12 Curriculum & Assessment Publisher',
    sector: 'Education & EdTech',
    location: 'United States',
    challenge: 'Digitizing 17,000+ print math assessment questions into Edulastic with strict taxonomy mapping and state standards alignment.',
    solution: 'Executed a 2-phase agile content factory with standardized item templates, DOK metadata tags, and multi-tier SME verification.',
    capabilities: ['Assessment Digitization', 'Item Authoring', 'Edulastic Platform', 'Taxonomy Mapping'],
    outcome: 'Successfully mapped and published 17,000+ interactive assessment questions, enabling immediate school pilot testing.',
    metrics: ['17,000+ Questions', '2-Phase Rollout', '99.9% Accuracy']
  },
  {
    id: 'committee-for-children-contentful-migration',
    title: 'Content entry of out-of-school time activities into Contentful',
    client: 'Global Educational & Child Advocacy Non-Profit',
    sector: 'Education & EdTech',
    location: 'United States',
    challenge: 'Entering 147 dual-language (English & Spanish) multi-page activity guides into Contentful CMS with exact media linking.',
    solution: 'Designed synchronized bilingual entry checklists, structured text extraction pipelines, and dual-phase QA reviews.',
    capabilities: ['Contentful CMS', 'Dual-Language Mapping', 'Asset Linking', 'Editorial QA'],
    outcome: 'Populated all 147 activities accurately into Contentful with complete visual and structural consistency.',
    metrics: ['147 CMS Activities', 'Dual EN/ES Support', '100% Formatting Fidelity']
  },
  {
    id: 'hcl-training-modernization-elearning',
    title: 'Transforming unstructured training materials into engaging eLearning modules',
    client: 'Global Enterprise IT Services Leader',
    sector: 'Enterprise Technology & IT Services',
    location: 'Global',
    challenge: 'Scattered training materials in PPT, PDF, and Word documents caused high drop-off rates and lack of progress tracking.',
    solution: 'Restructured curriculum into responsive eLearning modules with click-to-reveal interactions, quizzes, SCORM tracking, and master source file transfer.',
    capabilities: ['Curriculum Restructuring', 'Responsive eLearning', 'SCORM Telemetry', '100% IP Transfer'],
    outcome: 'Boosted course completion rates by 60% and established a long-term enterprise partnership for ongoing training programs.',
    metrics: ['+60% Completion Rate', 'Multi-screen Responsive', '100% IP Handover']
  },
  {
    id: 'multi-scorm-wrapper-architecture',
    title: 'Multi-language SCORM wrapper & consolidated packaging engine',
    client: 'Global Enterprise Architecture',
    sector: 'eLearning Technology & Architecture',
    location: 'Global',
    challenge: 'Uploading multiple language SCORM packages exceeded LMS file size limits and created high maintenance overhead.',
    solution: 'Architected an open-source Multi-SCORM Wrapper tool with UI, shared media deduplication, dynamic manifests, and unified SCORM & xAPI API bridges.',
    capabilities: ['SCORM Engineering', 'Packaging Optimization', 'Open-Source Tooling', 'LMS API Bridges'],
    outcome: 'Reduced file sizes by up to 60%, resolved LMS upload limits, and unified multi-language tracking telemetry.',
    metrics: ['60% Smaller Files', 'SCORM 1.2/2004 & xAPI', 'Consolidated Telemetry']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "I am truly happy with the work that you all have done. Thank you from the bottom of my heart! You have all been incredibly supportive, understanding, and accommodating during this challenging time for us. Rest assured, we have more modules planned, and we will definitely be coming back to you for those as well.",
    client: "Melissa",
    role: "Learning & Development",
    industry: "Global Training Solutions",
    results: [
      { metric: "10+", metricLabel: "MODULES DELIVERED", desc: "They helped us complete key modules during a challenging phase." },
      { metric: "100%", metricLabel: "ON-TIME DELIVERY", desc: "Despite constraints, timelines were never missed." },
      { metric: "5,000+", metricLabel: "LEARNERS IMPACTED", desc: "The programs delivered have positively impacted over 5,000 learners." },
      { metric: "Ongoing", metricLabel: "PARTNERSHIP", desc: "We're already planning the next phase with them." }
    ]
  },
  {
    quote: "HexaLearn is a unique company that offers a complete solution, from creative design to software technology. Their expertise and integrated approach have made a significant difference for my company, and I would highly recommend partnering with them.",
    client: "David",
    role: "Executive Leadership",
    industry: "Technology Solutions Company",
    results: [
      { metric: "20+", metricLabel: "DIGITAL SOLUTIONS DELIVERED", desc: "Delivered 20+ web and learning solutions across diverse industries." },
      { metric: "End-to-End", metricLabel: "DESIGN → TECH DELIVERY", desc: "From UI/UX to development, everything was handled seamlessly." },
      { metric: "2x", metricLabel: "FASTER GO-LIVE", desc: "Integrated delivery approach helped us go live twice as fast." },
      { metric: "100%", metricLabel: "CLIENT SATISFACTION", desc: "Consistent quality and experience have earned complete trust." }
    ]
  },
  {
    quote: "HexaLearn delivers! Even for small projects, they put processes in place so that schedules are on time, budgets are in check, and quality is assured. I've worked with the CEO of HexaLearn and other members of his team for many years, and they consistently provide innovative eLearning solutions with great skill and professionalism.",
    client: "Julie",
    role: "Instructional Design & eLearning",
    industry: "Corporate Training Firm",
    results: [
      { metric: "95%", metricLabel: "ON-TIME DELIVERY", desc: "Their processes ensure schedules are always met." },
      { metric: "Zero", metricLabel: "BUDGET OVERRUNS", desc: "They maintain transparency and keep projects within scope." },
      { metric: "15+", metricLabel: "PROJECTS DELIVERED", desc: "Successfully delivered 15+ projects together over the years." },
      { metric: "98%", metricLabel: "QUALITY SCORE", desc: "High quality delivery reflected in client and learner feedback." }
    ]
  },
  {
    quote: "In today's marketplace where the term 'conversation' can and does mean a better match of customers' needs and wants with companies' products and services, emerging technologies are helping humanise the point of contact and harnessing the force of the collective. Tools need to be grounded to yield desired result. HexaLearn takes a consultative approach and when working with their team, we felt as part of our team working collectively on the needs. We endure this relationship and recommend HexaLearn's team to anyone.",
    client: "Mike",
    role: "Strategy & Innovation",
    industry: "Enterprise Company",
    results: [
      { metric: "Embedded", metricLabel: "TEAM MODEL", desc: "Working with them feels like working with our internal team." },
      { metric: "30%", metricLabel: "FASTER DECISION CYCLES", desc: "Their consultative approach reduced back-and-forth significantly." },
      { metric: "Improved", metricLabel: "SOLUTION FIT", desc: "They focus on outcomes, not just deliverables." },
      { metric: "Long-Term", metricLabel: "RELATIONSHIP", desc: "A relationship built on trust, alignment, and shared success." }
    ]
  },
  {
    quote: "As a new company, we relied heavily on HexaLearn to develop our new corporate website and to create the user interface designs that became the basis for our new auto Dealer Management Software (DMS). Their team was creative, reliable, and cost-effective - all of the things that we needed. I definitely recommend that any company with similar requirements consider working with HexaLearn.",
    client: "Jason",
    role: "Product Engineering",
    industry: "Startup Company",
    results: [
      { metric: "Website + DMS UI", metricLabel: "DELIVERED", desc: "Complete website and product UI delivered from scratch." },
      { metric: "40%", metricLabel: "FASTER TIME-TO-MARKET", desc: "We launched 40% faster than our original estimate." },
      { metric: "20–30%", metricLabel: "COST SAVINGS", desc: "Cost-effective execution saved 20–30% compared to other alternatives." },
      { metric: "Scalable", metricLabel: "FOUNDATION", desc: "The digital foundation is scalable and future-ready." }
    ]
  },
  {
    quote: "HexaLearn delivers. Period. They've got the expertise, they're transparent about costs, and they meet their deadlines. When our site and LMS needed fixes, they handled it. No fluff, no hassle. I'd recommend them without a second thought.",
    client: "Christine",
    role: "Education & Learning Technology",
    industry: "Institute",
    results: [
      { metric: "< 24 hrs", metricLabel: "ISSUE RESOLUTION", desc: "Critical issues were resolved within 24 hours on average." },
      { metric: "100%", metricLabel: "DEADLINE ADHERENCE", desc: "They consistently meet deadlines without follow-ups." },
      { metric: "Full", metricLabel: "COST TRANSPARENCY", desc: "Clear estimates, no hidden costs, complete visibility." },
      { metric: "Reliable", metricLabel: "SUPPORT", desc: "Quick, responsive, and dependable support when it matters most." }
    ]
  }
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'ai-governance-learning',
    title: 'Governed AI in corporate learning: Moving beyond hallucination risk',
    category: 'Applied AI & Strategy',
    readTime: '5 min read',
    summary: 'How enterprise L&D teams are integrating Retrieval-Augmented Generation (RAG) and Human-in-the-Loop review to triple content production safely.',
    date: 'August 2026'
  },
  {
    id: 'scorm-xapi-evolution',
    title: 'The architecture of modern learning telemetry: From SCORM to xAPI and cmi5',
    category: 'Learning Technology',
    readTime: '6 min read',
    summary: 'A technical guide for CTOs and Chief Learning Officers on transitioning legacy LMS platforms into granular, data-rich telemetry engines.',
    date: 'July 2026'
  },
  {
    id: 'wcag-accessibility-enterprise',
    title: 'Building inclusive digital learning: WCAG 2.1 AA compliance at enterprise scale',
    category: 'Quality Engineering',
    readTime: '4 min read',
    summary: 'Practical frameworks for embedding ADA accessibility, screen reader optimization, and color contrast into every stage of instructional design.',
    date: 'June 2026'
  },
  {
    id: 'enterprise-lms-customization',
    title: 'Build vs. Buy: Why global enterprises are choosing custom LMS architectures',
    category: 'Software Engineering',
    readTime: '7 min read',
    summary: 'An executive analysis of total cost of ownership, compliance security, and proprietary IP control when deploying custom LMS platforms.',
    date: 'May 2026'
  }
];
