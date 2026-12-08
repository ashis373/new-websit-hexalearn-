export interface CaseStudyDetailData {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  clientType: string;
  sector: string;
  location: string;
  heroSummary: string;
  executiveSummary: {
    clientContext: string;
    coreProblem: string;
    deliveredSolution: string;
    businessImpact: string;
  };
  challenge: {
    heading: string;
    description: string;
    frictionPoints: string[];
  };
  approach: {
    heading: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  solutionBreakdown: {
    category: string;
    deliverables: string[];
    description: string;
  }[];
  outcomes: {
    metricHighlights: { label: string; value: string; desc: string }[];
    qualitativeGains: string[];
  };
  techAndStandards: {
    technologies: string[];
    standards: string[];
  };
  deliveryModel: {
    participatingPractices: string[];
    collaborationSummary: string;
  };
  relatedServices: {
    name: string;
    slug: string;
    category: string;
  }[];
  relatedIndustry: {
    name: string;
    slug: string;
  };
}

export const CASE_STUDIES_EXTENDED_DATA: CaseStudyDetailData[] = [
  {
    id: 'amazon-atrops',
    slug: 'amazon-systems-training-atrops',
    title: 'Systems Training Program for New Employee Onboarding (ATROPS)',
    eyebrow: 'ENTERPRISE SYSTEMS ONBOARDING',
    clientType: 'Global Technology & Retail Enterprise',
    sector: 'Global Technology & Retail',
    location: 'United States & Global',
    heroSummary: 'How Amazon partnered with HexaLearn to transform retail IT systems onboarding into interactive role-based Storyline simulations with tiered certification pathways.',
    executiveSummary: {
      clientContext: 'Amazon, a global technology and retail leader operating high-throughput retail operations and logistics systems.',
      coreProblem: 'Complex retail IT systems made it difficult for new employees to retain system knowledge within expected timelines, leading to inconsistent application and operational error risks.',
      deliveredSolution: 'Interactive, role-specific eLearning modules built in Articulate Storyline, incorporating realistic system simulations, synchronized AV, gamification, and tiered Bronze/Silver/Gold certifications.',
      businessImpact: 'Enabled employees to master complex system workflows in a safe simulated environment prior to live deployment, enhancing retention, role readiness, and operational accuracy.'
    },
    challenge: {
      heading: 'Overcoming Complex Retail IT Onboarding and Retention Bottlenecks',
      description: 'Complex retail IT systems made it difficult for new employees to retain system knowledge within the expected timeline. Inconsistent training approaches and limited engagement also made it difficult for employees to confidently apply their knowledge in real-world situations.',
      frictionPoints: [
        'Cognitive overload from complex multi-screen retail IT system workflows.',
        'Inconsistent regional training approaches causing varying levels of employee confidence.',
        'High operational risk associated with training new hires directly on production retail systems.'
      ]
    },
    approach: {
      heading: 'Role-Aligned Simulation & Modular Progression Architecture',
      steps: [
        { number: '01', title: 'System Workflow Mapping', description: 'Collaborated with Amazon subject matter experts to decompose end-to-end retail IT transactions into granular, role-based tasks.' },
        { number: '02', title: 'Interactive Simulation Design', description: 'Engineered high-fidelity software simulations mirroring live retail environments with guided and unguided practice modes.' },
        { number: '03', title: 'Tiered Certification Engine', description: 'Structured modular learning paths into Bronze, Silver, and Gold certification levels with gamified feedback.' },
        { number: '04', title: 'Multi-Device Validation & QA', description: 'Conducted rigorous functional and instructional testing in Articulate Storyline ensuring seamless global deployment.' }
      ]
    },
    solutionBreakdown: [
      {
        category: 'Instructional Experience Design',
        description: 'Role-based modular learning tracks designed around real-world day-in-the-life retail scenarios.',
        deliverables: ['Modular Role-Specific Courses', 'Bronze, Silver & Gold Certification Paths', 'Gamified Achievement Metrics']
      },
      {
        category: 'Interactive Simulation Engineering',
        description: 'Bespoke software simulation environments reproducing live production workflows without data risk.',
        deliverables: ['Interactive System Simulators', 'Synchronized Multimedia & Audio Tracks', 'Contextual Hint & Feedback Loops']
      },
      {
        category: 'Quality Assurance & LMS Delivery',
        description: 'Comprehensive SCORM packaging and rigorous cross-device acceptance testing.',
        deliverables: ['SCORM 2004 Conformance', 'Zero-Defect Staging Review', 'Universal LMS Compatibility']
      }
    ],
    outcomes: {
      metricHighlights: [
        { label: 'Role-Based Modules', value: 'Complete', desc: 'Covering key retail operations job functions.' },
        { label: 'Simulation Fidelity', value: '100%', desc: 'Exact parity with live enterprise IT systems.' },
        { label: 'Certification Path', value: '3 Tiers', desc: 'Structured Bronze, Silver, and Gold mastery gating.' }
      ],
      qualitativeGains: [
        'Employees could practice complex system workflows in a realistic, risk-free environment before working in live systems.',
        'Improved knowledge retention, role readiness, and employee confidence across distributed teams.',
        'Significantly reduced operational error rates during peak retail transaction cycles.'
      ]
    },
    techAndStandards: {
      technologies: ['Articulate Storyline', 'Interactive System Simulations', 'Synchronized Multimedia', 'SCORM Cloud'],
      standards: ['SCORM 1.2 / 2004', 'ISO 9001:2015 Quality Process', 'Enterprise Retail IT Standards']
    },
    deliveryModel: {
      participatingPractices: ['eLearning & LXD', 'Multimedia & Creative', 'QA & Quality Engineering'],
      collaborationSummary: 'Dedicated agile pod consisting of senior instructional designers, simulation developers, multimedia animators, and QA verification specialists.'
    },
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Simulation-Based Training', slug: '/services/elearning/simulations', category: 'eLearning' },
      { name: 'QA Functional Testing', slug: '/services/qa/functional-testing', category: 'QA' }
    ],
    relatedIndustry: {
      name: 'Retail & Technology',
      slug: '/industries/retail'
    }
  },
  {
    id: 'ikea-300-course-conversion',
    slug: 'ikea-300-course-conversion',
    title: 'Simplifying 300 Course Conversion for a European Retail Company',
    eyebrow: 'LARGE-SCALE CONTENT MODERNIZATION',
    clientType: 'Multinational Retail & Furnishing Leader',
    sector: 'Multinational Retail',
    location: 'Sweden & Europe',
    heroSummary: 'How HexaLearn rapidly scaled a dedicated production team and Kanban-based workflow to convert 300 courses into collaborative HTML-based eLearning on a tight delivery schedule.',
    executiveSummary: {
      clientContext: 'IKEA, the world’s leading multinational home furnishings retailer with extensive global corporate training requirements.',
      coreProblem: 'Approximately 300 existing courses required conversion into engaging HTML-based eLearning experiences while preserving original instructional content under an urgent timeline.',
      deliveredSolution: 'Rapid team ramp-up around a collaborative online authoring platform, coupled with Kanban production management spanning development, QA, publishing, and final delivery.',
      businessImpact: 'Streamlined portfolio-scale conversion with total transparency, real-time collaboration, and flawless delivery within strict budget and timeline constraints.'
    },
    challenge: {
      heading: 'Portfolio-Scale Course Modernization Under Demanding Timelines',
      description: 'IKEA needed approximately 300 existing courses converted into engaging HTML-based eLearning experiences while preserving the original content. The project also had a demanding delivery timeline.',
      frictionPoints: [
        'Massive volume of 300 courses requiring standardized conversion without content dilution.',
        'Demanding delivery schedule requiring rapid scaling and onboarding of specialized authoring teams.',
        'Need for multi-stakeholder collaborative review and real-time visibility across development batches.'
      ]
    },
    approach: {
      heading: 'Rapid Team Scaling & Centralized Kanban Production Pipeline',
      steps: [
        { number: '01', title: 'Team Ramp-Up & Platform Mastery', description: 'Quickly assembled, trained, and certified a dedicated production team specialized in the designated online course authoring tool.' },
        { number: '02', title: 'Kanban Governance Setup', description: 'Deployed a centralized project management dashboard providing real-time tracking across drafting, QA, client review, and delivery.' },
        { number: '03', title: 'Batch Production & Review', description: 'Executed parallelized authoring sprints with collaborative multi-user editing and instant stakeholder feedback loops.' },
        { number: '04', title: 'Industrialized QA Verification', description: 'Enforced rigorous multi-device verification and content fidelity checks prior to milestone delivery.' }
      ]
    },
    solutionBreakdown: [
      {
        category: 'High-Volume eLearning Modernization',
        description: 'Systematic conversion of 300 legacy courses into modern, interactive HTML eLearning formats.',
        deliverables: ['300 Converted HTML Courses', 'Standardized Brand UI Components', 'Preserved Pedagogical Structure']
      },
      {
        category: 'Collaborative Production Management',
        description: 'Centralized Kanban tracking system ensuring full stakeholder visibility and sprint synchronization.',
        deliverables: ['Real-Time Production Dashboard', 'Collaborative Authoring Workflows', 'Milestone Gating Architecture']
      },
      {
        category: 'Quality Engineering & Compliance',
        description: 'Multi-stage quality gates validating interactive integrity, visual layout, and SCORM conformance.',
        deliverables: ['100% QA Inspection Gates', 'Cross-Browser Parity Verification', 'Standardized Delivery Packages']
      }
    ],
    outcomes: {
      metricHighlights: [
        { label: 'Courses Converted', value: '300 Courses', desc: 'Complete enterprise catalog converted on schedule.' },
        { label: 'Delivery Model', value: 'Collaborative', desc: 'Centralized production tracking with real-time visibility.' },
        { label: 'Budget & Timeline', value: '100% Met', desc: 'Delivered within client budget and deadline expectations.' }
      ],
      qualitativeGains: [
        'Streamlined 300-course conversion through collaborative authoring and centralized production management.',
        'Rapid team ramp-up and seamless onboarding ensured zero project lag from kickoff.',
        'Structured QA gates ensured zero content distortion and full brand alignment across all courses.'
      ]
    },
    techAndStandards: {
      technologies: ['Online Authoring Platform', 'Kanban Management Dashboard', 'HTML5 Responsive Framework', 'SCORM Cloud'],
      standards: ['SCORM Conformance', 'ISO 9001:2015 Quality Factory', 'Retail Brand Design Standards']
    },
    deliveryModel: {
      participatingPractices: ['eLearning & LXD', 'Software & Tooling', 'QA & Quality Engineering'],
      collaborationSummary: 'High-capacity synchronized production pod comprising project managers, authoring specialists, instructional editors, and QA analysts.'
    },
    relatedServices: [
      { name: 'Content & Course Modernization', slug: '/services/elearning/content-conversion', category: 'eLearning' },
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'QA Test Automation', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    relatedIndustry: {
      name: 'Retail & Consumer Goods',
      slug: '/industries/retail'
    }
  },
  {
    id: 'usc-responsive-learning',
    slug: 'usc-responsive-learning-dominknow',
    title: 'Transitioning to Fully Responsive Courses with dominKnow One',
    eyebrow: 'HIGHER EDUCATION LEARNING TRANSFORMATION',
    clientType: 'Top-Tier Academic & Research University',
    sector: 'Higher Education & Research',
    location: 'United States',
    heroSummary: 'How USC evaluated authoring tools with HexaLearn and transitioned to dominKnow One for truly responsive, high-interactivity multi-device coursework.',
    executiveSummary: {
      clientContext: 'University of Southern California (USC), a world-renowned private research university with diverse digital learning initiatives.',
      coreProblem: 'USC needed fully responsive eLearning across desktop, tablet, and mobile, but Storyline lacked true responsiveness while Rise lacked sufficient interactivity and customization.',
      deliveredSolution: 'Comprehensive platform evaluation, dominKnow One recommendation, and a working Proof of Concept demonstrating responsive behavior, interactivity, and custom potential.',
      businessImpact: 'Delivered fully responsive coursework that seamlessly adapts across all screen sizes with rich interactivity, elevating learner engagement and mobile accessibility.'
    },
    challenge: {
      heading: 'Bridging the Gap Between Multi-Device Responsiveness and High Interactivity',
      description: 'USC wanted fully responsive eLearning that would provide a better experience across desktop, tablet, and mobile devices. Articulate Storyline did not provide the desired responsive experience, while Articulate Rise lacked the required level of interactivity and customization.',
      frictionPoints: [
        'Storyline player scaling down on mobile screens rather than reflowing dynamically.',
        'Rise lacking complex branching, bespoke interactions, and deep instructional customization.',
        'High student mobile consumption requiring seamless tablet and smartphone accessibility.'
      ]
    },
    approach: {
      heading: 'Multi-Platform Benchmarking & Proof of Concept Validation',
      steps: [
        { number: '01', title: 'Platform Capability Matrix', description: 'Evaluated Adobe Captivate, iSpring, dominKnow One, and other tools against USC’s pedagogical and responsive criteria.' },
        { number: '02', title: 'Platform Selection & Recommendation', description: 'Recommended dominKnow One for its superior responsive reflow engine and advanced interaction capabilities.' },
        { number: '03', title: 'Proof of Concept Prototyping', description: 'Developed a fully functional interactive POC demonstrating responsive layout, custom widgets, and accessibility.' },
        { number: '04', title: 'Full Production Transition', description: 'Transitioned course development into dominKnow One with verified LMS gradebook tracking and mobile parity.' }
      ]
    },
    solutionBreakdown: [
      {
        category: 'Authoring Technology Consulting',
        description: 'Objective comparative analysis and architectural evaluation of modern responsive authoring platforms.',
        deliverables: ['Authoring Tool Evaluation Matrix', 'Responsive Architecture Recommendations', 'Feature Capability Benchmark']
      },
      {
        category: 'POC Prototyping & Experience Design',
        description: 'Interactive Proof of Concept built in dominKnow One showcasing responsive reflow and custom interactions.',
        deliverables: ['Working Interactive dominKnow POC', 'Responsive Layout Templates', 'Accessible Widget Library']
      },
      {
        category: 'Full Production Transition & QA',
        description: 'End-to-end course production with multi-device validation across smartphones, tablets, and desktops.',
        deliverables: ['Fully Responsive Course Modules', 'Universal LMS SCORM Compatibility', 'Cross-Device Parity Verification']
      }
    ],
    outcomes: {
      metricHighlights: [
        { label: 'Responsive Parity', value: '100% Multi-Screen', desc: 'True dynamic reflow on desktop, tablet, and smartphone.' },
        { label: 'Interactivity Level', value: 'Advanced', desc: 'Rich custom interactions and branching logic preserved.' },
        { label: 'Evaluation Method', value: 'POC Verified', desc: 'Production transitioned following successful live prototype.' }
      ],
      qualitativeGains: [
        'Gained fully responsive eLearning courses that adapt seamlessly across devices without sacrificing custom interactivity.',
        'Elevated learner engagement and satisfaction for students accessing courses on mobile devices.',
        'Established a future-ready authoring framework for scalable university-wide course authoring.'
      ]
    },
    techAndStandards: {
      technologies: ['dominKnow One', 'Responsive HTML5 Reflow', 'Articulate Storyline/Rise (Benchmark)', 'SCORM Cloud'],
      standards: ['SCORM 1.2 / 2004', 'WCAG 2.1 AA Accessibility', 'Higher Education Digital Learning Standards']
    },
    deliveryModel: {
      participatingPractices: ['eLearning & LXD', 'Software & Learning Tech', 'QA & Quality Engineering'],
      collaborationSummary: 'Consultative team of learning architects, authoring tool specialists, and multi-device QA testing leads.'
    },
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Mobile Learning Solutions', slug: '/services/elearning/mobile-learning', category: 'eLearning' },
      { name: 'QA Accessibility Testing', slug: '/services/qa/accessibility-testing', category: 'QA' }
    ],
    relatedIndustry: {
      name: 'Higher Education & Research',
      slug: '/industries/higher-education'
    }
  },
  {
    id: 'global-logistics-sim',
    slug: 'global-logistics-compliance-simulation',
    title: 'Enterprise Safety & Multi-Modal Logistics Simulation Suite',
    eyebrow: 'LOGISTICS & SUPPLY CHAIN TRANSFORMATION',
    clientType: 'Global Freight & Logistics Enterprise',
    sector: 'Logistics & Supply Chain',
    location: 'India, UAE & Global Hubs',
    heroSummary: 'How a multinational freight leader modernized field training across 10,000+ operational personnel with interactive scenario branching, multilingual audio, and automated LMS telemetry.',
    executiveSummary: {
      clientContext: 'Tier-1 global logistics enterprise operating across multi-modal freight terminals, warehouse hubs, and distributed ground fleets.',
      coreProblem: 'Inconsistent safety compliance and slow onboarding caused by static PDF manuals and fragmented regional training methods.',
      deliveredSolution: 'Interactive scenario-based HTML5 courseware featuring branching safety consequence simulations, native voiceovers, and rigorous xAPI telemetry.',
      businessImpact: 'Seamless global rollout with high completion rates, zero audit defects, and measurable acceleration in technician field readiness.'
    },
    challenge: {
      heading: 'Standardizing High-Hazard Operational Training Across Dispersed Hubs',
      description: 'The client faced significant variance in how safety standards, cargo handling, and hazardous material protocols were conveyed across different regional terminals. Static training slide decks failed to impart situational judgment.',
      frictionPoints: [
        'High rate of non-compliance audit citations during regional port inspections.',
        'Lengthy classroom onboarding cycles taking technicians off active warehouse duty for days.',
        'Language and literacy barriers across a diverse, multi-lingual frontline workforce.'
      ]
    },
    approach: {
      heading: 'Disciplined 4-Stage Delivery Framework',
      steps: [
        { number: '01', title: 'Site Protocol Harvesting', description: 'HexaLearn instructional architects interviewed safety directors and port engineers to document real critical incidents.' },
        { number: '02', title: 'Branching Consequence Architecture', description: 'Designed realistic decision trees where incorrect safety choices immediately demonstrated real-world mechanical hazards.' },
        { number: '03', title: 'HTML5 & Audio Production', description: 'Built responsive, lightweight interactive courseware with studio-recorded multi-lingual voice tracks.' },
        { number: '04', title: 'LMS Staging & ISO Regression', description: 'Validated SCORM/xAPI statement integrity across low-bandwidth terminal networks.' }
      ]
    },
    solutionBreakdown: [
      {
        category: 'Learning Experience Design',
        description: 'Branching scenario modules with interactive safety checkpoints and equipment inspection drills.',
        deliverables: ['12 Modular Scenario Courses', 'Mobile-Responsive HTML5 Canvas', 'Formative Knowledge Checks']
      },
      {
        category: 'Multimedia & Audio Engineering',
        description: 'Bespoke vector technical illustrations of port cranes, hazardous goods signage, and studio-mastered audio.',
        deliverables: ['Custom Equipment Vector Library', '4 Multi-Language Voiceover Tracks', 'Micro-Interaction Animations']
      },
      {
        category: 'Quality Engineering & Telemetry',
        description: 'Bulletproof SCORM 2004 packaging with granular xAPI statements capturing hesitation times at critical safety gates.',
        deliverables: ['xAPI Activity Streams', 'Zero-Defect LMS Verification', 'WCAG 2.1 AA Screen Compatibility']
      }
    ],
    outcomes: {
      metricHighlights: [
        { label: 'Personnel Trained', value: '10,000+', desc: 'Operational workforce across 24 regional logistics hubs.' },
        { label: 'Audit Clearance', value: '100%', desc: 'First-time clearance on subsequent regulatory safety inspections.' },
        { label: 'Onboarding Velocity', value: '45% Faster', desc: 'Reduced time-to-certification for newly hired ramp personnel.' }
      ],
      qualitativeGains: [
        'Standardized safety protocols across all international maritime and ground terminals.',
        'Eliminated classroom logistical overhead through mobile-accessible micro-modules.',
        'Enabled executive visibility into competency gaps via real-time LMS xAPI dashboards.'
      ]
    },
    techAndStandards: {
      technologies: ['HTML5 / React Canvas', 'Hexa Studio Engine', 'Articulate Storyline', 'xAPI Dispatcher', 'SCORM Cloud'],
      standards: ['SCORM 2004 4th Edition', 'xAPI IEEE 9274.1.1', 'ISO 9001:2015 Quality Standards', 'OSHA Compliance']
    },
    deliveryModel: {
      participatingPractices: ['eLearning & LXD', 'Multimedia & Creative', 'QA & Quality Engineering'],
      collaborationSummary: 'Synchronized agile pod consisting of a senior instructional architect, 2 vector illustrators, audio engineers, and dedicated QA automation leads.'
    },
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Scenario-Based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: 'eLearning Media Production', slug: '/services/multimedia/elearning-media', category: 'Multimedia' },
      { name: 'QA Functional & Exploratory Testing', slug: '/services/qa/functional-testing', category: 'QA' }
    ],
    relatedIndustry: {
      name: 'Logistics & Supply Chain',
      slug: '/industries/logistics-supply-chain'
    }
  },
  {
    id: 'healthcare-interactive-suite',
    slug: 'healthcare-mobile-health-platform',
    title: 'Mobile Health Digital Platform & Clinical Learning Architecture',
    eyebrow: 'HEALTHCARE & LIFE SCIENCES',
    clientType: 'Digital Health & Clinical Solutions Provider',
    sector: 'Healthcare & Pharma',
    location: 'United States',
    heroSummary: 'Engineering a HIPAA-conscious, WCAG 2.1 AA accessible web application paired with interactive clinical protocol simulations for healthcare practitioners and patient care teams.',
    executiveSummary: {
      clientContext: 'Innovative digital health provider delivering clinical workflow software and continuing medical education.',
      coreProblem: 'Dense pharmacological and clinical manuals created cognitive fatigue and compliance risks for busy medical professionals.',
      deliveredSolution: 'Full-stack cloud web portal integrating interactive medical decision simulations, high-DPI anatomical graphics, and automated regression suites.',
      businessImpact: 'Enhanced clinical comprehension, achieved 100% WCAG 2.1 AA conformance, and established sub-second data load speeds.'
    },
    challenge: {
      heading: 'Balancing Clinical Rigor with Seamless Digital Usability',
      description: 'Medical practitioners require immediate, unambiguous protocol guidance under high pressure. Complex clinical flowcharts were difficult to parse on mobile devices, risking diagnostic workflow delays.',
      frictionPoints: [
        'Non-accessible legacy portals failing ADA Title III and WCAG 2.1 AA standards.',
        'High cognitive load navigating intricate pharmaceutical interaction guidelines.',
        'Stringent patient data privacy (HIPAA/ISO 27001) compliance requirements.'
      ]
    },
    approach: {
      heading: 'Human-Centered Clinical Software Engineering',
      steps: [
        { number: '01', title: 'Clinical Persona & Workflow Mapping', description: 'Mapped physician and nurse daily clinical routines to eliminate superfluous navigation clicks.' },
        { number: '02', title: 'Accessible UI/UX Design System', description: 'Created high-contrast, colorblind-safe clinical dashboards in Figma with WCAG token validation.' },
        { number: '03', title: 'Full-Stack Web Portal Build', description: 'Engineered secure React frontend and microservices API with zero-knowledge data caching.' },
        { number: '04', title: 'Accessibility & Security QA', description: 'Screen-reader validation with JAWS/VoiceOver and penetration testing against OWASP Top 10.' }
      ]
    },
    solutionBreakdown: [
      {
        category: 'Software Engineering',
        description: 'Scalable cloud-native React web application with responsive clinical decision dashboards.',
        deliverables: ['Custom Web Portal Frontend', 'Secure API Integration Gateway', 'Sub-second Data Caching']
      },
      {
        category: 'Multimedia & Clinical Visuals',
        description: 'High-precision 2D medical illustrations and interactive clinical dosage calculators.',
        deliverables: ['Medical Schematic Graphics', 'Interactive Dosage Calculators', 'Retina UI Components']
      },
      {
        category: 'Quality Engineering & Compliance',
        description: 'End-to-end accessibility testing, cross-browser validation, and automated regression testing.',
        deliverables: ['WCAG 2.1 AA Certified VPAT', 'Automated Playwright Test Suite', 'ISO 27001 Security Audit']
      }
    ],
    outcomes: {
      metricHighlights: [
        { label: 'Accessibility Rating', value: '100% WCAG AA', desc: 'Full conformance across all interactive clinical tools.' },
        { label: 'System Latency', value: '< 400ms', desc: 'Sub-second page transitions across mobile and desktop.' },
        { label: 'Software SLA', value: '99.9% Uptime', desc: 'Zero downtime during high-volume hospital shift changes.' }
      ],
      qualitativeGains: [
        'Streamlined clinical decision-making during fast-paced hospital shift handovers.',
        'Eliminated ADA accessibility compliance risks across state and federal healthcare mandates.',
        'Established an extensible design system for rapid future module deployment.'
      ]
    },
    techAndStandards: {
      technologies: ['React / TypeScript', 'Node.js', 'PostgreSQL', 'AWS CloudFront/S3', 'Playwright', 'axe-core'],
      standards: ['WCAG 2.1 Level AA', 'Section 508', 'ISO 27001:2022 Security', 'ISO 9001:2015 Quality']
    },
    deliveryModel: {
      participatingPractices: ['Software Engineering', 'Multimedia & Creative', 'QA & Quality Engineering'],
      collaborationSummary: 'Dedicated engineering squad with full-stack developers, medical UI/UX designers, and certified accessibility test engineers.'
    },
    relatedServices: [
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'UI/UX Design & Prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia' },
      { name: 'QA Accessibility & Compliance Testing', slug: '/services/qa/accessibility-testing', category: 'QA' }
    ],
    relatedIndustry: {
      name: 'Healthcare & Pharma',
      slug: '/industries/healthcare-pharma'
    }
  },
  {
    id: 'automotive-dms-ui',
    slug: 'automotive-dealer-management-software',
    title: 'Automotive Dealer Management Software (DMS) UI/UX & Web Portal',
    eyebrow: 'AUTOMOTIVE & INDUSTRIAL ENGINEERING',
    clientType: 'Automotive Technology Group',
    sector: 'Automotive & DMS',
    location: 'United Kingdom & Europe',
    heroSummary: 'Designing and engineering an intuitive, high-velocity Dealer Management Software (DMS) web portal that unified parts inventory, service scheduling, and technician workflows.',
    executiveSummary: {
      clientContext: 'Leading automotive software provider supplying dealership networks across Europe.',
      coreProblem: 'Legacy desktop DMS software was clunky, difficult to train new technicians on, and caused multi-minute delays during customer vehicle check-ins.',
      deliveredSolution: 'Modern, touch-friendly web application with streamlined service scheduling, real-time parts lookup, and automated regression test suites.',
      businessImpact: 'Dramatically faster customer intake, enthusiastic dealer adoption, and zero critical defects upon commercial launch.'
    },
    challenge: {
      heading: 'Modernizing Complex Legacy Automotive Workflows',
      description: 'Dealership service advisors and mechanics juggle vehicle diagnostics, parts inventory catalogs, warranty documentation, and customer invoicing simultaneously. Existing DMS tools required dozens of disjointed modal windows.',
      frictionPoints: [
        'Service advisors taking 8–10 minutes per vehicle intake, causing customer queues.',
        'High training costs when onboarding new service bay technicians.',
        'Frequent software crashes during peak morning service intake rushes.'
      ]
    },
    approach: {
      heading: 'End-to-End Automotive Product Engineering',
      steps: [
        { number: '01', title: 'Bay & Counter Ethnographic Research', description: 'Shadowed service advisors and master mechanics in live dealership bays to identify pain points.' },
        { number: '02', title: 'Design System & Micro-Interactions', description: 'Architected high-density, touch-friendly UI components in Figma optimized for tablet usage.' },
        { number: '03', title: 'React Web Platform Engineering', description: 'Built responsive single-page application with optimistic UI updates and robust offline state management.' },
        { number: '04', title: 'Load Simulation & Beta Trials', description: 'Simulated 500 concurrent dealer intake transactions with zero latency degradation.' }
      ]
    },
    solutionBreakdown: [
      {
        category: 'Software Engineering',
        description: 'High-performance React single-page application with real-time websocket updates.',
        deliverables: ['Custom React DMS Portal', 'Inventory Integration Bridge', 'Role-Based Access Control']
      },
      {
        category: 'Multimedia & UI/UX',
        description: 'Complete enterprise UI/UX design system including vehicle schematics and bay assignment visualizers.',
        deliverables: ['Dealership Design System Tokens', 'Interactive Bay Wireframes', 'Iconographic Component Library']
      },
      {
        category: 'Quality Engineering',
        description: 'Comprehensive functional, exploratory, and performance test suites covering edge cases.',
        deliverables: ['Automated End-to-End Test Suite', 'Performance Load Benchmarks', 'Zero-Defect Release Audit']
      }
    ],
    outcomes: {
      metricHighlights: [
        { label: 'Intake Duration', value: '60% Faster', desc: 'Customer vehicle check-in dropped from 8 minutes to under 3 minutes.' },
        { label: 'Critical Defects', value: 'Zero', desc: 'Zero severe defects reported across first 120 dealership rollouts.' },
        { label: 'Dealer Adoption', value: '96% Rate', desc: 'Voluntary dealer network transition within 60 days of release.' }
      ],
      qualitativeGains: [
        'Streamlined technician bay assignments with live visual status boards.',
        'Eliminated paper work orders through tablet-based digital vehicle inspections.',
        'Significantly enhanced dealer customer satisfaction and service review scores.'
      ]
    },
    techAndStandards: {
      technologies: ['React / TypeScript', 'Node.js', 'REST / GraphQL APIs', 'Redis', 'Docker', 'Cypress'],
      standards: ['ISO 9001:2015 Quality Process', 'OWASP Top 10 Security', 'Responsive Web Standards']
    },
    deliveryModel: {
      participatingPractices: ['Software Engineering', 'Multimedia & Creative', 'QA & Quality Engineering'],
      collaborationSummary: 'Integrated cross-functional pod uniting senior frontend engineers, product UX architects, and QA engineers working in synchronized 2-week sprints.'
    },
    relatedServices: [
      { name: 'Enterprise Application Development', slug: '/services/software/enterprise-applications', category: 'Software' },
      { name: 'UI/UX Design & Prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia' },
      { name: 'QA Test Automation', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    relatedIndustry: {
      name: 'Automotive & DMS',
      slug: '/industries/automotive-dms'
    }
  },
  {
    id: 'edtech-publishing-modernization',
    slug: 'edtech-publishing-legacy-modernization',
    title: 'Legacy Flash-to-HTML5 Modernization & Interactive Authoring System',
    eyebrow: 'PUBLISHING & EDTECH PLATFORMS',
    clientType: 'Major Educational Publishing Group',
    sector: 'Education & EdTech',
    location: 'United States',
    heroSummary: 'Converting an expansive catalog of 7,400+ legacy Flash educational courses into responsive HTML5 while integrating with Moodle LMS and building custom interactive authoring widgets.',
    executiveSummary: {
      clientContext: 'Tier-1 educational publisher delivering K-12 and higher-ed curriculum across North America.',
      coreProblem: 'Deprecation of Adobe Flash threatened to render thousands of interactive science and math modules completely unplayable.',
      deliveredSolution: 'Industrialized conversion pipeline powered by Hexa Studio automation, bespoke HTML5 interactive widgets, and Moodle integration.',
      businessImpact: 'Successfully converted over 7,400 courses ahead of schedule with 100% desktop/mobile tablet fidelity and zero loss of instructional logic.'
    },
    challenge: {
      heading: 'Overcoming Massive Technical Obsolescence Across 7,400+ Interactive Modules',
      description: 'With the global deprecation of Flash, the publisher risked losing its primary commercial curriculum catalog. Re-authoring thousands of complex math and science simulations from scratch was cost-prohibitive.',
      frictionPoints: [
        'Immediate risk of total courseware failure across 1,200+ partner school districts.',
        'Complex scientific animations, drag-and-drop equations, and branching quizzes requiring exact replication.',
        'Strict school calendar deadlines requiring rapid, industrialized conversion velocity.'
      ]
    },
    approach: {
      heading: 'Industrialized Conversion Factory & QA Pipeline',
      steps: [
        { number: '01', title: 'Asset Extraction & Inventory Audit', description: 'Automated extraction of audio, vector assets, and scripts from compiled Flash SWF packages.' },
        { number: '02', title: 'Reusable HTML5 Widget Architecture', description: 'Engineered a library of 40+ modular TypeScript widgets replicating complex scientific simulations.' },
        { number: '03', title: 'Factory Batch Conversion', description: 'Parallelized delivery pods processing and QA-testing batches of 150+ modules per week.' },
        { number: '04', title: 'Moodle LMS & SCORM Validation', description: 'Automated regression verification ensuring gradebook scoring synchronization across all LMS instances.' }
      ]
    },
    solutionBreakdown: [
      {
        category: 'eLearning Modernization',
        description: 'Modernized instructional design layouts, responsive viewports, and mobile touch interactions.',
        deliverables: ['7,400+ Converted HTML5 Modules', 'Responsive Viewport Sizing', 'Touch-Optimized Interactions']
      },
      {
        category: 'Software Engineering',
        description: 'Custom TypeScript interactive widget library, Moodle LMS plugin bridges, and packaging scripts.',
        deliverables: ['40+ Interactive Science Widgets', 'Moodle Integration Bridge', 'Automated SCORM Packager']
      },
      {
        category: 'Quality Assurance Factory',
        description: 'Multi-device browser validation on Chromebooks, iPads, and Windows laptops.',
        deliverables: ['Automated Visual Snapshot QA', '100% Cross-Device Parity Audit', 'SCORM 1.2 / 2004 Conformance']
      }
    ],
    outcomes: {
      metricHighlights: [
        { label: 'Modules Modernized', value: '7,400+', desc: 'Complete legacy catalog converted to modern HTML5.' },
        { label: 'Cross-Device Parity', value: '100%', desc: 'Flawless performance on Chromebooks, iPads, and PCs.' },
        { label: 'Schedule Adherence', value: '100% On-Time', desc: 'Delivered in time for the nationwide school year start.' }
      ],
      qualitativeGains: [
        'Rescued valuable commercial curriculum IP without expensive ground-up re-authoring.',
        'Extended courseware accessibility to mobile and tablet-using students globally.',
        'Established reusable HTML5 component libraries for future curriculum expansions.'
      ]
    },
    techAndStandards: {
      technologies: ['HTML5 / Canvas', 'TypeScript', 'Hexa Studio Conversion Pipeline', 'Moodle LMS', 'SCORM Cloud'],
      standards: ['SCORM 1.2 / 2004', 'WCAG 2.1 Level AA', 'ISO 9001:2015 Quality Factory']
    },
    deliveryModel: {
      participatingPractices: ['eLearning & LXD', 'Software Engineering', 'QA & Quality Engineering'],
      collaborationSummary: 'High-throughput delivery factory coordinating 30+ instructional designers, frontend developers, and QA testing specialists under centralized project governance.'
    },
    relatedServices: [
      { name: 'Content & Flash Modernization', slug: '/services/elearning/content-conversion', category: 'eLearning' },
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'QA Test Automation', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    relatedIndustry: {
      name: 'Education & EdTech',
      slug: '/industries/education-edtech'
    }
  },
  {
    id: 'navala-travel-health',
    slug: 'navala-travel-health',
    title: 'Digital Travel Healthcare & Care Coordination Platform',
    eyebrow: 'HEALTHCARE & LIFE SCIENCES',
    clientType: 'Global Travel Health & Digital Clinical Provider',
    sector: 'Healthcare & Life Sciences',
    location: 'United States & Global',
    heroSummary: 'How HexaLearn designed and engineered a connected digital healthcare platform combining role-based portals, location-aware care workflows, telehealth, emergency coordination, payments, and medical records into a unified ecosystem.',
    executiveSummary: {
      clientContext: 'Navala Travel Health, an innovative healthcare provider delivering continuous, location-aware medical coordination and clinical services to travelers and enterprise workforces worldwide.',
      coreProblem: 'Travel healthcare requires intricate coordination across patients, healthcare professionals, operational dispatchers, regional clinics, payment gateways, and medical records. Disconnected tools created high friction and communication breakdowns across international jurisdictions.',
      deliveredSolution: 'Architected an integrated, full-stack care coordination ecosystem spanning patient mobile apps (React Native/Expo), practitioner web portals (React/Next.js), PHP REST microservices, Agora telehealth video, and Stripe plan management.',
      businessImpact: 'Connected patient, clinical and operational workflows into a single travel-healthcare ecosystem with role-based access, location-aware care coordination, and end-to-end operational visibility.'
    },
    challenge: {
      heading: 'Navigating Cross-Border Care Delivery & Multi-Role Operational Complexity',
      description: 'Travel healthcare requires coordination across patients, healthcare professionals, operations teams, locations, payments, and medical documentation. The platform needed to make this complex journey structured, visible, and manageable across distinct geographic zones.',
      frictionPoints: [
        'Location complexity: Managing varying cross-border clinical jurisdictions, time zones, and location validation.',
        'Multiple care models: Seamlessly balancing on-demand telehealth consultations with on-ground clinic referrals and emergency triage.',
        'Role-based operations: Distinct workflows for Patients, Doctors, Concierge/Sub-Admins, System Admins, and Operations teams.',
        'Patient continuity: Ensuring medical notes, prescriptions, and follow-ups travel securely with the patient anywhere in the world.',
        'Resource coordination: Managing doctors, regional partners, emergency services, and health advisories across countries.'
      ]
    },
    approach: {
      heading: 'End-to-End Clinical Journey & Modular Architecture',
      steps: [
        { number: '01', title: 'Patient & Clinical Journey Architecture', description: 'Decomposed the end-to-end travel health lifecycle from registration, plan selection/activation, location validation, service request, to doctor assignment and follow-up.' },
        { number: '02', title: 'Role-Based Access & Country Controls', description: 'Engineered specialized portal interfaces and permission tiers for Patients, Doctors, Concierge Dispatchers, and Super-Admins with country-level service availability filtering.' },
        { number: '03', title: 'Telehealth & Emergency Triage Engine', description: 'Integrated Agora-powered low-latency video consultations and geocoded emergency on-ground dispatch protocols.' },
        { number: '04', title: 'Full-Stack Engineering & Compliance QA', description: 'Developed React/Next.js web dashboards, React Native/Expo mobile apps, PHP REST APIs, MySQL data stores, and Stripe financial billing with automated regression and security audits.' }
      ]
    },
    solutionBreakdown: [
      {
        category: 'Software Engineering & Multi-Platform Architecture',
        description: 'Engineered unified web and mobile applications supporting complete cross-platform patient and clinician journeys.',
        deliverables: ['React Native / Expo Mobile Apps', 'React / Next.js Clinical Portals', 'PHP REST Microservices & APIs', 'AWS Cloud Infrastructure']
      },
      {
        category: 'Telehealth & Real-Time Care Coordination',
        description: 'High-reliability video consultation infrastructure, location validation, and integrated messaging.',
        deliverables: ['Agora Low-Latency Telehealth Video', 'Location-Aware Service Matcher', 'Email OTP Verification', 'Emergency SOS Dispatch Modules']
      },
      {
        category: 'Medical Records, Plans & Financial Engine',
        description: 'Secure digital health records, prescription management, multi-tier travel health plans, and Stripe payment processing.',
        deliverables: ['Digital Medical Notes & Prescriptions', 'Stripe Multi-Currency Plan Subscriptions', 'Country Health Advisories & Vaccine Guides', 'Sub-Admin Operations Control Center']
      },
      {
        category: 'Quality Assurance & Regulatory Security',
        description: 'Rigorous end-to-end functional testing, data isolation validation, and cross-device mobile verification.',
        deliverables: ['Role-Based Permission Matrix Audit', 'Zero-Defect Security Review', 'Cross-Device Parity Testing']
      }
    ],
    outcomes: {
      metricHighlights: [
        { label: 'Care Ecosystem', value: 'Unified', desc: 'Integrated patient, clinical, and operational workflows.' },
        { label: 'Telehealth Engine', value: 'Global', desc: 'Low-latency encrypted video consultation across borders.' },
        { label: 'Role Governance', value: '5 Portals', desc: 'Dedicated views for Patient, Doctor, Concierge, Admin, Ops.' }
      ],
      qualitativeGains: [
        'Connected patient, clinical and operational workflows into a single travel-healthcare ecosystem with role-based access, location-aware care coordination and end-to-end visibility.',
        'Streamlined patient journey from registration, location validation, and plan activation to telehealth consultation and prescription fulfillment.',
        'Equipped administrative and concierge teams with live dispatch dashboards for seamless on-ground emergency response coordination.',
        'Established structured health resource hubs providing travelers with localized vaccination requirements and medical advisories.'
      ]
    },
    techAndStandards: {
      technologies: ['React / Next.js', 'React Native + Expo', 'PHP REST APIs', 'MySQL', 'AWS Cloud Infrastructure', 'Agora Telehealth Engine', 'Stripe Payments', 'Email OTP'],
      standards: ['Role-Based Access Control (RBAC)', 'ISO 27001 Data Privacy', 'ISO 9001:2015 Quality Gates', 'WCAG 2.1 AA Compliance']
    },
    deliveryModel: {
      participatingPractices: ['Software Engineering', 'Healthcare Technology', 'Multimedia / UX', 'QA & Testing'],
      collaborationSummary: 'Multidisciplinary healthcare delivery squad uniting full-stack cloud developers, mobile engineers, healthcare UI/UX designers, and ISO test engineers.'
    },
    relatedServices: [
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'Web Application Development', slug: '/services/software/web-applications', category: 'Software' },
      { name: 'UI/UX Design & Prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia' },
      { name: 'QA & Quality Engineering', slug: '/services/qa-quality-engineering', category: 'QA' }
    ],
    relatedIndustry: {
      name: 'Healthcare & Life Sciences',
      slug: '/industries/healthcare-life-sciences'
    }
  }
];
