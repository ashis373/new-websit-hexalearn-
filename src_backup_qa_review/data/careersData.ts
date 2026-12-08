export interface JobOpening {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  aboutRole: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredSkills: string[];
  whatWeOffer: string[];
  status: 'ACTIVE' | 'CLOSED';
}

export const JOB_OPENINGS_DATA: Record<string, JobOpening> = {
  'senior-instructional-designer-lxd-lead': {
    id: 'HEXA-JOB-01',
    slug: 'senior-instructional-designer-lxd-lead',
    title: 'Senior Instructional Designer / LXD Lead',
    department: 'eLearning & Pedagogy',
    location: 'Bhubaneswar / Noida / Remote (India)',
    type: 'Full-Time',
    experience: '5–8 Years',
    summary: 'Lead instructional architecture for Fortune 500 digital learning programs, scenario-based branching modules, and gamified learning paths.',
    aboutRole: 'As our Senior Instructional Designer / LXD Lead, you will architect high-consequence enterprise learning frameworks, interactive scenario scripts, and capability curricula for global enterprise clients across BFSI, Healthcare, and Technology sectors.',
    responsibilities: [
      'Architect comprehensive learning frameworks, storyboard specifications, and branching decision trees.',
      'Collaborate with UI/UX designers, 3D animators, and software engineers to build interactive WebGL and microlearning modules.',
      'Ensure 100% WCAG 2.1 AA accessibility conformance and rigorous SCORM 2004/xAPI telemetry tracking.',
      'Lead discovery workshops directly with client subject matter experts (SMEs) across North America, Europe, and APAC.'
    ],
    requiredSkills: [
      '5+ years of demonstrable instructional design experience in enterprise or EdTech environments.',
      'Mastery of Bloom\'s Taxonomy, Gagné\'s Nine Events, and scenario-based learning pedagogy.',
      'Proficiency in Articulate 360 (Storyline/Rise), Adobe Captivate, and xAPI statement crafting.',
      'Exceptional written and verbal English communication for international client leadership.'
    ],
    preferredSkills: [
      'Experience in medical/pharma (GCP/GMP) or financial regulatory compliance courseware.',
      'Familiarity with LMS platforms (Moodle, Totara, Cornerstone, Canvas).'
    ],
    whatWeOffer: [
      'Direct client-facing autonomy with Fortune 500 brands.',
      'Competitive compensation and performance-driven annual incentives.',
      'Flexible hybrid/remote work culture with structured mentorship and career paths.'
    ],
    status: 'ACTIVE'
  },
  'full-stack-software-engineer-react-cloud': {
    id: 'HEXA-JOB-02',
    slug: 'full-stack-software-engineer-react-cloud',
    title: 'Full-Stack Software Engineer (React / Node / Cloud)',
    department: 'Software Engineering',
    location: 'Bhubaneswar / Noida / Remote (India)',
    type: 'Full-Time',
    experience: '3–6 Years',
    summary: 'Architect custom LMS platforms, scalable microservices, and interactive authoring tools using React, TypeScript, Node.js, and AWS.',
    aboutRole: 'Join our Software Engineering Practice to build mission-critical enterprise web applications, high-concurrency LMS architectures, and custom authoring suites for international enterprise customers.',
    responsibilities: [
      'Develop scalable frontend web applications using React, TypeScript, and modern CSS architectures.',
      'Build resilient backend microservices with Node.js/PHP, PostgreSQL/MySQL, and Redis caching.',
      'Implement xAPI telemetry dispatchers, LTI 1.3 Advantage, and secure third-party REST API integrations.',
      'Maintain secure software development lifecycles adhering to OWASP Top 10 and ISO 27001 data security standards.'
    ],
    requiredSkills: [
      '3+ years of professional full-stack development experience with React and Node.js/PHP.',
      'Strong knowledge of TypeScript, state management, asynchronous architectures, and REST/GraphQL APIs.',
      'Solid database design skills in SQL (PostgreSQL/MySQL) and Redis.',
      'Experience with CI/CD pipelines, Docker containerization, and AWS/Azure cloud deployments.'
    ],
    preferredSkills: [
      'Prior experience with EdTech protocols (SCORM, xAPI, cmi5, LTI).',
      'Knowledge of WebGL / Three.js interactive canvas rendering.'
    ],
    whatWeOffer: [
      'Modern tech stack with zero legacy baggage.',
      'Dedicated engineering pods with 2-week agile sprint cadences.',
      'Comprehensive health coverage and annual tech learning stipend.'
    ],
    status: 'ACTIVE'
  },
  '3d-animator-interactive-media-specialist': {
    id: 'HEXA-JOB-03',
    slug: '3d-animator-interactive-media-specialist',
    title: '3D Animator & Interactive Media Specialist',
    department: 'Multimedia & 3D Studio',
    location: 'Noida / Bhubaneswar (India)',
    type: 'Full-Time',
    experience: '4–7 Years',
    summary: 'Create high-precision 3D industrial simulations, motion graphics, and interactive visualizations for technical training.',
    aboutRole: 'As part of our Multimedia Studio, you will produce photorealistic 3D machinery models, mechanical assembly animations, and interactive simulation assets for global manufacturing, automotive, and logistics leaders.',
    responsibilities: [
      'Model, texture, rig, and animate complex industrial machinery, vehicles, and medical devices in Blender/Maya/3ds Max.',
      'Produce optimized WebGL 3D assets (glTF/GLB) and lightweight HTML5 interactive animations.',
      'Collaborate with instructional designers on simulation pacing, technical accuracy, and visual fidelity.',
      'Execute high-end video compositing, kinetic typography, and audio mastering in Adobe After Effects and Premiere.'
    ],
    requiredSkills: [
      '4+ years of professional experience in 3D modeling, texturing, rigging, and animation.',
      'Expert proficiency in Blender, Maya, or 3ds Max, along with Substance Painter and Adobe CC.',
      'Strong understanding of low-poly optimization for real-time web rendering.',
      'Strong portfolio demonstrating mechanical/industrial or medical animation precision.'
    ],
    preferredSkills: [
      'Experience with Three.js / WebGL asset pipelines or Unity / Unreal Engine.',
      'Experience in technical vector illustration.'
    ],
    whatWeOffer: [
      'High-performance workstation and dedicated GPU rendering infrastructure.',
      'Creative freedom on flagship international enterprise projects.',
      'Collaborative studio culture with experienced art directors.'
    ],
    status: 'ACTIVE'
  },
  'senior-qa-automation-accessibility-engineer': {
    id: 'HEXA-JOB-04',
    slug: 'senior-qa-automation-accessibility-engineer',
    title: 'Senior QA Automation & Accessibility Engineer',
    department: 'QA & Quality Engineering',
    location: 'Bhubaneswar / Noida (India)',
    type: 'Full-Time',
    experience: '4–7 Years',
    summary: 'Drive automated regression suites, cross-LMS compliance verification, and deep screen reader accessibility audits.',
    aboutRole: 'Lead quality engineering for mission-critical learning and enterprise software products, ensuring zero defect escapes, strict WCAG 2.1 AA compliance, and cross-platform reliability under ISO 9001 quality controls.',
    responsibilities: [
      'Author and maintain automated end-to-end regression suites using Playwright, Cypress, or Selenium.',
      'Conduct comprehensive accessibility audits using JAWS, NVDA, and VoiceOver screen readers against WCAG 2.1 AA criteria.',
      'Validate zero-defect SCORM 1.2/2004, cmi5, and xAPI statement tracking across leading enterprise LMS platforms.',
      'Integrate automated security and accessibility scanning into CI/CD deployment pipelines.'
    ],
    requiredSkills: [
      '4+ years of QA experience spanning test automation and accessibility testing.',
      'Hands-on proficiency in JavaScript/TypeScript test automation frameworks (Playwright/Cypress).',
      'In-depth knowledge of WCAG 2.1 AA success criteria, Section 508, and assistive technologies.',
      'Familiarity with SCORM Cloud and LMS package validation tools.'
    ],
    preferredSkills: [
      'IAAP Certified Accessibility Professional (WAS or CPACC) certification is a strong plus.',
      'Performance testing experience using JMeter / k6.'
    ],
    whatWeOffer: [
      'Lead a dedicated quality discipline inside high-visibility enterprise squads.',
      'Sponsorship for international QA and accessibility certifications (IAAP, ISTQB).',
      'Merit-based compensation and hybrid work flexibility.'
    ],
    status: 'ACTIVE'
  },
  'digital-marketing-growth-strategist': {
    id: 'HEXA-JOB-05',
    slug: 'digital-marketing-growth-strategist',
    title: 'Digital Marketing & Growth Strategist',
    department: 'Digital Marketing',
    location: 'Bhubaneswar / Noida / Remote (India)',
    type: 'Full-Time',
    experience: '4–7 Years',
    summary: 'Lead multi-channel digital growth campaigns, technical SEO audits, content distribution, and conversion rate optimization for global B2B clients.',
    aboutRole: 'As our Digital Marketing & Growth Strategist, you will orchestrate inbound growth funnels, enterprise technical SEO, and conversion optimization programs for international brands and digital products.',
    responsibilities: [
      'Develop and execute organic search (SEO), content marketing, and performance marketing strategies.',
      'Conduct comprehensive technical SEO audits, site architecture reviews, and backlink profile optimizations.',
      'Set up advanced analytics tracking, event attribution models, and conversion rate optimization (CRO) experiments.',
      'Produce performance dashboards and strategic growth insights directly for client stakeholders.'
    ],
    requiredSkills: [
      '4+ years of hands-on experience in digital marketing, B2B growth, or SEO strategy.',
      'Expertise in technical SEO tooling (Semrush, Ahrefs, Screaming Frog, Google Search Console).',
      'Advanced proficiency in Google Analytics 4 (GA4), Google Tag Manager, and data visualization tools.',
      'Strong copy strategy, content optimization, and conversion-focused landing page principles.'
    ],
    preferredSkills: [
      'Experience in B2B SaaS, EdTech, or professional services digital marketing.',
      'Familiarity with marketing automation platforms and CRM integrations (HubSpot, Salesforce).'
    ],
    whatWeOffer: [
      'Autonomy to design and execute end-to-end digital growth experiments.',
      'Work alongside creative multimedia, engineering, and content teams.',
      'Competitive compensation package with hybrid work flexibility.'
    ],
    status: 'ACTIVE'
  },
  'senior-frontend-architect-react-webgl': {
    id: 'HEXA-JOB-06',
    slug: 'senior-frontend-architect-react-webgl',
    title: 'Senior Frontend Architect (React / TypeScript / WebGL)',
    department: 'Software Engineering',
    location: 'Bhubaneswar / Noida / Remote (India)',
    type: 'Full-Time',
    experience: '6–9 Years',
    summary: 'Architect high-performance interactive web frontends, design systems, and real-time WebGL/Three.js visual experiences for enterprise platforms.',
    aboutRole: 'Drive frontend architecture across complex enterprise learning and software solutions, setting technical standards for performance, component modularity, and interactive 3D web rendering.',
    responsibilities: [
      'Architect robust, accessible, and high-performance web frontends using React 18/19, TypeScript, and Vite/Next.js.',
      'Integrate interactive WebGL/Three.js viewports into web applications for simulations and product configurators.',
      'Establish design token workflows, shared component libraries, and frontend performance budgets.',
      'Mentor engineering team members on clean code practices, testing methodologies, and architectural patterns.'
    ],
    requiredSkills: [
      '6+ years of specialized frontend engineering experience with modern React and TypeScript.',
      'Proven expertise in state management, asynchronous data flows, and web performance optimization.',
      'Hands-on experience with WebGL, Three.js, Canvas API, or interactive SVG visual pipelines.',
      'Deep understanding of browser rendering engines, accessibility (WCAG AA), and modern CSS architecture.'
    ],
    preferredSkills: [
      'Experience building custom design systems or canvas-based authoring environments.',
      'Contributions to open-source UI libraries or developer tooling.'
    ],
    whatWeOffer: [
      'Lead technical direction on flagship enterprise software products.',
      'Dedicated R&D time for emerging web technologies and 3D web frameworks.',
      'Comprehensive healthcare, learning allowances, and flexible remote work.'
    ],
    status: 'ACTIVE'
  }
};
