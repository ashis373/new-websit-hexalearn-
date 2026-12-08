export interface DepartmentInfo {
  id: string;
  name: string;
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

export interface Testimonial {
  quote: string;
  client: string;
  role?: string;
  industry: string;
  country: string;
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
  { value: '15+', numValue: 15, label: 'Years in Business', sublabel: 'Enterprise reliability & delivery heritage', icon: 'Clock' },
  { value: '120+', numValue: 120, label: 'Clients Across Sectors', sublabel: 'Global partnerships & Fortune 500 trusts', icon: 'Users' },
  { value: '7,290', numValue: 7290, label: 'Projects Delivered', sublabel: 'On-time, within budget & quality assured', icon: 'CheckCircle' },
  { value: '14,306', numValue: 14306, label: 'eLearning Modules', sublabel: 'High-impact interactive digital learning', icon: 'GraduationCap' },
];

export const SCALE_METRICS: MetricItem[] = [
  { value: '14,306', numValue: 14306, label: 'eLearning Modules', sublabel: 'High-impact interactive digital learning', icon: 'Layers' },
  { value: '7,496', numValue: 7496, label: 'Course Conversions', sublabel: 'Flash to responsive HTML5 & modern standards', icon: 'RefreshCw' },
  { value: '1,544', numValue: 1544, label: 'HTML5 Widgets', sublabel: 'Custom interactive simulation engines', icon: 'Code' },
  { value: '8,590', numValue: 8590, label: 'Animations & Visuals', sublabel: '2D & 3D high-precision digital assets', icon: 'Film' },
  { value: '9,923', numValue: 9923, label: 'Global Translations', sublabel: 'Multilingual localization & voiceovers', icon: 'Globe' },
  { value: '7,290', numValue: 7290, label: 'Completed Deliverables', sublabel: 'Enterprise projects with ISO certification', icon: 'Award' }
];

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    id: 'elearning',
    name: 'eLearning',
    tagline: 'High-Impact Digital Learning & Instructional Engineering',
    badge: 'Heritage & Innovation',
    icon: 'GraduationCap',
    accentColor: 'var(--dep-elearning)',
    description: 'Custom digital learning experiences, pedagogical design, SCORM/xAPI compliant architectures, gamification, microlearning, accessibility, and AI-assisted learning that transform workforce capability.',
    highlights: [
      'Custom eLearning & LXD',
      'SCORM, xAPI & cmi5 Compliance',
      'Microlearning & Gamified Paths',
      'Flash to HTML5 Conversion',
      'WCAG 2.1 AA Accessibility'
    ],
    capabilities: [
      'Custom eLearning Solutions',
      'SCORM & xAPI Development',
      'Blended Learning Strategies',
      'Microlearning & Bite-Sized Content',
      'Gamified Learning Experiences',
      'Localization & 40+ Language Translation',
      'Accessibility & Compliance (WCAG/ADA)',
      'LMS Selection & Integration',
      'Content Conversion & Modernization',
      'Scenario-Based Interactive Scenarios',
      'AI-Assisted Learning Generation',
      'Course Rebranding & 360° Interactive Media'
    ],
    ctaText: 'Explore eLearning',
    ctaLink: '#elearning-showcase'
  },
  {
    id: 'software',
    name: 'Software Engineering',
    tagline: 'Enterprise Architectures, Cloud Platforms & EdTech Engineering',
    badge: 'Enterprise Engineering',
    icon: 'Code2',
    accentColor: 'var(--dep-software)',
    description: 'From custom enterprise applications and SaaS platforms to learning management systems, API integrations, and AWS cloud infrastructure designed for high scale and uptime.',
    highlights: [
      'Custom Enterprise Software',
      'LMS & Learning Tech Engineering',
      'Moodle LMS & Hexa Studio Platforms',
      'AWS Cloud Migration & DevOps',
      'Robust API & System Integrations'
    ],
    capabilities: [
      'Custom Software Development',
      'Web Application Development',
      'Enterprise Application Development',
      'SaaS Platform Development',
      'Learning Technology Development',
      'LMS Development & Customization',
      'Moodle Development & Architecture',
      'SCORM & xAPI Engine Development',
      'Course Authoring Tool Development',
      'API Development & Third-Party Integration',
      'System Integration Services',
      'AWS Cloud Development & Migration',
      'AWS Infrastructure & Deployment',
      'Software Modernization & SLA Support'
    ],
    ctaText: 'Explore Software',
    ctaLink: '#software-showcase'
  },
  {
    id: 'multimedia',
    name: 'Multimedia & Creative',
    tagline: 'Visual Storytelling, 2D/3D Animation & Digital Production',
    badge: 'Creative Production',
    icon: 'Palette',
    accentColor: 'var(--dep-multimedia)',
    description: 'High-end visual communication combining UI/UX design, technical 2D/3D animation, motion graphics, corporate video production, and sound design to make complex concepts intuitively engaging.',
    highlights: [
      '2D & 3D Industrial Animation',
      'Motion Graphics & Visual Effects',
      'Enterprise UI/UX Design',
      'Corporate & Explainer Videos',
      'AI-Enhanced Media Production'
    ],
    capabilities: [
      'Graphic Design Services',
      'UI/UX Design & Rapid Prototyping',
      'eLearning Media Production',
      'Brand Identity & Visual Design',
      'Motion Graphics & Visual Effects',
      'Animated Explainer Videos',
      '2D Character & Vector Animation',
      '3D Product & Industrial Animation',
      'Corporate Video Production',
      'Professional Video Editing & Color Grading',
      'AI Video Production',
      'Audio Production & Multilingual VO'
    ],
    ctaText: 'Explore Multimedia',
    ctaLink: '#multimedia-showcase'
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing & Growth',
    tagline: 'Data-Driven Visibility, Search Leadership & Lead Acquisition',
    badge: 'Growth & Visibility',
    icon: 'TrendingUp',
    accentColor: '#ffcd26',
    description: 'Strategic search engine optimization, technical content marketing, social amplification, paid acquisition campaigns, and conversion rate optimization tailored to global B2B and institutional markets.',
    highlights: [
      'Technical Enterprise SEO',
      'Search Engine Marketing (SEM)',
      'B2B Content Marketing',
      'Social Media & Lead Acquisition',
      'Performance Analytics & ROI'
    ],
    capabilities: [
      'Search Engine Optimization (SEO)',
      'Search Engine Marketing (SEM/PPC)',
      'Social Media Marketing & Management',
      'B2B & Technical Content Marketing',
      'Email Marketing Automation',
      'Paid Campaign Management',
      'Digital Visibility Strategy',
      'Lead Generation Pipelines',
      'Conversion Rate Optimization (CRO)',
      'Analytics, Attribution & Measurement'
    ],
    ctaText: 'Explore Digital Marketing',
    ctaLink: '#contact'
  },
  {
    id: 'qa-testing',
    name: 'QA & Quality Engineering',
    tagline: 'Zero-Defect Delivery, Automated Testing & Compliance Rigor',
    badge: 'ISO Engineered',
    icon: 'ShieldCheck',
    accentColor: '#004593',
    description: 'End-to-end quality assurance across enterprise software and digital learning content. Comprehensive automated regression suites, functional validation, accessibility audits, and release governance.',
    highlights: [
      'ISO 9001:2015 Process Discipline',
      'Software & eLearning QA',
      'Automated Regression Suites',
      'WCAG 2.1 AA Compliance Testing',
      'Cross-Device & Browser Validation'
    ],
    capabilities: [
      'Software Testing & QA',
      'eLearning Courseware QA',
      'Automated Regression Testing',
      'Performance & Load Testing',
      'Accessibility Testing (WCAG/ADA)',
      'Security & Penetration Testing',
      'Compatibility & Device Matrix',
      'API & Integration Testing',
      'ISO Quality Management Audits',
      'User Acceptance Testing (UAT)'
    ],
    ctaText: 'Explore QA & Testing',
    ctaLink: '#quality-showcase'
  }
];

