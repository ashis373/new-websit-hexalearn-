export type GlossaryCategory =
  | 'Learning Standards'
  | 'Learning Technology'
  | 'Accessibility & Quality'
  | 'AI & Enterprise Data'
  | 'Security & Identity';

export interface GlossaryTerm {
  id: string;
  term: string;
  acronym?: string;
  category: GlossaryCategory;
  shortDefinition: string;
  fullExplanation: string;
  keyFeatures: string[];
  standardsBody?: string;
  relatedTerms?: string[];
  relatedServices?: {
    name: string;
    slug: string;
  }[];
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'Learning Standards',
  'Learning Technology',
  'Accessibility & Quality',
  'AI & Enterprise Data',
  'Security & Identity'
];

export const GLOSSARY_TERMS_DATA: GlossaryTerm[] = [
  // =========================================================================
  // 1. LEARNING STANDARDS (12 Terms)
  // =========================================================================
  {
    id: 'scorm',
    term: 'Shareable Content Object Reference Model',
    acronym: 'SCORM',
    category: 'Learning Standards',
    shortDefinition: 'The foundational technical specification enabling interoperability between digital eLearning content packages and Learning Management Systems.',
    fullExplanation: 'SCORM defines how client-side courseware packages communicate with an LMS runtime environment via JavaScript API adapters. It standardizes course packaging (ZIP manifests), launch behavior, sequencing, score reporting, and completion status.',
    keyFeatures: [
      'Standardized ZIP content packaging (Imsmanifest.Xml)',
      'Deterministic LMS session tracking (Cmi.Core data model)',
      'Universal compatibility across traditional corporate LMS platforms',
      'Browser-based runtime API communication'
    ],
    standardsBody: 'Advanced Distributed Learning (ADL) Initiative',
    relatedTerms: ['SCORM 1.2', 'SCORM 2004', 'xAPI', 'cmi5', 'AICC'],
    relatedServices: [
      { name: 'Custom learning development', slug: '/services/elearning/custom-elearning' },
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi' }
    ]
  },
  {
    id: 'scorm-12',
    term: 'SCORM 1.2 Specification',
    acronym: 'SCORM 1.2',
    category: 'Learning Standards',
    shortDefinition: 'The most universally deployed legacy eLearning standard, focusing on baseline lesson completion, pass/fail status, and score recording.',
    fullExplanation: 'Published in 2001, SCORM 1.2 remains the baseline compatibility standard for global corporate LMS platforms. It restricts suspend data to 4,096 characters and uses a simplified cmi.core data model for lesson status tracking.',
    keyFeatures: [
      'Universal compatibility across 99% of global LMS platforms',
      '4KB suspend data limit for bookmarking complex interactions',
      'Single-tier objective and score evaluation structure',
      'Lightweight JavaScript runtime API'
    ],
    standardsBody: 'ADL Initiative',
    relatedTerms: ['SCORM', 'SCORM 2004', 'xAPI', 'cmi5'],
    relatedServices: [
      { name: 'Content & course modernization', slug: '/services/elearning/content-conversion' }
    ]
  },
  {
    id: 'scorm-2004',
    term: 'SCORM 2004 (4th Edition)',
    acronym: 'SCORM 2004',
    category: 'Learning Standards',
    shortDefinition: 'An enhanced iteration of SCORM introducing advanced sequencing, navigation rules, granular interaction tracking, and expanded suspend data.',
    fullExplanation: 'SCORM 2004 introduced the Sequencing and Navigation (SN) specification, enabling branching learning paths governed by learner performance, alongside 64,000-character suspend data limits and distinct completion vs. success status flags.',
    keyFeatures: [
      'Sequencing & navigation (SN) Engine for branching paths',
      'Expanded suspend data buffer (64,000 characters)',
      'Separation of completion status from pass/fail success status',
      'Granular interaction-level question scoring and latency capture'
    ],
    standardsBody: 'ADL Initiative',
    relatedTerms: ['SCORM', 'SCORM 1.2', 'xAPI', 'cmi5'],
    relatedServices: [
      { name: 'Scenario-based elearning', slug: '/services/elearning/scenario-based' }
    ]
  },
  {
    id: 'xapi',
    term: 'Experience API (Tin Can API)',
    acronym: 'xAPI',
    category: 'Learning Standards',
    shortDefinition: 'A modern, flexible specification designed to capture learning activities across any digital environment using standardized JSON statement streams.',
    fullExplanation: 'xAPI decouples learning activity tracking from browser-bound LMS platforms. It records human experiences across mobile apps, VR/AR simulations, software tools, games, and physical sensors using standardized "Actor-Verb-Object" JSON tuples transmitted directly to a Learning Record Store (LRS).',
    keyFeatures: [
      'Actor-verb-object semantic statement syntax (JSON)',
      'Tracks experiences outside traditional LMS environments (VR, mobile, web)',
      'Restful HTTP API communication with learning record stores (LRS)',
      'Supports offline activity caching and asynchronous statement dispatch'
    ],
    standardsBody: 'ADL Initiative/IEEE Standard 9274.1.1',
    relatedTerms: ['LRS', 'cmi5', 'SCORM', 'Learning Telemetry'],
    relatedServices: [
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi' },
      { name: 'Learning technology development', slug: '/services/software/learning-technology' }
    ]
  },
  {
    id: 'cmi5',
    term: 'cmi5 Interoperability Profile',
    acronym: 'cmi5',
    category: 'Learning Standards',
    shortDefinition: 'The modern successor to SCORM that combines xAPI statement versatility with structured LMS course launch, credential gating, and session governance.',
    fullExplanation: 'cmi5 serves as the "bridge" specification for modern learning architectures. Known as the contemporary profile for xAPI, it defines standardized rules for how an LMS launches courseware, authorizes secure communication tokens, and captures structured score, completion, and mastery data.',
    keyFeatures: [
      'Combines LMS launch controls with xAPI statement flexibility',
      'Standardized authorization and session handshake token model',
      'Eliminates cross-domain scripting barriers inherent in legacy SCORM',
      'Modern course structure format (XML manifest) With multi-au support'
    ],
    standardsBody: 'AICC/ADL Initiative',
    relatedTerms: ['xAPI', 'SCORM', 'LMS', 'LRS'],
    relatedServices: [
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi' },
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development' }
    ]
  },
  {
    id: 'lti',
    term: 'Learning Tools Interoperability',
    acronym: 'LTI 1.3/Advantage',
    category: 'Learning Standards',
    shortDefinition: 'A secure communication protocol allowing learning platforms to seamlessly launch external third-party digital tools, quizzes, and courseware.',
    fullExplanation: 'LTI establishes a trusted, token-authenticated bridge between Learning Management Systems (LTI Platforms) and external educational software tools (LTI Tools). LTI 1.3 utilizes OAuth 2.0 and OpenID Connect for enterprise-grade security, while LTI Advantage adds grade sync, roster synchronization, and deep linking.',
    keyFeatures: [
      'Oauth 2.0 and openid connect token authentication',
      'Assignment and grade services (AGS) For bidirectional scoring',
      'Names and role provisioning services (NRPS) For roster sync',
      'Deep linking specification for streamlined content insertion'
    ],
    standardsBody: '1EdTech Consortium (formerly IMS Global)',
    relatedTerms: ['LMS', 'VLE', 'SSO', 'QTI', 'Caliper Analytics'],
    relatedServices: [
      { name: 'Course authoring tool development', slug: '/services/software/authoring-tools' },
      { name: 'Custom software development', slug: '/services/software/custom-software' }
    ]
  },
  {
    id: 'qti',
    term: 'Question and Test Interoperability',
    acronym: 'QTI 3.0',
    category: 'Learning Standards',
    shortDefinition: 'An XML/JSON data standard for authoring, packaging, and exchanging assessment questions, quizzes, and rubrics between disparate testing platforms.',
    fullExplanation: 'QTI standardizes how question items, response processing algorithms, scoring rubrics, and feedback prompts are formatted, preventing vendor lock-in when migrating assessment banks across different learning platforms.',
    keyFeatures: [
      'Portable assessment bank data structure across testing systems',
      'Standardized response processing and automated score calculation',
      'Multi-modal question support (Multiple-choice, hot-spot, drag-drop, numeric)',
      'Embedded accessibility and text-to-speech tags for screen readers'
    ],
    standardsBody: '1EdTech Consortium',
    relatedTerms: ['LTI', 'LMS', 'VLE'],
    relatedServices: [
      { name: 'Learning technology development', slug: '/services/software/learning-technology' }
    ]
  },
  {
    id: 'aicc',
    term: 'Aviation Industry Computer-Based Training Committee Standard',
    acronym: 'AICC (CMI-001)',
    category: 'Learning Standards',
    shortDefinition: 'The pioneering 1993 cross-domain specification for computer-based training that introduced the HACP HTTP protocol for LMS communication.',
    fullExplanation: 'AICC CMI-001 pioneered client-to-LMS tracking before SCORM existed. Its major legacy contribution—the HTTP-based AICC/HACP communication model—allowed courseware to be hosted on external content delivery networks (CDNs) while securely posting completion and score parameters to an LMS on a different web domain.',
    keyFeatures: [
      'Http-based AICC/HACP post communication protocol',
      'Native cross-domain content delivery without iframe proxy workarounds',
      'Foundational data model that served as the basis for SCORM cmi.Core',
      'Critical legacy compatibility format for aerospace and industrial training'
    ],
    standardsBody: 'Aviation Industry CBT Committee (AICC)',
    relatedTerms: ['SCORM 1.2', 'cmi5', 'xAPI'],
    relatedServices: [
      { name: 'Content & course modernization', slug: '/services/elearning/content-conversion' }
    ]
  },
  {
    id: 'caliper-analytics',
    term: 'Caliper Analytics Standard',
    acronym: 'Caliper Analytics',
    category: 'Learning Standards',
    shortDefinition: 'An open framework for capturing and exchanging rich learning activity data using standardized Metric Profiles and JSON-LD semantic event envelopes.',
    fullExplanation: 'Developed by 1EdTech, Caliper Analytics provides strict semantic typing for digital learning interactions. It uses Metric Profiles (e.g., ReadingProfile, AssessmentProfile, MediaProfile) to format event telemetry with uniform entity relationships, enabling academic and enterprise data lakes to measure learning engagement with mathematical precision.',
    keyFeatures: [
      'Standardized metric profiles for specific learning interactions (Video, assessment, tool)',
      'Json-__num_0__ semantic web graph format for deep relational querying',
      'Seamless interoperability with LTI 1.3 platforms and institutional data lakes',
      'Strict schema validation ensuring data consistency across disparate edtech vendors'
    ],
    standardsBody: '1EdTech Consortium',
    relatedTerms: ['xAPI', 'LTI 1.3/Advantage', 'LRS', 'Telemetry Streams'],
    relatedServices: [
      { name: 'Learning technology development', slug: '/services/software/learning-technology' },
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi' }
    ]
  },
  {
    id: 'open-badges',
    term: 'Open Badges 3.0 & Verifiable Credentials',
    acronym: 'Open Badges/CLR',
    category: 'Learning Standards',
    shortDefinition: 'A standardized specification for issuing, verifying, and cryptographically signing digital badges, skill micro-credentials, and comprehensive learner records.',
    fullExplanation: 'Open Badges 3.0 aligns digital credentials with the W3C Verifiable Credentials standard. It embeds cryptographic proof of achievement, issuing authority metadata, assessment criteria, and competency alignment directly into verifiable JSON-LD documents that learners can share across HR systems and portfolio networks.',
    keyFeatures: [
      'Cryptographically signed verifiable credentials adhering to W3C standards',
      'Comprehensive learner record (CLR) Compatibility for lifelong skills mapping',
      'Tamper-evident verification without requiring real-time central server lookups',
      'Direct integration with enterprise HR system skills taxonomies and linkedin certifications'
    ],
    standardsBody: '1EdTech Consortium/W3C Alignment',
    relatedTerms: ['LTI', 'LMS', 'RBAC'],
    relatedServices: [
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development' },
      { name: 'Custom software development', slug: '/services/software/custom-software' }
    ]
  },
  {
    id: 'ims-cc',
    term: 'IMS Common Cartridge',
    acronym: 'IMS CC',
    category: 'Learning Standards',
    shortDefinition: 'An open packaging standard that organizes digital course materials, assessments, discussion topics, and LTI links into a single portable zip archive.',
    fullExplanation: 'Common Cartridge provides a universal distribution format for digital curricula, ensuring that publishers and instructional teams can package full course structures—including question banks, reading modules, and external interactive tools—and import them seamlessly into Canvas, Moodle, Blackboard, or custom LMS platforms.',
    keyFeatures: [
      'Standardized ZIP package packaging complete multi-week courses',
      'Embedded QTI assessment items and web links',
      'LTI tool launch configuration embedded directly inside the course manifest',
      'Prevents vendor lock-in during enterprise learning platform migrations'
    ],
    standardsBody: '1EdTech Consortium',
    relatedTerms: ['SCORM', 'LTI', 'QTI'],
    relatedServices: [
      { name: 'Moodle development & plugins', slug: '/services/software/moodle' },
      { name: 'Content & course modernization', slug: '/services/elearning/content-conversion' }
    ]
  },
  {
    id: 'scorm-cmi-datamodel',
    term: 'CMI Data Model & Runtime API Handshake',
    acronym: 'CMI Data Model',
    category: 'Learning Standards',
    shortDefinition: 'The standardized data dictionary and JavaScript API functions (LMSInitialize, LMSSetValue, LMSCommit, LMSFinish) that execute runtime tracking.',
    fullExplanation: 'The CMI (Computer Managed Instruction) Data Model defines the exact syntax for exchanging session telemetry between browser-rendered content and the LMS. Elements like cmi.core.lesson_status, cmi.core.score.raw, cmi.suspend_data, and cmi.interactions allow courses to maintain state and record learner diagnostic data.',
    keyFeatures: [
      'Standardized JavaScript interface (API.Lmsinitialize/api_1484_11.Initialize)',
      'Deterministic status parameters: Completed, incomplete, passed, failed',
      'Detailed interaction tracking: Student responses, correct keys, and latency',
      'Robust error-handling diagnostic codes (Lmsgetlasterror, lmsgeterrorstring)'
    ],
    standardsBody: 'ADL Initiative/AICC Heritage',
    relatedTerms: ['SCORM 1.2', 'SCORM 2004', 'cmi5'],
    relatedServices: [
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi' }
    ]
  },

  // =========================================================================
  // 2. LEARNING TECHNOLOGY (10 Terms)
  // =========================================================================
  {
    id: 'lms',
    term: 'Learning Management System',
    acronym: 'LMS',
    category: 'Learning Technology',
    shortDefinition: 'An enterprise software platform that administers, tracks, delivers, and automates workforce education courses and compliance training programs.',
    fullExplanation: 'An LMS serves as the administrative backbone for corporate learning, handling user authentication, curriculum assignments, progress telemetry, automated compliance reminders, and regulatory audit reporting.',
    keyFeatures: [
      'Role-based catalog administration and audience grouping',
      'Automated compliance recertification and notification workflows',
      'SCORM, xAPI, and cmi5 package ingestion and execution',
      'Enterprise reporting engines and executive analytics dashboards'
    ],
    relatedTerms: ['LXP', 'LRS', 'Headless LMS', 'Multi-Tenant LMS'],
    relatedServices: [
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development' },
      { name: 'Moodle development & plugins', slug: '/services/software/moodle' }
    ]
  },
  {
    id: 'lxp',
    term: 'Learning Experience Platform',
    acronym: 'LXP',
    category: 'Learning Technology',
    shortDefinition: 'A learner-centric portal focusing on personalized skill discovery, social collaboration, AI-driven content curation, and continuous upskilling.',
    fullExplanation: 'Unlike an administrative LMS designed for compliance management, an LXP prioritizes consumer-grade discovery, microlearning feeds, peer knowledge sharing, and recommendation algorithms aligned with individual employee career progression.',
    keyFeatures: [
      'Personalized AI-powered recommendation feeds based on skill goals',
      'Aggregation of internal training, podcasts, videos, and external web content',
      'Social commenting, peer mentoring, and team upskilling channels',
      'Integration with workforce HR system skills frameworks'
    ],
    relatedTerms: ['LMS', 'LRS', 'Microlearning'],
    relatedServices: [
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning' },
      { name: 'UI/UX design & rapid prototyping', slug: '/services/multimedia/ui-ux' }
    ]
  },
  {
    id: 'lrs',
    term: 'Learning Record Store',
    acronym: 'LRS',
    category: 'Learning Technology',
    shortDefinition: 'A high-throughput server repository designed specifically to store, process, and query standardized xAPI activity statements.',
    fullExplanation: 'An LRS acts as the central data lake for learning telemetry. It can operate as a standalone enterprise microservice or embedded inside an LMS, accepting millions of xAPI statements from web apps, mobile tools, and simulators for advanced business intelligence modeling.',
    keyFeatures: [
      'High-speed ingestion of xAPI statement streams (HTTP POST)',
      'Granular statement querying and analytics aggregation (HTTP GET)',
      'Statement forwarding to secondary BI data lakes and ERP systems',
      'Strict conformance with ieee/adl xAPI validation suites'
    ],
    standardsBody: 'ADL Initiative',
    relatedTerms: ['xAPI', 'cmi5', 'Learning Analytics', 'Telemetry Streams'],
    relatedServices: [
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi' },
      { name: 'Custom software development', slug: '/services/software/custom-software' }
    ]
  },
  {
    id: 'headless-lms',
    term: 'Headless LMS Architecture',
    acronym: 'Headless LMS',
    category: 'Learning Technology',
    shortDefinition: 'A decoupled software architecture where backend learning logic is separated from the frontend presentation layer via REST/GraphQL APIs.',
    fullExplanation: 'Headless LMS architectures allow enterprises to build fully bespoke user interfaces in modern frameworks like React, Next.js, or React Native while relying on cloud APIs for enrollment, content delivery, scoring, and certification.',
    keyFeatures: [
      'Complete decoupling of frontend UX from backend data models',
      'GraphQL and REST API-driven content and telemetry delivery',
      'Seamless embedding of learning workflows inside existing corporate intranets',
      'Omnichannel support across web, native mobile apps, and kiosks'
    ],
    relatedTerms: ['LMS', 'Multi-Tenant LMS', 'Telemetry Streams'],
    relatedServices: [
      { name: 'Saas architecture development', slug: '/services/software/saas-development' },
      { name: 'Web application development', slug: '/services/software/web-applications' }
    ]
  },
  {
    id: 'multi-tenant-lms',
    term: 'Multi-Tenant LMS Architecture',
    acronym: 'Multi-Tenant LMS',
    category: 'Learning Technology',
    shortDefinition: 'A single software instance engineered to serve multiple distinct client organizations or business units with complete data isolation and custom branding.',
    fullExplanation: 'Multi-tenant learning architectures enable enterprises or EdTech providers to manage hundreds of client portals, vendor channels, or franchisees from a single codebase, enforcing strict tenant database isolation, bespoke domain routing, and customized role permissions.',
    keyFeatures: [
      'Shared cloud infrastructure with strictly partitioned tenant schemas',
      'Individual sub-domain routing, custom stylesheets, and white-labeling',
      'Centralized super-admin control panel with delegated tenant admin rights',
      'Drastically reduced hosting overhead and simplified version upgrades'
    ],
    relatedTerms: ['LMS', 'Headless LMS', 'RBAC', 'ISO/IEC 27001:2022'],
    relatedServices: [
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development' },
      { name: 'Enterprise application development', slug: '/services/software/enterprise-applications' }
    ]
  },
  {
    id: 'authoring-tool',
    term: 'Course Authoring Tool Engine',
    acronym: 'Authoring Tool',
    category: 'Learning Technology',
    shortDefinition: 'A specialized software development environment allowing instructional designers to create interactive, standards-compliant digital courseware.',
    fullExplanation: 'Authoring tools range from cloud-based collaborative platforms (e.g., dominKnow One, Hexa Studio, Evolve) to desktop-centric suites (Articulate Storyline, Adobe Captivate). Modern enterprise authoring tools produce responsive HTML5 output compliant with WCAG, ADA, and 508 compliance and SCORM & xAPI packaging standards.',
    keyFeatures: [
      'WYSIWYG layout editors combined with logic condition and trigger builders',
      'Automated multi-device responsive reflow and asset optimization',
      'Integrated SCORM 1.2/2004 and xAPI manifest export engines',
      'Collaborative SME review cycles with inline timestamped commenting'
    ],
    relatedTerms: ['SCORM', 'dominKnow One', 'Articulate Storyline', 'cmi5'],
    relatedServices: [
      { name: 'Course authoring tool development', slug: '/services/software/authoring-tools' },
      { name: 'Custom learning development', slug: '/services/elearning/custom-elearning' }
    ]
  },
  {
    id: 'scorm-dispatcher',
    term: 'SCORM Dispatcher & Content Gateway',
    acronym: 'SCORM Dispatcher',
    category: 'Learning Technology',
    shortDefinition: 'A proxy architecture allowing training vendors to host courseware centrally while dispatching lightweight tracking connector packages to client LMSs.',
    fullExplanation: 'A SCORM Dispatcher generates lightweight "stub" packages (typically under 100KB) containing an iframe launcher and cross-domain JavaScript bridge. When launched in a client’s LMS, the stub connects to the vendor’s central server to stream the actual course assets, maintaining centralized IP protection, instant version updates, and license tracking across hundreds of external LMS deployments.',
    keyFeatures: [
      'Centralized course hosting with instant multi-client version updates',
      'Intellectual property protection and automated seat/license expiration gating',
      'Cross-domain iframe API communication relaying cmi.Core calls seamlessly',
      'Drastically simplified package management for enterprise training providers'
    ],
    relatedTerms: ['SCORM', 'AICC', 'Multi-Tenant LMS'],
    relatedServices: [
      { name: 'Learning technology development', slug: '/services/software/learning-technology' },
      { name: 'Saas architecture development', slug: '/services/software/saas-development' }
    ]
  },
  {
    id: 'microlearning-architecture',
    term: 'Microlearning Delivery Architecture',
    acronym: 'Microlearning Engine',
    category: 'Learning Technology',
    shortDefinition: 'A modular content infrastructure optimized for delivering concise 2-to-5 minute interactive learning bursts directly in the workflow.',
    fullExplanation: 'Microlearning architectures deliver focused, single-objective learning assets tailored for mobile and frontline staff. Integrated directly into tools like Slack, Microsoft Teams, or mobile web PWAs, microlearning utilizes spacing algorithms and quick interactive checks to drive long-term memory retention.',
    keyFeatures: [
      'Bite-sized pedagogical design (2–5 minute focused modules)',
      'Mobile-first responsive UX with offline caching capabilities',
      'Spaced repetition algorithms optimizing cognitive retention intervals',
      'Workflow integration into enterprise collaboration tools (Teams, slack)'
    ],
    relatedTerms: ['LXP', 'xAPI', 'Telemetry Streams'],
    relatedServices: [
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning' },
      { name: 'Mobile app development', slug: '/services/software/mobile-apps' }
    ]
  },
  {
    id: 'adaptive-learning-engine',
    term: 'Adaptive Learning & Branching Engine',
    acronym: 'Adaptive Learning',
    category: 'Learning Technology',
    shortDefinition: 'An algorithmic instructional system that dynamically adjusts course content difficulty, sequencing, and remediation based on learner performance.',
    fullExplanation: 'Adaptive learning platforms evaluate real-time diagnostic inputs to customize individual learning paths. By analyzing question latency, historical knowledge gaps, and confidence scores, the engine automatically skips mastered concepts while serving targeted deep-dive scenarios for struggle areas.',
    keyFeatures: [
      'Dynamic pathing algorithms based on continuous diagnostic assessments',
      'Automated remediation loops targeting verified skill deficiencies',
      'Reduces training completion time for high-proficiency personnel',
      'Granular mastery attribution feeds exported to LMS analytics'
    ],
    relatedTerms: ['SCORM 2004', 'xAPI', 'RAG', 'AI Guardrails'],
    relatedServices: [
      { name: 'Scenario-based elearning', slug: '/services/elearning/scenario-based' },
      { name: 'Custom software development', slug: '/services/software/custom-software' }
    ]
  },
  {
    id: 'vle',
    term: 'Virtual Learning Environment',
    acronym: 'VLE',
    category: 'Learning Technology',
    shortDefinition: 'A web-based platform used primarily in higher education and corporate academies for structured course delivery, grading, and discussion forums.',
    fullExplanation: 'A VLE (frequently used interchangeably with LMS in the UK and academic contexts) integrates course content repositories with assessment engines, collaborative discussion boards, synchronous webinar tools, and student tracking systems.',
    keyFeatures: [
      'Integrated course scheduling, grading books, and syllabus management',
      'Synchronous video lecture integration (Zoom, teams, bigbluebutton)',
      'Peer collaboration, assignment submissions, and plagiarism screening',
      'Deep integration with LTI 1.3 academic tooling ecosystems'
    ],
    relatedTerms: ['LMS', 'LTI 1.3/Advantage', 'QTI'],
    relatedServices: [
      { name: 'Moodle development & plugins', slug: '/services/software/moodle' },
      { name: 'Learning technology development', slug: '/services/software/learning-technology' }
    ]
  },

  // =========================================================================
  // 3. ACCESSIBILITY & QUALITY (8 Terms)
  // =========================================================================
  {
    id: 'wcag-21-aa',
    term: 'Web Content Accessibility Guidelines (WCAG 2.1 AA)',
    acronym: 'WCAG 2.1 AA',
    category: 'Accessibility & Quality',
    shortDefinition: 'The internationally recognized benchmark standard for ensuring digital content and web applications are accessible to people with disabilities.',
    fullExplanation: 'WCAG 2.1 Level AA defines technical success criteria across four foundational principles: Perceivable, Operable, Understandable, and Robust (POUR). It requires high color contrast (4.5:1 for text), full keyboard operability, screen-reader semantic markup, and alternative text for visual assets.',
    keyFeatures: [
      'Four core principles: Perceivable, operable, understandable, robust',
      'Minimum color contrast ratios: 4.5:1 for normal text, 3:1 for large text and UI components',
      'Complete keyboard navigation parity without keyboard traps',
      'Screen reader optimization for NVDA, JAWS, voiceover, and talkback'
    ],
    standardsBody: 'World Wide Web Consortium (W3C)/WAI',
    relatedTerms: ['WCAG 2.2', 'Section 508', 'VPAT', 'ADA Title III', 'ARIA'],
    relatedServices: [
      { name: 'WCAG, ADA, and 508 compliance audits', slug: '/services/qa/accessibility-testing' },
      { name: 'UI/UX design & rapid prototyping', slug: '/services/multimedia/ui-ux' }
    ]
  },
  {
    id: 'wcag-22',
    term: 'WCAG 2.2 Standards & Success Criteria',
    acronym: 'WCAG 2.2',
    category: 'Accessibility & Quality',
    shortDefinition: 'The latest iteration of Web Content Accessibility Guidelines, introducing critical criteria for cognitive accessibility, motor impairments, and mobile touch targets.',
    fullExplanation: 'Finalized in late 2023, WCAG 2.2 introduces 9 new success criteria emphasizing minimum touch target sizes (24x24 CSS pixels), accessible authentication without cognitive puzzles, and consistent help placements across web applications.',
    keyFeatures: [
      'Target size (Minimum) Ensuring interactive elements are easily tap-able on mobile',
      'Accessible authentication avoiding cognitive memory tests during login',
      'Focus appearance and not obscured criteria for keyboard navigators',
      'Redundant entry prevention across multi-step enterprise workflows'
    ],
    standardsBody: 'W3C/WAI',
    relatedTerms: ['WCAG 2.1 AA', 'Section 508', 'VPAT', 'ARIA'],
    relatedServices: [
      { name: 'WCAG, ADA, and 508 compliance audits', slug: '/services/qa/accessibility-testing' }
    ]
  },
  {
    id: 'section-508',
    term: 'Section 508 of the Rehabilitation Act',
    acronym: 'Section 508',
    category: 'Accessibility & Quality',
    shortDefinition: 'United States federal law requiring all electronic information and technology used by federal agencies to be accessible to people with disabilities.',
    fullExplanation: 'Section 508 mandates that federal government agencies, contractors, and higher education institutions receiving federal grants ensure software, learning portals, and digital courseware comply with WCAG 2.0/2.1 Level AA accessibility standards.',
    keyFeatures: [
      'Federal legal requirement for US government and public sector vendors',
      'Harmonized directly with WCAG 2.0/2.1 level AA standards',
      'Mandatory accessibility reporting via standardized VPAT documentation',
      'Mitigates severe procurement and legal disqualification risks'
    ],
    standardsBody: 'US Access Board/Federal Government',
    relatedTerms: ['WCAG 2.1 AA', 'VPAT', 'ADA Title III'],
    relatedServices: [
      { name: 'WCAG, ADA, and 508 compliance audits', slug: '/services/qa/accessibility-testing' }
    ]
  },
  {
    id: 'vpat',
    term: 'Voluntary Product Accessibility Template',
    acronym: 'VPAT/ACR',
    category: 'Accessibility & Quality',
    shortDefinition: 'A standardized auditing document produced by certified accessibility evaluators detailing exactly how a software platform conforms to Section 508 and WCAG standards.',
    fullExplanation: 'A VPAT (resulting in an Accessibility Conformance Report/ACR) is an essential procurement requirement for enterprise and public-sector software sales. It provides line-by-line documentation of accessibility compliance, known exceptions, and remediation roadmaps.',
    keyFeatures: [
      'Standardized procurement documentation (Information technology industry council/ITI)',
      'Audits conformance against WCAG 2.0, 2.1, 2.2, and Section 508 criteria',
      'Evaluates assistive technology compatibility across leading screen readers',
      'Required by enterprise procurement teams during RFP vendor assessments'
    ],
    standardsBody: 'ITI/W3C Alignment',
    relatedTerms: ['WCAG 2.1 AA', 'Section 508', 'ADA Title III'],
    relatedServices: [
      { name: 'WCAG, ADA, and 508 compliance audits', slug: '/services/qa/accessibility-testing' }
    ]
  },
  {
    id: 'aria',
    term: 'Accessible Rich Internet Applications',
    acronym: 'WAI-ARIA',
    category: 'Accessibility & Quality',
    shortDefinition: 'A technical specification from the W3C defining HTML attributes to make interactive web elements and dynamic widgets accessible to assistive tech.',
    fullExplanation: 'WAI-ARIA provides roles, states, and properties (such as aria-expanded, aria-live, aria-describedby, and role="dialog") that bridge gaps between complex JavaScript interactions and screen readers when native semantic HTML5 elements are insufficient.',
    keyFeatures: [
      'Semantic roles defining widget behavior (Dialog, tablist, alert, tree)',
      'Dynamic state attributes notifying screen readers of DOM updates (Aria-live)',
      'Focus management ensuring predictable keyboard tab orders across popups',
      'Crucial for complex custom learning interactions and enterprise saas dashboards'
    ],
    standardsBody: 'W3C/WAI',
    relatedTerms: ['WCAG 2.1 AA', 'WCAG 2.2', 'VPAT'],
    relatedServices: [
      { name: 'WCAG, ADA, and 508 compliance audits', slug: '/services/qa/accessibility-testing' },
      { name: 'UI/UX design & rapid prototyping', slug: '/services/multimedia/ui-ux' }
    ]
  },
  {
    id: 'shift-left-qa',
    term: 'Shift-Left Quality Assurance',
    acronym: 'Shift-Left QA',
    category: 'Accessibility & Quality',
    shortDefinition: 'An engineering practice that embeds automated testing, code linting, and accessibility verification into the earliest stages of the development lifecycle.',
    fullExplanation: 'By shifting quality gates "left" toward design, storyboarding, and pull-request creation, development squads catch architectural defects and compliance violations when remediation costs are up to 10x lower than in staging or production.',
    keyFeatures: [
      'Automated accessibility and unit tests executing on every code commit',
      'Design token contrast validation directly inside Figma design systems',
      'Continuous regression testing integrated with CI/CD deployment pipelines',
      'Significant reduction in release cycle latency and staging defect backlogs'
    ],
    relatedTerms: ['ISTQB', 'ISO 9001:2015', 'WCAG 2.1 AA'],
    relatedServices: [
      { name: 'Automated regression suites', slug: '/services/qa/test-automation' },
      { name: 'Functional & exploratory testing', slug: '/services/qa/functional-testing' }
    ]
  },
  {
    id: 'istqb',
    term: 'International Software Testing Qualifications Board Framework',
    acronym: 'ISTQB',
    category: 'Accessibility & Quality',
    shortDefinition: 'The globally recognized standard certification framework governing professional software testing, test planning, and defect management methodologies.',
    fullExplanation: 'ISTQB defines standardized quality assurance processes, risk-based testing frameworks, equivalence partitioning, boundary value analysis, and formal test reporting protocols utilized across enterprise engineering teams.',
    keyFeatures: [
      'Standardized defect classification and risk triage taxonomies',
      'Formal test case derivation techniques (Boundary value, decision table)',
      'Requirements traceability matrix (RTM) Governance',
      'Benchmark for professional QA team competency and delivery rigor'
    ],
    standardsBody: 'ISTQB Global Board',
    relatedTerms: ['Shift-Left QA', 'ISO 9001:2015'],
    relatedServices: [
      { name: 'Functional & exploratory testing', slug: '/services/qa/functional-testing' },
      { name: 'Automated regression suites', slug: '/services/qa/test-automation' }
    ]
  },
  {
    id: 'uat-governance',
    term: 'User Acceptance Testing & ISO Release Governance',
    acronym: 'UAT Governance',
    category: 'Accessibility & Quality',
    shortDefinition: 'A formal verification phase where enterprise stakeholders validate that delivered software and courseware satisfy all business, functional, and SLA criteria.',
    fullExplanation: 'UAT Governance establishes formal sign-off gates before production releases. It connects business user testing with structured test scripts, severity rating criteria, regression testing sign-offs, and compliance verification under ISO 9001 standards.',
    keyFeatures: [
      'Formalized acceptance criteria mapping back to original RFP requirements',
      'Severity-__num_1__ to severity-__num_2__ defect triage SLA protocols',
      'Audit-ready release certification documentation for compliance audits',
      'Eliminates delivery disputes and ensures total operational readiness'
    ],
    standardsBody: 'ISO 9001:2015 Alignment',
    relatedTerms: ['ISTQB', 'Shift-Left QA', 'ISO 9001'],
    relatedServices: [
      { name: 'Functional & exploratory testing', slug: '/services/qa/functional-testing' },
      { name: 'How we work delivery framework', slug: '/how-we-work' }
    ]
  },

  // =========================================================================
  // 4. AI & ENTERPRISE DATA (8 Terms)
  // =========================================================================
  {
    id: 'rag',
    term: 'Retrieval-Augmented Generation',
    acronym: 'RAG',
    category: 'AI & Enterprise Data',
    shortDefinition: 'An AI architecture that grounds Large Language Model outputs in verified private enterprise knowledge bases before generating responses.',
    fullExplanation: 'RAG retrieves authoritative document chunks from a vector database matching user context and feeds them into the LLM prompt window. This prevents hallucination, enforces data citation, and ensures outputs strictly reflect corporate policies.',
    keyFeatures: [
      'Eliminates hallucination risk by constraining AI to verified source documents',
      'Real-time access to private enterprise manuals without expensive model retraining',
      'Document citation and provenance traceability for every generated statement',
      'Role-based data filtering ensuring users only query authorized content'
    ],
    relatedTerms: ['Vector Embeddings', 'Deterministic Retrieval', 'AI Guardrails', 'Human-in-the-Loop'],
    relatedServices: [
      { name: 'AI application & RAG development', slug: '/services/software/ai-applications' },
      { name: 'AI model & RAG output testing', slug: '/services/qa/ai-testing' }
    ]
  },
  {
    id: 'vector-embeddings',
    term: 'Vector Embeddings & Semantic Search',
    acronym: 'Vector Embeddings',
    category: 'AI & Enterprise Data',
    shortDefinition: 'Mathematical numerical representations of text concepts that capture contextual semantic meaning rather than exact keyword matches.',
    fullExplanation: 'Vector embeddings transform words, paragraphs, and policies into high-dimensional mathematical vectors. When a learner submits a question, vector search finds the conceptually closest enterprise knowledge chunks regardless of variations in phrasing.',
    keyFeatures: [
      'Captures nuanced contextual meaning beyond literal keyword matching',
      'Powers high-accuracy semantic search across thousands of enterprise pdfs and manuals',
      'Indexed inside specialized vector databases (E.G., Pinecone, pgvector, qdrant)',
      'Crucial foundational component for enterprise RAG pipelines'
    ],
    relatedTerms: ['RAG', 'Deterministic Retrieval', 'Telemetry Streams'],
    relatedServices: [
      { name: 'AI application & RAG development', slug: '/services/software/ai-applications' }
    ]
  },
  {
    id: 'deterministic-retrieval',
    term: 'Deterministic Retrieval & AI Guardrails',
    acronym: 'AI Guardrails',
    category: 'AI & Enterprise Data',
    shortDefinition: 'Algorithmic policy firewalls and verification checks that constrain AI outputs, block prompt injections, and enforce factual compliance.',
    fullExplanation: 'AI guardrails inspect both inbound user prompts and outbound model generations. In regulated learning environments, guardrails prevent non-compliant medical or safety advice, filter sensitive PII, and block adversarial jailbreaking attempts.',
    keyFeatures: [
      'Pre-generation prompt sanitization and adversarial injection defense',
      'Post-generation semantic consistency and hallucination scoring',
      'Automated pii/__token_106_0__ data masking before model processing',
      'Enforces strict regulatory compliance boundaries in corporate training'
    ],
    relatedTerms: ['RAG', 'Human-in-the-Loop', 'ISO/IEC 27001:2022'],
    relatedServices: [
      { name: 'AI model & RAG output testing', slug: '/services/qa/ai-testing' },
      { name: 'AI application & RAG development', slug: '/services/software/ai-applications' }
    ]
  },
  {
    id: 'human-in-the-loop',
    term: 'Human-in-the-Loop Validation',
    acronym: 'HITL',
    category: 'AI & Enterprise Data',
    shortDefinition: 'A governance architecture where human subject-matter experts review, verify, and approve AI-generated training content before production release.',
    fullExplanation: 'In high-consequence industries such as aviation, healthcare, and finance, fully autonomous AI content generation is too risky. HITL establishes structured review workflows where AI drafts materials at scale, but certified human experts retain final sign-off authority.',
    keyFeatures: [
      'Combines AI drafting speed with certified human editorial oversight',
      'Mandatory milestone sign-off for safety, legal, and compliance content',
      'Continuous reinforcement feedback loops that refine model retrieval accuracy',
      'Zero-defect risk mitigation in high-hazard enterprise training'
    ],
    relatedTerms: ['RAG', 'AI Guardrails', 'Shift-Left QA'],
    relatedServices: [
      { name: 'AI-Assisted elearning authoring', slug: '/services/elearning/ai-assisted' },
      { name: 'Functional & exploratory testing', slug: '/services/qa/functional-testing' }
    ]
  },
  {
    id: 'telemetry-streams',
    term: 'Learning Telemetry Streams & Event Architecture',
    acronym: 'Learning Telemetry',
    category: 'AI & Enterprise Data',
    shortDefinition: 'Continuous event-driven data feeds capturing micro-interactions, behavioral hesitation times, and decision patterns throughout a digital learning session.',
    fullExplanation: 'Moving beyond binary pass/fail reporting, telemetry streams emit real-time xAPI event feeds into big-data pipelines. This allows learning leaders to correlate training struggle points directly with operational performance metrics and safety audit records.',
    keyFeatures: [
      'Micro-interaction event capture (Drag times, video replays, hesitation delays)',
      'Decoupled, event-driven streaming to enterprise BI platforms',
      'Enables predictive skills modeling before real-world operational errors occur',
      'Granular attribution linking learning mastery to employee ROI'
    ],
    relatedTerms: ['xAPI', 'LRS', 'RAG', 'Caliper Analytics'],
    relatedServices: [
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi' },
      { name: 'Enterprise technical SEO', slug: '/services/marketing/enterprise-seo' }
    ]
  },
  {
    id: 'prompt-injection-defense',
    term: 'Adversarial Prompt Injection & Defense',
    acronym: 'Prompt Security',
    category: 'AI & Enterprise Data',
    shortDefinition: 'Security methodologies for detecting and neutralizing attempts to manipulate LLMs into bypassing safety filters or leaking proprietary system instructions.',
    fullExplanation: 'Prompt injection occurs when user inputs trick an enterprise AI chatbot into ignoring developer guardrails. Enterprise prompt defense employs heuristic input scanners, instruction boundary tokens, dual-LLM evaluator patterns, and strict schema validation.',
    keyFeatures: [
      'Dual-pass heuristic and semantic prompt sanitization filters',
      'Isolation of system instructions from untrusted user inputs',
      'Prevents extraction of proprietary system prompts and confidential training data',
      'Essential for enterprise customer-facing and employee-facing AI portals'
    ],
    relatedTerms: ['RAG', 'AI Guardrails', 'ISO/IEC 27001:2022'],
    relatedServices: [
      { name: 'AI model & RAG output testing', slug: '/services/qa/ai-testing' },
      { name: 'AI application & RAG development', slug: '/services/software/ai-applications' }
    ]
  },
  {
    id: 'hallucination-mitigation',
    term: 'LLM Hallucination Mitigation & Faithfulness Scoring',
    acronym: 'Faithfulness Scoring',
    category: 'AI & Enterprise Data',
    shortDefinition: 'Automated evaluation pipelines measuring whether AI-generated text is factually grounded in authoritative reference documents or hallucinated.',
    fullExplanation: 'In compliance and medical training, hallucination can cause catastrophic real-world errors. Faithfulness scoring uses automated evaluation frameworks (e.g., RAGAS, TruLens, G-Eval) to verify that every claim in an AI response is explicitly supported by retrieved enterprise source text.',
    keyFeatures: [
      'Automated semantic claim extraction and source verification checks',
      'Context precision, context recall, and faithfulness scoring metrics',
      'Automated rejection of responses falling below high confidence thresholds (>__Num_0__.95)',
      'Audit logging of all generated responses for compliance validation'
    ],
    relatedTerms: ['RAG', 'Deterministic Retrieval', 'AI Guardrails'],
    relatedServices: [
      { name: 'AI model & RAG output testing', slug: '/services/qa/ai-testing' }
    ]
  },
  {
    id: 'fine-tuning-vs-rag',
    term: 'Model Fine-Tuning vs. RAG Architecture',
    acronym: 'Fine-Tuning vs RAG',
    category: 'AI & Enterprise Data',
    shortDefinition: 'The strategic architectural decision between adjusting model weights (fine-tuning) versus injecting real-time dynamic context (RAG).',
    fullExplanation: 'While fine-tuning teaches an LLM specific tone, domain jargon, or specialized output formats, it cannot reliably memorize frequently changing enterprise facts. RAG is preferred for knowledge retrieval because documentation can be updated instantly without retraining costs.',
    keyFeatures: [
      'RAG provides instant knowledge updates without multi-thousand-dollar GPU retraining runs',
      'Fine-tuning optimizes syntactic tone, style, and domain-specific acronym recognition',
      'Hybrid approach: Lightweight fine-tuned slms paired with authoritative RAG vector retrieval',
      'Significant reduction in enterprise AI infrastructure and compute expenditures'
    ],
    relatedTerms: ['RAG', 'Vector Embeddings', 'AI Guardrails'],
    relatedServices: [
      { name: 'AI application & RAG development', slug: '/services/software/ai-applications' }
    ]
  },

  // =========================================================================
  // 5. SECURITY & IDENTITY (8 Terms)
  // =========================================================================
  {
    id: 'saml-20',
    term: 'Security Assertion Markup Language (SAML 2.0)',
    acronym: 'SAML 2.0',
    category: 'Security & Identity',
    shortDefinition: 'An open XML standard for exchanging authentication and authorization data between an enterprise Identity Provider (IdP) and Service Providers (SP).',
    fullExplanation: 'SAML 2.0 allows corporate employees to authenticate once through their corporate identity provider (such as Okta, Azure AD/Entra ID, or Ping Identity) and securely access learning platforms without managing separate usernames and passwords.',
    keyFeatures: [
      'XML-based federated identity and single sign-on (SSO) Standard',
      'Secure exchange of cryptographically signed authentication assertions',
      'Eliminates password fatigue and credential exposure risks',
      'Enterprise standard for B2B LMS and saas platform authentication'
    ],
    standardsBody: 'OASIS Standard',
    relatedTerms: ['SSO', 'SCIM', 'RBAC', 'ISO/IEC 27001:2022', 'OIDC'],
    relatedServices: [
      { name: 'Enterprise application development', slug: '/services/software/enterprise-applications' },
      { name: 'Custom software development', slug: '/services/software/custom-software' }
    ]
  },
  {
    id: 'oidc',
    term: 'OpenID Connect & OAuth 2.0 Protocol',
    acronym: 'OIDC/OAuth 2.0',
    category: 'Security & Identity',
    shortDefinition: 'The modern identity and authorization layer built on OAuth 2.0, using lightweight JSON Web Tokens (JWT) for secure web and mobile authentication.',
    fullExplanation: 'While SAML 2.0 relies on heavy XML payloads, OpenID Connect uses modern JSON Web Tokens (JWTs) and RESTful API endpoints. OIDC is the preferred authentication standard for modern single-page web applications (React/Next.js), native mobile learning apps, and LTI 1.3 tool integrations.',
    keyFeatures: [
      'Lightweight JSON Web token (JWT) Identity assertion format',
      'Native compatibility with mobile apps and modern single-page applications',
      'Core authentication backbone for 1edtech LTI 1.3/advantage specifications',
      'Cryptographically signed tokens verified via public JWKS endpoints'
    ],
    standardsBody: 'OpenID Foundation/IETF (RFC 6749/7519)',
    relatedTerms: ['SAML 2.0', 'SSO', 'LTI 1.3/Advantage'],
    relatedServices: [
      { name: 'Web application development', slug: '/services/software/web-applications' },
      { name: 'API development & deep HR system sync', slug: '/services/software/apis' }
    ]
  },
  {
    id: 'sso',
    term: 'Enterprise Single Sign-On Architecture',
    acronym: 'SSO',
    category: 'Security & Identity',
    shortDefinition: 'An access control mechanism that enables users to authenticate once and access multiple connected software systems securely.',
    fullExplanation: 'Enterprise SSO integrates learning portals with corporate identity providers via SAML 2.0, OpenID Connect (OIDC), or OAuth 2.0, allowing instant employee onboarding and immediate automated revocation upon employee departure.',
    keyFeatures: [
      'Single centralized credential for all corporate learning and HR portals',
      'Integrates with multi-factor authentication (MFA) And conditional access rules',
      'Instant automated session termination upon corporate offboarding',
      'Substantially lowers IT helpdesk password reset overhead'
    ],
    relatedTerms: ['SAML 2.0', 'SCIM', 'RBAC', 'OIDC'],
    relatedServices: [
      { name: 'Saas architecture development', slug: '/services/software/saas-development' },
      { name: 'LMS selection & integration', slug: '/services/elearning/lms-integration' }
    ]
  },
  {
    id: 'scim',
    term: 'System for Cross-domain Identity Management',
    acronym: 'SCIM 2.0',
    category: 'Security & Identity',
    shortDefinition: 'An open HTTP/JSON standard designed to automate the provisioning, updating, and deprovisioning of user accounts across cloud applications.',
    fullExplanation: 'While SAML/SSO handles user authentication (proving who you are), SCIM automates user provisioning (creating, modifying, and deactivating user accounts). When an employee is added or promoted in Workday or Active Directory, SCIM automatically synchronizes their profile, department, and role in the LMS.',
    keyFeatures: [
      'Restful JSON API protocol for automated user lifecycle synchronization',
      'Automated creation, role updating, and deactivation of LMS user records',
      'Eliminates manual CSV user roster uploads and synchronization lag',
      'Ensures departed employees instantly lose access to proprietary learning IP'
    ],
    standardsBody: 'IETF (RFC 7643/7644)',
    relatedTerms: ['SAML 2.0', 'SSO', 'RBAC', 'ISO/IEC 27001:2022'],
    relatedServices: [
      { name: 'API development & deep HR system sync', slug: '/services/software/apis' },
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development' }
    ]
  },
  {
    id: 'rbac',
    term: 'Role-Based Access Control & Multi-Tenancy Governance',
    acronym: 'RBAC',
    category: 'Security & Identity',
    shortDefinition: 'A security mechanism that restricts system access and capabilities based on verified user roles within an enterprise organization.',
    fullExplanation: 'In enterprise learning platforms, RBAC guarantees that learners, instructors, department managers, compliance auditors, and super-administrators only access features and sensitive employee data strictly aligned with their operational duties.',
    keyFeatures: [
      'Granular permission assignment mapped to organizational job roles',
      'Enforces the principle of least privilege across administrative portals',
      'Multi-tiered tenancy isolation preventing cross-department data leakage',
      'Audit logging of all administrative permission adjustments'
    ],
    relatedTerms: ['SAML 2.0', 'SCIM', 'ISO/IEC 27001:2022'],
    relatedServices: [
      { name: 'Enterprise application development', slug: '/services/software/enterprise-applications' },
      { name: 'Functional & exploratory testing', slug: '/services/qa/functional-testing' }
    ]
  },
  {
    id: 'soc2-type2',
    term: 'SOC 2 Type II Compliance & Trust Services Criteria',
    acronym: 'SOC 2 Type II',
    category: 'Security & Identity',
    shortDefinition: 'A rigorous auditing procedure ensuring that a service provider securely manages customer data across Security, Availability, and Confidentiality criteria over a 6–12 month observation window.',
    fullExplanation: 'Unlike Type I (which only evaluates point-in-time design), a SOC 2 Type II report independently audits operational effectiveness over continuous months. It verifies that automated encryption, access logging, vulnerability scanning, and background checks operate continuously without failure.',
    keyFeatures: [
      'Independent CPA examination auditing continuous operational effectiveness',
      'Covers trust services criteria: Security, availability, processing integrity, confidentiality',
      'Mandatory vendor security assessment requirement for fortune 500 procurement',
      'Validates automated cloud security monitoring and audit log immutability'
    ],
    standardsBody: 'American Institute of CPAs (AICPA)',
    relatedTerms: ['ISO/IEC 27001:2022', 'ISO 9001:2015', 'RBAC'],
    relatedServices: [
      { name: 'Quality & security governance', slug: '/quality-security-compliance' },
      { name: 'Saas architecture development', slug: '/services/software/saas-development' }
    ]
  },
  {
    id: 'iso-27001',
    term: 'ISO/IEC 27001:2022 Information Security Management',
    acronym: 'ISO/IEC 27001:2022',
    category: 'Security & Identity',
    shortDefinition: 'The international standard for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS).',
    fullExplanation: 'ISO/IEC 27001:2022 certification provides verified proof that an enterprise software vendor rigorously manages data security, threat vulnerability mitigation, cryptographic controls, employee background screening, and physical/cloud infrastructure access.',
    keyFeatures: [
      'Comprehensive information security management system (ISMS) Framework',
      'Rigorous annual third-party compliance audits and penetration testing',
      'Mandatory encryption in transit (TLS 1.3) And at REST (Aes-__num_3__)',
      'Formal disaster recovery, incident response, and business continuity plans'
    ],
    standardsBody: 'International Organization for Standardization (ISO)',
    relatedTerms: ['ISO 9001:2015', 'RBAC', 'SAML 2.0', 'SOC 2 Type II'],
    relatedServices: [
      { name: 'Quality & security governance', slug: '/quality-security-compliance' },
      { name: 'Automated regression suites', slug: '/services/qa/test-automation' }
    ]
  },
  {
    id: 'iso-9001',
    term: 'ISO 9001:2015 Quality Management System',
    acronym: 'ISO 9001:2015',
    category: 'Security & Identity',
    shortDefinition: 'The global benchmark standard for disciplined quality management, structured delivery processes, and continuous operational improvement.',
    fullExplanation: 'ISO 9001:2015 certification guarantees that HexaLearn’s delivery squads follow structured, auditable quality workflows from initial requirements discovery through instructional design, code build, QA verification, and final client milestone sign-off.',
    keyFeatures: [
      'Audited quality control processes across all 5 delivery practices',
      'Structured milestone gating and peer-review checklists',
      'Customer satisfaction measurement and systematic CAPA protocols',
      'Guarantee of consistent delivery excellence and accountability'
    ],
    standardsBody: 'International Organization for Standardization (ISO)',
    relatedTerms: ['ISO/IEC 27001:2022', 'ISTQB', 'Shift-Left QA', 'UAT Governance'],
    relatedServices: [
      { name: 'Quality & security governance', slug: '/quality-security-compliance' },
      { name: 'How we work delivery framework', slug: '/how-we-work' }
    ]
  }
];
