import { ServicePageData } from '../components/templates/ServicePageTemplate';

/**
 * Enterprise Service Registry — Priority Service Pages Data
 * 28 Canonical Priority Services across all 5 Practices:
 * - eLearning (8)
 * - Software Engineering (8)
 * - Multimedia & Creative (4)
 * - Digital Marketing & Growth (3)
 * - QA & Quality Engineering (5)
 */

export const PRIORITY_SERVICES_DATA: Record<string, ServicePageData> = {
  // =========================================================================
  // 1. ELEARNING (8 Priority Services)
  // =========================================================================
  'custom-elearning': {
    title: 'Custom eLearning Development',
    category: 'eLearning & LXD',
    tagline: 'Bespoke instructional architecture engineered for measurable enterprise performance.',
    heroDescription: 'HexaLearn transforms complex workforce competencies into engaging, interactive custom digital learning programs engineered for SCORM, xAPI, and global enterprise scale.',
    businessProblem: {
      heading: 'Overcoming Fragmented & Low-Retention Corporate Training',
      description: 'Generic, off-the-shelf courseware fails to address proprietary workflows, resulting in low completion rates, high cognitive fatigue, and compliance audit vulnerabilities across distributed enterprise teams.',
      painPoints: [
        'Off-the-shelf courses lack alignment with internal standard operating procedures (SOPs).',
        'Legacy desktop-only formats create severe friction for mobile and frontline workforces.',
        'Zero tracking visibility into learner behavioral application on the job.',
        'High vendor coordination overhead across instructional design, media, and QA.'
      ]
    },
    whatWeProvide: {
      heading: 'Integrated Custom Learning Capabilities',
      description: 'From pedagogical needs analysis to interactive HTML5 builds and LMS deployment.',
      offerings: [
        {
          title: 'Pedagogical Instructional Architecture',
          desc: 'Research-backed adult learning methodologies (Bloom’s Revised, ADDIE, SAM) crafted around your specific enterprise competencies.',
          deliverables: ['Curriculum Blueprints', 'Storyboards & Interaction Scripts', 'Formative & Summative Rubrics']
        },
        {
          title: 'Interactive HTML5 & Multimedia Build',
          desc: 'High-fidelity simulations, custom branch points, vector illustrations, and micro-animations that elevate engagement.',
          deliverables: ['Responsive HTML5 Framework', 'Custom Interactive Widgets', 'Professional Voiceover & Audio']
        },
        {
          title: 'LMS Conformance & Telemetry Engine',
          desc: 'Full standards compliance ensuring seamless tracking across SCORM 1.2/2004, xAPI (Tin Can), and cmi5 architectures.',
          deliverables: ['Zero-Downtime LMS Packages', 'xAPI Behavioral Statement Setup', 'LMS Manifest Validation']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Discovery & Competency Mapping', description: 'Deep-dive analysis with client SMEs to establish performance objectives and learner personas.' },
      { step: '02', title: 'Instructional Storyboarding', description: 'Architecting modular, scenario-driven storyboards and interactive wireframes.' },
      { step: '03', title: 'Agile Multimedia & Code Build', description: 'Co-development by instructional designers, graphic artists, and software developers.' },
      { step: '04', title: 'ISO QA & LMS Validation', description: 'Automated functional regression, WCAG 2.1 AA accessibility checks, and live LMS staging.' }
    ],
    standardsAndTech: {
      standards: ['SCORM 1.2 / 2004', 'xAPI (Tin Can)', 'cmi5', 'WCAG 2.1 AA', 'ISO 9001:2015', 'ISO 27001:2022'],
      platforms: ['Hexa Studio', 'Articulate Storyline 360', 'Adobe Captivate', 'HTML5/React Custom Engine']
    },
    useCases: [
      { sector: 'BFSI & Banking', scenario: 'Global Anti-Money Laundering (AML) Compliance', impact: '100% first-time audit clearance across 45,000+ employees.' },
      { sector: 'Healthcare', scenario: 'Clinical Equipment Operation Procedures', impact: '40% reduction in equipment setup error rates.' },
      { sector: 'Automotive', scenario: 'Dealership EV Technical Certification', impact: '60% faster certification ramp time for service engineers.' }
    ],
    relatedServices: [
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning' },
      { name: 'Scenario-Based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: 'SCORM & xAPI Telemetry', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'Accessibility & WCAG Compliance', slug: '/services/elearning/accessibility', category: 'eLearning' }
    ],
    faqs: [
      { question: 'How does HexaLearn collaborate with our internal Subject Matter Experts (SMEs)?', answer: 'We use structured interview templates and agile review milestones, minimizing SME time investment to just 2-3 hours per module while ensuring 100% technical fidelity.' },
      { question: 'Do you provide full source files and intellectual property ownership?', answer: 'Yes. HexaLearn operates under a 100% client IP ownership model. All source assets, code, storyboards, and graphics are delivered upon completion.' },
      { question: 'How do you ensure accessibility compliance for global audiences?', answer: 'Every custom course is built and audited against WCAG 2.1 AA guidelines, including screen-reader testing, keyboard navigation, and high-contrast color verification.' }
    ]
  },

  'learning-experience-design': {
    title: 'Learning Experience Design (LXD)',
    category: 'eLearning & LXD',
    tagline: 'Human-centered learning journeys combining cognitive psychology with intuitive UI/UX.',
    heroDescription: 'HexaLearn merges instructional pedagogy with modern product design principles to create learner journeys that motivate, guide, and drive measurable behavioral change.',
    businessProblem: {
      heading: 'Bridging the Gap Between Information Delivery and Behavioral Change',
      description: 'Traditional instructional design often treats learning as content presentation rather than a behavioral journey, leading to high drop-off rates and minimal real-world skill transfer.',
      painPoints: [
        'Cognitive overload caused by dense, unstructured text repositories.',
        'Friction-heavy navigation that frustrates digital-native employees.',
        'Lack of intrinsic motivation and personalized learning pathways.'
      ]
    },
    whatWeProvide: {
      heading: 'Human-Centered LXD Methodology',
      description: 'Architecting experiences that respect learner time, attention, and cognitive capacity.',
      offerings: [
        {
          title: 'Learner Persona & Journey Mapping',
          desc: 'Empathy-driven research into learner daily workflows, digital habits, and baseline knowledge.',
          deliverables: ['Learner Journey Archetypes', 'Cognitive Load Roadmaps', 'Motivation Triggers Matrix']
        },
        {
          title: 'Interactive UI/UX & Micro-Interactions',
          desc: 'Clean, intuitive visual architectures with purposeful micro-animations that guide attention.',
          deliverables: ['Design System Figma Tokens', 'Interactive Prototypes', 'Responsive Layout Wireframes']
        },
        {
          title: 'Adaptive & Branching Architectures',
          desc: 'Diagnostic pre-assessments and adaptive logic that route learners to relevant competency gaps.',
          deliverables: ['Branching Decision Trees', 'Adaptive Assessment Logic', 'Remediation Feedback Engines']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Empathy Research & Analytics', description: 'Surveying learner cohorts and analyzing LMS drop-off patterns.' },
      { step: '02', title: 'UX Wireframing & Journey Design', description: 'Drafting intuitive interface flows and interaction models in Figma.' },
      { step: '03', title: 'Interactive Prototype Testing', description: 'Testing click-through prototypes with sample user groups.' },
      { step: '04', title: 'Full Production & Feedback Loops', description: 'Iterative build with continuous usability metrics collection.' }
    ],
    standardsAndTech: {
      standards: ['Human-Centered Design (HCD)', 'Cognitive Load Theory', 'WCAG 2.1 AA', 'ISO 9001:2015'],
      platforms: ['Figma', 'Hexa Studio', 'HTML5/React', 'Storyline 360']
    },
    useCases: [
      { sector: 'Technology & SaaS', scenario: 'Customer Success Onboarding Academy', impact: '3.2x increase in 30-day product feature adoption.' },
      { sector: 'Professional Services', scenario: 'New Consultant Leadership Acceleration', impact: '88% voluntary course completion rate.' }
    ],
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Microlearning & Bite-Sized Content', slug: '/services/elearning/microlearning', category: 'eLearning' },
      { name: 'UI/UX Design & Prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia' }
    ],
    faqs: [
      { question: 'What is the key difference between ID and LXD?', answer: 'Instructional Design (ID) focuses primarily on curriculum structure and pedagogical objectives, whereas Learning Experience Design (LXD) integrates UX design, behavioral psychology, and interface aesthetics to optimize how the learner feels and interacts with the content.' }
    ]
  },

  'scenario-based': {
    title: 'Scenario-Based eLearning',
    category: 'eLearning & LXD',
    tagline: 'Risk-free branching decision environments that cultivate critical thinking and crisis readiness.',
    heroDescription: 'HexaLearn builds branching, real-world scenario simulations where employees make critical decisions, observe realistic consequences, and master high-stakes procedures without business risk.',
    businessProblem: {
      heading: 'Training for Complex, Ambiguous, High-Consequence Situations',
      description: 'Multiple-choice quizzes fail to test situational judgment. When employees face complex customer conflict, safety hazards, or regulatory compliance decisions, they need practice in realistic context.',
      painPoints: [
        'Theoretical knowledge fails to translate into confident workplace execution.',
        'High cost and safety risks of on-the-job trial and error.',
        'Inability to measure nuanced decision-making logic in traditional LMS assessments.'
      ]
    },
    whatWeProvide: {
      heading: 'Immersive Branching Simulations',
      description: 'Real-world fidelity with dynamic consequence modeling.',
      offerings: [
        {
          title: 'Complex Narrative Branching Design',
          desc: 'Non-linear decision trees where choices dynamically alter subsequent storyline challenges.',
          deliverables: ['Branching Logic Flowcharts', 'Realistic Dialogue Scripts', 'Consequence Matrix']
        },
        {
          title: 'Rich Character & Environment Media',
          desc: 'High-fidelity 2D/3D characters, authentic workplace background art, and emotive voiceovers.',
          deliverables: ['Custom Character Rigs', '3D Scene Renders', 'Dynamic Expression States']
        },
        {
          title: 'Detailed Decision Analytics & xAPI',
          desc: 'Granular tracking of intermediate choices, time-to-decide, and hesitation patterns.',
          deliverables: ['xAPI Choice Statement Streams', 'Remediation Dashboards', 'Competency Heatmaps']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Critical Incident Harvesting', description: 'Gathering actual past workplace errors and edge cases from senior practitioners.' },
      { step: '02', title: 'Branching Flow Architecture', description: 'Mapping multi-path outcome loops with meaningful feedback at every node.' },
      { step: '03', title: 'Media Production & Interaction Build', description: 'Crafting expressive characters, rich audio, and reactive UI elements.' },
      { step: '04', title: 'Validation & Stress Testing', description: 'Ensuring zero dead-end branches and verified telemetry logging.' }
    ],
    standardsAndTech: {
      standards: ['Branching Decision Modeling', 'xAPI Complex Objects', 'SCORM 2004 4th Ed', 'WCAG 2.1 AA'],
      platforms: ['Hexa Studio Branch Engine', 'Articulate Storyline', 'Custom React Simulation Canvas']
    },
    useCases: [
      { sector: 'Energy & Utilities', scenario: 'Substation Electrical Switching Crisis', impact: 'Zero real-world safety violations recorded in post-training audit.' },
      { sector: 'BFSI', scenario: 'High-Net-Worth Client Fraud Escalation', impact: '52% faster identification of social engineering attempts.' }
    ],
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Gamified Learning & Serious Games', slug: '/services/elearning/gamified-learning', category: 'eLearning' },
      { name: '3D Product & Industrial Animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' }
    ],
    faqs: [
      { question: 'How complex can the branching logic get?', answer: 'We build everything from 3-stage mini-scenarios to intricate 15-branch simulations with cumulative score tracking, time pressure, and multiple valid resolution paths.' }
    ]
  },

  'microlearning': {
    title: 'Microlearning & Bite-Sized Content',
    category: 'eLearning & LXD',
    tagline: 'High-impact 2–5 minute learning modules engineered for the flow of daily work.',
    heroDescription: 'HexaLearn decomposes lengthy training curricula into focused, mobile-first micro-assets, interactive checklists, and quick-reference job aids that drive on-demand workplace competence.',
    businessProblem: {
      heading: 'Combating Forgetfulness Curve & Deskless Workforce Constraints',
      description: 'Employees forget up to 70% of 60-minute training within 24 hours. Frontline, sales, and field workers require instantaneous, searchable knowledge assets accessible on mobile devices.',
      painPoints: [
        'Lengthy courses disrupt daily operational productivity.',
        'Desktop-centric modules are impossible to access in field environments.',
        'High cost of updating large course catalogs when minor operational policies change.'
      ]
    },
    whatWeProvide: {
      heading: 'Bite-Sized Performance Support Ecosystem',
      description: 'Single-concept mastery delivered right at the point of need.',
      offerings: [
        {
          title: 'Single-Objective Micro-Modules',
          desc: '2-to-5 minute interactive modules focused exclusively on one critical behavioral skill.',
          deliverables: ['Mobile-Optimized HTML5 Cards', 'Interactive Knowledge Checks', 'Audio Summaries']
        },
        {
          title: 'Digital Job Aids & Interactive Quick-Guides',
          desc: 'Searchable decision checklists, infographics, and procedural quick-reference widgets.',
          deliverables: ['Responsive Decision Cards', 'Interactive Step Guides', 'Downloadable Micro-PDFs']
        },
        {
          title: 'Spaced Repetition & Daily Nudges',
          desc: 'Automated notification workflows that reinforce key concepts over a 30-day retention curve.',
          deliverables: ['Micro-Quiz Challenge Flows', 'LMS Spaced Nudge Config', 'Retention Analytics']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Curriculum Deconstruction', description: 'Extracting essential need-to-know skills from existing 60-minute catalogs.' },
      { step: '02', title: 'Micro-Card Wireframing', description: 'Designing vertical, mobile-first swipeable cards and interaction states.' },
      { step: '03', title: 'Rapid Media & Build', description: 'Production of concise video snippets, vector infographics, and quick checks.' },
      { step: '04', title: 'LMS & Mobile Delivery Staging', description: 'Deploying SCORM/xAPI micro-packages optimized for instant mobile caching.' }
    ],
    standardsAndTech: {
      standards: ['Microlearning Pedagogy', 'Mobile First Responsive', 'xAPI Short Statements', 'PWA Conformance'],
      platforms: ['Hexa Studio Mobile', 'Rise 360', 'Custom React Micro-PWA']
    },
    useCases: [
      { sector: 'Logistics & Supply Chain', scenario: 'Warehouse Forklift Daily Safety Protocol', impact: '94% daily completion rate across 12,000 deskless workers.' },
      { sector: 'Retail & Hospitality', scenario: 'Seasonal Product Line Up-Selling Nudges', impact: '22% increase in cross-sell conversion.' }
    ],
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Animated Explainer Videos', slug: '/services/multimedia/explainer-videos', category: 'Multimedia' },
      { name: 'Mobile App Development', slug: '/services/software/mobile-apps', category: 'Software' }
    ],
    faqs: [
      { question: 'Can microlearning completely replace formal training?', answer: 'Microlearning works best as part of a blended architecture—providing pre-learning primers, reinforcement nudges, and on-demand job aids alongside core foundational training.' }
    ]
  },

  'scorm-xapi': {
    title: 'SCORM & xAPI Telemetry Engineering',
    category: 'eLearning & LXD',
    tagline: 'Precision learning standards implementation and deep behavioral analytics integration.',
    heroDescription: 'HexaLearn engineers seamless tracking infrastructure across SCORM 1.2, SCORM 2004, xAPI (Tin Can), and cmi5—giving enterprise L&D teams unshakeable data fidelity across any LMS or LRS.',
    businessProblem: {
      heading: 'Eliminating Inaccurate LMS Tracking, Lost Scores & Data Blindspots',
      description: 'Faulty SCORM packaging causes lost completion statuses, corrupted bookmarking, and zero visibility into how learners actually navigate content outside formal LMS boundaries.',
      painPoints: [
        'Course status stuck on “Incomplete” causing regulatory compliance audit failures.',
        'Zero behavioral telemetry on video drop-offs, hesitation points, or simulation choices.',
        'Multi-LMS incompatibility when distributing content to external partners or clients.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise Standards Architecture',
      description: 'End-to-end data pipeline from course interaction to LRS/BI dashboards.',
      offerings: [
        {
          title: 'SCORM 1.2 / 2004 (4th Ed) Conformance',
          desc: 'Rock-solid manifest packaging with bulletproof cmi.core status, suspend_data, and score tracking.',
          deliverables: ['Certified SCORM Packages', 'LMS Multi-Tenant Manifests', 'Automated Packaging Scripts']
        },
        {
          title: 'xAPI (Tin Can) Statement Architecture',
          desc: 'Custom actor-verb-object tracking capturing granular actions (e.g., “Learner paused video at 02:14”).',
          deliverables: ['xAPI Activity Profiles', 'LRS Statement Dispatchers', 'Custom Telemetry Wrappers']
        },
        {
          title: 'cmi5 & Cross-Domain LTI Integration',
          desc: 'Modern cmi5 runtime support for offline, mobile, and secure cross-domain LMS launch.',
          deliverables: ['cmi5 Course Packages', 'LTI 1.3 Advantage Integration', 'Cross-Domain Proxy Bridges']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'LMS Environment Audit', description: 'Auditing client LMS/LRS versions, cross-domain restrictions, and SSO tokens.' },
      { step: '02', title: 'Data Model & Verb Specification', description: 'Defining the precise xAPI verb taxonomy and reporting requirements.' },
      { step: '03', title: 'Wrapper Integration & Debugging', description: 'Injecting lightweight telemetry scripts and verifying live API communication.' },
      { step: '04', title: 'Conformance & Stress Testing', description: 'Validating against SCORM Cloud, Rustici Engine, and client production LMS.' }
    ],
    standardsAndTech: {
      standards: ['SCORM 1.2 / 2004 4th Ed', 'xAPI IEEE 9274.1.1', 'cmi5', 'WCAG 2.1 AA'],
      platforms: ['Rustici SCORM Cloud', 'Learning Locker LRS', 'Veracity LRS', 'Custom LMS Engine']
    },
    useCases: [
      { sector: 'Global Manufacturing', scenario: '50-Course Legacy SCORM Modernization', impact: '100% xAPI reporting accuracy and mobile compatibility.' },
      { sector: 'Financial Services', scenario: 'Real-time Compliance Audit Trail', impact: 'Zero missing records during state regulator review.' }
    ],
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Scenario-Based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: 'LMS Selection & Integration', slug: '/services/elearning/lms-integration', category: 'eLearning' }
    ],
    faqs: [
      { question: 'Can you migrate our legacy SCORM 1.2 catalog to xAPI?', answer: 'Yes. We build automated wrapper pipelines that upgrade legacy SCORM packages to fire xAPI statements without requiring a complete content rebuild.' }
    ]
  },

  'lms-integration': {
    title: 'LMS Selection & Integration',
    category: 'eLearning & LXD',
    tagline: 'End-to-end LMS evaluation, deployment, data migration, and enterprise HRIS synchronization.',
    heroDescription: 'HexaLearn helps global organizations select, deploy, configure, and integrate modern Learning Management Systems—ensuring seamless user provisioning, SSO, and compliance reporting.',
    businessProblem: {
      heading: 'Navigating LMS Vendor Lock-In, Complex Migrations & Integration Failure',
      description: 'Selecting the wrong LMS or poorly executing migration results in hundreds of hours of manual user provisioning, lost historical compliance records, and employee frustration.',
      painPoints: [
        'Exorbitant per-user SaaS license fees with rigid, uncustomizable workflows.',
        'Data corruption when migrating millions of historical transcript records.',
        'Disconnected HRIS and Active Directory systems requiring manual roster updates.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise LMS Advisory & Implementation',
      description: 'Independent evaluation, turnkey migration, and deep API integrations.',
      offerings: [
        {
          title: 'LMS Vendor Evaluation & RFP Advisory',
          desc: 'Objective gap analysis comparing Canvas, Moodle Workplace, Cornerstone, Docebo, and Workday.',
          deliverables: ['RFP Matrix & Feature Scoring', 'Total Cost of Ownership (TCO) Models', 'Architecture Roadmap']
        },
        {
          title: 'Zero-Downtime Data & Transcript Migration',
          desc: 'Automated ETL pipelines extracting, sanitizing, and migrating historical learning records.',
          deliverables: ['Data Mapping Scripts', 'Historical Transcript Migration', 'Pre/Post Migration Audit Reports']
        },
        {
          title: 'Enterprise SSO & HRIS Sync Pipelines',
          desc: 'Automating user lifecycle management with Okta, Azure AD, Workday, SAP SuccessFactors, and BambooHR.',
          deliverables: ['SAML 2.0 / OAuth2 SSO Setup', 'Automated SCIM User Provisioning', 'Custom Webhook Bridges']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Requirements & Architecture Audit', description: 'Mapping organizational hierarchies, compliance rules, and API endpoints.' },
      { step: '02', title: 'Instance Setup & Customization', description: 'Deploying multi-tenant sub-portals, custom branding, and role permissions.' },
      { step: '03', title: 'Data Migration & Pipeline Build', description: 'Running automated ETL scripts on historical data with strict checksum audits.' },
      { step: '04', title: 'UAT & Administrator Enablement', description: 'Executive training, administrator handover, and 24/7 post-launch monitoring.' }
    ],
    standardsAndTech: {
      standards: ['SAML 2.0 / OIDC', 'SCIM 2.0', 'REST / GraphQL APIs', 'ISO 27001 Data Privacy'],
      platforms: ['Custom LMS Architectures', 'Moodle Workplace', 'Canvas', 'Cornerstone', 'SuccessFactors', 'Workday']
    },
    useCases: [
      { sector: 'Healthcare Network', scenario: '45,000-User Enterprise LMS Migration', impact: 'Zero downtime during cutover and 100% transcript preservation.' },
      { sector: 'Global Retail', scenario: 'Workday HRIS Automated Role Provisioning', impact: 'Eliminated 35 hours per week of manual IT user administration.' }
    ],
    relatedServices: [
      { name: 'LMS Development & Multi-Tenant', slug: '/services/software/lms-development', category: 'Software' },
      { name: 'SCORM & xAPI Telemetry', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'API Development & Integration', slug: '/services/software/apis', category: 'Software' }
    ],
    faqs: [
      { question: 'Does HexaLearn support third-party platforms as well as custom builds?', answer: 'We are vendor-neutral. We implement and customize Moodle Workplace, Canvas, Totara, custom cloud portals, and commercial enterprise suites like Cornerstone and Docebo based on your technical and budget requirements.' }
    ]
  },

  'content-conversion': {
    title: 'Content & Flash Modernization',
    category: 'eLearning & LXD',
    tagline: 'High-velocity transformation of legacy Flash, PPT, and PDF catalogs into responsive HTML5.',
    heroDescription: 'HexaLearn modernizes legacy training portfolios, converting defunct Flash animations, static slide decks, and dense manuals into mobile-ready, WCAG-compliant interactive HTML5 courseware.',
    businessProblem: {
      heading: 'Unlocking Legacy Training Trapped in Obsolete or Static Formats',
      description: 'Thousands of hours of valuable institutional knowledge remain trapped in unplayable Flash packages, clunky desktop-only authoring tools, or flat PDFs that learners ignore.',
      painPoints: [
        'Defunct Flash components causing complete course failure in modern web browsers.',
        'High cost of re-authoring thousands of modules from scratch.',
        'Poor mobile display requiring constant zooming and horizontal scrolling.'
      ]
    },
    whatWeProvide: {
      heading: 'Scalable Catalog Modernization Pipelines',
      description: 'Preserving core instructional integrity while upgrading visuals and code.',
      offerings: [
        {
          title: 'Automated Flash-to-HTML5 Re-Engineering',
          desc: 'Extracting source animations and rebuilding them into lightweight HTML5 Canvas and SVG code.',
          deliverables: ['Clean HTML5 Codebase', 'Vector Graphic Conversion', 'Preserved Branching Logic']
        },
        {
          title: 'Static PPT/PDF to Interactive Microlearning',
          desc: 'Transforming dense slide presentations into modern, card-based responsive digital modules.',
          deliverables: ['Interactive HTML5 Widgets', 'Knowledge Check Reinforcements', 'Mobile Layouts']
        },
        {
          title: 'Accessibility & Responsive Upgrade',
          desc: 'Injecting semantic HTML5 markup, screen-reader aria labels, and responsive viewport sizing.',
          deliverables: ['WCAG 2.1 AA Compliance Score', 'Cross-Device Compatibility', 'Updated SCORM Packages']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Portfolio Asset Audit', description: 'Inventorying source files, identifying missing media, and categorizing complexity.' },
      { step: '02', title: 'Standardized Template Architecture', description: 'Establishing consistent corporate design systems and reusable interaction components.' },
      { step: '03', title: 'High-Velocity Factory Build', description: 'Dedicated conversion pods processing batches of 20–50 modules simultaneously.' },
      { step: '04', title: 'Multi-Device QA & LMS Staging', description: 'Verifying display on iOS, Android, and client production LMS portals.' }
    ],
    standardsAndTech: {
      standards: ['HTML5 / CSS3', 'WCAG 2.1 AA', 'SCORM 1.2 / 2004', 'ISO 9001:2015 Quality Factory'],
      platforms: ['Hexa Studio Automated Pipeline', 'Adobe Animate HTML5', 'Storyline 360']
    },
    useCases: [
      { sector: 'Telecommunications', scenario: '450-Course Legacy Catalog Modernization', impact: 'Completed in 90 days with a 45% cost savings versus re-authoring from scratch.' },
      { sector: 'Insurance', scenario: 'Underwriting PDF Manuals to Interactive Learning', impact: '3x increase in employee voluntary completion rates.' }
    ],
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Course Rebranding & Restyling', slug: '/services/elearning/course-rebranding', category: 'eLearning' },
      { name: 'Accessibility & Compliance', slug: '/services/elearning/accessibility', category: 'eLearning' }
    ],
    faqs: [
      { question: 'What if we lost the original source files (.fla, .story)?', answer: 'Our engineering team can extract visual assets, audio, and scripts directly from compiled packages or video captures and rebuild clean HTML5 source files.' }
    ]
  },

  'accessibility': {
    title: 'Accessibility & WCAG Compliance',
    category: 'eLearning & LXD',
    tagline: 'Certified Section 508 and WCAG 2.1 AA digital learning compliance for inclusive enterprises.',
    heroDescription: 'HexaLearn audits, remediates, and builds fully accessible digital learning experiences—ensuring learners with visual, auditory, motor, and cognitive impairments enjoy an equal experience.',
    businessProblem: {
      heading: 'Mitigating Legal Risk & Ensuring Universal Workplace Inclusion',
      description: 'Inaccessible digital learning excludes valuable team members and exposes enterprises to severe legal liabilities under ADA Title III, Section 508, and European EN 301 549 mandates.',
      painPoints: [
        'Screen readers failing on interactive widgets, drag-and-drops, and video players.',
        'Poor color contrast causing eye strain and regulatory audit non-compliance.',
        'Keyboard navigation traps preventing learners with motor disabilities from progressing.'
      ]
    },
    whatWeProvide: {
      heading: 'Rigorous Accessibility Auditing & Engineering',
      description: 'End-to-end remediation verified by certified accessibility specialists.',
      offerings: [
        {
          title: 'WCAG 2.1 AA & Section 508 Audits',
          desc: 'Comprehensive automated and manual code audits across all interactive elements.',
          deliverables: ['Detailed VPAT / ACR Reports', 'Remediation Roadmaps', 'Automated Code Scans']
        },
        {
          title: 'Screen Reader & Keyboard Optimization',
          desc: 'Engineering semantic ARIA tags, logical tab index flows, and descriptive alt text.',
          deliverables: ['JAWS / NVDA / VoiceOver Testing', 'Zero-Trap Keyboard Navigation', 'Semantic Markup']
        },
        {
          title: 'Closed Captioning & Audio Descriptions',
          desc: 'Synchronized WebVTT subtitles, downloadable transcripts, and alternative media formats.',
          deliverables: ['99%+ Accuracy Captions', 'Descriptive Audio Tracks', 'Accessible PDF Transcripts']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Automated & Manual Accessibility Audit', description: 'Scanning code with axe-core and testing with JAWS, NVDA, and VoiceOver screen readers.' },
      { step: '02', title: 'Remediation Engineering', description: 'Refactoring DOM structure, color contrast ratios, focus rings, and ARIA landmarks.' },
      { step: '03', title: 'Assistive Tech User Verification', description: 'Testing remediated courses with native assistive technology users.' },
      { step: '04', title: 'VPAT Statement Delivery', description: 'Issuing legally defensible Voluntary Product Accessibility Template documentation.' }
    ],
    standardsAndTech: {
      standards: ['WCAG 2.1 Level A & AA', 'Section 508', 'ADA Title III', 'EN 301 549', 'WAI-ARIA 1.2'],
      platforms: ['axe DevTools', 'JAWS', 'NVDA', 'Apple VoiceOver', 'Colour Contrast Analyser']
    },
    useCases: [
      { sector: 'Federal & Public Sector', scenario: 'Mandatory Section 508 Compliance Across 60 Modules', impact: '100% VPAT compliance approval with zero remediations required.' },
      { sector: 'Higher Education', scenario: 'Campus-Wide Student Portal Accessibility', impact: 'Passed state regulatory audit with zero accessibility violations.' }
    ],
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'QA Accessibility & Compliance Testing', slug: '/services/qa/accessibility-testing', category: 'QA' },
      { name: 'UI/UX Design & Prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia' }
    ],
    faqs: [
      { question: 'Do you provide formal VPAT documentation?', answer: 'Yes. We issue certified VPAT (Voluntary Product Accessibility Template) reports based on the latest Section 508 and WCAG 2.1 AA standards for procurement compliance.' }
    ]
  },

  // =========================================================================
  // 2. SOFTWARE ENGINEERING (8 Priority Services)
  // =========================================================================
  'custom-software': {
    title: 'Custom Software Development',
    category: 'Software Engineering',
    tagline: 'Scalable cloud architectures, bespoke enterprise applications, and secure backend systems.',
    heroDescription: 'HexaLearn engineers robust, scalable, and secure custom software systems—from microservices architectures and high-concurrency portals to bespoke SaaS platforms on modern cloud infrastructure.',
    businessProblem: {
      heading: 'Breaking Free from Rigid Off-The-Shelf Software Constraints',
      description: 'Packaged commercial software rarely aligns perfectly with unique enterprise workflows, creating data silos, sluggish operational bottlenecks, and exorbitant ongoing licensing costs.',
      painPoints: [
        'Inability to customize software to fit proprietary operational logic.',
        'Legacy monolithic codebases that cannot scale to handle high-traffic spikes.',
        'Severe security vulnerabilities and lack of ISO 27001 data isolation.'
      ]
    },
    whatWeProvide: {
      heading: 'Full-Stack Enterprise Engineering',
      description: 'End-to-end development from technical architecture to cloud deployment.',
      offerings: [
        {
          title: 'Cloud-Native Web Applications',
          desc: 'High-performance React/Node.js/Python architectures deployed on AWS microservices clusters.',
          deliverables: ['Microservices Architecture Blueprint', 'Production React/TypeScript Code', 'CI/CD Pipelines']
        },
        {
          title: 'Secure API & Data Integration Engines',
          desc: 'High-throughput REST and GraphQL APIs with OAuth2/JWT security and automated documentation.',
          deliverables: ['Swagger / OpenAPI Specifications', 'API Gateway Configuration', 'Encrypted Payload Pipelines']
        },
        {
          title: 'Enterprise Data Security & ISO Compliance',
          desc: 'SOC2-ready, ISO 27001-certified data isolation with automated encryption at rest and in transit.',
          deliverables: ['Zero-Trust Architecture Setup', 'Data Encryption Audits', 'Automated Penetration Scans']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Technical Discovery & Architecture', description: 'Defining data models, non-functional requirements, SLA criteria, and AWS topologies.' },
      { step: '02', title: 'Agile Sprint Execution', description: 'Two-week sprint cycles with continuous integration, automated tests, and client demos.' },
      { step: '03', title: 'Automated QA & Security Hardening', description: 'Load testing, vulnerability scans, and static code security analysis.' },
      { step: '04', title: 'Production Deployment & SLA Support', description: 'Zero-downtime blue/green deployment and 24/7 infrastructure monitoring.' }
    ],
    standardsAndTech: {
      standards: ['AWS Cloud Architectures', 'ISO 27001:2022 Data Security', 'OWASP Top 10', 'SOC 2 Ready'],
      platforms: ['React / TypeScript', 'Node.js', 'Python / Django', 'PostgreSQL', 'AWS ECS/Lambda', 'Docker']
    },
    useCases: [
      { sector: 'EdTech Enterprise', scenario: 'High-Concurrency Testing Engine (150,000 Concurrent Users)', impact: '99.99% uptime during peak state-wide exam hours.' },
      { sector: 'Financial Services', scenario: 'Bespoke Audit & Workflow Automation Platform', impact: '70% reduction in quarterly compliance audit preparation time.' }
    ],
    relatedServices: [
      { name: 'LMS Development & Multi-Tenant', slug: '/services/software/lms-development', category: 'Software' },
      { name: 'API Development & Integration', slug: '/services/software/apis', category: 'Software' },
      { name: 'QA Test Automation', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    faqs: [
      { question: 'What engagement models do you support for custom software?', answer: 'We provide dedicated agile pods (cross-functional squads of architects, developers, and QA leads), fixed-scope milestone delivery, and staff augmentation models.' }
    ]
  },

  'enterprise-applications': {
    title: 'Enterprise Application Development',
    category: 'Software Engineering',
    tagline: 'Mission-critical enterprise software systems built for high resilience, security, and scale.',
    heroDescription: 'HexaLearn builds mission-critical enterprise applications that automate complex business processes, integrate disparate legacy databases, and provide uncompromised uptime for global organizations.',
    businessProblem: {
      heading: 'Modernizing Monolithic Infrastructure and Fragmented Systems',
      description: 'Global enterprises struggle with legacy spaghetti codebases and disconnected internal tools that hinder operational agility and expose systems to technical debt.',
      painPoints: [
        'High maintenance costs on unmaintainable legacy applications.',
        'Lack of real-time data sync across regional business units.',
        'Inability to scale infrastructure dynamically under sudden load spikes.'
      ]
    },
    whatWeProvide: {
      heading: 'Resilient Enterprise Application Solutions',
      description: 'Robust architectures engineered for multi-decade longevity.',
      offerings: [
        {
          title: 'Microservices & Event-Driven Architecture',
          desc: 'Decoupling monolithic platforms into scalable, fault-tolerant containerized microservices.',
          deliverables: ['Event-Driven Kafka/RabbitMQ Pipelines', 'Docker/Kubernetes Manifests', 'Service Mesh Topology']
        },
        {
          title: 'Legacy System Re-Architecture',
          desc: 'Refactoring legacy code without interrupting ongoing business operations (Strangler Fig Pattern).',
          deliverables: ['Migration Roadmap', 'Database Schema Modernization', 'Zero-Downtime Transition Bridge']
        },
        {
          title: 'Enterprise Role-Based Access Control (RBAC)',
          desc: 'Granular multi-tenant permission hierarchies, audit logging, and single sign-on integration.',
          deliverables: ['Multi-Tenant Database Isolation', 'SAML 2.0 / Okta Integration', 'Immutable Audit Trails']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'System Decomposition & Audit', description: 'Mapping technical debt, database dependencies, and throughput bottlenecks.' },
      { step: '02', title: 'Microservices Architecture Design', description: 'Designing domain-driven microservices with resilient circuit breakers.' },
      { step: '03', title: 'Iterative Pod Re-Engineering', description: 'Migrating functionality in phased feature-by-feature production releases.' },
      { step: '04', title: 'Disaster Recovery & ISO Staging', description: 'Load simulation, automated failover verification, and 99.9% SLA certification.' }
    ],
    standardsAndTech: {
      standards: ['Domain-Driven Design (DDD)', 'ISO 27001:2022', 'AWS Well-Architected Framework', 'Zero Trust'],
      platforms: ['Kubernetes', 'AWS EKS', 'Spring Boot / Node.js', 'PostgreSQL', 'Redis', 'Kafka']
    },
    useCases: [
      { sector: 'Healthcare & Pharma', scenario: 'Global Clinical Trial Management Portal', impact: 'Consolidated 14 regional databases into a single compliant portal.' }
    ],
    relatedServices: [
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'AWS Cloud Services & DevOps', slug: '/services/software/aws-cloud', category: 'Software' }
    ],
    faqs: [
      { question: 'How do you prevent downtime during enterprise application refactoring?', answer: 'We implement the Strangler Fig migration pattern, building new cloud microservices around legacy systems and gradually shifting traffic via API gateways with zero system downtime.' }
    ]
  },

  'lms-development': {
    title: 'LMS Development & Multi-Tenant Systems',
    category: 'Software Engineering',
    tagline: 'Proprietary, multi-tenant LMS platforms engineered with zero per-user licensing penalties.',
    heroDescription: 'HexaLearn designs and builds custom Learning Management Systems and Moodle platforms—delivering bespoke branding, SCORM/xAPI tracking, and complete client IP ownership.',
    businessProblem: {
      heading: 'Escaping Restrictive SaaS User Licenses & Inflexible LMS Workflows',
      description: 'Commercial LMS vendors charge punishing fees per active user while locking organizations into rigid workflows that cannot accommodate complex multi-tenant client hierarchies.',
      painPoints: [
        'Ballooning annual SaaS software fees as user counts scale into tens of thousands.',
        'Inability to provide white-labeled, isolated portals for B2B clients or subsidiaries.',
        'Vendor lock-in preventing proprietary algorithm integrations or custom data modeling.'
      ]
    },
    whatWeProvide: {
      heading: 'Bespoke LMS Platform Engineering',
      description: 'Own your platform, control your data, and scale without per-user licensing.',
      offerings: [
        {
          title: 'Multi-Tenant Architecture & Sub-Portals',
          desc: 'Instant provisioning of isolated tenant environments with bespoke branding and domain URLs.',
          deliverables: ['Multi-Tenant Tenant Engine', 'White-Label Theming System', 'Tenant-Level Admin Portals']
        },
        {
          title: 'Universal SCORM / xAPI / cmi5 Engine',
          desc: 'High-performance content player supporting all global learning standards and custom tracking.',
          deliverables: ['Embedded SCORM Runtime', 'Integrated LRS Endpoint', 'Real-Time Progress Tracking']
        },
        {
          title: 'Automated Compliance & Reporting Engines',
          desc: 'Configurable automated certification triggers, recertification schedules, and audit exports.',
          deliverables: ['Automated PDF Certificate Generator', 'Custom Report Builders', 'Scheduled CSV/Email Feeds']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Workflow & Tenant Scoping', description: 'Architecting tenant isolation, licensing logic, and course catalog structures.' },
      { step: '02', title: 'Core LMS Engine Development', description: 'Building course playback engines, user management, and grading pipelines.' },
      { step: '03', title: 'LMS Standards Conformance', description: 'Testing against SCORM 1.2/2004 and xAPI packages with 100% tracking verification.' },
      { step: '04', title: 'Enterprise Cloud Deployment', description: 'Deploying scalable AWS infrastructure with automated backups and monitoring.' }
    ],
    standardsAndTech: {
      standards: ['SCORM 1.2 / 2004', 'xAPI IEEE 9274.1.1', 'cmi5', 'SAML 2.0 / SSO', 'AWS Multi-Tenant'],
      platforms: ['Custom LMS Core Engine', 'React / TypeScript', 'Node.js', 'PostgreSQL', 'AWS S3/CloudFront']
    },
    useCases: [
      { sector: 'B2B Training Provider', scenario: 'Commercial Training Portal for 80+ Corporate Clients', impact: 'Saved $180,000 annually in per-user SaaS license fees.' }
    ],
    relatedServices: [
      { name: 'SCORM & xAPI Telemetry', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'Moodle Development & Customization', slug: '/services/software/moodle', category: 'Software' }
    ],
    faqs: [
      { question: 'Do we own the full intellectual property of the LMS you build?', answer: 'Yes. HexaLearn delivers complete source code and infrastructure scripts under full client ownership, with zero recurring per-user licensing fees.' }
    ]
  },

  'moodle': {
    title: 'Moodle Development & Customization',
    category: 'Software Engineering',
    tagline: 'Custom Moodle Workplace themes, bespoke plugins, API bridges, and high-load AWS scaling.',
    heroDescription: 'HexaLearn extends open-source Moodle and Moodle Workplace into enterprise-grade learning hubs with custom UI/UX themes, proprietary grading plugins, and high-concurrency cloud optimization.',
    businessProblem: {
      heading: 'Overcoming Generic Moodle UI Friction & Performance Bottlenecks',
      description: 'Default Moodle installations look dated, confuse non-technical users, and suffer severe database lockups during concurrent exam surges without expert architectural tuning.',
      painPoints: [
        'Clunky, non-intuitive navigation causing high user support ticket volume.',
        'Slow page load times and server crashes during concurrent login surges.',
        'Lack of seamless integration with enterprise HRIS and single sign-on systems.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise Moodle Engineering',
      description: 'Transforming open-source flexibility into enterprise-grade power.',
      offerings: [
        {
          title: 'Custom Moodle UI/UX Theme Engineering',
          desc: 'Modern, mobile-responsive themes aligned perfectly with corporate brand guidelines.',
          deliverables: ['Custom Moodle 4.x Theme', 'Mobile-Responsive Nav Dashboards', 'Dark/Light Brand Modes']
        },
        {
          title: 'Bespoke Moodle Plugin & Activity Development',
          desc: 'Developing custom block, local, and activity plugins to deliver proprietary learning workflows.',
          deliverables: ['Certified Moodle Plugins', 'Custom Interactive Activity Blocks', 'Automated Grading Scripts']
        },
        {
          title: 'High-Concurrency AWS Cloud Optimization',
          desc: 'Redis caching, Aurora MySQL clustering, and autoscaling EC2 instances to handle 50,000+ users.',
          deliverables: ['AWS Auto-Scaling Configuration', 'Redis Session & MUC Setup', 'Load Simulation Reports']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Moodle Architecture Audit', description: 'Analyzing database performance, installed plugins, and user traffic profiles.' },
      { step: '02', title: 'Custom Theme & Plugin Build', description: 'Engineering secure Moodle 4.x code adhering to Moodle Coding Guidelines.' },
      { step: '03', title: 'Performance & Load Simulation', description: 'Simulating concurrent exam submissions using Apache JMeter.' },
      { step: '04', title: 'Production Handover & CI/CD', description: 'Automating Git deployment and establishing database backup redundancy.' }
    ],
    standardsAndTech: {
      standards: ['Moodle 4.x Architecture', 'PHP 8.2 PSR Standards', 'AWS CloudFormation', 'WCAG 2.1 AA'],
      platforms: ['Moodle LMS', 'Moodle Workplace', 'AWS Aurora MySQL', 'Redis Caching', 'Docker']
    },
    useCases: [
      { sector: 'Higher Education Network', scenario: 'State University 80,000-Student Moodle Overhaul', impact: 'Cut page load times by 68% and handled 15,000 simultaneous online exam takers.' }
    ],
    relatedServices: [
      { name: 'LMS Development & Multi-Tenant', slug: '/services/software/lms-development', category: 'Software' },
      { name: 'AWS Cloud Services & DevOps', slug: '/services/software/aws-cloud', category: 'Software' }
    ],
    faqs: [
      { question: 'Can you upgrade our old Moodle 3.x instance to Moodle 4.x without losing data?', answer: 'Yes. We perform structured multi-step database upgrades with pre-migration staging, plugin compatibility verification, and zero data loss.' }
    ]
  },

  'learning-technology': {
    title: 'Learning Technology Development',
    category: 'Software Engineering',
    tagline: 'Custom learning widgets, interactive simulations, and specialized educational software engines.',
    heroDescription: 'HexaLearn builds proprietary learning software engines—from interactive 3D science simulations and math equation editors to custom virtual classroom integrations and skill-gap analyzers.',
    businessProblem: {
      heading: 'Overcoming Generic Content Limitations with Specialized EdTech',
      description: 'Standard eLearning authoring tools cannot deliver specialized learning interactions like real-time multi-user coding sandboxes, dynamic audio analyzers, or complex physics models.',
      painPoints: [
        'Authoring tool constraints preventing rich, domain-specific interactive learning.',
        'High latency and poor mobile touch responsiveness on custom web widgets.',
        'Lack of standards compliance in bespoke software widgets.'
      ]
    },
    whatWeProvide: {
      heading: 'Specialized EdTech Engineering',
      description: 'Custom code engines built to run anywhere.',
      offerings: [
        {
          title: 'Custom HTML5 & WebGL Learning Widgets',
          desc: 'High-performance interactive widgets embedding seamlessly into any LMS via iframe or SCORM.',
          deliverables: ['WebGL 3D Interaction Canvas', 'Touch-Optimized Mobile UI', 'State Recovery Serialization']
        },
        {
          title: 'Skill Diagnostics & Adaptive Question Engines',
          desc: 'Algorithmic assessment engines dynamically adjusting question difficulty based on student mastery.',
          deliverables: ['Item Response Theory (IRT) Engine', 'Adaptive Test Dispatcher', 'Detailed Diagnostic Dashboards']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'EdTech Interaction Scoping', description: 'Defining mathematical, physical, or behavioral rules with educational specialists.' },
      { step: '02', title: 'Engine Development & Optimization', description: 'Building lightweight TypeScript and WebGL engines with 60 FPS rendering.' },
      { step: '03', title: 'LMS Telemetry Wrapper Build', description: 'Injecting SCORM/xAPI hooks so widget scores log to client gradebooks.' },
      { step: '04', title: 'Cross-Device Performance QA', description: 'Stress-testing frame rates on entry-level mobile tablets and Chromebooks.' }
    ],
    standardsAndTech: {
      standards: ['SCORM / xAPI / cmi5', 'WebGL / Canvas', 'WCAG 2.1 AA Keyboard Access'],
      platforms: ['React / TypeScript', 'Three.js', 'Phaser.js', 'Hexa Studio Engine']
    },
    useCases: [
      { sector: 'STEM Education Publisher', scenario: '300 Interactive Physics & Chemistry Virtual Labs', impact: 'Deployed across 1,200 school districts with 99.8% cross-device reliability.' }
    ],
    relatedServices: [
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'Course Authoring Tool Development', slug: '/services/software/authoring-tools', category: 'Software' }
    ],
    faqs: [
      { question: 'Can these custom widgets work inside our existing Articulate Storyline courses?', answer: 'Yes. We package custom WebGL and TypeScript widgets as web objects that embed directly into Storyline, Captivate, or native web applications.' }
    ]
  },

  'authoring-tools': {
    title: 'Course Authoring Tool Development',
    category: 'Software Engineering',
    tagline: 'Custom web-based authoring environments, template builders, and automated publishing suites.',
    heroDescription: 'HexaLearn builds bespoke course authoring suites—including proprietary suites like Hexa Studio—enabling non-technical subject matter experts to create brand-compliant, accessible learning rapidly.',
    businessProblem: {
      heading: 'Overcoming Authoring Bottlenecks & High Per-Seat Tool Costs',
      description: 'Standard desktop authoring software requires steep learning curves, expensive per-seat licenses, and frequently produces non-accessible, inconsistent course styling across teams.',
      painPoints: [
        'Subject matter experts unable to create simple courses without instructional designer assistance.',
        'Lack of strict brand governance resulting in inconsistent fonts, colors, and layouts.',
        'High annual licensing fees for commercial authoring tool suites.'
      ]
    },
    whatWeProvide: {
      heading: 'Custom Web Authoring Environments',
      description: 'Empowering enterprise teams with drag-and-drop authoring engines.',
      offerings: [
        {
          title: 'WYSIWYG Block-Based Authoring Canvas',
          desc: 'Intuitive browser-based editor with locked corporate brand templates and drag-and-drop blocks.',
          deliverables: ['Web Authoring UI', 'Locked Design System Tokens', 'Real-Time Mobile Previews']
        },
        {
          title: 'One-Click SCORM/xAPI Publishing Engine',
          desc: 'Automated compilers outputting fully compliant SCORM 1.2/2004, xAPI, and accessible web packages.',
          deliverables: ['Automated SCORM Packager', 'Single-Click LRS Dispatcher', 'Automated PDF Export']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Authoring Workflow Scoping', description: 'Identifying target SME skills, required block types, and output formats.' },
      { step: '02', title: 'React Block Canvas Build', description: 'Engineering a modular, component-based authoring interface.' },
      { step: '03', title: 'Publishing Engine & Validation', description: 'Building the automated background packaging and accessibility linting pipeline.' },
      { step: '04', title: 'Enterprise Rollout', description: 'Cloud deployment with SSO access control and automated database backups.' }
    ],
    standardsAndTech: {
      standards: ['SCORM 1.2 / 2004', 'xAPI IEEE 9274.1.1', 'WCAG 2.1 AA Built-In Linting'],
      platforms: ['Hexa Studio', 'React / TypeScript', 'Node.js Compiler Engine', 'AWS Lambda']
    },
    useCases: [
      { sector: 'Global Retailer', scenario: 'Internal Authoring Tool for 200 Regional Store Trainers', impact: 'Accelerated course creation from 3 weeks to 2 days per module.' }
    ],
    relatedServices: [
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'LMS Development & Multi-Tenant', slug: '/services/software/lms-development', category: 'Software' }
    ],
    faqs: [
      { question: 'Can our authoring tool export to third-party LMS platforms?', answer: 'Yes. The publishing engine outputs standard SCORM 1.2, SCORM 2004, and xAPI packages that import seamlessly into any commercial or open-source LMS.' }
    ]
  },

  'ai-applications': {
    title: 'AI Application & RAG Development',
    category: 'Software Engineering',
    tagline: 'Governed enterprise AI, secure RAG knowledge assistants, and automated curriculum pipelines.',
    heroDescription: 'HexaLearn develops pragmatic, governed enterprise AI applications—from secure Retrieval-Augmented Generation (RAG) knowledge bots to automated curriculum drafting and multi-language AI localization.',
    businessProblem: {
      heading: 'Harnessing Enterprise AI Without Data Leakage or Hallucination Risks',
      description: 'Generic public AI tools expose confidential enterprise IP, produce hallucinations, and lack verifiable human-in-the-loop governance required in regulated industries.',
      painPoints: [
        'Risk of confidential proprietary data leaking to public AI model training pools.',
        'Inaccurate or fabricated responses in compliance and technical training scenarios.',
        'Lack of integration between enterprise knowledge bases and AI prompt workflows.'
      ]
    },
    whatWeProvide: {
      heading: 'Secure Enterprise AI Architecture',
      description: 'Isolated vector databases and verified human-in-the-loop workflows.',
      offerings: [
        {
          title: 'Internal Knowledge Base RAG Systems',
          desc: 'Connecting private enterprise documents (PDFs, SOPs, HRIS) to secure, non-training vector search.',
          deliverables: ['Private Vector DB Setup (Pinecone/pgvector)', 'Document Parsing Pipeline', 'Zero Data-Leakage API']
        },
        {
          title: 'Automated Courseware Drafting Pipelines',
          desc: 'AI agents that convert raw technical manuals into structured lesson outlines and quiz banks.',
          deliverables: ['Custom LLM Prompt Pipelines', 'Automated Quiz Generation Tools', 'Human Review UI']
        },
        {
          title: 'AI Video & Multi-Language Localization',
          desc: 'AI-assisted voiceover generation, automated translation, and avatar simulation with human QA.',
          deliverables: ['40+ Language AI Audio Dubbing', 'Synchronized Subtitle Pipelines', 'Human-in-the-Loop QA Gates']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Data Security & Use-Case Scoping', description: 'Establishing data isolation boundaries, ISO 27001 policies, and LLM model selection.' },
      { step: '02', title: 'RAG Pipeline & Vector Indexing', description: 'Chunking, embedding, and indexing private corporate documentation.' },
      { step: '03', title: 'Guardrail & Anti-Hallucination Tuning', description: 'Implementing strict retrieval thresholding and fact-checking validation layers.' },
      { step: '04', title: 'Enterprise UI Deployment', description: 'Launching web and mobile chat interfaces with full audit logging.' }
    ],
    standardsAndTech: {
      standards: ['ISO 27001 Data Governance', 'Zero Data Retention LLMs', 'SOC 2 Compliant', 'OWASP Top 10 for LLM'],
      platforms: ['OpenAI Enterprise API', 'Anthropic Claude', 'LangChain', 'LlamaIndex', 'Pinecone', 'AWS Bedrock']
    },
    useCases: [
      { sector: 'Aviation & Defense', scenario: 'Aircraft Maintenance Technician RAG Assistant', impact: 'Cut technical manual lookup time from 45 minutes to 30 seconds with 100% verified citation accuracy.' }
    ],
    relatedServices: [
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'QA AI Model Testing', slug: '/services/qa/ai-testing', category: 'QA' }
    ],
    faqs: [
      { question: 'Will our proprietary data be used to train public AI models?', answer: 'Never. We exclusively use private enterprise API endpoints with strict zero-data-retention agreements, ensuring your confidential data remains 100% isolated.' }
    ]
  },

  'apis': {
    title: 'API Development & Deep System Integration',
    category: 'Software Engineering',
    tagline: 'High-throughput REST/GraphQL APIs, enterprise SSO, and seamless HRIS/CRM synchronization.',
    heroDescription: 'HexaLearn architects robust API pipelines and middleware that connect learning systems, HRIS platforms (Workday, SuccessFactors), CRMs (Salesforce), and corporate identity providers.',
    businessProblem: {
      heading: 'Eliminating Data Silos Between Learning and Corporate Systems',
      description: 'When learning management systems are disconnected from HRIS and CRM tools, administrators waste hundreds of hours manually updating rosters, calculating compliance, and reporting ROI.',
      painPoints: [
        'Manual CSV roster uploads causing delayed onboarding for new employees.',
        'Lack of real-time sales training completion tracking inside Salesforce or HubSpot.',
        'Insecure API endpoints lacking rate limiting, token rotation, and audit logs.'
      ]
    },
    whatWeProvide: {
      heading: 'Seamless Enterprise Integration Middleware',
      description: 'Real-time synchronization across all corporate platforms.',
      offerings: [
        {
          title: 'Custom REST & GraphQL API Engineering',
          desc: 'High-throughput, secure endpoints with rate limiting, caching, and comprehensive OpenAPI specs.',
          deliverables: ['Swagger / OpenAPI Documentation', 'API Gateway Configuration', 'Automated Health Telemetry']
        },
        {
          title: 'HRIS & Identity Sync Pipelines',
          desc: 'Automated real-time synchronization with Workday, SAP SuccessFactors, Azure AD, and Okta.',
          deliverables: ['SCIM 2.0 Auto-Provisioning', 'Bi-Directional HRIS Data Sync', 'Automated De-Provisioning']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Endpoint & Schema Mapping', description: 'Cataloging third-party API contracts, data schemas, and rate limits.' },
      { step: '02', title: 'Middleware Architecture', description: 'Building resilient message queues and retry mechanisms with RabbitMQ or AWS SQS.' },
      { step: '03', title: 'End-to-End Integration Testing', description: 'Automating payload validation, edge-case handling, and token expiration recovery.' },
      { step: '04', title: 'Production Monitoring Staging', description: 'Setting up Datadog/CloudWatch alerts for zero undetected sync failures.' }
    ],
    standardsAndTech: {
      standards: ['REST / OpenAPI 3.0', 'GraphQL', 'OAuth 2.0 / JWT', 'SCIM 2.0', 'ISO 27001'],
      platforms: ['Node.js', 'Python FastAPI', 'AWS API Gateway', 'Postman Automated Test Suites']
    },
    useCases: [
      { sector: 'Global Financial Firm', scenario: 'Real-Time Compliance Sync with Workday HRIS', impact: 'Automated 100% of user provisioning for 30,000 employees with zero manual intervention.' }
    ],
    relatedServices: [
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'LMS Selection & Integration', slug: '/services/elearning/lms-integration', category: 'eLearning' }
    ],
    faqs: [
      { question: 'How do you handle API downtime from third-party systems?', answer: 'We engineer resilient dead-letter queues and automated exponential backoff retry mechanisms to ensure zero transaction loss during third-party service interruptions.' }
    ]
  },

  // =========================================================================
  // 3. MULTIMEDIA & CREATIVE (4 Priority Services)
  // =========================================================================
  'elearning-media': {
    title: 'eLearning Media Production',
    category: 'Multimedia & Creative',
    tagline: 'Custom vector illustration, rich interactive media, and engaging educational graphics.',
    heroDescription: 'HexaLearn produces captivating visual assets, custom vector illustrations, audio design, and interactive media specifically tailored to maximize engagement and clarity in digital learning.',
    businessProblem: {
      heading: 'Replacing Generic Stock Visuals with Purpose-Built Learning Graphics',
      description: 'Generic stock photography and amateur illustrations dilute enterprise credibility, fail to communicate proprietary processes, and alienate global learners.',
      painPoints: [
        'Stock imagery looks generic, unnatural, and disconnected from corporate reality.',
        'Inconsistent visual styles across different training modules create brand confusion.',
        'Overly heavy image files that slow down mobile course loading speeds.'
      ]
    },
    whatWeProvide: {
      heading: 'Custom Digital Learning Visual Design',
      description: 'Cohesive illustration systems tailored to your corporate brand identity.',
      offerings: [
        {
          title: 'Bespoke Vector Illustration Systems',
          desc: 'Consistent character libraries, technical schematics, and isometric diagrams crafted for learning.',
          deliverables: ['Custom Character Library', 'Isometric Vector Assets', 'Scalable SVG Icons']
        },
        {
          title: 'Professional Voiceover & Audio Design',
          desc: 'Native-speaker voice talent, sound effects, and audio balancing engineered for clarity.',
          deliverables: ['Studio-Mastered Audio Files', 'Multi-Accent Voice Options', 'Clean VTT Subtitles']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Brand & Visual Style Guide', description: 'Establishing character proportions, color palettes, and illustration standards.' },
      { step: '02', title: 'Concept Sketching & Asset Creation', description: 'Producing custom vector illustrations and interactive UI components.' },
      { step: '03', title: 'SVG Optimization & Audio Mastering', description: 'Compressing vectors for lightning-fast mobile loading and mastering voice tracks.' },
      { step: '04', title: 'Integration & Course Testing', description: 'Integrating media into HTML5 courseware and verifying high-DPI display fidelity.' }
    ],
    standardsAndTech: {
      standards: ['SVG Vector Standards', 'High-DPI Retina Ready', 'WCAG Color Contrast', 'Audio EBU R128'],
      platforms: ['Adobe Illustrator', 'Figma', 'Adobe Audition', 'Pro Tools']
    },
    useCases: [
      { sector: 'Global Retail', scenario: 'Brand Identity & Custom Character Library for 80 Modules', impact: 'Unified visual branding across 4 geographic regions.' }
    ],
    relatedServices: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Motion Graphics & Visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia' }
    ],
    faqs: [
      { question: 'Can you match our existing corporate brand guidelines?', answer: 'Yes. We ingest your corporate brand guidelines, color tokens, and typography to create illustration and media systems that feel 100% native to your organization.' }
    ]
  },

  'motion-graphics': {
    title: 'Motion Graphics & Visual Effects',
    category: 'Multimedia & Creative',
    tagline: 'Dynamic kinetic typography, UI animations, and high-impact visual storytelling.',
    heroDescription: 'HexaLearn crafts sophisticated motion graphics, kinetic typography, and interface micro-animations that simplify abstract concepts and elevate corporate storytelling.',
    businessProblem: {
      heading: 'Simplifying Complex, Abstract Data & Technical Concepts',
      description: 'Static slides and dry voiceovers fail to explain intricate business models, data flows, and abstract technical concepts to busy stakeholders and learners.',
      painPoints: [
        'High cognitive drop-off during data-heavy executive presentations.',
        'Difficulty explaining multi-step cloud data flows or financial algorithms.',
        'Lack of dynamic visual polish in digital product demos.'
      ]
    },
    whatWeProvide: {
      heading: 'Dynamic Motion Storytelling',
      description: 'Kinetic animations that capture attention and clarify complexity.',
      offerings: [
        {
          title: 'Kinetic Typography & Infographic Animation',
          desc: 'Transforming statistics, market research, and strategic pillars into fluid visual sequences.',
          deliverables: ['4K/1080p Rendered Video', 'Transparent Lottie Animations', 'Editable After Effects Assets']
        },
        {
          title: 'UI/UX Product Demo Motion Graphics',
          desc: 'High-fidelity motion captures showcasing software functionality with smooth pan-and-zoom pacing.',
          deliverables: ['Product Walkthrough Videos', 'Marketing Feature Teasers', 'Interactive Web Lottie Files']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Scriptwriting & Motion Storyboard', description: 'Drafting kinetic pacing, visual metaphors, and style frames in Figma.' },
      { step: '02', title: 'Vector Asset Preparation', description: 'Layering and rigging illustration assets for animation in After Effects.' },
      { step: '03', title: 'Animation & Sound Design', description: 'Animating fluid easing curves, visual effects, and synchronized audio.' },
      { step: '04', title: 'Multi-Format Render & Compression', description: 'Outputting optimized MP4, WebM, and Lottie JSON formats.' }
    ],
    standardsAndTech: {
      standards: ['4K / 60 FPS Standards', 'Lottie Web Animation', 'H.264 / H.265 / ProRes', 'WCAG Subtitles'],
      platforms: ['Adobe After Effects', 'Cinema 4D', 'Lottie / Bodymovin', 'Adobe Premiere Pro']
    },
    useCases: [
      { sector: 'Cybersecurity Enterprise', scenario: 'Zero-Trust Architecture Explainer Animation', impact: 'Achieved 4x higher social engagement and 85% video completion rate.' }
    ],
    relatedServices: [
      { name: 'Animated Explainer Videos', slug: '/services/multimedia/explainer-videos', category: 'Multimedia' },
      { name: '3D Product & Industrial Animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' }
    ],
    faqs: [
      { question: 'Can motion graphics be delivered as lightweight web code instead of video?', answer: 'Yes. We build lightweight Lottie JSON animations that render natively via SVG and JavaScript on your website with zero buffering.' }
    ]
  },

  'explainer-videos': {
    title: 'Animated Explainer Videos',
    category: 'Multimedia & Creative',
    tagline: 'Compelling 60–90 second 2D/3D animated videos that drive rapid comprehension and buy-in.',
    heroDescription: 'HexaLearn produces premium animated explainer videos that distill complex software products, organizational changes, and business value propositions into engaging, high-conversion narratives.',
    businessProblem: {
      heading: 'Engaging Busy Decision-Makers in Under 90 Seconds',
      description: 'Long technical whitepapers and complex slide decks rarely get read. Enterprises need concise, memorable visual stories to explain new initiatives, products, and organizational changes.',
      painPoints: [
        'Low prospect engagement with dense text-heavy marketing pages.',
        'Confusion among employees regarding new internal transformation initiatives.',
        'High cost and scheduling complexity of live-action video shoots.'
      ]
    },
    whatWeProvide: {
      heading: 'Turnkey Animated Video Production',
      description: 'End-to-end production from script to final broadcast-ready video.',
      offerings: [
        {
          title: 'Strategic Scriptwriting & Storyboarding',
          desc: 'Punchy, benefit-driven narratives structured around the Hook $\rightarrow$ Problem $\rightarrow$ Solution $\rightarrow$ Action arc.',
          deliverables: ['Two-Column Production Script', 'Full Illustrated Storyboard', 'Voiceover Audition Reel']
        },
        {
          title: 'Custom 2D/3D Character & Motion Build',
          desc: 'Unique character rigs, expressive animation, rich sound effects, and professional voice acting.',
          deliverables: ['Broadcast-Quality MP4/WebM', 'Multi-Language Subtitles', 'Social Aspect Ratio Cuts (16:9, 1:1, 9:16)']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Creative Brief & Concept', description: 'Aligning on core messaging, audience persona, and emotional tone.' },
      { step: '02', title: 'Scriptwriting & Storyboard Approval', description: 'Iterating on dialogue and illustrated visual frames with client team.' },
      { step: '03', title: 'Voiceover & Full Animation Build', description: 'Recording professional voice talent and executing full-motion animation.' },
      { step: '04', title: 'Sound Design & Final Mastering', description: 'Mixing custom sound effects, soundtrack, and closed captions.' }
    ],
    standardsAndTech: {
      standards: ['1080p & 4K Master', 'Stereo & 5.1 Surround', 'Closed Captioning CEA-608 / VTT'],
      platforms: ['Adobe After Effects', 'Illustrator', 'Adobe Audition', 'DaVinci Resolve']
    },
    useCases: [
      { sector: 'Enterprise SaaS', scenario: 'Product Launch Explainer Video for Homepage', impact: '48% increase in demo request conversion.' }
    ],
    relatedServices: [
      { name: 'Motion Graphics & Visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia' },
      { name: 'Corporate Video Production', slug: '/services/multimedia/corporate-video', category: 'Multimedia' }
    ],
    faqs: [
      { question: 'How long does it take to produce a 90-second animated explainer video?', answer: 'Typical turnaround is 3 to 4 weeks, with clear review milestones for script, storyboard, voiceover, and final animation.' }
    ]
  },

  'corporate-video': {
    title: 'Corporate Video Production',
    category: 'Multimedia & Creative',
    tagline: 'High-end executive interviews, live-action training, and company culture films.',
    heroDescription: 'HexaLearn delivers broadcast-quality corporate video production—from leadership keynotes and customer testimonial films to live-action workplace safety and training videos.',
    businessProblem: {
      heading: 'Communicating Executive Vision & Authentic Workplace Reality',
      description: 'Authentic human leadership communication requires high production value. Poor lighting, muddy audio, and amateur editing undermine enterprise authority and brand perception.',
      painPoints: [
        'Low-quality video production undermining internal executive communications.',
        'High cost and logistical complexity of coordinating multi-city filming shoots.',
        'Inefficient post-production cycles delaying critical internal launches.'
      ]
    },
    whatWeProvide: {
      heading: 'Broadcast-Quality Corporate Video',
      description: 'Turnkey live-action production and precision post-production.',
      offerings: [
        {
          title: 'Executive Keynotes & Leadership Interviews',
          desc: 'Cinematic multi-camera filming with professional lighting, teleprompter support, and crystal-clear audio.',
          deliverables: ['4K Multi-Cam Footage', 'Color Graded Master Files', 'Executive Teaser Clips']
        },
        {
          title: 'Live-Action Workplace & Safety Training',
          desc: 'On-location filming capturing authentic workplace procedures, safety protocols, and SOP demonstrations.',
          deliverables: ['Procedural Video Modules', 'Interactive LMS Video Cuts', 'Multi-Language Subtitles']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Pre-Production & Logistics', description: 'Scripting, location scouting, call sheets, and filming permits.' },
      { step: '02', title: 'On-Location Production', description: '4K cinema camera filming with certified directors and audio engineers.' },
      { step: '03', title: 'Post-Production & Color Grading', description: 'Editing, color science in DaVinci Resolve, motion lower thirds, and music.' },
      { step: '04', title: 'Review & Multi-Channel Delivery', description: 'Frame-accurate client review rounds and final LMS/web encoding.' }
    ],
    standardsAndTech: {
      standards: ['4K ProRes / H.264', 'Color Grading ACES / Rec.709', 'EBU R128 Audio Broadcast Standards'],
      platforms: ['Blackmagic Cinema / Sony FX', 'DaVinci Resolve Studio', 'Adobe Premiere Pro', 'Frame.io']
    },
    useCases: [
      { sector: 'Global Financial Services', scenario: 'Annual Executive Leadership Global Keynote', impact: 'Streamed to 35,000 employees globally with 94% approval rating.' }
    ],
    relatedServices: [
      { name: 'Animated Explainer Videos', slug: '/services/multimedia/explainer-videos', category: 'Multimedia' },
      { name: 'Motion Graphics & Visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia' }
    ],
    faqs: [
      { question: 'Can you handle filming across multiple international offices?', answer: 'Yes. Through our global production coordinators in India, the US, and UAE, we coordinate synchronized filming across international office locations.' }
    ]
  },

  // =========================================================================
  // 4. DIGITAL MARKETING & GROWTH (3 Priority Services)
  // =========================================================================
  'enterprise-seo': {
    title: 'Search & AI Visibility (Enterprise SEO)',
    category: 'Digital Marketing & Growth',
    tagline: 'Technical enterprise search engine optimization, AI search readiness, and organic growth.',
    heroDescription: 'HexaLearn engineers high-performance technical SEO architectures, entity optimization, and Generative Engine Optimization (GEO)—ensuring your brand dominates Google and generative AI search (ChatGPT, Gemini, Perplexity).',
    businessProblem: {
      heading: 'Navigating Search Disruption in the Age of Generative AI Search',
      description: 'Traditional keyword stuffing is obsolete. Search is shifting toward AI summaries and entity citation. Enterprises without technical site health and semantic authority disappear from buyer discovery.',
      painPoints: [
        'Declining organic traffic due to Google AI Overviews and algorithm updates.',
        'Technical site issues (poor Core Web Vitals, indexation bloat) suppressing rankings.',
        'Lack of presence when enterprise buyers query generative AI search assistants.'
      ]
    },
    whatWeProvide: {
      heading: 'Next-Generation Enterprise Search Strategy',
      description: 'Combining core technical SEO rigor with cutting-edge AI Generative Engine Optimization.',
      offerings: [
        {
          title: 'Deep Technical SEO & Core Web Vitals Audit',
          desc: 'Architecting crawl budgets, schema markup (JSON-LD), server-side rendering, and performance tuning.',
          deliverables: ['Technical SEO Code Remediation', 'Comprehensive Schema Architecture', 'Core Web Vitals Pass Guarantee']
        },
        {
          title: 'Generative Engine Optimization (GEO & AI Search)',
          desc: 'Structuring entity authority so your brand is cited by ChatGPT, Perplexity, and Google AI Overviews.',
          deliverables: ['Entity Knowledge Graph Setup', 'AI Citation Indexing Strategy', 'Semantic Topical Authority Map']
        },
        {
          title: 'B2B High-Intent Keyword Architecture',
          desc: 'Targeting commercial enterprise buyer queries that drive qualified RFP inquiries rather than vanity traffic.',
          deliverables: ['Buyer-Intent Keyword Research', 'Content Gap Analysis Matrix', 'Monthly Competitor Tracking']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Technical Architecture & Crawl Audit', description: 'Deep audit using Screaming Frog, Google Search Console, and Lighthouse.' },
      { step: '02', title: 'Schema & Entity Optimization', description: 'Deploying structured data across organization, service, and article entities.' },
      { step: '03', title: 'Topical Authority Content Strategy', description: 'Publishing comprehensive pillar pages that answer complex buyer questions.' },
      { step: '04', title: 'AI Citation & Performance Tracking', description: 'Monitoring traditional SERPs and generative AI answer engine citations.' }
    ],
    standardsAndTech: {
      standards: ['Google Search Essentials', 'Schema.org JSON-LD', 'Core Web Vitals (INP, LCP, CLS)', 'GEO Best Practices'],
      platforms: ['Ahrefs', 'Semrush', 'Screaming Frog SEO Spider', 'Google Search Console', 'Google Analytics 4']
    },
    useCases: [
      { sector: 'B2B Enterprise SaaS', scenario: 'Global Organic Visibility Overhaul', impact: '215% increase in high-intent organic demo inquiries within 6 months.' }
    ],
    relatedServices: [
      { name: 'Content & Thought Leadership', slug: '/services/marketing/content-strategy', category: 'Digital Marketing' },
      { name: 'Conversion & Growth Optimization', slug: '/services/marketing/cro', category: 'Digital Marketing' }
    ],
    faqs: [
      { question: 'What is Generative Engine Optimization (GEO)?', answer: 'GEO optimizes your brand’s content structure, citation footprint, and semantic data so that AI models like ChatGPT, Perplexity, and Google AI Overviews cite your company as the authoritative answer to enterprise buyer prompts.' }
    ]
  },

  'content-strategy': {
    title: 'Content & Thought Leadership',
    category: 'Digital Marketing & Growth',
    tagline: 'Authoritative whitepapers, executive playbooks, and research-backed thought leadership.',
    heroDescription: 'HexaLearn researches, authors, and distributes deep thought leadership content—establishing your enterprise as the undisputed authority in your category and nurturing high-value accounts.',
    businessProblem: {
      heading: 'Standing Out Against Low-Quality Automated AI Content Floods',
      description: 'The web is flooded with generic AI content. Enterprise buyers ignore shallow blog posts and seek out original research, rigorous peer benchmarks, and deep technical perspectives.',
      painPoints: [
        'Low engagement and zero lead attribution from surface-level blog writing.',
        'Lack of technical depth in outsourced agency marketing writing.',
        'Difficulty establishing executive credibility in competitive enterprise categories.'
      ]
    },
    whatWeProvide: {
      heading: 'Executive-Grade Content Creation',
      description: 'Deep technical writing authored by subject matter specialists.',
      offerings: [
        {
          title: 'Executive Whitepapers & Industry Reports',
          desc: 'Original research, industry benchmarking surveys, and data-dense executive PDF reports.',
          deliverables: ['Full Research Whitepapers', 'Executive Summary Teasers', 'Gated Lead Generation Landing Pages']
        },
        {
          title: 'Technical Thought Leadership Articles',
          desc: 'In-depth architectural analyses, engineering case breakdowns, and strategic commentary.',
          deliverables: ['Long-Form Pillar Articles', 'LinkedIn Thought Leadership Posts', 'Subject Matter Expert Interviews']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Topical Domain Research', description: 'Identifying high-value enterprise knowledge gaps and competitor blind spots.' },
      { step: '02', title: 'SME Interview & Data Synthesis', description: 'Conducting in-depth briefings with technical and business leaders.' },
      { step: '03', title: 'Drafting & Editorial Review', description: 'Crafting rigorous, clear prose supported by data graphics and citations.' },
      { step: '04', title: 'Distribution & Lead Capture Setup', description: 'Deploying gated PDF assets, email nurture campaigns, and social promotion.' }
    ],
    standardsAndTech: {
      standards: ['Editorial AP Stylebook', 'Primary Research Standards', 'Search-Optimized Semantic Writing'],
      platforms: ['HubSpot CMS', 'WordPress', 'Adobe InDesign', 'Clearscope', 'Grammarly Business']
    },
    useCases: [
      { sector: 'EdTech Venture', scenario: 'State of Enterprise Learning 40-Page Industry Report', impact: 'Generated 1,400+ qualified enterprise lead downloads in 60 days.' }
    ],
    relatedServices: [
      { name: 'Search & AI Visibility', slug: '/services/marketing/enterprise-seo', category: 'Digital Marketing' },
      { name: 'Conversion & Growth Optimization', slug: '/services/marketing/cro', category: 'Digital Marketing' }
    ],
    faqs: [
      { question: 'Who actually writes the technical thought leadership content?', answer: 'Our content team consists of experienced enterprise technology writers and subject matter editors with deep backgrounds in corporate software, instructional design, and cloud architectures.' }
    ]
  },

  'cro': {
    title: 'Conversion & Growth Optimization (CRO)',
    category: 'Digital Marketing & Growth',
    tagline: 'Scientific A/B testing, user journey audits, and high-conversion landing page architectures.',
    heroDescription: 'HexaLearn optimizes enterprise digital touchpoints through quantitative analytics, behavioral heatmaps, and rigorous multivariate testing—turning passive site visitors into qualified consultation requests.',
    businessProblem: {
      heading: 'Eliminating High Drop-Off Rates on High-Traffic Enterprise Portals',
      description: 'Driving expensive traffic to confusing, high-friction landing pages wastes marketing budget. Small friction points in layout or CTA hierarchy dramatically reduce enterprise lead flow.',
      painPoints: [
        'High visitor traffic resulting in disappointingly low consultation request volume.',
        'Ambiguous CTA hierarchy confusing high-intent C-suite decision-makers.',
        'Lack of data-backed insights on where prospective buyers abandon the funnel.'
      ]
    },
    whatWeProvide: {
      heading: 'Data-Driven Conversion Engineering',
      description: 'Transforming website visitors into qualified executive leads.',
      offerings: [
        {
          title: 'Full-Funnel UX & Conversion Audit',
          desc: 'Deep quantitative analysis of scroll maps, click heatmaps, and funnel drop-off points.',
          deliverables: ['Heuristic Evaluation Report', 'Form Abandonment Analysis', 'UX Friction Elimination Matrix']
        },
        {
          title: 'Scientific A/B & Multivariate Testing',
          desc: 'Designing and deploying statistical experiments testing value propositions, layouts, and CTAs.',
          deliverables: ['A/B Testing Hypothesis Roadmap', 'Custom Variant Development', 'Statistically Significant Post-Mortems']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Quantitative & Qualitative Audit', description: 'Reviewing GA4 event funnels, Hotjar heatmaps, and user session recordings.' },
      { step: '02', title: 'Hypothesis Formulation', description: 'Prioritizing test concepts using the ICE (Impact, Confidence, Ease) scoring framework.' },
      { step: '03', title: 'Variant Build & Execution', description: 'Developing lightweight frontend code variants without affecting site performance.' },
      { step: '04', title: 'Analysis & Permanent Promotion', description: 'Promoting winning variants to production code with verified ROI reporting.' }
    ],
    standardsAndTech: {
      standards: ['Bayesian / Frequentist Statistics', 'WCAG 2.1 Form Accessibility', 'Zero-Flicker Scripting'],
      platforms: ['Google Optimize / VWO', 'Hotjar / Microsoft Clarity', 'Google Analytics 4', 'Mixpanel']
    },
    useCases: [
      { sector: 'Enterprise Learning Platform', scenario: 'Demo Request Funnel Optimization', impact: '64% increase in completed enterprise consultation bookings.' }
    ],
    relatedServices: [
      { name: 'UI/UX Design & Prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia' },
      { name: 'Search & AI Visibility', slug: '/services/marketing/enterprise-seo', category: 'Digital Marketing' }
    ],
    faqs: [
      { question: 'How much traffic do we need to run meaningful CRO experiments?', answer: 'While high-traffic sites benefit from statistical A/B testing, lower-traffic B2B sites benefit enormously from heuristic UX audits, form simplification, and qualitative friction elimination.' }
    ]
  },

  // =========================================================================
  // 5. QA & QUALITY ENGINEERING (5 Priority Services)
  // =========================================================================
  'test-automation': {
    title: 'Test Automation Engineering',
    category: 'QA & Quality Engineering',
    tagline: 'End-to-end automated test suites, CI/CD regression gates, and multi-platform validation.',
    heroDescription: 'HexaLearn builds robust automated testing frameworks using Playwright, Cypress, and Selenium—accelerating software release cycles while ensuring zero regressions across web, mobile, and LMS portals.',
    businessProblem: {
      heading: 'Eliminating Manual Testing Bottlenecks & Late-Stage Production Bugs',
      description: 'Relying exclusively on manual testing creates release bottlenecks, burns budget, and allows critical regression bugs to slip into enterprise production environments.',
      painPoints: [
        'Slow release cycles delayed by days of repetitive manual regression testing.',
        'High cost of fixing defects discovered late in production rather than during build.',
        'Flaky automated scripts that deliver false positives and waste engineering time.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise Test Automation Frameworks',
      description: 'Robust, maintainable test architectures integrated directly into CI/CD.',
      offerings: [
        {
          title: 'End-to-End (E2E) Browser & UI Automation',
          desc: 'Playwright and Cypress frameworks testing complex user journeys across Chrome, Safari, Firefox, and Edge.',
          deliverables: ['Maintainable Page Object Model (POM) Code', 'Parallel Test Execution Config', 'Visual Regression Snapshot Tests']
        },
        {
          title: 'API & Microservice Test Automation',
          desc: 'Automated REST and GraphQL integration tests verifying response schemas, status codes, and latency.',
          deliverables: ['Postman / Newman CI Suites', 'REST-Assured Automation Scripts', 'Mock API Test Servers']
        },
        {
          title: 'CI/CD Pipeline Integration & Quality Gates',
          desc: 'Embedding automated tests into GitHub Actions, GitLab CI, and Jenkins with automated slack alerts.',
          deliverables: ['Automated PR Quality Gates', 'Allure HTML Test Reports', 'Failed Test Video & Screenshot Artifacts']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Test Automation Assessment', description: 'Evaluating application architecture, stable selectors, and high-ROI test paths.' },
      { step: '02', title: 'Framework Architecture & Setup', description: 'Building the modular Page Object Model framework with environment parameterization.' },
      { step: '03', title: 'Automated Script Authoring', description: 'Writing clean, deterministic test scripts covering critical business happy and edge paths.' },
      { step: '04', title: 'CI/CD Pipeline Integration', description: 'Configuring parallel execution on pull requests with automated test report generation.' }
    ],
    standardsAndTech: {
      standards: ['ISO 9001:2015 Quality Process', 'ISTQB Automation Standards', 'Page Object Model (POM)', 'Shift-Left QA'],
      platforms: ['Playwright', 'Cypress', 'Selenium WebDriver', 'Appium (Mobile)', 'Postman / Newman', 'GitHub Actions']
    },
    useCases: [
      { sector: 'Global SaaS LMS', scenario: 'Automated Regression Suite (1,200 Tests)', impact: 'Cut regression cycle from 4 days to 28 minutes with 99.4% test stability.' }
    ],
    relatedServices: [
      { name: 'Functional & Exploratory Testing', slug: '/services/qa/functional-testing', category: 'QA' },
      { name: 'Mobile & Web App Testing', slug: '/services/qa/app-testing', category: 'QA' },
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' }
    ],
    faqs: [
      { question: 'Do you build test frameworks that our internal team can maintain?', answer: 'Yes. We build clean, documented frameworks using industry standards like TypeScript and Playwright, and provide complete documentation and training for your internal QA team.' }
    ]
  },

  'functional-testing': {
    title: 'Functional & Exploratory Testing',
    category: 'QA & Quality Engineering',
    tagline: 'Comprehensive manual testing, edge-case discovery, and user journey validation.',
    heroDescription: 'HexaLearn provides deep functional and exploratory testing led by ISTQB-certified quality engineers—uncovering complex usability defects and business-logic flaws that automated scripts miss.',
    businessProblem: {
      heading: 'Catching Critical Business-Logic Errors Before Your Users Do',
      description: 'Automated tests only check for what they are programmed to find. Complex enterprise workflows, permission boundaries, and real-world user behaviors require nuanced human analytical testing.',
      painPoints: [
        'Nuanced edge-case bugs causing data corruption in multi-step enterprise workflows.',
        'Inconsistent behavior across different user permission tiers and custom roles.',
        'Poor defect documentation that causes frustration between QA and development squads.'
      ]
    },
    whatWeProvide: {
      heading: 'Meticulous Functional QA Rigor',
      description: 'Systematic test plan coverage combined with creative exploratory testing.',
      offerings: [
        {
          title: 'Structured Test Case Authoring & Execution',
          desc: 'Comprehensive test suites covering positive, negative, boundary-value, and edge-case scenarios.',
          deliverables: ['Detailed Test Plans in Jira/TestRail', 'Requirements Traceability Matrix (RTM)', 'Step-by-Step Defect Reports']
        },
        {
          title: 'Risk-Based Exploratory Testing Charters',
          desc: 'Unscripted, analytical testing focused on stress-testing complex logic and user session interruptions.',
          deliverables: ['Exploratory Session Charters', 'Edge-Case Discovery Logs', 'Usability Friction Reports']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Requirements & User Story Analysis', description: 'Reviewing functional specifications to identify ambiguous acceptance criteria.' },
      { step: '02', title: 'Test Case & Matrix Development', description: 'Drafting comprehensive test matrices mapping all user roles and permissions.' },
      { step: '03', title: 'Rigorous Execution & Defect Triage', description: 'Executing tests, logging reproduction steps with video evidence, and triaging with devs.' },
      { step: '04', title: 'Sign-Off & ISO Release Audit', description: 'Generating final QA sign-off metrics and ISO 9001 compliance documentation.' }
    ],
    standardsAndTech: {
      standards: ['ISTQB Certified Methodologies', 'ISO 9001:2015 Process Control', 'Requirements Traceability (RTM)'],
      platforms: ['Jira / Xray', 'TestRail', 'Zephyr', 'BrowserStack', 'Charles Proxy']
    },
    useCases: [
      { sector: 'Banking & Financial Software', scenario: 'Core Transaction Engine Functional Testing', impact: 'Zero critical defects identified during UAT by client executive stakeholders.' }
    ],
    relatedServices: [
      { name: 'Test Automation Engineering', slug: '/services/qa/test-automation', category: 'QA' },
      { name: 'Mobile & Web App Testing', slug: '/services/qa/app-testing', category: 'QA' }
    ],
    faqs: [
      { question: 'How quickly can your QA team integrate into our development sprints?', answer: 'Our QA squads can onboard and begin sprint test authoring within 48 to 72 hours, integrating seamlessly into your Jira, Slack, and agile standup cadences.' }
    ]
  },

  'app-testing': {
    title: 'Mobile & Web Application QA',
    category: 'QA & Quality Engineering',
    tagline: 'Multi-device real-hardware testing across iOS, Android, macOS, and Windows platforms.',
    heroDescription: 'HexaLearn tests mobile and responsive web applications across a vast laboratory of real physical devices, operating systems, and network conditions—guaranteeing flawless performance everywhere.',
    businessProblem: {
      heading: 'Overcoming Device Fragmentation & Environmental Flaws',
      description: 'With thousands of unique mobile device models, screen resolutions, and OS versions, testing on simulators alone leads to frequent mobile crashes and store review rejections.',
      painPoints: [
        'App store rejection due to unexpected crashes on specific OS versions or tablet sizes.',
        'Touch gesture responsiveness and layout breakage on smaller mobile screens.',
        'Data loss when mobile network switches between Wi-Fi and intermittent cellular data.'
      ]
    },
    whatWeProvide: {
      heading: 'Comprehensive Real-Device Testing Lab',
      description: 'Physical hardware verification across all major operating systems.',
      offerings: [
        {
          title: 'Real Physical Device Matrix Testing',
          desc: 'Testing across flagship, mid-tier, and budget iOS and Android smartphones and tablets.',
          deliverables: ['50+ Physical Device Coverage Matrix', 'Crash Log Analysis (Xcode/Android Studio)', 'OS Fragmentation Audit']
        },
        {
          title: 'Network Interruption & Battery Impact Testing',
          desc: 'Simulating 3G/4G/5G latency, offline caching recovery, background sync, and power drain.',
          deliverables: ['Network Simulation Benchmark', 'Battery & Memory Profiling Report', 'Offline Data Integrity Audit']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Target Audience Hardware Profiling', description: 'Identifying the exact device and OS market share of your user base.' },
      { step: '02', title: 'Device Matrix Execution', description: 'Running structured test cycles on physical hardware and cloud device farms.' },
      { step: '03', title: 'Performance & Crash Diagnostics', description: 'Capturing memory leaks, CPU spikes, and stack traces.' },
      { step: '04', title: 'App Store Submission Readiness Check', description: 'Auditing against Apple App Store and Google Play compliance guidelines.' }
    ],
    standardsAndTech: {
      standards: ['Apple App Store Review Guidelines', 'Google Play Quality Guidelines', 'ISO 9001:2015'],
      platforms: ['BrowserStack Real Device Cloud', 'Sauce Labs', 'Xcode Instruments', 'Android Studio Profiler']
    },
    useCases: [
      { sector: 'Field Service Logistics', scenario: 'Offline Mobile Inspection App Testing', impact: 'Achieved 100% data sync accuracy across 8,000 field technicians in low-signal areas.' }
    ],
    relatedServices: [
      { name: 'Mobile App Development', slug: '/services/software/mobile-apps', category: 'Software' },
      { name: 'Test Automation Engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    faqs: [
      { question: 'Do you test on real physical devices or just emulators?', answer: 'We test on physical hardware devices and certified real-device cloud grids (BrowserStack, Sauce Labs) to accurately catch real-world camera, battery, and sensor behaviors.' }
    ]
  },

  'ai-testing': {
    title: 'AI Model & RAG Output Testing',
    category: 'QA & Quality Engineering',
    tagline: 'Hallucination testing, prompt injection security, and semantic output accuracy validation.',
    heroDescription: 'HexaLearn evaluates and stress-tests enterprise generative AI and RAG applications—measuring retrieval precision, toxicity, prompt injection vulnerabilities, and factual accuracy with human rigor.',
    businessProblem: {
      heading: 'Protecting Enterprise Integrity Against AI Hallucination & Security Breaches',
      description: 'Deploying generative AI without systematic testing exposes organizations to fabricated factual statements, reputational damage, toxic responses, and jailbreak security exploits.',
      painPoints: [
        'AI assistants hallucinating false technical data in customer-facing portals.',
        'Prompt injection vulnerabilities allowing bad actors to bypass safety filters.',
        'Lack of quantitative metrics to evaluate whether prompt updates improved accuracy.'
      ]
    },
    whatWeProvide: {
      heading: 'Rigorous Enterprise AI Quality Engineering',
      description: 'Quantitative benchmarks and adversarial red-teaming for LLM systems.',
      offerings: [
        {
          title: 'Semantic Accuracy & Hallucination Benchmarking',
          desc: 'Evaluating RAG output against ground-truth datasets using Ragas, BERTScore, and human grading.',
          deliverables: ['Faithfulness & Answer Relevance Scores', 'Ground-Truth Test Datasets', 'Retrieval Context Precision Audit']
        },
        {
          title: 'Adversarial Prompt Injection & Red-Teaming',
          desc: 'Systematic penetration testing against jailbreaks, system prompt extraction, and PII leakage.',
          deliverables: ['AI Vulnerability Audit Report', 'Toxicity & Bias Assessment', 'Guardrail Hardening Rules']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Ground-Truth Dataset Construction', description: 'Curating verified question-and-answer pairs across domain knowledge.' },
      { step: '02', title: 'Automated Evaluation Suite Run', description: 'Measuring context precision, recall, and answer faithfulness across LLM iterations.' },
      { step: '03', title: 'Adversarial Red-Team Testing', description: 'Simulating deliberate prompt attacks and jailbreak attempts.' },
      { step: '04', title: 'Guardrail Calibration', description: 'Refining confidence thresholds and fallback handoffs to human experts.' }
    ],
    standardsAndTech: {
      standards: ['OWASP Top 10 for LLM Applications', 'NIST AI Risk Management Framework', 'ISO 27001 Data Privacy'],
      platforms: ['Ragas Framework', 'DeepEval', 'Promptfoo', 'LangSmith', 'TruLens', 'Python Custom Test Suites']
    },
    useCases: [
      { sector: 'Pharmaceutical Enterprise', scenario: 'Clinical Trial RAG Knowledge Bot Audit', impact: 'Reduced hallucination rate from 7.4% to 0.08% with 100% citation verification.' }
    ],
    relatedServices: [
      { name: 'AI Application & RAG Development', slug: '/services/software/ai-applications', category: 'Software' },
      { name: 'Test Automation Engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    faqs: [
      { question: 'What metrics do you use to evaluate RAG systems?', answer: 'We evaluate using industry standards including Context Precision, Context Recall, Faithfulness (groundedness in source document), and Answer Relevance using automated frameworks combined with SME spot-checking.' }
    ]
  },

  'accessibility-testing': {
    title: 'Accessibility & WCAG 2.1 AA Testing',
    category: 'QA & Quality Engineering',
    tagline: 'Certified Section 508, ADA Title III, and WCAG 2.1 AA auditing with native assistive users.',
    heroDescription: 'HexaLearn conducts comprehensive digital accessibility audits across web, mobile, and LMS portals—delivering legally defensible VPAT documentation and actionable code-level remediation guidance.',
    businessProblem: {
      heading: 'Ensuring Complete Legal Compliance and Digital Accessibility for All',
      description: 'Inaccessible enterprise software and learning portals violate global compliance laws, alienate employees with disabilities, and trigger costly ADA Title III lawsuits.',
      painPoints: [
        'Automated scanners catch only ~30% of actual accessibility barriers.',
        'Keyboard traps and missing ARIA landmarks blocking screen-reader users.',
        'Inability to produce certified VPAT documents required for enterprise and public RFPs.'
      ]
    },
    whatWeProvide: {
      heading: 'Comprehensive Accessibility Audits & VPAT Certification',
      description: 'Combining automated scans with deep manual assistive technology evaluation.',
      offerings: [
        {
          title: 'Manual Assistive Technology Auditing',
          desc: 'Real-world testing with JAWS, NVDA, VoiceOver, TalkBack, and zoom magnification software.',
          deliverables: ['Screen Reader Compatibility Audit', 'Keyboard Navigation Mapping', 'Color Contrast & Focus Ring Scan']
        },
        {
          title: 'Certified VPAT (Voluntary Product Accessibility Template)',
          desc: 'Legally vetted ACR/VPAT reports meeting Section 508 and WCAG 2.1 AA procurement standards.',
          deliverables: ['Official VPAT 2.4 Document', 'Detailed Issue Remediation Code Snippets', 'Post-Fix Re-Testing Sign-Off']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Automated Codebase Scan', description: 'Running automated scans with axe-core to catch baseline markup and contrast issues.' },
      { step: '02', title: 'Manual Screen Reader & Keyboard Audit', description: 'Testing every user flow using JAWS, NVDA, and VoiceOver without mouse input.' },
      { step: '03', title: 'Remediation Roadmap Delivery', description: 'Providing exact HTML/CSS/ARIA code snippets to your engineering team.' },
      { step: '04', title: 'VPAT Certification & Compliance Sign-Off', description: 'Executing validation re-tests and issuing official VPAT compliance documentation.' }
    ],
    standardsAndTech: {
      standards: ['WCAG 2.1 Level A & AA', 'Section 508', 'ADA Title III', 'EN 301 549', 'VPAT 2.4 Format'],
      platforms: ['axe-core DevTools', 'JAWS', 'NVDA', 'Apple VoiceOver', 'WAVE', 'Lighthouse Accessibility']
    },
    useCases: [
      { sector: 'Global EdTech Provider', scenario: 'Enterprise LMS Portal VPAT Certification', impact: 'Achieved 100% compliance clearance to bid on $2.4M state government RFP.' }
    ],
    relatedServices: [
      { name: 'Accessibility & WCAG Compliance', slug: '/services/elearning/accessibility', category: 'eLearning' },
      { name: 'Functional & Exploratory Testing', slug: '/services/qa/functional-testing', category: 'QA' }
    ],
    faqs: [
      { question: 'Why is automated accessibility scanning not enough on its own?', answer: 'Automated scanners only detect approximately 30-40% of WCAG criteria (such as missing alt tags or contrast). Complex issues like logical tab sequence, screen-reader focus management, and dynamic ARIA live-regions require skilled manual testing.' }
    ]
  }
};
