import { ServicePageData } from '../../../components/templates/ServicePageTemplate';

/**
 * Software Engineering Practice — Complete 13 Services Data
 * Domain: Software Engineering & Cloud Architectures
 * Maintained by: Developer 1 (Software Specialist)
 */
export const SOFTWARE_SERVICES_DATA: Record<string, ServicePageData> = {
  'custom-software': {
    title: 'Custom software development',
    category: 'Software Engineering',
    tagline: 'Scalable cloud architectures, bespoke enterprise applications, and secure backend systems.',
    heroDescription: 'HexaLearn engineers robust, scalable, and secure custom software systems—from microservices architectures and high-concurrency portals to bespoke SaaS platforms on modern cloud infrastructure.',
    businessProblem: {
      heading: 'Breaking free from rigid off-the-shelf software constraints',
      description: 'Packaged commercial software rarely aligns perfectly with unique enterprise workflows, creating data silos, sluggish operational bottlenecks, and exorbitant ongoing licensing costs.',
      painPoints: [
        'Inability to customize software to fit proprietary operational logic.',
        'Legacy monolithic codebases that cannot scale to handle high-traffic spikes.',
        'Severe security vulnerabilities and lack of ISO/IEC 27001:2022 data isolation.'
      ]
    },
    whatWeProvide: {
      heading: 'Full-stack enterprise engineering',
      description: 'End-to-end development from technical architecture to cloud deployment.',
      offerings: [
        {
          title: 'Cloud-native Web applications',
          desc: 'High-performance React/Node.js/Python architectures deployed on AWS microservices clusters.',
          deliverables: ['Microservices architecture blueprint', 'Production React/TypeScript code', 'CI/CD pipelines']
        },
        {
          title: 'Secure API & data integration engines',
          desc: 'High-throughput REST and GraphQL APIs with OAuth2/JWT security and automated documentation.',
          deliverables: ['Swagger/OpenAPI specifications', 'API gateway configuration', 'Encrypted payload pipelines']
        },
        {
          title: 'Enterprise data security & ISO compliance',
          desc: 'SOC2-ready, ISO/IEC 27001:2022 certified data isolation with automated encryption at rest and in transit.',
          deliverables: ['Zero-trust architecture setup', 'Data encryption audits', 'Automated penetration scans']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Technical discovery & architecture', description: 'Defining data models, non-functional requirements, SLA criteria, and AWS topologies.' },
      { step: '02', title: 'Agile sprint execution', description: 'Two-week sprint cycles with continuous integration, automated tests, and client demos.' },
      { step: '03', title: 'Automated QA & security hardening', description: 'Load testing, vulnerability scans, and static code security analysis.' },
      { step: '04', title: 'Production deployment & SLA support', description: 'Zero-downtime blue/green deployment and 24/7 infrastructure monitoring.' }
    ],
    standardsAndTech: {
      standards: ['AWS Cloud Architectures', 'ISO/IEC 27001:2022', 'OWASP Top 10', 'SOC 2 Ready'],
      platforms: ['React/TypeScript', 'Node.js', 'Python/Django', 'PostgreSQL', 'AWS ECS/Lambda', 'Docker']
    },
    useCases: [
      { sector: 'EdTech Enterprise', scenario: 'High-Concurrency Testing Engine (150,000 Concurrent Users)', impact: '99.99% uptime during peak state-wide exam hours.' },
      { sector: 'Financial Services', scenario: 'Bespoke Audit & Workflow Automation Platform', impact: '70% reduction in quarterly compliance audit preparation time.' }
    ],
    relatedServices: [
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development', category: 'Software' },
      { name: 'API development & integration', slug: '/services/software/apis', category: 'Software' },
      { name: 'QA test automation', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    faqs: [
      { question: 'What engagement models do you support for custom software?', answer: 'We provide dedicated agile pods (cross-functional squads of architects, developers, and QA leads), fixed-scope milestone delivery, and staff augmentation models.' }
    ]
  },

  'web-applications': {
    title: 'Web application development',
    category: 'Software Engineering',
    tagline: 'High-performance cloud web applications, micro-frontends, and responsive enterprise portals.',
    heroDescription: 'HexaLearn engineers modern, resilient web applications that combine responsive single-page frontends with scalable microservices backends, robust API gateways, and enterprise-grade data isolation.',
    businessProblem: {
      heading: 'Overcoming fragile web architectures and slow rendering performance',
      description: 'Legacy web tools and bloated monolithic frontends struggle under high concurrency, creating sluggish page loads, browser inconsistencies, and security vulnerabilities that frustrate enterprise users.',
      painPoints: [
        'Monolithic frontends that require full redeployment for minor UI adjustments.',
        'Slow initial render times and poor Core Web Vitals on complex dashboards.',
        'Lack of responsive support and touch optimization for mobile field workforces.',
        'Insecure client-side state management exposing sensitive transaction data.'
      ]
    },
    whatWeProvide: {
      heading: 'Cloud-native web application engineering',
      description: 'Full-lifecycle web engineering from architectural discovery to production monitoring.',
      offerings: [
        {
          title: 'Modern SPA & SSR web architectures',
          desc: 'High-speed React, Next.js, and TypeScript frontends optimized for sub-second page loads and seamless UX.',
          deliverables: ['Modular component architecture', 'State management blueprint', 'Production-ready build pipeline']
        },
        {
          title: 'Micro-frontend & modular portal design',
          desc: 'Decomposed frontend modules allowing independent team deployment and zero-downtime updates.',
          deliverables: ['Module federation configuration', 'Shared design token integration', 'Unified navigation wrapper']
        },
        {
          title: 'Secure backend services & real-time sockets',
          desc: 'Event-driven Node.js, Go, and Python microservices with WebSocket connections for real-time collaboration.',
          deliverables: ['WebSocket streaming handlers', 'REST/GraphQL API layer', 'Automated rate limiting & caching']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Architecture & UX discovery', description: 'Mapping user journeys, API contracts, caching layers, and responsive layout breakpoints.' },
      { step: '02', title: 'Modular sprint co-development', description: 'Two-week agile sprints with continuous component integration and automated linting.' },
      { step: '03', title: 'Cross-browser & load validation', description: 'Automated regression runs across modern browser viewports and high-concurrency stress testing.' },
      { step: '04', title: 'Zero-downtime cloud release', description: 'Automated blue/green deployment via AWS CloudFront CDN and containerized clusters.' }
    ],
    standardsAndTech: {
      standards: ['WCAG, ADA, and 508 compliance', 'OWASP ASVS Level 2', 'ISO/IEC 27001:2022', 'Core Web Vitals Pass'],
      platforms: ['React/TypeScript', 'Next.js', 'Node.js/Express', 'Python FastAPI', 'PostgreSQL/Redis', 'AWS CloudFront/ECS']
    },
    useCases: [
      { sector: 'Enterprise Workforce', scenario: 'High-Volume Global Employee Benefits Portal', impact: 'Reduced dashboard load time from 4.2s to 650ms for 85,000 active users.' },
      { sector: 'Supply Chain & Logistics', scenario: 'Real-Time Dispatch Tracking & Route Management SPA', impact: 'Zero downtime during peak seasonal surge across 12 distribution hubs.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'SaaS architecture development', slug: '/services/software/saas-development', category: 'Software' },
      { name: 'API development & deep system integration', slug: '/services/software/apis', category: 'Software' }
    ],
    faqs: [
      { question: 'How do you ensure web application security for sensitive enterprise data?', answer: 'We implement OWASP ASVS Level 2 guidelines, enforce strict Content Security Policies (CSP), encrypt all payload data in transit with TLS 1.3, and isolate authentication tokens via secure HTTP-only cookies.' },
      { question: 'Can you integrate existing corporate design systems into the web application?', answer: 'Yes. We ingest your existing Figma design tokens, CSS variables, and component libraries to ensure complete visual brand harmony across all viewports.' }
    ]
  },

  'enterprise-applications': {
    title: 'Enterprise application development',
    category: 'Software Engineering',
    tagline: 'Mission-critical enterprise software systems built for high resilience, security, and scale.',
    heroDescription: 'HexaLearn builds mission-critical enterprise applications that automate complex business processes, integrate disparate legacy databases, and provide uncompromised uptime for global organizations.',
    businessProblem: {
      heading: 'Modernizing monolithic infrastructure and fragmented systems',
      description: 'Global enterprises struggle with legacy spaghetti codebases and disconnected internal tools that hinder operational agility and expose systems to technical debt.',
      painPoints: [
        'High maintenance costs on unmaintainable legacy applications.',
        'Lack of real-time data sync across regional business units.',
        'Inability to scale infrastructure dynamically under sudden load spikes.'
      ]
    },
    whatWeProvide: {
      heading: 'Resilient enterprise application solutions',
      description: 'Robust architectures engineered for multi-decade longevity.',
      offerings: [
        {
          title: 'Microservices & event-driven architecture',
          desc: 'Decoupling monolithic platforms into scalable, fault-tolerant containerized microservices.',
          deliverables: ['Event-driven Kafka/RabbitMQ pipelines', 'Docker/Kubernetes manifests', 'Service mesh topology']
        },
        {
          title: 'Legacy system re-architecture',
          desc: 'Refactoring legacy code without interrupting ongoing business operations (Strangler Fig Pattern).',
          deliverables: ['Migration roadmap', 'Database schema modernization', 'Zero-downtime transition bridge']
        },
        {
          title: 'Enterprise role-based access control (RBAC)',
          desc: 'Granular multi-tenant permission hierarchies, audit logging, and single sign-on integration.',
          deliverables: ['Multi-tenant database isolation', 'SAML 2.0 / okta integration', 'Immutable audit trails']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'System decomposition & audit', description: 'Mapping technical debt, database dependencies, and throughput bottlenecks.' },
      { step: '02', title: 'Microservices architecture design', description: 'Designing domain-driven microservices with resilient circuit breakers.' },
      { step: '03', title: 'Iterative pod re-engineering', description: 'Migrating functionality in phased feature-by-feature production releases.' },
      { step: '04', title: 'Disaster recovery & ISO staging', description: 'Load simulation, automated failover verification, and 99.9% SLA certification.' }
    ],
    standardsAndTech: {
      standards: ['Domain-Driven Design (DDD)', 'ISO/IEC 27001:2022', 'AWS Well-Architected Framework', 'Zero Trust'],
      platforms: ['Kubernetes', 'AWS EKS', 'Spring Boot / Node.js', 'PostgreSQL', 'Redis', 'Kafka']
    },
    useCases: [
      { sector: 'Healthcare & Pharma', scenario: 'Global Clinical Trial Management Portal', impact: 'Consolidated 14 regional databases into a single compliant portal.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'AWS cloud services & DevOps', slug: '/services/software/aws-cloud', category: 'Software' }
    ],
    faqs: [
      { question: 'How do you prevent downtime during enterprise application refactoring?', answer: 'We implement the Strangler Fig migration pattern, building new cloud microservices around legacy systems and gradually shifting traffic via API gateways with zero system downtime.' }
    ]
  },

  'saas-development': {
    title: 'SaaS architecture development',
    category: 'Software Engineering',
    tagline: 'Multi-tenant cloud platforms, automated billing integration, and isolated data architectures.',
    heroDescription: 'HexaLearn architects robust, scalable software-as-a-service (SaaS) platforms engineered with secure multi-tenant isolation, automated subscription workflows, role-based governance, and elastic cloud autoscaling.',
    businessProblem: {
      heading: 'Overcoming single-tenant sprawl and complex scaling bottlenecks',
      description: 'Managing separate codebase instances for individual clients creates unsustainable maintenance overhead, delayed release cycles, and severe data segregation risks as customer headcount scales.',
      painPoints: [
        'Single-tenant architectures driving up cloud hosting and DevOps overhead.',
        'Risk of cross-tenant data leaks without rigorous database-level isolation.',
        'Manual customer onboarding, provisioning, and billing reconciliation friction.',
        'Inability to scale compute and database resources independently during peak loads.'
      ]
    },
    whatWeProvide: {
      heading: 'End-to-end multi-tenant SaaS engineering',
      description: 'Building turn-key SaaS platforms from foundational multi-tenancy to automated subscription billing.',
      offerings: [
        {
          title: 'Multi-tenant database & schema architecture',
          desc: 'Flexible tenancy models (database-per-tenant, schema-per-tenant, or partitioned shared schema) ensuring strict data segregation.',
          deliverables: ['Tenant isolation data model', 'Automated migration runner', 'Tenant-aware query middleware']
        },
        {
          title: 'Automated billing, licensing & tier management',
          desc: 'Seamless subscription management with Stripe/Chargebee, usage-based metering, and automated invoicing workflows.',
          deliverables: ['Payment gateway webhook handlers', 'Tier-based feature flag engine', 'Usage metering dashboard']
        },
        {
          title: 'Enterprise RBAC & organization management',
          desc: 'Granular role-based access control, team workspaces, SAML/SSO enterprise authentication, and audit trails.',
          deliverables: ['Hierarchical organization tree', 'Enterprise SSO integration', 'Compliance audit logging']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Tenancy & data isolation strategy', description: 'Evaluating regulatory requirements and selecting the optimal multi-tenant compute and database topology.' },
      { step: '02', title: 'Core platform & security scaffolding', description: 'Building authentication, tenant context injection, feature flagging, and billing integration.' },
      { step: '03', title: 'Tenant isolation penetration testing', description: 'Validating zero cross-tenant data leak vulnerabilities through automated adversarial testing.' },
      { step: '04', title: 'Elastic cloud staging & launch', description: 'Deploying auto-scaling Kubernetes/ECS clusters with centralized Datadog telemetry.' }
    ],
    standardsAndTech: {
      standards: ['SOC 2 Type II Architecture', 'ISO/IEC 27001:2022', 'GDPR/CCPA Data Residency', 'OAuth 2.0/SAML 2.0'],
      platforms: ['AWS EKS / ECS', 'PostgreSQL (Row-Level Security)', 'Node.js / TypeScript', 'Stripe Billing API', 'Redis Cluster', 'Docker']
    },
    useCases: [
      { sector: 'B2B EdTech Provider', scenario: 'White-Label Multi-Tenant Corporate LMS SaaS', impact: 'Onboarded 240+ enterprise client organizations with instant automated portal provisioning.' },
      { sector: 'Healthcare Compliance', scenario: 'Multi-Tenant Clinical Credentialing Platform', impact: '100% tenant data isolation compliant with HIPAA and ISO/IEC 27001:2022 standards.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'LMS development & multi-tenant portals', slug: '/services/software/lms-development', category: 'Software' },
      { name: 'AWS cloud services & DevOps', slug: '/services/software/aws-cloud', category: 'Software' }
    ],
    faqs: [
      { question: 'How do you guarantee tenant data privacy in a shared multi-tenant database?', answer: 'We utilize PostgreSQL Row-Level Security (RLS) combined with tenant ID parameterization enforced at the ORM middleware layer, ensuring database queries can never execute across tenant boundaries.' },
      { question: 'Can our enterprise customers use their own corporate SAML/SSO with the SaaS platform?', answer: 'Yes. We build dynamic SAML 2.0 and OIDC authentication connectors that allow individual tenant organizations to authenticate using their identity providers such as Okta, Azure AD, or Ping Identity.' }
    ]
  },

  'learning-technology': {
    title: 'Learning technology development',
    category: 'Software Engineering',
    tagline: 'Custom learning engines, LTI 1.3 tools, adaptive assessment algorithms, and LMS/LXP extensions.',
    heroDescription: 'HexaLearn develops advanced learning technology engines, interactive simulation widgets, LTI 1.3 integrations, and telemetry middleware that transform digital education into high-engagement, measurable experiences.',
    businessProblem: {
      heading: 'Closing the gap between static LMS platforms and interactive learning workflows',
      description: 'Standard off-the-shelf LMS platforms lack the specialized interactive capabilities, adaptive assessment logic, and deep analytics required to train modern technical workforces.',
      painPoints: [
        'LMS limitations preventing complex simulations, sandbox coding, or 3D equipment interaction.',
        'Disconnected learning data failing to reflect genuine skill mastery and competency progression.',
        'Difficulty integrating external interactive tools cleanly into Canvas, Blackboard, or Moodle.',
        'High latency and scalability bottlenecks during synchronized classroom examinations.'
      ]
    },
    whatWeProvide: {
      heading: 'Specialized EdTech engineering & learning software',
      description: 'Purpose-built software platforms engineered around modern pedagogical standards.',
      offerings: [
        {
          title: 'LTI 1.3 & Advantage interoperability tools',
          desc: 'Seamless 1-click external tool launches with deep linking, assignment grade passback, and names/roles provisioning.',
          deliverables: ['1EdTech certified LTI 1.3 tool wrapper', 'Automated grade sync service', 'Security token exchange engine']
        },
        {
          title: 'Adaptive assessment & branching engines',
          desc: 'Algorithmic question delivery adjusting item difficulty based on real-time learner response telemetry.',
          deliverables: ['Item response theory (IRT) algorithms', 'Real-time scoring service', 'Automated question banking']
        },
        {
          title: 'xAPI telemetry & Learning Record Store (LRS) sync',
          desc: 'High-throughput statement collection recording granular learner behaviors and simulation decisions.',
          deliverables: ['Custom xAPI statement emitter', 'LRS integration pipeline', 'Learner competency dashboard']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Pedagogical & technical discovery', description: 'Defining learning objectives, standard compliance requirements (SCORM & xAPI / LTI), and LMS integration points.' },
      { step: '02', title: 'Interactive engine & API development', description: 'Engineering responsive simulation widgets, assessment logic, and telemetry pipelines.' },
      { step: '03', title: 'LMS interoperability verification', description: 'Testing LTI launches, grading synchronization, and manifest packaging across major learning platforms.' },
      { step: '04', title: 'Institutional staging & deployment', description: 'Deploying on scalable cloud infrastructure with automated load testing for high-concurrency exams.' }
    ],
    standardsAndTech: {
      standards: ['1EdTech LTI 1.3 & LTI Advantage', 'xAPI (Tin Can)/cmi5', 'SCORM 1.2/2004', 'QTI Assessment Standards', 'WCAG, ADA, and 508 compliance'],
      platforms: ['React / TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Learning Locker LRS', 'AWS Serverless']
    },
    useCases: [
      { sector: 'Higher Education Publishing', scenario: 'Interactive STEM Simulation Engine with LTI 1.3 Grade Sync', impact: 'Handled 2.4 million homework submissions across 60 universities with sub-second grade passback.' },
      { sector: 'Enterprise Aviation Training', scenario: 'Cockpit Procedure Interactive Simulator Widget', impact: 'Direct integration into enterprise LMS with real-time procedural step tracking.' }
    ],
    relatedServices: [
      { name: 'Course authoring tool development', slug: '/services/software/authoring-tools', category: 'Software' },
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'LMS development & multi-tenant portals', slug: '/services/software/lms-development', category: 'Software' }
    ],
    faqs: [
      { question: 'What is LTI 1.3 and why is it important for our learning software?', answer: 'Learning Tools Interoperability (LTI) 1.3 is the enterprise standard for securely embedding external learning tools inside LMS platforms (like Canvas, Moodle, or Blackboard) using OAuth2 security and enabling bi-directional gradebook synchronization.' },
      { question: 'Can you collect granular learner analytics beyond simple course completion?', answer: 'Yes. We engineer xAPI (Tin Can) statement pipelines that capture detailed user decisions, time spent per interactive step, assessment retry attempts, and branch choices to power predictive learning analytics.' }
    ]
  },

  'lms-development': {
    title: 'LMS development & multi-tenant systems',
    category: 'Software Engineering',
    tagline: 'Proprietary, multi-tenant LMS platforms engineered with zero per-user licensing penalties.',
    heroDescription: 'HexaLearn designs and builds custom Learning Management Systems and Moodle platforms - delivering bespoke branding, SCORM & xAPI tracking, and complete client IP ownership.',
    businessProblem: {
      heading: 'Escaping restrictive saas user licenses & inflexible LMS workflows',
      description: 'Commercial LMS vendors charge punishing fees per active user while locking organizations into rigid workflows that cannot accommodate complex multi-tenant client hierarchies.',
      painPoints: [
        'Ballooning annual saas software fees as user counts scale into tens of thousands.',
        'Inability to provide white-labeled, isolated portals for B2B clients or subsidiaries.',
        'Vendor lock-in preventing proprietary algorithm integrations or custom data modeling.'
      ]
    },
    whatWeProvide: {
      heading: 'Bespoke LMS platform engineering',
      description: 'Own your platform, control your data, and scale without per-user licensing.',
      offerings: [
        {
          title: 'Multi-tenant architecture & sub-portals',
          desc: 'Instant provisioning of isolated tenant environments with bespoke branding and domain URLs.',
          deliverables: ['Multi-tenant tenant engine', 'White-label theming system', 'Tenant-level admin portals']
        },
        {
          title: 'Universal SCORM & xAPI / cmi5 engine',
          desc: 'High-performance content player supporting all global learning standards and custom tracking.',
          deliverables: ['Embedded SCORM runtime', 'Integrated LRS endpoint', 'Real-time progress tracking']
        },
        {
          title: 'Automated compliance & reporting engines',
          desc: 'Configurable automated certification triggers, recertification schedules, and audit exports.',
          deliverables: ['Automated PDF certificate generator', 'Custom report builders', 'Scheduled csv/email feeds']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Workflow & tenant scoping', description: 'Architecting tenant isolation, licensing logic, and course catalog structures.' },
      { step: '02', title: 'Core LMS engine development', description: 'Building course playback engines, user management, and grading pipelines.' },
      { step: '03', title: 'LMS standards conformance', description: 'Testing against SCORM 1.2/2004 and xAPI packages with 100% tracking verification.' },
      { step: '04', title: 'Enterprise cloud deployment', description: 'Deploying scalable AWS infrastructure with automated backups and monitoring.' }
    ],
    standardsAndTech: {
      standards: ['SCORM 1.2 / 2004', 'xAPI IEEE 9274.1.1', 'cmi5', 'SAML 2.0 / SSO', 'AWS Multi-Tenant'],
      platforms: ['Custom LMS Core Engine', 'React / TypeScript', 'Node.js', 'PostgreSQL', 'AWS S3/CloudFront']
    },
    useCases: [
      { sector: 'B2B Training Provider', scenario: 'Commercial Training Portal for 80+ Corporate Clients', impact: 'Saved $180,000 annually in per-user SaaS license fees.' }
    ],
    relatedServices: [
      { name: 'SCORM & xAPI telemetry', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'Moodle development & customization', slug: '/services/software/moodle', category: 'Software' }
    ],
    faqs: [
      { question: 'Do we own the full intellectual property of the LMS you build?', answer: 'Yes. HexaLearn delivers complete source code and infrastructure scripts under full client ownership, with zero recurring per-user licensing fees.' }
    ]
  },

  'moodle': {
    title: 'Moodle LMS customization & plugins',
    category: 'Software Engineering',
    tagline: 'Custom Moodle development, bespoke PHP activity plugins, modern theme design, and enterprise scaling.',
    heroDescription: 'HexaLearn provides expert Moodle LMS development—crafting bespoke plugins, modern responsive themes, automated HR system and SIS sync, and high-concurrency cloud architecture for enterprise and academic institutions.',
    businessProblem: {
      heading: 'Transforming complex Moodle setups into intuitive, enterprise-grade learning portals',
      description: 'Default Moodle installations often feel dated, counter-intuitive for corporate learners, and difficult to maintain without specialized PHP architectural expertise.',
      painPoints: [
        'Cluttered, non-intuitive navigation causing poor corporate user adoption.',
        'Off-the-shelf plugins conflicting with core updates and breaking during version upgrades.',
        'Manual user synchronization between corporate HR systems and Moodle cohorts.',
        'Database performance degradation during synchronized high-stakes testing.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise Moodle engineering & customization',
      description: 'End-to-end Moodle enhancement following official Moodle coding standards.',
      offerings: [
        {
          title: 'Custom Moodle plugin development',
          desc: 'Bespoke activity modules, local plugins, custom block widgets, and custom enrollment methods tailored to proprietary workflows.',
          deliverables: ['Upgrade-safe plugin codebase', 'PHPUnit test coverage', 'Plugin installation documentation']
        },
        {
          title: 'Modern responsive Moodle theme design',
          desc: 'Custom Boost-based themes incorporating enterprise brand guidelines, modern typography, and clean dashboard navigation.',
          deliverables: ['Mobile-optimized theme files', 'Custom login & dashboard templates', 'Dark/light mode support']
        },
        {
          title: 'Enterprise SIS and HR system integration & cloud scaling',
          desc: 'Automated cohort provisioning via Workday, SAP, or Active Directory, paired with high-availability AWS Moodle clustering.',
          deliverables: ['Automated synchronization cron scripts', 'AWS Aurora database clustering', 'Redis session caching config']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Moodle environment audit', description: 'Inspecting existing plugin dependencies, database queries, theme customizations, and upgrade readiness.' },
      { step: '02', title: 'Upgrade-safe development', description: 'Authoring clean PHP plugins and themes using Moodle core APIs and standard hooks.' },
      { step: '03', title: 'Security & regression testing', description: 'Testing role permissions, SQL injection defenses, and upgrade compatibility on staging.' },
      { step: '04', title: 'Zero-downtime deployment & training', description: 'Deploying automated database migrations and providing administrator documentation.' }
    ],
    standardsAndTech: {
      standards: ['Moodle Official Coding Guidelines', 'PHP 8.2+ Standards', 'WCAG, ADA, and 508 compliance', 'ISO/IEC 27001:2022'],
      platforms: ['Moodle 4.x / Moodle Workplace', 'PHP / MySQL / PostgreSQL', 'Boost Theme Engine / Mustache', 'AWS Elastic Beanstalk / RDS', 'Redis']
    },
    useCases: [
      { sector: 'Global Manufacturing Corporation', scenario: 'Enterprise Moodle UI/UX Overhaul & Workday SSO Sync', impact: 'Boosted monthly active learning engagement by 48% across 22,000 global plant employees.' },
      { sector: 'Vocational Training Institute', scenario: 'Custom Proctoring & Assessment Plugin Development', impact: 'Automated identity verification for 60,000 annual certification examinations.' }
    ],
    relatedServices: [
      { name: 'LMS development & multi-tenant portals', slug: '/services/software/lms-development', category: 'Software' },
      { name: 'LMS selection & integration', slug: '/services/elearning/lms-integration', category: 'eLearning' },
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' }
    ],
    faqs: [
      { question: 'Will custom Moodle plugins break when we upgrade to future Moodle versions?', answer: 'No. We strictly adhere to Moodle core APIs, event observers, and standardized database access layers rather than modifying core Moodle code, ensuring your plugins survive future major version upgrades.' },
      { question: 'Can Moodle be customized to look like a modern corporate learning portal?', answer: 'Yes. We build bespoke themes extending Moodle’s Boost engine with streamlined card-based course layouts, custom learner progress widgets, and corporate branding that remove all visual clutter.' }
    ]
  },

  'authoring-tools': {
    title: 'Course authoring tool development',
    category: 'Software Engineering',
    tagline: 'Custom web-based authoring environments, template builders, and automated publishing suites.',
    heroDescription: 'HexaLearn builds bespoke course authoring suites—including proprietary suites like Hexa Studio—enabling non-technical subject matter experts to create brand-compliant, accessible learning rapidly.',
    businessProblem: {
      heading: 'Overcoming authoring bottlenecks & high per-seat tool costs',
      description: 'Standard desktop authoring software requires steep learning curves, expensive per-seat licenses, and frequently produces non-accessible, inconsistent course styling across teams.',
      painPoints: [
        'Subject matter experts unable to create simple courses without instructional designer assistance.',
        'Lack of strict brand governance resulting in inconsistent fonts, colors, and layouts.',
        'High annual licensing fees for commercial authoring tool suites.'
      ]
    },
    whatWeProvide: {
      heading: 'Custom Web authoring environments',
      description: 'Empowering enterprise teams with drag-and-drop authoring engines.',
      offerings: [
        {
          title: 'WYSIWYG block-based authoring Canvas',
          desc: 'Intuitive browser-based editor with locked corporate brand templates and drag-and-drop blocks.',
          deliverables: ['Web authoring UI', 'Locked design system tokens', 'Real-time mobile previews']
        },
        {
          title: 'One-click SCORM & xAPI publishing engine',
          desc: 'Automated compilers outputting fully compliant SCORM 1.2/2004, xAPI, and accessible web packages.',
          deliverables: ['Automated SCORM packager', 'Single-click LRS dispatcher', 'Automated PDF export']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Authoring workflow scoping', description: 'Identifying target SME skills, required block types, and output formats.' },
      { step: '02', title: 'React block Canvas build', description: 'Engineering a modular, component-based authoring interface.' },
      { step: '03', title: 'Publishing engine & validation', description: 'Building the automated background packaging and accessibility linting pipeline.' },
      { step: '04', title: 'Enterprise rollout', description: 'Cloud deployment with SSO access control and automated database backups.' }
    ],
    standardsAndTech: {
      standards: ['SCORM 1.2/2004', 'xAPI IEEE 9274.1.1', 'WCAG, ADA, and 508 compliance'],
      platforms: ['Hexa Studio', 'React / TypeScript', 'Node.js Compiler Engine', 'AWS Lambda']
    },
    useCases: [
      { sector: 'Global Retailer', scenario: 'Internal Authoring Tool for 200 Regional Store Trainers', impact: 'Accelerated course creation from 3 weeks to 2 days per module.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development', category: 'Software' }
    ],
    faqs: [
      { question: 'Can our authoring tool export to third-party LMS platforms?', answer: 'Yes. The publishing engine outputs standard SCORM 1.2, SCORM 2004, and xAPI packages that import seamlessly into any commercial or open-source LMS.' }
    ]
  },

  'ai-applications': {
    title: 'AI application & RAG development',
    category: 'Software Engineering',
    tagline: 'Governed enterprise AI, secure RAG knowledge assistants, and automated curriculum pipelines.',
    heroDescription: 'HexaLearn develops pragmatic, governed enterprise AI applications—from secure Retrieval-Augmented Generation (RAG) knowledge bots to automated curriculum drafting and multi-language AI localization.',
    businessProblem: {
      heading: 'Harnessing enterprise AI without data leakage or hallucination risks',
      description: 'Generic public AI tools expose confidential enterprise IP, produce hallucinations, and lack verifiable human-in-the-loop governance required in regulated industries.',
      painPoints: [
        'Risk of confidential proprietary data leaking to public AI model training pools.',
        'Inaccurate or fabricated responses in compliance and technical training scenarios.',
        'Lack of integration between enterprise knowledge bases and AI prompt workflows.'
      ]
    },
    whatWeProvide: {
      heading: 'Secure enterprise AI architecture',
      description: 'Isolated vector databases and verified human-in-the-loop workflows.',
      offerings: [
        {
          title: 'Internal knowledge base RAG systems',
          desc: 'Connecting private enterprise documents (PDFs, SOPs, HR systems) to secure, non-training vector search.',
          deliverables: ['Private vector DB setup (Pinecone/pgvector)', 'Document parsing pipeline', 'Zero data-leakage API']
        },
        {
          title: 'Automated courseware drafting pipelines',
          desc: 'AI agents that convert raw technical manuals into structured lesson outlines and quiz banks.',
          deliverables: ['Custom LLM prompt pipelines', 'Automated quiz generation tools', 'Human review UI']
        },
        {
          title: 'AI video & multi-language localization',
          desc: 'AI-assisted voiceover generation, automated translation, and avatar simulation with human QA.',
          deliverables: ['40+ language AI audio dubbing', 'Synchronized subtitle pipelines', 'Human-in-the-loop QA gates']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Data security & use-case scoping', description: 'Establishing data isolation boundaries, ISO/IEC 27001:2022 policies, and LLM model selection.' },
      { step: '02', title: 'RAG pipeline & vector indexing', description: 'Chunking, embedding, and indexing private corporate documentation.' },
      { step: '03', title: 'Guardrail & anti-hallucination tuning', description: 'Implementing strict retrieval thresholding and fact-checking validation layers.' },
      { step: '04', title: 'Enterprise UI deployment', description: 'Launching web and mobile chat interfaces with full audit logging.' }
    ],
    standardsAndTech: {
      standards: ['ISO/IEC 27001:2022 Data Governance', 'Zero Data Retention LLMs', 'SOC 2 Compliant', 'OWASP Top 10 for LLM'],
      platforms: ['OpenAI Enterprise API', 'Anthropic Claude', 'LangChain', 'LlamaIndex', 'Pinecone', 'AWS Bedrock']
    },
    useCases: [
      { sector: 'Aviation & Defense', scenario: 'Aircraft Maintenance Technician RAG Assistant', impact: 'Cut technical manual lookup time from 45 minutes to 30 seconds with 100% verified citation accuracy.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'QA AI model testing', slug: '/services/qa/ai-testing', category: 'QA' }
    ],
    faqs: [
      { question: 'Will our proprietary data be used to train public AI models?', answer: 'Never. We exclusively use private enterprise API endpoints with strict zero-data-retention agreements, ensuring your confidential data remains 100% isolated.' }
    ]
  },

  'mobile-apps': {
    title: 'Mobile app development (iOS/Android)',
    category: 'Software Engineering',
    tagline: 'Native and cross-platform mobile apps for enterprise workforce learning and offline operation.',
    heroDescription: 'HexaLearn engineers high-performance enterprise mobile applications for iOS and Android—built with offline synchronization, push notification architectures, and biometric enterprise security.',
    businessProblem: {
      heading: 'Delivering reliable frontline workforce experiences on mobile devices',
      description: 'Distributed field teams, pilots, and retail personnel operate in areas with intermittent connectivity, making web-only applications unreliable for mission-critical training and operations.',
      painPoints: [
        'Lack of offline content playback and progress synchronization.',
        'High battery drain and poor rendering performance on mobile devices.',
        'Complex MDM (Mobile Device Management) enterprise distribution challenges.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise mobile application engineering',
      description: 'Cross-platform and native apps optimized for performance and security.',
      offerings: [
        {
          title: 'React Native & Flutter cross-platform builds',
          desc: 'Unified codebase delivering 60 FPS performance across iOS and Android with native platform bridges.',
          deliverables: ['Cross-platform mobile codebase', 'Native SDK bridges', 'Automated build pipeline']
        },
        {
          title: 'Offline synchronization & encrypted local storage',
          desc: 'SQLite/WatermelonDB local caching enabling complete offline courseware completion and auto-sync upon reconnection.',
          deliverables: ['Offline sync engine', 'Encrypted local database', 'Conflict resolution logic']
        },
        {
          title: 'Enterprise MDM & app store publishing',
          desc: 'Private enterprise app distribution via Microsoft InTune, VMware AirWatch, and public app stores.',
          deliverables: ['App Store / Google Play setup', 'MDM deployment packages', 'Biometric SSO integration']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Mobile architecture & UX scoping', description: 'Defining offline data strategies, screen flows, and target device matrices.' },
      { step: '02', title: 'Sprint development & native bridge build', description: 'Engineering React Native/Flutter components with continuous device testing.' },
      { step: '03', title: 'Battery, memory & network stress testing', description: 'Validating low-bandwidth performance and battery optimization.' },
      { step: '04', title: 'App store & MDM release', description: 'Signing and releasing production builds with automated crash reporting.' }
    ],
    standardsAndTech: {
      standards: ['Apple Human Interface Guidelines', 'Google Material Design', 'OWASP Mobile Top 10', 'WCAG, ADA, and 508 compliance'],
      platforms: ['React Native / TypeScript', 'Flutter / Dart', 'iOS (Swift) / Android (Kotlin)', 'SQLite / WatermelonDB', 'Firebase / Fastlane']
    },
    useCases: [
      { sector: 'Logistics & Transportation', scenario: 'Frontline Driver Safety & Offline Certification App', impact: '100% training compliance across 14,000 drivers with reliable offline playback in rural corridors.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'Web application development', slug: '/services/software/web-applications', category: 'Software' },
      { name: 'QA mobile & web testing', slug: '/services/qa/app-testing', category: 'QA' }
    ],
    faqs: [
      { question: 'Do you build native apps or cross-platform apps?', answer: 'We specialize in React Native and Flutter for cost-effective multi-platform delivery, and native Swift/Kotlin when deep hardware sensors or high-performance graphics are required.' }
    ]
  },

  'apis': {
    title: 'API development & deep system integration',
    category: 'Software Engineering',
    tagline: 'High-throughput REST/GraphQL APIs, enterprise SSO, and seamless HR systems and CRM synchronization.',
    heroDescription: 'HexaLearn architects robust API pipelines and middleware that connect learning systems, HR systems (Workday, SuccessFactors), CRMs (Salesforce), and corporate identity providers.',
    businessProblem: {
      heading: 'Eliminating data silos between learning and corporate systems',
      description: 'When learning management systems are disconnected from HR systems and CRM tools, administrators waste hundreds of hours manually updating rosters, calculating compliance, and reporting ROI.',
      painPoints: [
        'Manual CSV roster uploads causing delayed onboarding for new employees.',
        'Lack of real-time sales training completion tracking inside salesforce or hubspot.',
        'Insecure API endpoints lacking rate limiting, token rotation, and audit logs.'
      ]
    },
    whatWeProvide: {
      heading: 'Seamless enterprise integration middleware',
      description: 'Real-time synchronization across all corporate platforms.',
      offerings: [
        {
          title: 'Custom REST & GraphQL API engineering',
          desc: 'High-throughput, secure endpoints with rate limiting, caching, and comprehensive OpenAPI specs.',
          deliverables: ['Swagger / openapi documentation', 'API gateway configuration', 'Automated health telemetry']
        },
        {
          title: 'HR systems & identity sync pipelines',
          desc: 'Automated real-time synchronization with Workday, SAP SuccessFactors, Azure AD, and Okta.',
          deliverables: ['SCIM 2.0 auto-provisioning', 'Bi-directional HR system data sync', 'Automated de-provisioning']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Endpoint & schema mapping', description: 'Cataloging third-party API contracts, data schemas, and rate limits.' },
      { step: '02', title: 'Middleware architecture', description: 'Building resilient message queues and retry mechanisms with RabbitMQ or AWS SQS.' },
      { step: '03', title: 'End-to-end integration testing', description: 'Automating payload validation, edge-case handling, and token expiration recovery.' },
      { step: '04', title: 'Production monitoring staging', description: 'Setting up Datadog/CloudWatch alerts for zero undetected sync failures.' }
    ],
    standardsAndTech: {
      standards: ['REST/OpenAPI 3.0', 'GraphQL', 'OAuth 2.0/JWT', 'SCIM 2.0', 'ISO/IEC 27001:2022'],
      platforms: ['Node.js', 'Python FastAPI', 'AWS API Gateway', 'Postman Automated Test Suites']
    },
    useCases: [
      { sector: 'Global Financial Firm', scenario: 'Real-Time Compliance Sync with Workday HR System', impact: 'Automated 100% of user provisioning for 30,000 employees with zero manual intervention.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'LMS selection & integration', slug: '/services/elearning/lms-integration', category: 'eLearning' }
    ],
    faqs: [
      { question: 'How do you handle API downtime from third-party systems?', answer: 'We engineer resilient dead-letter queues and automated exponential backoff retry mechanisms to ensure zero transaction loss during third-party service interruptions.' }
    ]
  },

  'aws-cloud': {
    title: 'AWS cloud services & DevOps automation',
    category: 'Software Engineering',
    tagline: 'Well-Architected AWS infrastructure, automated CI/CD pipelines, container orchestration, and serverless architectures.',
    heroDescription: 'HexaLearn designs, deploys, and manages secure AWS cloud infrastructure tailored for high-concurrency learning platforms, SaaS applications, and global digital content delivery.',
    businessProblem: {
      heading: 'Taming cloud infrastructure complexity and runaway hosting costs',
      description: 'Poorly configured cloud environments suffer from security misconfigurations, sluggish global content delivery, and unexpected cloud bills that strain enterprise budgets.',
      painPoints: [
        'Unpredictable hosting spikes and lack of automated cost governance.',
        'Manual deployment processes causing prolonged release downtime and configuration drift.',
        'Slow media asset delivery to international teams due to unoptimized CDN caching.'
      ]
    },
    whatWeProvide: {
      heading: 'Enterprise AWS cloud & DevOps engineering',
      description: 'Certified cloud architectures built for security, resilience, and cost efficiency.',
      offerings: [
        {
          title: 'Infrastructure as Code (IaC) & CI/CD pipelines',
          desc: 'Automated Terraform/CloudFormation templates and GitHub Actions pipelines for repeatable, zero-downtime releases.',
          deliverables: ['Terraform IaC repository', 'Automated GitHub Actions workflows', 'Staging & production environments']
        },
        {
          title: 'Container orchestration & serverless scaling',
          desc: 'Elastic AWS ECS/EKS clusters and AWS Lambda serverless functions that automatically scale based on learner traffic.',
          deliverables: ['Docker container manifests', 'ECS/EKS cluster configuration', 'Auto-scaling policies']
        },
        {
          title: 'Global CDN & media delivery architecture',
          desc: 'AWS CloudFront edge caching, S3 bucket security hardening, and media transcoding pipelines.',
          deliverables: ['CloudFront distribution configuration', 'S3 bucket policy hardening', 'AWS MediaConvert workflows']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'AWS Well-Architected review', description: 'Assessing workloads against the 6 pillars: Security, Reliability, Performance, Cost, Operational Excellence, and Sustainability.' },
      { step: '02', title: 'Terraform IaC authoring', description: 'Writing modular Infrastructure as Code with strict least-privilege IAM policies.' },
      { step: '03', title: 'Automated CI/CD deployment', description: 'Configuring automated build, lint, test, and staging promotion pipelines.' },
      { step: '04', title: '24/7 CloudWatch & Datadog telemetry', description: 'Deploying real-time alerting, automated anomaly detection, and automated backups.' }
    ],
    standardsAndTech: {
      standards: ['AWS Well-Architected Framework', 'ISO/IEC 27001:2022 Cloud Security', 'CIS AWS Foundations Benchmark', 'SOC 2 Compliance'],
      platforms: ['AWS ECS / EKS', 'AWS Lambda', 'AWS CloudFront / S3', 'Terraform / CloudFormation', 'GitHub Actions', 'Datadog / CloudWatch']
    },
    useCases: [
      { sector: 'Global EdTech Publisher', scenario: 'Multi-Region AWS CloudFront & ECS Migration', impact: 'Reduced global media load latency by 74% and cut monthly AWS compute costs by 32%.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'SaaS architecture development', slug: '/services/software/saas-development', category: 'Software' },
      { name: 'Legacy software modernization', slug: '/services/software/modernization', category: 'Software' }
    ],
    faqs: [
      { question: 'Do you manage our AWS account or build inside our existing organization?', answer: 'We can build directly inside your existing AWS organization under client-managed IAM roles, or provision a dedicated clean environment that we hand over with complete documentation.' }
    ]
  },

  'modernization': {
    title: 'Legacy software modernization',
    category: 'Software Engineering',
    tagline: 'Monolith-to-microservices migration, cloud refactoring, technical debt reduction, and UI modernization.',
    heroDescription: 'HexaLearn provides structured legacy modernization services—re-architecting outdated monolithic applications into agile, secure, cloud-native microservices while preserving existing enterprise business logic and data integrity.',
    businessProblem: {
      heading: 'Mitigating technical debt without risking operational business disruption',
      description: 'Aging monolithic systems become fragile, slow down feature delivery, incur astronomical maintenance costs, and present severe security and compliance liabilities.',
      painPoints: [
        'Outdated frameworks lacking security patches and exposing systems to zero-day exploits.',
        'Brittle monolithic codebases where minor updates trigger unforeseen cascading failures.',
        'Inability to integrate modern APIs, AI workflows, or cloud analytics.',
        'Fear of business downtime and data loss during complex system rewrites.'
      ]
    },
    whatWeProvide: {
      heading: 'Risk-managed software modernization methodology',
      description: 'Controlled incremental transformation preserving business continuity.',
      offerings: [
        {
          title: 'Strangler Fig architecture & phased refactoring',
          desc: 'Incrementally replacing legacy components with modern microservices behind an API gateway without big-bang risk.',
          deliverables: ['Modernization phased roadmap', 'API facade routing layer', 'Service extraction blueprint']
        },
        {
          title: 'Database schema migration & data cleansing',
          desc: 'Automated data migration pipelines with zero data loss, schema normalization, and automated reconciliation auditing.',
          deliverables: ['Automated ETL scripts', 'Bi-directional sync verification', 'Data integrity audit reports']
        },
        {
          title: 'Cloud-native containerization & DevOps CI/CD',
          desc: 'Migrating on-premise workloads to containerized AWS/Azure architectures with automated testing pipelines.',
          deliverables: ['Docker / Kubernetes configs', 'Automated CI/CD workflows', 'Infrastructure as Code (Terraform)']
        }
      ]
    },
    processSteps: [
      { step: '01', title: 'Technical debt & dependency audit', description: 'Static code analysis, architecture mapping, vulnerability assessment, and business logic extraction.' },
      { step: '02', title: 'Phased modernization roadmap', description: 'Defining domain boundaries, API facades, and low-risk incremental migration sprints.' },
      { step: '03', title: 'Service extraction & parallel execution', description: 'Co-running legacy and modern microservices with automated traffic shadowing to verify parity.' },
      { step: '04', title: 'Decommissioning & cloud optimization', description: 'Safely retiring legacy servers and optimizing cloud resource consumption.' }
    ],
    standardsAndTech: {
      standards: ['Strangler Fig Design Pattern', 'Domain-Driven Design (DDD)', 'ISO/IEC 27001:2022 Data Security', '12-Factor App Methodology'],
      platforms: ['Node.js / TypeScript', 'Python / Go', 'PostgreSQL / MongoDB', 'Docker / Kubernetes', 'AWS ECS / Lambda', 'Terraform']
    },
    useCases: [
      { sector: 'Financial Services & Lending', scenario: 'Legacy Monolithic Core Loan Underwriting Modernization', impact: 'Migrated to cloud microservices with 0 seconds of unplanned downtime and 3.5x faster loan processing.' },
      { sector: 'Enterprise EdTech', scenario: 'Flash-Era Assessment Engine Transformation to Cloud React Architecture', impact: '100% mobile-friendly compliance and 80% reduction in annual cloud server costs.' }
    ],
    relatedServices: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'AWS cloud services & DevOps', slug: '/services/software/aws-cloud', category: 'Software' },
      { name: 'Enterprise application engineering', slug: '/services/software/enterprise-applications', category: 'Software' }
    ],
    faqs: [
      { question: 'How do you avoid business disruption during legacy modernization?', answer: 'We apply the Strangler Fig pattern, routing traffic through an API facade that incrementally directs requests to newly modernized microservices while maintaining the legacy system as a fallback until complete parity is verified.' },
      { question: 'How is data integrity maintained during database schema migration?', answer: 'We build bi-directional data replication pipelines with automated checksum validation, ensuring that data written to either system is instantly synchronized and verified before cutting over.' }
    ]
  }
};
