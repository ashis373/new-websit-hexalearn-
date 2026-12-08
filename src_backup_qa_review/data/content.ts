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
  { value: '7,290 +', numValue: 7290, label: 'Projects Delivered', sublabel: 'On-time, within budget & quality assured', icon: 'CheckCircle' },
  { value: '14,306 +', numValue: 14306, label: 'eLearning Modules', sublabel: 'High-impact interactive digital learning', icon: 'GraduationCap' },
];

export const SCALE_METRICS: MetricItem[] = [
  { value: '14,306 +', numValue: 14306, label: 'eLearning Modules', sublabel: 'High-impact interactive digital learning', icon: 'Layers' },
  { value: '7,496', numValue: 7496, label: 'Course Conversions', sublabel: 'Flash to responsive HTML5 & modern standards', icon: 'RefreshCw' },
  { value: '1,544', numValue: 1544, label: 'HTML5 Widgets', sublabel: 'Custom interactive simulation engines', icon: 'Code' },
  { value: '8,590', numValue: 8590, label: 'Animations & Visuals', sublabel: '2D & 3D high-precision digital assets', icon: 'Film' },
  { value: '9,923', numValue: 9923, label: 'Global Translations', sublabel: 'Multilingual localization & voiceovers', icon: 'Globe' },
  { value: '7,290 +', numValue: 7290, label: 'Completed Deliverables', sublabel: 'Enterprise projects with ISO certification', icon: 'Award' }
];

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    id: 'elearning',
    name: 'eLearning & Learning Experience Design',
    shortName: 'eLearning & LXD',
    tagline: 'Engaging, modern courseware designed around how people learn',
    badge: 'Core Expertise',
    icon: 'GraduationCap',
    accentColor: 'var(--dep-elearning)',
    description: 'Custom digital learning experiences, instructional design, microlearning, interactive simulations, and multi-language courses engineered for enterprise learning standards.',
    highlights: [
      'Custom Courseware & Curriculum Design',
      'Microlearning & Interactive Scenarios',
      'SCORM 1.2/2004 & xAPI Standards',
      'Flash to HTML5 Modernization',
      'WCAG 2.1 AA Accessibility'
    ],
    capabilities: [
      'Custom eLearning Courseware',
      'Instructional Experience Design',
      'Microlearning & Bite-Sized Modules',
      'Scenario-Based Interactive Learning',
      'Flash to Responsive HTML5 Conversion',
      'SCORM, xAPI & cmi5 Development',
      'Multilingual Translation (40+ Languages)',
      'Accessibility & Compliance (WCAG 2.1 AA)',
      'Learning Management System Integration',
      'Gamified & Branching Learning Paths',
      'AI-Assisted Content Authoring',
      '360° Interactive Media'
    ],
    ctaText: 'Explore eLearning',
    ctaLink: '#elearning-showcase'
  },
  {
    id: 'software',
    name: 'Software & Learning Technology',
    shortName: 'Software & Tech',
    tagline: 'Web, mobile, and custom platforms built to grow with your business',
    badge: 'Engineering Depth',
    icon: 'Code2',
    accentColor: 'var(--dep-software)',
    description: 'We build custom web and mobile applications, SaaS platforms, and learning technology integrations that connect smoothly with your existing business systems.',
    highlights: [
      'Custom Web & Mobile Applications',
      'Learning Technology Integrations',
      'Enterprise API & HRIS Connections',
      'Cloud Architecture on AWS',
      'Scalable SaaS Platforms'
    ],
    capabilities: [
      'Custom Web Application Development',
      'Mobile App Development (iOS & Android)',
      'Enterprise SaaS Development',
      'Learning Technology Engineering',
      'LMS Customization & Modernization',
      'SCORM & xAPI Integration Engines',
      'Custom API Development & Webhooks',
      'HRIS & Single Sign-On (SSO) Sync',
      'Cloud Migration & AWS Infrastructure',
      'Software Architecture & SLA Support'
    ],
    ctaText: 'Explore Software',
    ctaLink: '#software-showcase'
  },
  {
    id: 'multimedia',
    name: 'Multimedia & Visual Design',
    shortName: 'Multimedia & 3D',
    tagline: 'Turn complex ideas into clear, engaging visual experiences',
    badge: 'Creative Production',
    icon: 'Palette',
    accentColor: 'var(--dep-multimedia)',
    description: 'High-impact visual communication combining user experience (UI/UX) design, 2D and 3D animations, motion graphics, and corporate video to make complex concepts easy to understand.',
    highlights: [
      '2D & 3D Product & Process Animation',
      'Interactive Simulations & Widgets',
      'Enterprise UI/UX Design Systems',
      'Corporate & Explainer Videos',
      'Multilingual Voiceover & Audio'
    ],
    capabilities: [
      'UI/UX Design & User Research',
      '2D & 3D Industrial Animation',
      'Interactive Simulation Development',
      'Motion Graphics & Explainer Videos',
      'Brand Identity & Design Systems',
      'Corporate Video Production & Editing',
      'Audio Engineering & Voiceover Sync',
      'Rapid Visual Prototyping'
    ],
    ctaText: 'Explore Multimedia',
    ctaLink: '#multimedia-showcase'
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing & Growth',
    shortName: 'Digital Growth',
    tagline: 'Strategic visibility, SEO, and content that connect with target audiences',
    badge: 'Visibility & Growth',
    icon: 'TrendingUp',
    accentColor: 'var(--brand-primary)',
    description: 'Search engine optimization, targeted content marketing, and digital campaigns designed to build market awareness and support enterprise business growth.',
    highlights: [
      'Search Engine Optimization (SEO)',
      'B2B Content Strategy & Creation',
      'Targeted Digital Campaigns',
      'Conversion Optimization',
      'Performance Analytics & Reporting'
    ],
    capabilities: [
      'Technical Search Engine Optimization',
      'Content Strategy & Development',
      'Digital Campaign Management',
      'Social Media & Brand Visibility',
      'Email Marketing Automation',
      'Conversion Rate Optimization (CRO)',
      'Analytics & Performance Tracking'
    ],
    ctaText: 'Explore Digital Marketing',
    ctaLink: '#contact'
  },
  {
    id: 'qa-testing',
    name: 'Quality Assurance & Accessibility',
    shortName: 'QA & Accessibility',
    tagline: 'Deliver digital experiences with complete confidence and reliability',
    badge: 'ISO Certified',
    icon: 'ShieldCheck',
    accentColor: '#004593',
    description: 'Comprehensive testing and quality governance across software and digital learning. We verify functional accuracy, multi-device and cross-browser reliability, accessibility compliance, and ISO quality standards.',
    highlights: [
      'Functional & Quality Validation',
      'Accessibility Compliance (WCAG 2.1 AA)',
      'Cross-Browser & Multi-Device Testing',
      'Performance & Responsive Validation',
      'ISO 9001:2015 & ISO/IEC 27001:2022 Certified'
    ],
    capabilities: [
      'Functional & Quality Validation',
      'Accessibility Compliance (WCAG 2.1 AA)',
      'Cross-Browser Testing',
      'Performance & Responsive Validation',
      'Software Testing & QA',
      'eLearning Quality Assurance',
      'Automated Regression Testing',
      'Security & Data Protection Checks',
      'User Acceptance Testing (UAT) Support'
    ],
    ctaText: 'Explore QA & Testing',
    ctaLink: '#quality-showcase'
  }
];

