/**
 * TEMPORARY DESIGN REVIEW CONTENT SYSTEM
 * Phase 3AXG.8A — Homepage Content Mode Configurations
 * 
 * Provides 3 distinct content preview modes:
 * - Simple: ~90% easy business language, minimal acronyms
 * - Balanced: ~80% clear business language + 20% technical proof (Default Target)
 * - Technical: ~50/50 technical density & architectural precision
 */

export type ContentMode = 'simple' | 'balanced' | 'technical';

export interface HomepageContentSchema {
  hero: {
    badge: string;
    titleLine1: string;
    titleGradient: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    anchors: [string, string, string];
    engineBadge: string;
    engineSubtitle: string;
    pillars: Array<{
      code: string;
      name: string;
      desc: string;
      stat?: string;
    }>;
  };
  problems: {
    badge: string;
    title: string;
    description: string;
    items: Array<{
      id: string;
      number: string;
      tag: string;
      title: string;
      challenge: string;
      approach: string;
      badges: string[];
      valueOutcome: string;
    }>;
  };
  capability: {
    badge: string;
    title: string;
    description: string;
  };
  synthesis: {
    badge: string;
    title: string;
    description: string;
    feederTitle: string;
    feederSubtitle: string;
  };
  techArchitecture: {
    badge: string;
    title: string;
    description: string;
    tiers: Array<{
      id: string;
      tierNumber: string;
      name: string;
      badge: string;
      role: string;
      description: string;
      capabilities: string[];
      standards: string[];
    }>;
  };
  caseStudies: {
    badge: string;
    title: string;
    description: string;
  };
  global: {
    badge: string;
    title: string;
    description: string;
  };
  cta: {
    badge: string;
    title: string;
    description: string;
  };
}

