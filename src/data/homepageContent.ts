/**
 * HexaLearn Homepage Unified Content System
 * Production content source (Balanced Enterprise Edition)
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
      stats?: string[];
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

export const HOMEPAGE_CONTENT: HomepageContentSchema = {
  hero: {
    badge: '15+ Years of Experience | 120+ Enterprise Clients | Global Delivery',
    titleLine1: 'Enterprise learning experiences',
    titleGradient: 'Built for scale & business outcomes',
    description: 'HexaLearn is an enterprise learning technology partner combining eLearning & LXD, software engineering, multimedia, digital growth, and quality assurance to build and improve digital learning experiences and technology solutions, without managing multiple disconnected partners.',
    primaryCta: 'Start a conversation',
    secondaryCta: 'Explore our expertise',
    anchors: ['Integrated delivery', 'Full IP ownership', 'Quality that delivers'],
    engineBadge: 'Unified delivery ecosystem',
    engineSubtitle: 'Five integrated capabilities in one delivery partner',
    pillars: [
      {
        code: '01',
        name: 'eLearning & LXD',
        desc: 'Instructional design & custom courseware',
        stat: '30+ Interactive Demos',
        stats: ['30+ Demos', 'Custom Courseware', 'Microlearning', 'SCORM & xAPI']
      },
      {
        code: '02',
        name: 'Software Engineering',
        desc: 'Cloud platforms, web applications & integrations',
        stat: 'Enterprise Software & SaaS',
        stats: ['Enterprise SaaS', 'Web & Mobile Apps', 'LMS Integrations', 'Cloud APIs']
      },
      {
        code: '03',
        name: 'Multimedia',
        desc: 'Interactive 3D visuals, simulations & animation',
        stat: '3D, Motion & Interactive Media',
        stats: ['3D & Motion', 'Interactive Media', 'Simulations', 'UI/UX Design']
      },
      {
        code: '04',
        name: 'Digital Growth',
        desc: 'SEO architecture, content & performance strategy',
        stat: 'SEO, Content & Digital Growth',
        stats: ['SEO & Content', 'Digital Growth', 'Performance', 'Strategy']
      },
      {
        code: '05',
        name: 'Quality Assurance',
        desc: 'Reliable digital experiences, tested for quality',
        stat: 'Zero Defect Delivery',
        stats: ['Zero Defect Delivery', 'Web & App Testing', 'Courseware QA', 'Automated Regression']
      }
    ]
  },
  problems: {
    badge: 'Common enterprise challenges',
    title: 'Enterprise problems we help to solve',
    description: 'Workforce training and technology challenges rarely exist in silos. We bring eLearning & LXD, software engineering, multimedia, digital growth, and quality assurance solutions.',
    items: [
      {
        id: 'learning-transformation',
        number: '01',
        tag: 'Learning transformation',
        title: 'Training that struggles to engage & scale',
        challenge: 'Outdated, static training courses slow down employee performance, fail to engage modern learners, and leave compliance records vulnerable during audits.',
        approach: 'We modernize legacy training into engaging and mobile-friendly learning courses that track seamlessly across all enterprise learning management systems.',
        badges: ['Custom courseware', 'SCORM & xAPI', 'WCAG', 'ADA', '508 compliance'],
        valueOutcome: 'Significantly faster onboarding & guaranteed audit compliance.'
      },
      {
        id: 'enterprise-platforms',
        number: '02',
        tag: 'Learning technology & integration',
        title: 'Learning platforms that limit business workflows',
        challenge: 'Off-the-shelf learning management systems often restrict custom workflows, lack deep integrations with corporate systems, and become expensive and rigid as organizations grow.',
        approach: 'We extend and connect enterprise learning technology with your existing business ecosystem by customizing workflows, integrating with HR system and single sign-on, and connecting tools via secure APIs.',
        badges: ['Learning tech integration', 'HR systems / SSO sync', 'SCORM & xAPI engines', 'Custom API development'],
        valueOutcome: 'Tailored enterprise learning workflows & seamless business systems integration.'
      },
      {
        id: 'applied-ai',
        number: '03',
        tag: 'Governed enterprise AI',
        title: 'Adopting AI without compliance or accuracy risks',
        challenge: 'Public AI tools can introduce inaccurate training information, brand compliance risks, and data privacy leaks in regulated enterprise environments.',
        approach: 'We implement practical, secure AI solutions such as internal knowledge assistants and AI-assisted curriculum drafting, backed by human review and ISO quality governance.',
        badges: ['Internal knowledge assistants', 'Curriculum drafting', 'Multilingual translation', 'Human-in-the-loop QA'],
        valueOutcome: 'Accelerate content production without compromising editorial quality.'
      },
      {
        id: 'digital-experience',
        number: '04',
        tag: 'Innovative design',
        title: 'Explaining complex systems & processes clearly',
        challenge: 'Intricate technical machinery, complex products, and multi-step business processes are difficult to explain effectively to buyers, technicians, and employees.',
        approach: 'We turn complex technical subjects into clear visual experiences using 2D and 3D animations, interactive simulations, and intuitive UI/UX design.',
        badges: ['2D animation', '3D animation', 'Interactive simulations', 'Enterprise UI/UX', 'AV production'],
        valueOutcome: 'Absolute clarity on complex systems & higher stakeholder conversion.'
      },
      {
        id: 'digital-products-scalability',
        number: '05',
        tag: 'Software & digital products',
        title: 'Digital tools that struggle to deliver results',
        challenge: 'Growing organizations often outgrow disconnected applications and legacy technology, making it hard to launch new digital tools, support mobile users, and scale operations.',
        approach: 'We design and build reliable & scalable – web applications, mobile apps (Android/iOS), and custom SaaS tools engineered to support long-term business growth.',
        badges: ['Web applications', 'Mobile apps', 'Custom SaaS solutions', 'API & cloud architecture', 'AWS & React'],
        valueOutcome: 'Highly scalable digital foundation & seamless multi-platform operation.'
      }
    ]
  },
  capability: {
    badge: 'Unified delivery ecosystem',
    title: 'Five integrated capabilities in one delivery partner',
    description: 'Modern learning initiatives rarely fit into a single box. When you partner with HexaLearn, learning designers & developers, software engineers, creative artists, digital growth specialists, and QA testers collaborate as one synchronized team.'
  },
  synthesis: {
    badge: 'Integrated solutions',
    title: 'How we combine capabilities to solve complex challenges',
    description: 'Rather than selling disconnected services, HexaLearn combines instructional design, custom software engineering, creative multimedia, and certified QA into unified solutions.',
    feederTitle: 'Practice feeders · Synchronized across 5 disciplines',
    feederSubtitle: 'Continuous multidisciplinary orchestration feeding every solution delivery'
  },
  techArchitecture: {
    badge: 'Learning technology architecture',
    title: 'We engineer the platforms and tools behind modern learning',
    description: 'HexaLearn does not just create courses. We build learning technology, interactive authoring solutions, and governed AI capabilities designed around enterprise requirements.',
    tiers: [
      {
        id: 'lms-tier',
        tierNumber: '01',
        name: 'Learning technology',
        badge: 'Foundation',
        role: 'Enterprise learning technology & system integration',
        description: 'Reliable learning platforms, enterprise integrations, and standards-based learning infrastructure.',
        capabilities: ['SCORM 1.2/2004 and xAPI tracking', 'Enterprise SSO such as SAML 2.0/OAuth 2.0', 'HR system integration', 'Cloud infrastructure'],
        standards: ['SCORM 1.2/2004 & xAPI', 'SAML 2.0/OAuth 2.0', 'Cloud infrastructure']
      },
      {
        id: 'studio-tier',
        tierNumber: '02',
        name: 'Content technology',
        badge: 'Capability expansion',
        role: 'Interactive authoring & modernization',
        description: 'Technology and automation for creating, modernizing, and publishing interactive learning experiences.',
        capabilities: ['Responsive HTML5 interactive experiences', 'Legacy content modernization', 'Multi-format publishing', 'WCAG, ADA, and 508 compliance support/checks'],
        standards: ['Responsive HTML5', 'Multi-format publishing', 'WCAG, ADA, and 508 compliance']
      },
      {
        id: 'ai-tier',
        tierNumber: '03',
        name: 'Applied AI',
        badge: 'Intelligence',
        role: 'Governed AI & knowledge systems',
        description: 'Enterprise focused AI capabilities designed to improve knowledge access, content development, and productivity while keeping human review and governance in the workflow.',
        capabilities: ['Secure internal knowledge assistants', 'AI assisted curriculum drafting and content variations', 'Retrieval-Augmented Generation (RAG)', 'Human-in-the-loop review', 'Controlled knowledge access'],
        standards: ['RAG architecture', 'Human-in-the-loop review', 'Controlled access']
      }
    ]
  },
  caseStudies: {
    badge: 'Proven enterprise results',
    title: 'Real enterprise projects, measurable business outcomes',
    description: 'We partner with leading global organizations to solve complex learning and technology challenges. Here is how our work delivers measurable results.'
  },
  global: {
    badge: 'Selected industry experience',
    title: 'Industry experience backed by global delivery',
    description: 'HexaLearn brings specialized domain expertise to complex enterprise requirements, delivered to clients across global markets.'
  },
  cta: {
    badge: 'Direct enterprise consultation',
    title: 'Have a learning, technology, or digital challenge?',
    description: 'Tell us what you are trying to achieve. We will bring the right combination of domain expertise, software engineering, and delivery capability to the conversation.'
  }
};

// Unified reference maintaining backward compatibility
export const HOMEPAGE_CONTENT_MODES: Record<ContentMode, HomepageContentSchema> = {
  simple: HOMEPAGE_CONTENT,
  balanced: HOMEPAGE_CONTENT,
  technical: HOMEPAGE_CONTENT
};