export const INTEGRATED_SOLUTIONS = [
  {
    title: 'Enterprise Learning Modernization',
    tagline: 'End-to-end curriculum transformation from legacy formats to scalable digital ecosystems.',
    description: 'We blend pedagogical instructional design with custom software development, HTML5 animations, and automated QA testing to transition legacy training catalogs into mobile-first, microlearning architectures.',
    ecosystem: ['eLearning', 'Software', 'Multimedia', 'QA & Testing'],
    benefits: ['60% Faster Onboarding Ramp Time', 'Zero LMS Migration Downtime', '100% WCAG 2.1 AA Accessibility']
  },
  {
    title: 'Custom EdTech Platforms & LMS Engineering',
    tagline: 'Scalable cloud architectures built for high-concurrency learning and compliance.',
    description: 'Custom learning management systems and Moodle LMS architectures with multi-tenant deployment, SCORM/xAPI conformance, bespoke role hierarchies, and deep HRIS integrations.',
    ecosystem: ['Software', 'eLearning', 'QA & Testing'],
    benefits: ['AWS Microservices Cloud Architecture', 'Universal SCORM/xAPI Tracking', 'High Availability SLA']
  },
  {
    title: 'AI-Enhanced Learning & Knowledge Experiences',
    tagline: 'Practical, governed AI applications that accelerate development while maintaining editorial integrity.',
    description: 'Deploying Retrieval-Augmented Generation (RAG) chatbots, automated scenario generation, and multi-language AI localization with certified Human-in-the-Loop governance.',
    ecosystem: ['Software', 'eLearning', 'Multimedia', 'QA & Testing'],
    benefits: ['3x Content Production Velocity', 'Automated QA & Zero Hallucination Risk', '40+ Languages Supported']
  },
  {
    title: 'Digital Product Design & Market Acceleration',
    tagline: 'From high-fidelity UI/UX design to enterprise software build and search discoverability.',
    description: 'Engineering modern web applications supported by research-backed UI/UX systems, industrial 3D animation, and technical B2B search engine optimization to capture market share.',
    ecosystem: ['Software', 'Multimedia', 'Digital Marketing', 'QA & Testing'],
    benefits: ['Research-Backed UI/UX Prototypes', 'Enterprise Search Visibility', 'Streamlined Lead Pipelines']
  }
];