export const HOMEPAGE_CONTENT_MODES: Record<ContentMode, HomepageContentSchema> = {
  // =========================================================================
  // 1. SIMPLE (90% Plain Business Language / 10% Technical Proof)
  // =========================================================================
  simple: {
    hero: {
      badge: '15+ Years of Legacy | 120+ Global Clients | ISO 9001:2015 & ISO/IEC 27001:2022 Certified',
      titleLine1: 'Enterprise learning experiences',
      titleGradient: 'Engineered for business performance',
      description: 'HexaLearn is an enterprise learning technology partner. We combine custom courseware design, software development, creative multimedia, digital growth, and certified quality assurance under one delivery team—helping organizations build and improve digital learning experiences without managing multiple vendors.',
      primaryCta: 'Start a Conversation',
      secondaryCta: 'Explore Our Expertise',
      anchors: ['Single Delivery Partner', 'Full Ownership & Custom IP', 'ISO-Certified Quality & Security'],
      engineBadge: 'Unified Delivery Ecosystem',
      engineSubtitle: '5 Integrated Capabilities | One Delivery Partner',
      pillars: [
        {
          code: '01',
          name: 'eLearning & Experience Design',
          desc: 'Custom Courseware | Instructional Design | Microlearning | WCAG',
          stat: '14,306+ Modules'
        },
        {
          code: '02',
          name: 'Software Engineering',
          desc: 'Custom Web Apps | Mobile Apps | LMS Integrations | Cloud APIs',
          stat: 'Cloud Platforms'
        },
        {
          code: '03',
          name: 'Multimedia & 3D',
          desc: '2D/3D Animation | Interactive Simulations | UI/UX | Video',
          stat: '8,590+ Visuals'
        },
        {
          code: '04',
          name: 'Digital Growth & Strategy',
          desc: 'SEO Architecture | Content Strategy | Performance Optimization',
          stat: 'Growth Strategy'
        },
        {
          code: '05',
          name: 'Quality Assurance & Accessibility',
          desc: 'Functional & Quality Validation | Accessibility Compliance | Cross-Browser Testing | Performance & Responsive Validation',
          stat: 'ISO Certified'
        }
      ]
    },
    problems: {
      badge: 'Problems We Solve',
      title: 'Common training & technology challenges we fix',
      description: 'Training and technology problems can slow down growing companies. We bring the right experts together to solve them smoothly.',
      items: [
        {
          id: 'learning-transformation',
          number: '01',
          tag: 'TRAINING UPGRADES',
          title: 'Training that feels slow, boring, or hard to update',
          challenge: 'Old, static training courses slow down employee onboarding and fail to keep staff engaged with required workplace skills.',
          approach: 'We turn outdated courses into short, mobile-friendly microlearning lessons and real-world scenarios that employees actually enjoy.',
          badges: ['Custom Courses', 'Short Lessons', 'Mobile Friendly', 'Accessible for All'],
          valueOutcome: '60% faster onboarding & guaranteed audit compliance.'
        },
        {
          id: 'enterprise-platforms',
          number: '02',
          tag: 'PLATFORMS & INTEGRATION',
          title: 'Learning platforms that do not fit your company workflows',
          challenge: 'Standard off-the-shelf learning software can be rigid, hard to connect to your HR tools, and expensive to customize.',
          approach: 'We connect your training systems directly with your everyday business tools, single sign-on, and employee management portals.',
          badges: ['System Connections', 'HR Tool Sync', 'Single Sign-On', 'Custom Features'],
          valueOutcome: 'Tailored enterprise learning workflows & seamless business systems integration.'
        },
        {
          id: 'applied-ai',
          number: '03',
          tag: 'SAFE AI TOOLS',
          title: 'Wanting to use AI without risking mistakes or leaks',
          challenge: 'Public AI tools can produce inaccurate training information, brand mistakes, or leak private company data.',
          approach: 'We set up secure, private AI assistants and course drafting tools with human review checks so your content is always accurate and safe.',
          badges: ['Private AI Assistants', 'Course Drafting', 'Language Translation', 'Human Review Checks'],
          valueOutcome: '3x content production velocity with zero editorial compromise.'
        },
        {
          id: 'digital-experience',
          number: '04',
          tag: 'CLEAR VISUALS',
          title: 'Hard-to-explain products, machinery, or processes',
          challenge: 'Complex machinery, technical products, and detailed workflows are difficult to explain clearly to staff and customers.',
          approach: 'We make complex ideas easy to understand through animated 2D and 3D videos, interactive guides, and simple visual layouts.',
          badges: ['2D & 3D Animation', 'Interactive Guides', 'Visual Design', 'Video Production'],
          valueOutcome: 'Clarity on complex systems & higher stakeholder conversion.'
        },
        {
          id: 'digital-products-scalability',
          number: '05',
          tag: 'APPS & SOFTWARE',
          title: 'Apps and digital tools that struggle as you grow',
          challenge: 'As companies expand, older apps and fragmented tools become slow, hard to maintain, and difficult for mobile users.',
          approach: 'We build reliable web apps, iPhone/Android mobile apps, and custom business tools engineered to scale easily as your business grows.',
          badges: ['Web & Phone Apps', 'Custom Cloud Tools', 'Fast & Reliable', 'Built to Scale'],
          valueOutcome: 'Scalable digital foundation & seamless multi-platform operation.'
        }
      ]
    },
    capability: {
      badge: 'Unified Delivery Ecosystem',
      title: '5 Integrated Capabilities | One Delivery Partner',
      description: 'You do not need to hire five different agencies. Our course designers, software developers, animators, and quality testers work together as one team.'
    },
    synthesis: {
      badge: 'Unified Solutions',
      title: 'Combining our skills to solve your biggest challenges',
      description: 'Instead of selling isolated hours, we combine course creation, software development, creative design, and testing into complete solutions.',
      feederTitle: '5 SPECIALIST PRACTICES WORKING AS ONE',
      feederSubtitle: 'Every solution is supported by our integrated in-house team'
    },
    techArchitecture: {
      badge: 'Behind The Scenes',
      title: 'The technology and tools powering our work',
      description: 'We do not just make courses. We build the software tools, interactive features, and secure systems that keep learning running smoothly.',
      tiers: [
        {
          id: 'ai-tier',
          tierNumber: 'LEVEL 03',
          name: 'Safe Enterprise AI & Knowledge Assistants',
          badge: 'PRIVATE AI TOOLS',
          role: 'Fast Content Creation & Secure Search',
          description: 'Help staff find accurate answers instantly and draft courses quickly using private company knowledge with zero data leaks.',
          capabilities: ['Secure Company Search', 'Fast Course Drafting', 'Human Accuracy Checks'],
          standards: ['Private & Secure', 'Instant Search', 'Human Quality Review']
        },
        {
          id: 'studio-tier',
          tierNumber: 'LEVEL 02',
          name: 'Interactive Tools & Course Upgrades',
          badge: 'INTERACTIVE CONTENT',
          role: 'Interactive Activities & Fast Modernization',
          description: 'Turn static textbooks and old training files into clickable simulations, quizzes, and modern mobile activities.',
          capabilities: ['Clickable Simulations', 'Old Course Upgrades', 'Accessible on All Screens'],
          standards: ['Phone & Tablet Ready', 'Fast Conversion', 'Easy to Use']
        },
        {
          id: 'lms-tier',
          tierNumber: 'LEVEL 01',
          name: 'Learning Platforms & System Connections',
          badge: 'LEARNING SYSTEMS',
          role: 'Reliable Progress Tracking & Cloud Hosting',
          description: 'Keep track of employee completions, connect with your company login, and run training reliably in the cloud.',
          capabilities: ['Universal Progress Tracking', 'Company Login Sync', 'Reliable Cloud Hosting'],
          standards: ['Standard Tracking', 'Single Login', 'High Uptime']
        }
      ]
    },
    caseStudies: {
      badge: 'Client Success Stories',
      title: 'Real projects. Measurable results',
      description: 'See how we have helped leading global companies modernize their training and launch reliable digital products.'
    },
    global: {
      badge: 'SELECTED INDUSTRY EXPERIENCE',
      title: 'Industry experience backed by global delivery',
      description: 'HexaLearn brings specialized domain knowledge to complex enterprise requirements, engineered at our Indian headquarters and delivered to clients across global markets.'
    },
    cta: {
      badge: 'Get in Touch',
      title: 'Have a training, tech, or digital challenge?',
      description: 'Tell us what you want to accomplish. We will connect you with the right experts to discuss practical ways to achieve it.'
    }
  },

  // =========================================================================
  // 2. BALANCED (80% Business Language / 20% Technical Proof - DEFAULT)
  // =========================================================================
  balanced: {
    hero: {
      badge: '15+ Years of Legacy | 120+ Enterprise Clients | ISO 9001:2015 & ISO/IEC 27001:2022 Certified',
      titleLine1: 'Enterprise learning experiences',
      titleGradient: 'Built for scale and business outcome',
      description: 'HexaLearn is an enterprise learning technology partner combining eLearning, software engineering, multimedia, digital growth, and quality engineering to build and improve digital learning experiences and technology solutions—without managing multiple disconnected vendors.',
      primaryCta: 'Start a Conversation',
      secondaryCta: 'Explore Our Expertise',
      anchors: ['Single Delivery Partner', 'Full Ownership & Custom IP', 'ISO-Certified Quality & Security'],
      engineBadge: 'Unified Delivery Ecosystem',
      engineSubtitle: '5 Integrated Capabilities | One Delivery Partner',
      pillars: [
        {
          code: '01',
          name: 'eLearning & Experience Design',
          desc: 'Custom Courseware | Instructional Design | Microlearning | WCAG',
          stat: '14,306+ Modules'
        },
        {
          code: '02',
          name: 'Software Engineering',
          desc: 'Custom Web Apps | Mobile Apps | LMS Integrations | Cloud APIs',
          stat: 'Cloud Platforms'
        },
        {
          code: '03',
          name: 'Multimedia & 3D',
          desc: '2D/3D Animation | Interactive Simulations | UI/UX | Video',
          stat: '8,590+ Visuals'
        },
        {
          code: '04',
          name: 'Digital Growth & Strategy',
          desc: 'SEO Architecture | Content Strategy | Performance Optimization',
          stat: 'Growth Strategy'
        },
        {
          code: '05',
          name: 'Quality Assurance & Accessibility',
          desc: 'Functional & Quality Validation | Accessibility Compliance | Cross-Browser Testing | Performance & Responsive Validation',
          stat: 'ISO Certified'
        }
      ]
    },
    problems: {
      badge: 'Common Enterprise Challenges',
      title: 'Enterprise problems we help solve',
      description: 'Workforce training and technology challenges rarely exist in silos. We bring instructional design, software engineering, and certified quality together to solve them under one roof.',
      items: [
        {
          id: 'learning-transformation',
          number: '01',
          tag: 'LEARNING TRANSFORMATION',
          title: 'Workforce training that struggles to engage and scale',
          challenge: 'Outdated, static training courses slow down employee onboarding, fail to engage modern learners, and leave compliance records vulnerable during audits.',
          approach: 'We modernize legacy training into engaging, mobile-friendly microlearning and scenario-based courses that track seamlessly across all enterprise learning systems.',
          badges: ['Custom Courseware', 'Microlearning', 'SCORM & xAPI', 'WCAG 2.1 AA'],
          valueOutcome: '60% faster onboarding & guaranteed audit compliance.'
        },
        {
          id: 'enterprise-platforms',
          number: '02',
          tag: 'LEARNING TECHNOLOGY & INTEGRATION',
          title: 'Learning platforms that limit business workflows',
          challenge: 'Off-the-shelf learning management systems often restrict custom workflows, lack deep integrations with corporate systems, and become expensive and rigid as organizations grow.',
          approach: 'We extend and connect enterprise learning technology with your existing business ecosystem—customizing workflows, integrating with HRIS and single sign-on, and connecting tools via custom APIs.',
          badges: ['Learning Tech Integration', 'HRIS & SSO Sync', 'SCORM & xAPI Engines', 'Custom API Development'],
          valueOutcome: 'Tailored enterprise learning workflows & seamless business systems integration.'
        },
        {
          id: 'applied-ai',
          number: '03',
          tag: 'GOVERNED ENTERPRISE AI',
          title: 'Adopting AI without risking accuracy or compliance',
          challenge: 'Generic AI tools can introduce inaccurate training information, brand compliance risks, and data privacy leaks in regulated enterprise environments.',
          approach: 'We implement practical, secure AI solutions—such as internal knowledge assistants and AI-assisted curriculum drafting—backed by Human-in-the-Loop review and ISO quality governance.',
          badges: ['Internal Knowledge Assistants', 'Curriculum Drafting', 'Multilingual Translation', 'Human-in-the-Loop QA'],
          valueOutcome: '3x content production velocity with zero editorial compromise.'
        },
        {
          id: 'digital-experience',
          number: '04',
          tag: 'VISUAL DESIGN & MULTIMEDIA',
          title: 'Explaining complex products and processes clearly',
          challenge: 'Intricate technical machinery, complex products, and multi-step business processes are difficult to explain effectively to buyers, technicians, and employees.',
          approach: 'We turn complex technical subjects into clear visual experiences using 2D and 3D animations, interactive simulations, and intuitive UI/UX design.',
          badges: ['2D & 3D Animation', 'Interactive Simulations', 'Enterprise UI/UX', 'Video Production'],
          valueOutcome: 'Clarity on complex systems & higher stakeholder conversion.'
        },
        {
          id: 'digital-products-scalability',
          number: '05',
          tag: 'SOFTWARE & DIGITAL PRODUCTS',
          title: 'Digital products that struggle to keep up with growth',
          challenge: 'Growing organizations often outgrow disconnected applications and legacy technology, making it hard to launch new digital tools, support mobile users, and scale operations.',
          approach: 'We design and build reliable, scalable web applications, mobile apps (Android/iOS), and custom SaaS tools engineered to support long-term business growth.',
          badges: ['Web & Mobile Apps', 'Custom SaaS Solutions', 'API & Cloud Architecture', 'AWS & React'],
          valueOutcome: 'Scalable digital foundation & seamless multi-platform operation.'
        }
      ]
    },
    capability: {
      badge: 'Unified Delivery Ecosystem',
      title: '5 Integrated Capabilities | One Delivery Partner',
      description: 'Modern learning initiatives rarely fit into a single box. When you partner with HexaLearn, learning designers, software developers, creative artists, and QA testers collaborate as one synchronized team.'
    },
    synthesis: {
      badge: 'Integrated Solutions',
      title: 'How we combine capabilities to solve complex challenges',
      description: 'Rather than selling disconnected services, HexaLearn combines instructional design, custom software engineering, creative multimedia, and certified QA into unified solutions.',
      feederTitle: 'PRACTICE FEEDERS · SYNCHRONIZED ACROSS 5 DISCIPLINES',
      feederSubtitle: 'Continuous multidisciplinary orchestration feeding every solution delivery'
    },
    techArchitecture: {
      badge: 'Engineering Depth & Technology Capabilities',
      title: 'We engineer the platforms and tools behind modern learning',
      description: 'HexaLearn does not just create courses. We build scalable learning technology, interactive authoring tools, and secure enterprise AI systems designed around your business needs.',
      tiers: [
        {
          id: 'ai-tier',
          tierNumber: 'TIER 03',
          name: 'Governed Enterprise AI & Internal Assistants',
          badge: 'APPLIED AI & KNOWLEDGE',
          role: 'Secure Knowledge Retrieval & Safe Content Velocity',
          description: 'Practical, enterprise-governed AI tools—including internal knowledge assistants, curriculum drafting tools, and automated translation—built with strict Human-in-the-Loop review to prevent inaccurate answers and data leaks.',
          capabilities: ['Secure Internal Knowledge Assistants', 'AI Curriculum Drafting & Format Variations', 'Human-in-the-Loop ISO Quality Review'],
          standards: ['Data Privacy Safe', 'RAG Technology', 'Human Review Gates']
        },
        {
          id: 'studio-tier',
          tierNumber: 'TIER 02',
          name: 'Interactive Authoring & Content Conversion',
          badge: 'AUTHORING & MODERNIZATION',
          role: 'Fast Interactive Simulation & Multi-Format Publishing',
          description: 'Specialized authoring workflows and automation tools that enable rapid creation of interactive HTML5 simulations, branching decision scenarios, and fast conversion of legacy training catalogs.',
          capabilities: ['Responsive HTML5 Interactive Widgets', 'Legacy Flash & Course Modernization', 'Built-in WCAG 2.1 AA Accessibility Checks'],
          standards: ['HTML5 Responsive', 'Automated Conversion', 'WCAG 2.1 AA Certified']
        },
        {
          id: 'lms-tier',
          tierNumber: 'TIER 01',
          name: 'Enterprise Learning Technology & System Integration',
          badge: 'LEARNING SYSTEMS',
          role: 'Reliable Compliance Tracking & Scalable Cloud Architecture',
          description: 'Customized learning platform architectures designed for organizations needing custom branding, role-based workflows, seamless HRIS and SSO connections, and universal SCORM and xAPI compliance tracking.',
          capabilities: ['SCORM 1.2 / 2004 & xAPI Tracking Engines', 'Enterprise SSO (SAML 2.0 / OAuth2) & HRIS Sync', 'Reliable Cloud Infrastructure on AWS'],
          standards: ['SCORM 1.2/2004/xAPI', 'SAML 2.0 & OAuth2', 'AWS Cloud Infrastructure']
        }
      ]
    },
    caseStudies: {
      badge: 'Proven Enterprise Results',
      title: 'Real enterprise projects. Measurable business outcomes',
      description: 'We partner with leading global organizations to solve complex learning and technology challenges. Here is how our work delivers measurable results.'
    },
    global: {
      badge: 'SELECTED INDUSTRY EXPERIENCE',
      title: 'Industry experience backed by global delivery',
      description: 'HexaLearn brings specialized domain knowledge to complex enterprise requirements, engineered at our Indian headquarters and delivered to clients across global markets.'
    },
    cta: {
      badge: 'Direct Enterprise Consultation',
      title: 'Have a learning, technology or digital challenge?',
      description: 'Tell us what you are trying to achieve. We will bring the right combination of domain expertise, software engineering, and delivery capability to the conversation.'
    }
  },

  // =========================================================================
  // 3. TECHNICAL (50% Business / 50% Technical Specification & Depth)
  // =========================================================================
  technical: {
    hero: {
      badge: '15+ Years of Legacy | 120+ Enterprise Engagements | ISO 9001:2015 & ISO/IEC 27001:2022 Certified',
      titleLine1: 'Enterprise learning technology',
      titleGradient: 'Engineered for global performance',
      description: 'HexaLearn coordinates instructional learning design, cloud software engineering, high-precision multimedia, digital growth, and ISO quality engineering into one synchronized delivery squad—eliminating multi-vendor fragmentation across enterprise learning ecosystems.',
      primaryCta: 'Start a Conversation',
      secondaryCta: 'Explore Our Expertise',
      anchors: ['Zero Multi-Vendor Friction', 'Custom IP & Sovereign Code', 'ISO 9001 / 27001 Audited'],
      engineBadge: 'Unified Delivery Ecosystem',
      engineSubtitle: '5 Integrated Capabilities | One Delivery Partner',
      pillars: [
        {
          code: '01',
          name: 'eLearning & Experience Design',
          desc: 'Custom Courseware | Instructional Design | Microlearning | WCAG',
          stat: '14,306+ Modules'
        },
        {
          code: '02',
          name: 'Software Engineering',
          desc: 'Custom Web Apps | Mobile Apps | LMS Integrations | Cloud APIs',
          stat: 'Cloud Platforms'
        },
        {
          code: '03',
          name: 'Multimedia & 3D',
          desc: '2D/3D Animation | Interactive Simulations | UI/UX | Video',
          stat: '8,590+ Visuals'
        },
        {
          code: '04',
          name: 'Digital Growth & Strategy',
          desc: 'SEO Architecture | Content Strategy | Performance Optimization',
          stat: 'Growth Strategy'
        },
        {
          code: '05',
          name: 'Quality Assurance & Accessibility',
          desc: 'Functional & Quality Validation | Accessibility Compliance | Cross-Browser Testing | Performance & Responsive Validation',
          stat: 'ISO Certified'
        }
      ]
    },
    problems: {
      badge: 'Architectural Enterprise Challenges',
      title: 'Strategic enterprise problems we solve',
      description: 'Complex learning and technology challenges require synchronized learning pedagogy, cloud-native software engineering, and certified quality assurance across mission-critical enterprise environments.',
      items: [
        {
          id: 'learning-transformation',
          number: '01',
          tag: 'CURRICULUM ARCHITECTURE',
          title: 'Legacy workforce training catalogs at scale',
          challenge: 'Outdated Flash and legacy SCORM content cause low engagement, slow onboarding velocity, and compliance telemetry audit failures across enterprise LMS deployments.',
          approach: 'We re-architect legacy catalogs into mobile-first microlearning modules, branching decision trees, and interactive assets compliant with SCORM 1.2/2004, xAPI, and WCAG 2.1 AA standards.',
          badges: ['Custom LXD Architecture', 'SCORM & xAPI Telemetry', 'WCAG 2.1 AA Compliance', 'Microlearning Engines'],
          valueOutcome: '60% faster onboarding ramp time & guaranteed audit compliance.'
        },
        {
          id: 'enterprise-platforms',
          number: '02',
          tag: 'PLATFORM & INTEGRATION ARCHITECTURE',
          title: 'Rigid LMS platforms with escalating licensing and lock-in',
          challenge: 'Proprietary LMS platforms constrain enterprise workflows, limit custom integration APIs, create vendor lock-in, and fail to scale with complex multi-department data schemas.',
          approach: 'We engineer custom learning platform solutions and integration layers—connecting SCORM/xAPI engines with HRIS endpoints, SAML 2.0/OAuth2 SSO, and custom REST API architectures.',
          badges: ['Custom Learning Tech', 'SCORM / xAPI Integration', 'SAML 2.0 & OAuth2 SSO', 'REST API Development'],
          valueOutcome: 'Tailored enterprise learning workflows & seamless business systems integration.'
        },
        {
          id: 'applied-ai',
          number: '03',
          tag: 'GOVERNED APPLIED AI & RAG',
          title: 'Ungoverned generative AI risks and data leakage',
          challenge: 'Unmanaged generative AI introduces brand inaccuracies, hallucinated compliance answers, and unauthorized data leakage across regulated enterprise environments.',
          approach: 'We deploy secure Retrieval-Augmented Generation (RAG) knowledge assistants, automated curriculum drafting pipelines, and ISO-governed Human-in-the-Loop review gates.',
          badges: ['Internal Knowledge RAG', 'AI Curriculum Drafting', '40+ Language Localization', 'ISO Human-in-the-Loop QA'],
          valueOutcome: '3x content production velocity with zero editorial compromise.'
        },
        {
          id: 'digital-experience',
          number: '04',
          tag: 'TECHNICAL VISUALIZATION',
          title: 'Complex machinery and multi-tier system visualization',
          challenge: 'Intricate industrial machinery, schematics, and multi-tier enterprise systems are difficult to convey accurately through static 2D documentation.',
          approach: 'We engineer high-fidelity 2D/3D industrial animations, WebGL simulations, interactive HTML5 widgets, and design systems for complex technical communication.',
          badges: ['3D Industrial Animation', 'Interactive HTML5 Sim', 'Enterprise UI/UX Systems', 'Technical Storytelling'],
          valueOutcome: 'Clarity on complex systems & higher stakeholder conversion.'
        },
        {
          id: 'digital-products-scalability',
          number: '05',
          tag: 'CLOUD SOFTWARE & SAAS',
          title: 'Fragmented application stacks that fail under concurrency',
          challenge: 'Disparate codebases and legacy monolithic architectures create performance bottlenecks, security vulnerabilities, and mobile parity issues during rapid business growth.',
          approach: 'We engineer scalable, cloud-native web applications, native/hybrid mobile apps (iOS/Android), and multi-tenant SaaS architectures deployed on AWS infrastructure.',
          badges: ['Cloud-Native SaaS', 'iOS & Android Engineering', 'AWS Infrastructure', 'Microservices & APIs'],
          valueOutcome: 'Scalable digital foundation & seamless multi-platform operation.'
        }
      ]
    },
    capability: {
      badge: 'Unified Delivery Ecosystem',
      title: '5 Integrated Capabilities | One Delivery Partner',
      description: 'Modern enterprise initiatives demand multidisciplinary alignment. Learning architects, cloud engineers, 3D technical artists, and ISO QA testers collaborate as one synchronized squad.'
    },
    synthesis: {
      badge: 'Architectural Synthesis',
      title: 'Multi-disciplinary synthesis across 5 engineering practices',
      description: 'HexaLearn coordinates learning pedagogy, cloud infrastructure, interactive media pipelines, and ISO testing protocols into unified enterprise delivery matrices.',
      feederTitle: 'PRACTICE FEEDERS · SYNCHRONIZED ACROSS 5 DISCIPLINES',
      feederSubtitle: 'Continuous multidisciplinary orchestration feeding every solution delivery'
    },
    techArchitecture: {
      badge: 'Proprietary IP & Engineering Depth',
      title: 'We engineer the platforms, authoring suites & AI architectures',
      description: 'HexaLearn develops scalable learning management architectures, automated authoring suites, and governed enterprise AI systems with flexible client code ownership models.',
      tiers: [
        {
          id: 'ai-tier',
          tierNumber: 'TIER 03',
          name: 'Governed Enterprise AI & RAG Intelligence Layer',
          badge: 'APPLIED AI & RAG',
          role: 'Vector Database Knowledge Retrieval & Safe Authoring',
          description: 'Context-aware RAG assistants, automated scenario generation, and multilingual localization pipelines operating with strict ISO 9001/27001 Human-in-the-Loop review gates.',
          capabilities: ['Internal Knowledge RAG & Vector DB', 'AI Curriculum Drafting Engine', 'ISO Human-in-the-Loop QA'],
          standards: ['Zero Data Leakage', 'RAG Telemetry', 'Human Review Gates']
        },
        {
          id: 'studio-tier',
          tierNumber: 'TIER 02',
          name: 'Interactive Authoring & Automated Conversion Suite',
          badge: 'AUTHORING & MODERNIZATION',
          role: 'High-Concurrency HTML5 Simulations & Flash Migration',
          description: 'High-velocity authoring toolsets and automated conversion pipelines producing interactive HTML5 canvas simulations, branching logic, and 360° virtual environments.',
          capabilities: ['Responsive HTML5 Canvas Builder', 'Automated Flash/SCORM Modernization', 'Built-in WCAG 2.1 AA Validation'],
          standards: ['HTML5 Canvas', 'Automated Pipeline', 'WCAG 2.1 AA Certified']
        },
        {
          id: 'lms-tier',
          tierNumber: 'TIER 01',
          name: 'Enterprise Learning Platform & Cloud Infrastructure',
          badge: 'LEARNING SYSTEMS',
          role: 'SCORM/xAPI Telemetry & Multi-Tenant Scalability',
          description: 'High-concurrency learning management architectures with SAML 2.0/OAuth2 enterprise SSO, bidirectional HRIS synchronizers, and universal SCORM/xAPI audit engines on AWS.',
          capabilities: ['SCORM 1.2 / 2004 & xAPI Engine', 'SAML 2.0 / OAuth2 & HRIS Sync', 'AWS Cloud Native Architecture'],
          standards: ['SCORM 1.2/2004/xAPI', 'SAML 2.0 & OAuth2', 'AWS Microservices Cluster']
        }
      ]
    },
    caseStudies: {
      badge: 'Verified Enterprise Case Studies',
      title: 'Architecturally proven across global enterprise lifecycles',
      description: 'Review empirical delivery metrics, architectural interventions, and compliance outcomes achieved for global Fortune 500 and institutional partners.'
    },
    global: {
      badge: 'SELECTED INDUSTRY EXPERIENCE',
      title: 'Industry experience backed by global delivery',
      description: 'HexaLearn brings specialized domain knowledge to complex enterprise requirements, engineered at our Indian headquarters and delivered to clients across global markets.'
    },
    cta: {
      badge: 'Technical Consultation & Architecture Audit',
      title: 'Have a complex learning, technology or platform challenge?',
      description: 'Engage directly with our solution architects to evaluate feasibility, system integrations, and delivery timelines tailored to your enterprise architecture.'
    }
  }
};