export const INTEGRATED_SOLUTIONS = [
  {
    title: 'Enterprise Learning Modernization',
    tagline: 'Transform outdated training into modern, engaging digital learning that delivers results.',
    description: 'We bring instructional design, software development, HTML5 interactivity, and certified QA together to convert legacy courses into modern, mobile-ready microlearning programs.',
    ecosystem: ['eLearning', 'Software', 'Multimedia', 'QA & Testing'],
    benefits: ['60% Faster Onboarding Ramp Time', 'Zero LMS Migration Downtime', '100% WCAG 2.1 AA Accessibility']
  },
  {
    title: 'Custom Learning Technology & Integrations',
    tagline: 'Connect your learning platforms with the enterprise systems you use every day.',
    description: 'We integrate, customize, and extend learning systems—ensuring smooth connections with your HRIS, single sign-on tools, reporting dashboards, and internal business applications.',
    ecosystem: ['Software', 'eLearning', 'QA & Testing'],
    benefits: ['AWS Microservices Cloud Architecture', 'Universal SCORM/xAPI Tracking', 'High Availability SLA']
  },
  {
    title: 'Practical, Governed Enterprise AI',
    tagline: 'Accelerate content creation and search while protecting compliance and accuracy.',
    description: 'We deploy secure internal knowledge assistants, AI-assisted curriculum drafting, and translation workflows—all governed by Human-in-the-Loop review and ISO quality checks.',
    ecosystem: ['Software', 'eLearning', 'Multimedia', 'QA & Testing'],
    benefits: ['3x Content Production Velocity', 'Automated QA & Zero Hallucination Risk', '40+ Languages Supported']
  },
  {
    title: 'Digital Products & Custom Web Applications',
    tagline: 'Web and mobile solutions designed around your workflows and customers.',
    description: 'We build user-friendly web and mobile applications supported by thoughtful UI/UX design, rich animations, and cloud infrastructure engineered for reliability and growth.',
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
    id: 'amazon-atrops',
    title: 'Systems Training Program for New Employee Onboarding (ATROPS)',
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
    title: 'Simplifying 300 Course Conversion for a European Retail Company',
    client: 'IKEA',
    sector: 'Multinational Retail',
    location: 'Sweden & Europe',
    challenge: 'IKEA needed approximately 300 existing courses converted into engaging HTML-based eLearning experiences while preserving the original content. The project also had a demanding delivery timeline.',
    solution: 'HexaLearn rapidly scaled and trained a dedicated production team around an online course authoring platform. A project management system with Kanban-based tracking was introduced to manage development, QA, publishing, and final delivery across the large course portfolio.',
    capabilities: ['300-course conversion', 'Rapid team ramp-up', 'Collaborative authoring', 'Production tracking'],
    outcome: 'The 300-course conversion was streamlined through collaborative authoring, centralized production tracking, rapid team ramp-up, and structured QA, enabling delivery within the required timeline and budget.',
    metrics: ['300-course conversion', 'Rapid team ramp-up', 'Collaborative authoring']
  },
  {
    id: 'usc-responsive-learning',
    title: 'Transitioning to Fully Responsive Courses with dominKnow One',
    client: 'USC',
    sector: 'Higher Education & Research',
    location: 'United States',
    challenge: 'USC wanted fully responsive eLearning that would provide a better experience across desktop, tablet, and mobile devices. Articulate Storyline did not provide the desired responsive experience, while Articulate Rise lacked the required level of interactivity and customization.',
    solution: 'HexaLearn evaluated multiple authoring platforms, including Adobe Captivate, iSpring, and dominKnow One, and recommended dominKnow One based on the client\'s requirements. A Proof of Concept was used to demonstrate its responsive capabilities, interactivity, and customization potential before transitioning production.',
    capabilities: ['Responsive learning', 'Authoring technology evaluation', 'Mobile-first experience', 'Interactive learning'],
    outcome: 'The client gained fully responsive eLearning courses that adapt seamlessly across devices while supporting richer interactivity and customization, improving the mobile learning experience and learner engagement.',
    metrics: ['Responsive learning', 'Authoring evaluation', 'Mobile-first experience']
  },
  {
    id: 'navala-travel-health',
    title: 'Digital Travel Healthcare & Care Coordination Platform',
    client: 'Navala Travel Health',
    sector: 'Healthcare & Life Sciences',
    location: 'United States & Global',
    challenge: 'Travel healthcare requires coordination across patients, healthcare professionals, operations teams, locations, payments and medical documentation. The platform needed to make this complex journey structured, visible and manageable.',
    solution: 'Designed and engineered a connected healthcare platform combining role-based portals, location-aware care workflows, telehealth, emergency coordination, payments, medical records, healthcare resources and administrative operations.',
    capabilities: ['Software Engineering', 'Healthcare Technology', 'Multimedia / UX', 'QA & Testing'],
    outcome: 'Connected patient, clinical and operational workflows into a single travel-healthcare ecosystem with role-based access, location-aware care coordination and end-to-end visibility.',
    metrics: ['Role-Based Portals', 'Telehealth Engine', 'Care Coordination']
  },
  {
    id: 'automotive-dms-ui',
    title: 'Automotive Dealer Management Software (DMS) UI/UX & Web Portal',
    client: 'Automotive Technology Group',
    sector: 'Automotive & DMS',
    location: 'United Kingdom & Europe',
    challenge: 'Legacy desktop DMS software was clunky, difficult to train new technicians on, and caused multi-minute delays during customer vehicle check-ins.',
    solution: 'Modern, touch-friendly web application with streamlined service scheduling, real-time parts lookup, and automated regression test suites.',
    capabilities: ['Enterprise Application Engineering', 'UI/UX Design Systems', 'Automated QA Testing'],
    outcome: 'Dramatically faster customer intake, enthusiastic dealer adoption, and zero critical defects upon commercial launch.',
    metrics: ['60% Faster Intake', 'Zero Critical Defects', '96% Adoption']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "I am very happy with the work you all have done! Thank you from the bottom of my heart. You've all been incredibly supportive and understanding during our time of need. Rest assured, we have more modules planned, and we'll definitely return to you for those.",
    client: "Client Partner",
    role: "Learning & Development Manager",
    industry: "Global Training Solutions",
    results: [
      { metric: "10+", metricLabel: "MODULES DELIVERED", desc: "They helped us complete key modules during a challenging phase." },
      { metric: "100%", metricLabel: "ON-TIME DELIVERY", desc: "Despite constraints, timelines were never missed." },
      { metric: "5,000+", metricLabel: "LEARNERS IMPACTED", desc: "The programs delivered have positively impacted over 5,000 learners." },
      { metric: "Ongoing", metricLabel: "PARTNERSHIP", desc: "We're already planning the next phase with them." }
    ]
  },
  {
    quote: "HexaLearn is a unique company that can provide a complete solution from creative design to software technology. It has certainly made a difference for my company and I would recommend this partnership to everyone.",
    client: "Business Owner",
    role: "Founder & CEO",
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
    client: "Program Manager",
    role: "eLearning & Development",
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
    client: "Head of Strategy",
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
    quote: "As a new company, we relied heavily on HexaLearn to develop our new corporate website and to create the user interface designs that became the basis for our new auto dealer management software (DMS). Their team was creative, reliable, and cost-effective - all of the things that we needed. I definitely recommend that any company with similar requirements consider working with HexaLearn.",
    client: "Founder",
    role: "Auto Dealer Management",
    industry: "Startup Company",
    results: [
      { metric: "Website + DMS UI", metricLabel: "DELIVERED", desc: "Complete website and product UI delivered from scratch." },
      { metric: "40%", metricLabel: "FASTER TIME-TO-MARKET", desc: "We launched 40% faster than our original estimate." },
      { metric: "20–30%", metricLabel: "COST SAVINGS", desc: "Cost-effective execution saved 20–30% compared to other alternatives." },
      { metric: "Scalable", metricLabel: "FOUNDATION", desc: "The digital foundation is scalable and future-ready." }
    ]
  },
  {
    quote: "Hexalearn delivers. Period. They've got the expertise, they're transparent about costs, and they meet their deadlines. When our site and LMS needed fixes, they handled it. No fluff, no hassle. I'd recommend them without a second thought.",
    client: "Operations Head",
    role: "Education & Training",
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