export const GLOBAL_OFFICES = [
  { city: 'Bhubaneswar', region: 'Odisha, India', type: 'Global Delivery Center & R&D Headquarters', isHQ: true },
  { city: 'Noida', region: 'Uttar Pradesh, India', type: 'Engineering Hub & Creative Center', isHQ: false },
  { city: 'New Jersey', region: 'United States', type: 'North America Client Services & Strategy', isHQ: false },
  { city: 'Dubai', region: 'United Arab Emirates', type: 'Middle East Regional Office & Partnerships', isHQ: false },
];

export const INDUSTRIES = [
  { name: 'BFSI & Banking', icon: 'Landmark', description: 'Mandatory compliance coursework, AML/KYC interactive simulations, and enterprise core banking software.' },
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
    id: 'global-logistics-sim',
    title: 'Enterprise Compliance & Operational Simulation Suite',
    client: 'Global Logistics Leader',
    sector: 'Logistics & Supply Chain',
    location: 'India & Global',
    challenge: 'Need to train a distributed operational workforce across dozens of hubs with zero deviation in safety and compliance protocols.',
    solution: 'Designed scenario-based interactive eLearning modules with real-world decision trees, multilingual voiceovers, and LMS telemetry tracking.',
    capabilities: ['eLearning', 'Multimedia', 'QA & Testing'],
    outcome: 'Seamless rollout across 10,000+ personnel with high completion rates and zero regulatory audit defects.',
    metrics: ['10,000+ Learners', 'Audit-Verified Compliance', 'Accelerated Onboarding']
  },
  {
    id: 'healthcare-interactive-suite',
    title: 'Mobile Health Digital Platform & Learning Architecture',
    client: 'Healthcare Solutions Provider',
    sector: 'Healthcare & Mobile Health',
    location: 'USA',
    challenge: 'Transforming dense medical protocols and patient care workflows into intuitive, accessible mobile learning and web experiences.',
    solution: 'Engineered a secure web application coupled with interactive clinical simulations, WCAG-compliant UI/UX, and automated regression testing.',
    capabilities: ['Software Engineering', 'Multimedia', 'QA & Testing'],
    outcome: 'Delivered a resilient web platform backed by rich interactive graphics that significantly improved clinical workflow comprehension.',
    metrics: ['WCAG 2.1 AA Conformance', 'Sub-second Load Speeds', 'High Availability SLA']
  },
  {
    id: 'automotive-dms-ui',
    title: 'Dealer Management Software (DMS) UI/UX & Web Portal',
    client: 'Automotive Technology Group',
    sector: 'Automotive & DMS',
    location: 'United Kingdom',
    challenge: 'A new enterprise software product required intuitive user interface design, modern web portal development, and rigorous QA validation.',
    solution: 'Executed end-to-end design thinking, interactive wireframing, high-fidelity UI systems, and full-stack web implementation.',
    capabilities: ['Software Engineering', 'Multimedia Design', 'QA & Testing'],
    outcome: 'Produced a market-ready DMS user experience praised by auto dealers for intuitive navigation and streamlined technician workflows.',
    metrics: ['Streamlined Dealer Workflows', 'Rapid User Adoption', 'Zero Critical Defects']
  },
  {
    id: 'edtech-publishing-modernization',
    title: 'Legacy Content Modernization & Interactive Authoring System',
    client: 'Educational Publishing Leader',
    sector: 'Publishing & EdTech',
    location: 'USA',
    challenge: 'Converting thousands of legacy Flash learning assets into responsive HTML5 while introducing modern authoring tools and Moodle integration.',
    solution: 'Rapid conversion pipeline using automated asset pipelines, custom HTML5 interactive widgets, and seamless Moodle LMS integration.',
    capabilities: ['eLearning', 'Software Engineering', 'QA & Testing'],
    outcome: 'Successfully converted over 7,400 courses with 100% fidelity on desktop and mobile tablets.',
    metrics: ['7,400+ Conversions', '100% Cross-Device Parity', 'Zero Legacy Dependency']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "HexaLearn is a unique company that can provide a complete solution from creative design to software technology. Led by accomplished veterans, HexaLearn consistently delivers web-based solutions of excellent quality that provide form and function for their customers.",
    client: "Executive Director",
    role: "Leadership",
    industry: "Mobile Health",
    country: "USA"
  },
  {
    quote: "HexaLearn delivers! Even for small projects, they put processes in place so that schedules are on time, budgets are in check, and quality is assured. They consistently provide innovative eLearning solutions with great skill and professionalism.",
    client: "Principal Consultant",
    role: "Management",
    industry: "IT Consulting",
    country: "USA"
  },
  {
    quote: "I am writing this recommendation for HexaLearn with a full heart. As their team lead has proved to be one of the best assets to work with on any project. The team is dedicated, communicative, hardworking and they always deliver before deadlines.",
    client: "eLearning Specialist",
    role: "L&D Practice Lead",
    industry: "Digital Media",
    country: "Finland"
  },
  {
    quote: "Working with HexaLearn has been a truly seamless experience. Their software engineers and instructional architects understood our enterprise requirements from day one and executed with zero defects across our international rollouts.",
    client: "Chief Technology Officer",
    role: "Technology Leadership",
    industry: "Financial Services",
    country: "Luxembourg"
  },
  {
    quote: "The quality of 3D animations and interactive HTML5 modules created by HexaLearn for our operations teams exceeded expectations. Their responsiveness and domain expertise make them an indispensable global partner.",
    client: "Director of Training & Operations",
    role: "Global Operations",
    industry: "Logistics & Supply Chain",
    country: "Netherlands"
  }
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'ai-governance-learning',
    title: 'Governed AI in Corporate Learning: Moving Beyond Hallucination Risk',
    category: 'Applied AI & Strategy',
    readTime: '5 min read',
    summary: 'How enterprise L&D teams are integrating Retrieval-Augmented Generation (RAG) and Human-in-the-Loop review to triple content production safely.',
    date: 'August 2026'
  },
  {
    id: 'scorm-xapi-evolution',
    title: 'The Architecture of Modern Learning Telemetry: From SCORM to xAPI and cmi5',
    category: 'Learning Technology',
    readTime: '6 min read',
    summary: 'A technical guide for CTOs and Chief Learning Officers on transitioning legacy LMS platforms into granular, data-rich telemetry engines.',
    date: 'July 2026'
  },
  {
    id: 'wcag-accessibility-enterprise',
    title: 'Building Inclusive Digital Learning: WCAG 2.1 AA Compliance at Enterprise Scale',
    category: 'Quality Engineering',
    readTime: '4 min read',
    summary: 'Practical frameworks for embedding ADA accessibility, screen reader optimization, and color contrast into every stage of instructional design.',
    date: 'June 2026'
  },
  {
    id: 'enterprise-lms-customization',
    title: 'Build vs. Buy: Why Global Enterprises are Choosing Custom LMS Architectures',
    category: 'Software Engineering',
    readTime: '7 min read',
    summary: 'An executive analysis of total cost of ownership, compliance security, and proprietary IP control when deploying custom LMS platforms.',
    date: 'May 2026'
  }
];
