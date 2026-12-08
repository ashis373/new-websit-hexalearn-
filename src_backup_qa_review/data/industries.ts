export interface IndustryPracticeMapping {
  practiceName: string;
  practiceSlug: string;
  industryNeed: string;
  solutionDelivered: string;
  color: string;
}

export interface IndustryDetailData {
  id: string;
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  heroHeadline: string;
  heroDescription: string;
  challenges: {
    heading: string;
    description: string;
    frictionPoints: string[];
  };
  whatWeDeliver: {
    heading: string;
    description: string;
    pillars: {
      title: string;
      description: string;
      deliverables: string[];
    }[];
  };
  practiceMapping: IndustryPracticeMapping[];
  serviceLinks: {
    name: string;
    slug: string;
    category: string;
  }[];
  caseStudyLinks: {
    title: string;
    slug: string;
    metric: string;
    summary: string;
  }[];
  outcomes: {
    highlights: { label: string; value: string; desc: string }[];
    strategicGains: string[];
  };
  technologiesAndStandards: {
    standards: string[];
    platforms: string[];
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  relatedIndustries: {
    name: string;
    slug: string;
    tagline: string;
  }[];
}

export const INDUSTRIES_DATA: Record<string, IndustryDetailData> = {
  // =========================================================================
  // 1. BFSI & Banking
  // =========================================================================
  'bfsi': {
    id: 'bfsi',
    slug: 'bfsi',
    name: 'BFSI & Banking',
    eyebrow: 'FINANCIAL SERVICES & GOVERNED COMPLIANCE',
    shortDescription: 'Regulatory compliance modules, AML/KYC interactive simulations, and secure enterprise fintech software platforms.',
    heroHeadline: 'Governed learning technology and secure digital platforms for banking and financial services.',
    heroDescription: 'HexaLearn partners with commercial banks, asset managers, and fintech enterprises to deliver audit-proof regulatory compliance training, scenario-based fraud simulations, and bank-grade software architectures.',
    challenges: {
      heading: 'Navigating Relentless Regulatory Scrutiny & Rapidly Changing Financial Products',
      description: 'Financial institutions operate under strict oversight from SEC, FINRA, SOX, and Basel III mandates. Dispersed retail branch staff and compliance officers need real-time, verifiable training on fraud, AML, and credit risk.',
      frictionPoints: [
        'High compliance audit defect rates caused by unverified or lost LMS completion records.',
        'Lengthy time-to-market when rolling out training for newly approved financial products and wealth instruments.',
        'High operational and legal risk of staff failing to identify sophisticated social engineering and AML red flags.',
        'Strict bank-grade data privacy and SOC 2 / ISO 27001 isolation requirements across all software tools.'
      ]
    },
    whatWeDeliver: {
      heading: 'Integrated Financial Services Capability',
      description: 'Combining instructional rigor, banking domain knowledge, and secure software engineering.',
      pillars: [
        {
          title: 'Regulatory & AML Scenario Simulations',
          description: 'Non-linear branching courseware immersing bankers in real-world suspicious transaction scenarios and audit gates.',
          deliverables: ['AML / KYC Decision Simulators', 'Sanctions & Insider Trading Modules', 'Regulatory Audit Trail Telemetry']
        },
        {
          title: 'Secure Multi-Tenant Training Portals',
          description: 'Dedicated, white-labeled LMS sub-instances with Azure AD / Okta SSO integration and instantaneous role provisioning.',
          deliverables: ['Custom Multi-Tenant LMS Instance', 'HRIS Auto-Roster Synchronization', 'Automated Recertification Engines']
        },
        {
          title: 'Fintech Software & Core Banking UI/UX',
          description: 'High-density, intuitive interfaces for advisor dashboards, loan origination workflows, and customer onboarding portals.',
          deliverables: ['Figma Design System Tokens', 'Secure React/TypeScript Portals', 'Automated Regression Suites']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Mandatory AML/KYC & Fraud Training',
        solutionDelivered: 'Scenario-based branching decision modules with verified xAPI audit tracking.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Secure Multi-Tenant LMS & HRIS Sync',
        solutionDelivered: 'Custom cloud portal with SAML 2.0 SSO and real-time Workday user provisioning.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: 'Complex Financial Storytelling',
        solutionDelivered: 'Kinetic typography motion graphics and high-fidelity wealth product explainer videos.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'Fintech Market Acquisition',
        solutionDelivered: 'Technical SEO, AI search visibility (GEO), and B2B content thought leadership.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'ISO 27001 Security & UAT Governance',
        solutionDelivered: 'Automated functional regression, accessibility audits, and bank-grade penetration scans.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Scenario-Based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: 'SCORM & xAPI Telemetry Engineering', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'Enterprise Application Development', slug: '/services/software/enterprise-applications', category: 'Software' },
      { name: 'QA Test Automation Engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Global Financial Services Keynote & Training Portal',
        slug: 'healthcare-mobile-health-platform',
        metric: 'Zero Audit Defects',
        summary: 'Streamlined annual compliance certification across 35,000 international banking employees.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Audit Clearance', value: '100%', desc: 'First-time regulatory compliance pass rate on AML inspections.' },
        { label: 'Ramp Time', value: '50% Faster', desc: 'Accelerated branch banker product certification cycles.' },
        { label: 'Data Security', value: 'ISO 27001', desc: 'Bank-grade encryption and zero data-leakage AI governance.' }
      ],
      strategicGains: [
        'Eliminated manual compliance tracking through automated xAPI certification feeds.',
        'Reduced branch error rates in identifying high-risk anti-money laundering transactions.',
        'Established full intellectual property ownership with zero ongoing per-seat SaaS penalties.'
      ]
    },
    technologiesAndStandards: {
      standards: ['SOX / Basel III Regulatory Standards', 'FINRA / SEC Guidelines', 'ISO 27001:2022', 'WCAG 2.1 AA', 'SCORM 2004 4th Ed'],
      platforms: ['Custom Multi-Tenant LMS Architecture', 'React / TypeScript', 'PostgreSQL', 'AWS Well-Architected', 'Okta / Azure AD']
    },
    faqs: [
      { question: 'Can HexaLearn support strict banking data privacy and on-premise/hybrid deployments?', answer: 'Yes. We engineer solutions compliant with ISO 27001:2022 and SOC 2 guidelines, deployable within your private AWS/Azure VPC or secure hybrid cloud environments with zero external data leakage.' },
      { question: 'How do you handle rapid changes in banking regulatory mandates?', answer: 'Our modular curriculum architecture and proprietary Hexa Studio engine allow compliance teams to update legal policies and assessment questions in hours rather than weeks.' }
    ],
    relatedIndustries: [
      { name: 'Healthcare & Life Sciences', slug: '/industries/healthcare-life-sciences', tagline: 'Clinical compliance & patient safety' },
      { name: 'Technology & Software', slug: '/industries/technology-software', tagline: 'SaaS architectures & developer enablement' }
    ]
  },

  // =========================================================================
  // 2. Healthcare & Life Sciences
  // =========================================================================
  'healthcare-life-sciences': {
    id: 'healthcare-life-sciences',
    slug: 'healthcare-life-sciences',
    name: 'Healthcare & Life Sciences',
    eyebrow: 'CLINICAL COMPLIANCE & PATIENT ACCESSIBILITY',
    shortDescription: 'Clinical protocol simulations, medical device 3D animations, GCP compliance, and WCAG patient portal software.',
    heroHeadline: 'Mission-critical digital learning, accessible software, and clinical simulations for healthcare leaders.',
    heroDescription: 'HexaLearn builds HIPAA-conscious digital platforms, interactive clinical decision simulators, medical device animations, and WCAG 2.1 AA compliant portals for hospitals, med-tech providers, and life sciences organizations.',
    challenges: {
      heading: 'Bridging Clinical Complexity, Regulatory Mandates, and Universal Accessibility',
      description: 'Healthcare organizations face the continuous challenge of training multi-disciplinary clinical staff on evolving medical protocols, specialized equipment, and FDA/GCP guidelines without disrupting patient care.',
      frictionPoints: [
        'High cognitive fatigue among clinical staff navigating dense pharmacological manuals.',
        'Severe legal and operational risk of Section 508 and ADA non-compliance on patient portals.',
        'Inability to practice high-consequence medical procedures without clinical risk.',
        'Fragmented hospital LMS platforms with poor EHR/HRIS integration.'
      ]
    },
    whatWeDeliver: {
      heading: 'Comprehensive Healthcare Solutions',
      description: 'Engineered for medical accuracy, patient data privacy, and universal accessibility.',
      pillars: [
        {
          title: 'Interactive Clinical Decision Simulators',
          description: 'Branching patient diagnostic scenarios testing clinical triage, drug dosage calculation, and emergency response.',
          deliverables: ['Clinical Triage Simulators', 'Interactive Dosage Calculators', 'FDA / GCP Conformance Verification']
        },
        {
          title: 'WCAG 2.1 AA Accessible Patient & Staff Portals',
          description: 'Full-stack accessible web applications audited for screen readers, high contrast, and keyboard navigation.',
          deliverables: ['Custom Web Healthcare Portals', 'Certified VPAT 2.4 Documentation', 'Sub-second Data Caching']
        },
        {
          title: 'Medical Device 3D & Technical Visuals',
          description: 'High-fidelity 2D/3D animations depicting surgical equipment operation, cellular mechanisms, and hospital SOPs.',
          deliverables: ['3D Anatomical & Device Models', 'Retina Schematic Diagrams', 'Micro-Interaction Animations']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Clinical Protocol Mastery',
        solutionDelivered: 'Scenario-based clinical simulators and mobile bite-sized microlearning.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'HIPAA-Conscious Web Portals',
        solutionDelivered: 'Accessible React web platforms with sub-400ms page transitions and secure APIs.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: 'Medical Device & Anatomy Visuals',
        solutionDelivered: 'Precision 3D medical device animation and custom clinical illustration systems.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'Patient & Practitioner Growth',
        solutionDelivered: 'Medical content thought leadership, technical SEO, and conversion optimization.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'WCAG 2.1 AA & Security Audits',
        solutionDelivered: 'Certified VPAT testing with native screen-reader users and ISO 27001 data checks.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning' },
      { name: 'Accessibility & WCAG Compliance', slug: '/services/elearning/accessibility', category: 'eLearning' },
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'eLearning Media Production', slug: '/services/multimedia/elearning-media', category: 'Multimedia' },
      { name: 'QA Accessibility & WCAG 2.1 AA Testing', slug: '/services/qa/accessibility-testing', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Digital Travel Healthcare & Care Coordination Platform',
        slug: 'navala-travel-health',
        metric: '5 Role Portals',
        summary: 'Connected patient, clinical, and operational workflows into a single travel-healthcare ecosystem with telehealth and live care coordination.'
      },
      {
        title: 'Mobile Health Digital Platform & Clinical Learning Architecture',
        slug: 'healthcare-mobile-health-platform',
        metric: '100% WCAG AA Conformance',
        summary: 'Engineered a secure web application paired with clinical simulations and sub-second load speeds.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Accessibility', value: '100% WCAG AA', desc: 'Full Section 508 and ADA compliance certification.' },
        { label: 'System Uptime', value: '99.9%', desc: 'High availability during peak hospital shift handovers.' },
        { label: 'Latency', value: '< 400ms', desc: 'Sub-second mobile responsiveness for emergency clinical lookups.' }
      ],
      strategicGains: [
        'Streamlined clinical decision-making during high-pressure emergency department shifts.',
        'Eliminated accessibility legal risks through certified VPAT documentation.',
        'Accelerated onboarding for traveling nurses and resident physicians.'
      ]
    },
    technologiesAndStandards: {
      standards: ['FDA / GCP Guidelines', 'HIPAA Security Standards', 'WCAG 2.1 Level AA', 'Section 508', 'ISO 9001:2015'],
      platforms: ['React / TypeScript', 'PostgreSQL', 'AWS S3/CloudFront', 'axe-core DevTools', 'JAWS / NVDA']
    },
    faqs: [
      { question: 'Do your healthcare solutions comply with Section 508 and WCAG 2.1 AA standards?', answer: 'Yes. Every healthcare web portal, mobile app, and courseware module is built and tested against WCAG 2.1 AA guidelines, accompanied by certified VPAT (Voluntary Product Accessibility Template) reports.' },
      { question: 'How do you ensure clinical accuracy in medical simulations?', answer: 'Our instructional architects collaborate directly with your clinical directors, pharmacological SMEs, and chief medical officers through structured review gates.' }
    ],
    relatedIndustries: [
      { name: 'Pharmaceuticals', slug: '/industries/pharmaceuticals', tagline: 'Clinical trial protocols & drug safety' },
      { name: 'BFSI & Banking', slug: '/industries/bfsi', tagline: 'Regulatory compliance & risk mitigation' }
    ]
  },

  // =========================================================================
  // 3. Pharmaceuticals
  // =========================================================================
  'pharmaceuticals': {
    id: 'pharmaceuticals',
    slug: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    eyebrow: 'GXP COMPLIANCE & DRUG DEVELOPMENT',
    shortDescription: 'Good Clinical Practice (GCP) training, drug mechanism of action 3D animations, and secure RAG knowledge systems.',
    heroHeadline: 'Precision learning technology and governed AI knowledge architectures for pharmaceutical leaders.',
    heroDescription: 'HexaLearn empowers global pharma and biotech companies with GxP compliance training, 3D Mechanism-of-Action (MoA) visualizers, and isolated vector RAG knowledge assistants that eliminate hallucination risk.',
    challenges: {
      heading: 'Accelerating Drug Discovery Knowledge While Ensuring 21 CFR Part 11 Compliance',
      description: 'Pharma organizations must train global field scientists, CRA monitors, and commercial reps on complex therapeutic areas while adhering to strict FDA 21 CFR Part 11 electronic records regulations.',
      frictionPoints: [
        'Lengthy ramp time for commercial reps to understand complex molecular mechanisms.',
        'Strict audit requirements for electronic signatures and training timestamp validation.',
        'Data privacy risks when attempting to apply AI knowledge assistants to proprietary clinical data.'
      ]
    },
    whatWeDeliver: {
      heading: 'GxP-Compliant Pharmaceutical Solutions',
      description: 'Scientific precision combined with validated enterprise technology.',
      pillars: [
        {
          title: '3D Mechanism-of-Action (MoA) Visualizers',
          description: 'Cinema-quality 3D animations depicting cellular pathways, drug receptor interactions, and pharmacokinetic profiles.',
          deliverables: ['3D Molecular Animations', 'Interactive WebGL Pathway Visualizers', 'Retina Scientific Schematics']
        },
        {
          title: 'Governed RAG Clinical Knowledge Assistants',
          description: 'Isolated enterprise AI assistants parsing thousands of clinical trial PDFs with 100% verified citation accuracy.',
          deliverables: ['Private Vector DB Setup', 'Anti-Hallucination Guardrails', 'Zero Data-Leakage Cloud Tenancy']
        },
        {
          title: '21 CFR Part 11 Electronic Compliance Modules',
          description: 'SCORM/xAPI packages with tamper-proof timestamping and electronic signature verification.',
          deliverables: ['GCP / GMP Compliance Suites', 'Validated Audit Logs', 'LMS Manifest Certificates']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'GxP & Commercial Rep Training',
        solutionDelivered: 'Interactive therapeutic modules with branching patient case studies.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Governed Clinical RAG AI',
        solutionDelivered: 'Private vector databases connecting clinical PDFs with zero model training.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: '3D Mechanism-of-Action Visuals',
        solutionDelivered: 'Cinema 4D / WebGL molecular animations and interactive drug interaction maps.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'Therapeutic Thought Leadership',
        solutionDelivered: 'Peer-reviewed whitepapers, scientific articles, and medical SEO.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: '21 CFR Part 11 Audit Validation',
        solutionDelivered: 'Electronic signature validation, automated regression, and AI accuracy testing.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'AI Application & RAG Development', slug: '/services/software/ai-applications', category: 'Software' },
      { name: '3D Product & Industrial Animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'SCORM & xAPI Telemetry Engineering', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'QA AI Model & RAG Output Testing', slug: '/services/qa/ai-testing', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Clinical Trial RAG Knowledge Assistant & Compliance Suite',
        slug: 'healthcare-mobile-health-platform',
        metric: '0.08% Hallucination Rate',
        summary: 'Cut technical protocol lookup time from 45 minutes to 30 seconds with 100% citation fidelity.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'AI Accuracy', value: '99.9%', desc: 'Verified context precision on clinical knowledge retrieval.' },
        { label: 'Ramp Time', value: '40% Faster', desc: 'Commercial rep time-to-competency on complex molecules.' },
        { label: 'Compliance', value: '21 CFR Part 11', desc: 'Full electronic record and signature validation.' }
      ],
      strategicGains: [
        'Accelerated clinical trial site onboarding across global investigator networks.',
        'Unlocked instant, secure semantic search across 20+ years of internal clinical PDF archives.',
        'Reduced scientific miscommunication through photorealistic 3D mechanism visualizers.'
      ]
    },
    technologiesAndStandards: {
      standards: ['FDA 21 CFR Part 11', 'Good Clinical Practice (GCP)', 'ISO 27001:2022', 'OWASP Top 10 for LLM'],
      platforms: ['Hexa Studio 3D', 'LangChain / Pinecone', 'Three.js / WebGL', 'AWS Bedrock Enterprise']
    },
    faqs: [
      { question: 'How do you prevent proprietary clinical data from leaking to public AI models?', answer: 'We deploy private enterprise LLM endpoints with legally binding Zero Data Retention (ZDR) agreements and isolated vector databases where your data is never used for model training.' }
    ],
    relatedIndustries: [
      { name: 'Healthcare & Life Sciences', slug: '/industries/healthcare-life-sciences', tagline: 'Clinical compliance & patient safety' },
      { name: 'Technology & Software', slug: '/industries/technology-software', tagline: 'SaaS architectures & developer enablement' }
    ]
  },

  // =========================================================================
  // 4. Automotive & Manufacturing
  // =========================================================================
  'automotive-manufacturing': {
    id: 'automotive-manufacturing',
    slug: 'automotive-manufacturing',
    name: 'Automotive & Manufacturing',
    eyebrow: 'DEALERSHIP SOFTWARE & INDUSTRIAL TRAINING',
    shortDescription: 'Dealer Management Software UI/UX, 3D industrial assembly simulations, technician SOPs, and plant safety systems.',
    heroHeadline: 'High-performance dealership software, 3D mechanical simulations, and industrial safety training.',
    heroDescription: 'HexaLearn helps automotive OEMs, tier-1 suppliers, and manufacturing enterprises modernize dealership software (DMS), train service technicians on EV powertrains, and enforce zero-defect industrial safety protocols.',
    challenges: {
      heading: 'Managing Rapid EV Transition, Complex Dealership Software, and Plant Safety',
      description: 'The shift toward electric vehicles (EVs) and smart factory automation requires rapid upskilling of thousands of service technicians, parts managers, and plant floor operators on complex high-voltage systems.',
      frictionPoints: [
        'Clunky legacy dealership software causing customer bottlenecks during service intake.',
        'Safety risks and physical equipment costs of training technicians on live high-voltage EV batteries.',
        'Inconsistent standard operating procedure (SOP) execution across distributed manufacturing plants.'
      ]
    },
    whatWeDeliver: {
      heading: 'Automotive & Industrial Capability',
      description: 'From dealership counter UI/UX to factory floor 3D simulations.',
      pillars: [
        {
          title: 'Dealer Management Software (DMS) UI/UX',
          description: 'Touch-optimized web portals that streamline parts inventory, technician scheduling, and customer check-in.',
          deliverables: ['Figma Design System Tokens', 'React Single-Page Application', 'Offline State Caching']
        },
        {
          title: '3D Industrial Assembly & EV Training',
          description: 'Photorealistic 3D animated simulations of engine teardowns, transmission assemblies, and high-voltage safety.',
          deliverables: ['3D Teardown Animations', 'Interactive WebGL Part Exploders', 'Microlearning Job Aids']
        },
        {
          title: 'Plant Safety & OSHA Compliance Suites',
          description: 'Mobile-first scenario training enforcing lockout/tagout (LOTO), robotic cell safety, and PPE compliance.',
          deliverables: ['OSHA Standard Modules', 'Multi-Language Voiceovers', 'Real-Time LMS Completion Feeds']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'EV Technician Certification',
        solutionDelivered: 'Interactive branching simulations covering high-voltage battery safety.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Dealership Management Web Portals',
        solutionDelivered: 'Modern React DMS portals with sub-second lookups and zero defect release.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: '3D Assembly & Mechanical Visuals',
        solutionDelivered: '3D CAD-derived mechanical teardowns and interactive WebGL parts catalogs.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'Automotive B2B Software Lead Gen',
        solutionDelivered: 'Enterprise SEO, technical whitepapers, and conversion funnel optimization.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'Automated Multi-Device Testing',
        solutionDelivered: 'Real-hardware tablet validation, load testing, and regression test suites.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Enterprise Application Development', slug: '/services/software/enterprise-applications', category: 'Software' },
      { name: '3D Product & Industrial Animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'UI/UX Design & Prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia' },
      { name: 'Scenario-Based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: 'QA Test Automation Engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Dealer Management Software (DMS) UI/UX & Web Portal',
        slug: 'automotive-dealer-management-software',
        metric: '60% Faster Intake',
        summary: 'Modernized dealership counter software with zero critical defects across 120+ European dealers.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Intake Speed', value: '60% Faster', desc: 'Customer check-in dropped from 8 minutes to under 3 minutes.' },
        { label: 'Technician Ramp', value: '45% Faster', desc: 'Accelerated EV powertrain certification time.' },
        { label: 'Defect Rate', value: 'Zero Critical', desc: 'Flawless commercial release across dealer networks.' }
      ],
      strategicGains: [
        'Streamlined service bay workflows through intuitive, tablet-first UI/UX.',
        'Eliminated physical equipment damage through risk-free 3D simulation training.',
        'Standardized manufacturing SOPs across international production facilities.'
      ]
    },
    technologiesAndStandards: {
      standards: ['OSHA Safety Standards', 'ISO 9001:2015 Process Control', 'OWASP Top 10', 'SCORM / xAPI'],
      platforms: ['React / TypeScript', 'Three.js / WebGL', 'Cinema 4D', 'Docker', 'Cypress / Playwright']
    },
    faqs: [
      { question: 'Can you convert our existing 3D CAD engineering files into interactive learning simulations?', answer: 'Yes. We ingest standard CAD files (STEP, IGES, SolidWorks) and optimize them into lightweight WebGL and 3D animations that run smoothly in standard web browsers on mobile tablets.' }
    ],
    relatedIndustries: [
      { name: 'Logistics & Supply Chain', slug: '/industries/logistics-supply-chain', tagline: 'Warehouse safety & fleet operations' },
      { name: 'Energy & Utilities', slug: '/industries/energy-utilities', tagline: 'Plant safety & high-hazard operations' }
    ]
  },

  // =========================================================================
  // 5. Technology & Software
  // =========================================================================
  'technology-software': {
    id: 'technology-software',
    slug: 'technology-software',
    name: 'Technology & Software',
    eyebrow: 'SAAS PLATFORMS & DEVELOPER ENABLEMENT',
    shortDescription: 'Technical product documentation, developer sandboxes, SaaS architectures, and cloud modernization.',
    heroHeadline: 'Scalable cloud engineering, product UI/UX, and technical customer enablement for SaaS leaders.',
    heroDescription: 'HexaLearn partners with B2B SaaS companies and software enterprises to build modern web applications, interactive product onboarding academies, developer sandboxes, and automated QA suites.',
    challenges: {
      heading: 'Driving Rapid Product Adoption & Reducing Developer Onboarding Friction',
      description: 'SaaS companies spend millions acquiring users only to see high churn due to complex product interfaces, dry documentation, and slow customer onboarding cadences.',
      frictionPoints: [
        'High 30-day user drop-off caused by confusing product workflows and static text guides.',
        'Engineering bandwidth consumed by repetitive manual customer support and onboarding calls.',
        'Lack of automated regression suites slowing down bi-weekly production software releases.'
      ]
    },
    whatWeDeliver: {
      heading: 'Full-Lifecycle SaaS Acceleration',
      description: 'From core product engineering to customer education academies.',
      pillars: [
        {
          title: 'Interactive Customer Onboarding Academies',
          description: 'LMS-powered learning hubs featuring interactive product walkthroughs, video tutorials, and certification tracks.',
          deliverables: ['Custom Academy LMS Instance', 'Interactive Product Simulators', 'Certified Completion Badges']
        },
        {
          title: 'Cloud-Native SaaS Product Engineering',
          description: 'Scalable React/Node.js microservices architectures deployed on AWS ECS/Lambda with robust API gateways.',
          deliverables: ['Microservices Codebase', 'GraphQL / REST APIs', 'Automated CI/CD Pipelines']
        },
        {
          title: 'Automated QA & Visual Regression Suites',
          description: 'Playwright and Cypress frameworks testing multi-browser user journeys on every Git pull request.',
          deliverables: ['Automated PR Quality Gates', 'Visual Regression Snapshots', 'Allure HTML Test Reports']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Customer Success Academy',
        solutionDelivered: 'Role-based customer onboarding courses and feature mastery tracks.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'SaaS Platform Development',
        solutionDelivered: 'High-performance React/Node.js cloud architectures with AWS auto-scaling.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: 'Product Demo Videos & UI/UX',
        solutionDelivered: 'Kinetic motion graphics, product walkthrough videos, and Figma design systems.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'B2B SaaS Growth & SEO',
        solutionDelivered: 'Enterprise technical SEO, AI search optimization (GEO), and CRO funnels.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'CI/CD Automated Test Gates',
        solutionDelivered: 'End-to-end Playwright automation integrated into GitHub Actions / GitLab CI.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'LMS Development & Multi-Tenant', slug: '/services/software/lms-development', category: 'Software' },
      { name: 'Motion Graphics & Visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia' },
      { name: 'Search & AI Visibility (Enterprise SEO)', slug: '/services/marketing/enterprise-seo', category: 'Digital Marketing' },
      { name: 'QA Test Automation Engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Global SaaS LMS Automated Regression Suite',
        slug: 'automotive-dealer-management-software',
        metric: '28 Min Regression',
        summary: 'Cut QA regression cycle from 4 days to 28 minutes across 1,200 automated tests.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Feature Adoption', value: '3.2x Higher', desc: 'Increase in 30-day feature usage via interactive academy.' },
        { label: 'Release Velocity', value: '4x Faster', desc: 'Deployments enabled by automated CI/CD test gates.' },
        { label: 'Support Deflection', value: '40% Drop', desc: 'Reduction in Tier-1 product support ticket volume.' }
      ],
      strategicGains: [
        'Accelerated customer time-to-value through self-serve digital onboarding.',
        'Eliminated late-stage production bugs with automated PR quality gates.',
        'Captured organic B2B search dominance across high-intent product keywords.'
      ]
    },
    technologiesAndStandards: {
      standards: ['AWS Well-Architected Framework', 'OWASP Top 10', 'REST / GraphQL APIs', 'ISO 27001:2022'],
      platforms: ['React / TypeScript', 'Node.js / Python', 'Playwright', 'AWS Lambda/ECS', 'PostgreSQL / Redis']
    },
    faqs: [
      { question: 'Can you integrate our customer academy directly into our SaaS product with Single Sign-On (SSO)?', answer: 'Yes. We embed learning widgets or full academies directly into your SaaS product using SAML 2.0, OAuth2, or JWT tokens, allowing users to learn seamlessly without a separate login.' }
    ],
    relatedIndustries: [
      { name: 'Education & EdTech', slug: '/industries/education-edtech', tagline: 'Curriculum platforms & learning tools' },
      { name: 'BFSI & Banking', slug: '/industries/bfsi', tagline: 'Regulatory compliance & risk mitigation' }
    ]
  },

  // =========================================================================
  // 6. Education & EdTech
  // =========================================================================
  'education-edtech': {
    id: 'education-edtech',
    slug: 'education-edtech',
    name: 'Education & EdTech',
    eyebrow: 'DIGITAL CURRICULUM & INSTITUTIONAL PLATFORMS',
    shortDescription: 'K-12 and Higher Ed digital curriculum, interactive authoring tools, Moodle LMS architectures, and LTI integrations.',
    heroHeadline: 'Scalable EdTech platforms, interactive digital curriculum, and institutional learning systems.',
    heroDescription: 'HexaLearn partners with major educational publishers, universities, and EdTech ventures to engineer interactive learning widgets, modernize legacy curriculum catalogs, build bespoke authoring tools, and scale Moodle LMS instances.',
    challenges: {
      heading: 'Modernizing Legacy Curriculum & Scaling for High-Concurrency Student Usage',
      description: 'Educational institutions and publishers must deliver engaging, accessible STEM learning experiences that work seamlessly across Chromebooks, iPads, and diverse institutional LMS environments.',
      frictionPoints: [
        'Defunct legacy Flash courseware threatening commercial catalog usability.',
        'Moodle LMS database crashes during synchronized state-wide exam hours.',
        'High cost of re-authoring thousands of interactive science and math exercises.'
      ]
    },
    whatWeDeliver: {
      heading: 'Comprehensive EdTech Solutions',
      description: 'Built for pedagogical engagement, institutional scale, and standards conformance.',
      pillars: [
        {
          title: 'Catalog Modernization & Flash-to-HTML5 Factory',
          description: 'Industrialized conversion pipeline transforming legacy Flash assets into responsive, touch-friendly HTML5 widgets.',
          deliverables: ['7,400+ Converted Modules', 'Responsive Viewport Sizing', 'Chromebook / iPad Optimization']
        },
        {
          title: 'High-Concurrency Moodle & LMS Architecture',
          description: 'Custom Moodle Workplace themes, bespoke grading plugins, and auto-scaling AWS infrastructure.',
          deliverables: ['Custom Moodle 4.x Theme', 'Redis Caching & Aurora MySQL Cluster', 'LTI 1.3 Advantage Integration']
        },
        {
          title: 'Interactive STEM & WebGL Learning Engines',
          description: 'Custom interactive physics simulations, chemistry lab widgets, and math equation builders.',
          deliverables: ['WebGL 3D Interaction Canvas', 'Touch-Optimized Mobile UI', 'SCORM / xAPI Telemetry Wrappers']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Pedagogical Digital Curriculum',
        solutionDelivered: 'Curriculum-aligned interactive lessons with formative and summative rubrics.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Moodle & EdTech Engine Build',
        solutionDelivered: 'High-concurrency AWS cloud optimization and bespoke authoring tool development.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: 'Educational Media & Animation',
        solutionDelivered: '2D character animations, scientific schematics, and interactive infographics.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'Institutional Lead Gen',
        solutionDelivered: 'District-level B2B SEO, educator thought leadership, and inbound acquisition.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'WCAG 2.1 AA & Multi-Device QA',
        solutionDelivered: 'Chromebook and iPad device testing labs with certified VPAT documentation.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Content & Flash Modernization', slug: '/services/elearning/content-conversion', category: 'eLearning' },
      { name: 'Moodle Development & Customization', slug: '/services/software/moodle', category: 'Software' },
      { name: 'Course Authoring Tool Development', slug: '/services/software/authoring-tools', category: 'Software' },
      { name: 'Learning Technology Development', slug: '/services/software/learning-technology', category: 'Software' },
      { name: 'Accessibility & WCAG Compliance', slug: '/services/elearning/accessibility', category: 'eLearning' }
    ],
    caseStudyLinks: [
      {
        title: 'Transitioning to Fully Responsive Courses with dominKnow One',
        slug: 'usc-responsive-learning-dominknow',
        metric: '100% Multi-Device Parity',
        summary: 'Evaluated authoring platforms and developed working dominKnow One POC for USC.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Modules Converted', value: '7,400+', desc: 'Complete legacy curriculum catalog modernized.' },
        { label: 'Device Parity', value: '100%', desc: 'Flawless execution on Chromebooks, iPads, and PCs.' },
        { label: 'Load Time', value: '68% Faster', desc: 'Reduction in Moodle page load times under high exam concurrency.' }
      ],
      strategicGains: [
        'Rescued valuable educational IP without expensive ground-up re-authoring.',
        'Enabled multi-district deployment through standard LTI 1.3 Advantage interoperability.',
        'Guaranteed universal student inclusion through certified WCAG 2.1 AA compliance.'
      ]
    },
    technologiesAndStandards: {
      standards: ['LTI 1.3 Advantage', 'SCORM 1.2 / 2004', 'cmi5', 'WCAG 2.1 Level AA', 'Section 508'],
      platforms: ['Hexa Studio', 'Moodle LMS / Workplace', 'Canvas', 'TypeScript / HTML5 Canvas', 'AWS Aurora']
    },
    faqs: [
      { question: 'Can your learning modules distribute to multiple school district LMSs like Canvas and Blackboard?', answer: 'Yes. We build LTI 1.3 Advantage packages and cmi5 integrations that allow central hosting of content while securely streaming into hundreds of external university and K-12 LMS portals.' }
    ],
    relatedIndustries: [
      { name: 'Technology & Software', slug: '/industries/technology-software', tagline: 'SaaS architectures & developer enablement' },
      { name: 'Retail & Consumer', slug: '/industries/retail-consumer', tagline: 'Product training & workforce enablement' }
    ]
  },

  // =========================================================================
  // 7. Retail & Consumer
  // =========================================================================
  'retail-consumer': {
    id: 'retail-consumer',
    slug: 'retail-consumer',
    name: 'Retail & Consumer',
    eyebrow: 'FRONTLINE ONBOARDING & PRODUCT MASTERY',
    shortDescription: 'Product knowledge interactive guides, retail management software, brand multimedia, and POS training.',
    heroHeadline: 'High-impact mobile microlearning, retail staff onboarding, and customer experience platforms.',
    heroDescription: 'HexaLearn helps global retail brands, franchise networks, and consumer goods companies onboard high-turnover frontline staff rapidly, communicate seasonal product launches, and elevate store customer experience.',
    challenges: {
      heading: 'Overcoming High Frontline Turnover & Fragmented Store Execution',
      description: 'Retail leaders struggle with high store associate turnover, rapid seasonal product changes, and inconsistent customer service execution across hundreds of geographically dispersed retail stores.',
      frictionPoints: [
        'High associate turnover requiring constant, repetitive classroom onboarding.',
        'Deskless store workers lacking access to desktop training computers.',
        'Delayed product knowledge rollout during critical holiday shopping windows.'
      ]
    },
    whatWeDeliver: {
      heading: 'Mobile-First Retail Learning Solutions',
      description: 'Engineered for fast-paced store environments and mobile devices.',
      pillars: [
        {
          title: 'Mobile Microlearning & Swipeable Product Guides',
          description: '2-to-3 minute bite-sized mobile modules teaching product features, selling points, and up-selling techniques.',
          deliverables: ['Mobile-First HTML5 Micro-Cards', 'Interactive Selling Simulations', 'Spaced Retention Nudges']
        },
        {
          title: 'POS & Store Operations Simulations',
          description: 'Interactive checkout simulations and inventory scanning practice that prepare new hires before their first shift.',
          deliverables: ['POS Interactive Simulators', 'Inventory Handling SOP Guides', 'Loss Prevention Scenarios']
        },
        {
          title: 'Brand Multimedia & Visual Merchandising',
          description: 'High-energy video guides and 3D visual merchandising plans demonstrating exact shelf layout standards.',
          deliverables: ['Visual Merchandising 3D Guides', 'Store Associate Video Series', 'Retina Product Guides']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Frontline Associate Microlearning',
        solutionDelivered: 'Mobile-first swipeable cards, quick-check quizzes, and product guides.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Mobile-Ready LMS & PWA',
        solutionDelivered: 'Lightweight PWA training portals optimized for zero-buffering mobile usage.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: 'Product Video & Merchandising',
        solutionDelivered: 'Dynamic visual merchandising 3D animations and brand video productions.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'eCommerce Conversion & SEO',
        solutionDelivered: 'Technical SEO, product page CRO audits, and marketing automation.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'Multi-Device Mobile QA',
        solutionDelivered: 'Real physical smartphone testing across budget Android and iOS hardware.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Microlearning & Bite-Sized Content', slug: '/services/elearning/microlearning', category: 'eLearning' },
      { name: 'eLearning Media Production', slug: '/services/multimedia/elearning-media', category: 'Multimedia' },
      { name: 'Animated Explainer Videos', slug: '/services/multimedia/explainer-videos', category: 'Multimedia' },
      { name: 'Conversion & Growth Optimization (CRO)', slug: '/services/marketing/cro', category: 'Digital Marketing' }
    ],
    caseStudyLinks: [
      {
        title: 'Systems Training Program for New Employee Onboarding (ATROPS)',
        slug: 'amazon-systems-training-atrops',
        metric: 'Risk-Free Simulations',
        summary: 'Designed role-based Storyline simulations with Bronze, Silver, and Gold certification pathways for Amazon.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Onboarding Speed', value: '60% Faster', desc: 'Associate time-to-productivity reduced from 2 weeks to 4 days.' },
        { label: 'Completion Rate', value: '94%', desc: 'Voluntary mobile microlearning completion across retail stores.' },
        { label: 'Cross-Sell Lift', value: '22% Increase', desc: 'Uptick in promotional product cross-selling post-training.' }
      ],
      strategicGains: [
        'Standardized brand customer experience across international franchise networks.',
        'Eliminated off-the-floor classroom training hours, returning associates to customer service.',
        'Rapidly deployed seasonal product updates simultaneously across thousands of stores.'
      ]
    },
    technologiesAndStandards: {
      standards: ['Mobile PWA Standards', 'SCORM 1.2 / 2004', 'xAPI Telemetry', 'WCAG 2.1 AA'],
      platforms: ['Hexa Studio Mobile', 'React PWA', 'AWS CloudFront', 'BrowserStack Mobile Farm']
    },
    faqs: [
      { question: 'Can associates access training on their own personal mobile devices (BYOD)?', answer: 'Yes. We build lightweight Progressive Web Applications (PWAs) and SCORM packages with responsive layouts and secure token authentication that run seamlessly on personal or store-provided iOS and Android devices.' }
    ],
    relatedIndustries: [
      { name: 'Logistics & Supply Chain', slug: '/industries/logistics-supply-chain', tagline: 'Warehouse safety & fleet operations' },
      { name: 'Education & EdTech', slug: '/industries/education-edtech', tagline: 'Curriculum platforms & learning tools' }
    ]
  },

  // =========================================================================
  // 8. Logistics & Supply Chain
  // =========================================================================
  'logistics-supply-chain': {
    id: 'logistics-supply-chain',
    slug: 'logistics-supply-chain',
    name: 'Logistics & Supply Chain',
    eyebrow: 'WAREHOUSE SAFETY & OPERATIONAL EXCELLENCE',
    shortDescription: 'High-consequence safety simulations, logistics tracking UI/UX, multi-modal fleet onboarding, and OSHA training.',
    heroHeadline: 'Mission-critical safety simulations and operational learning for global logistics networks.',
    heroDescription: 'HexaLearn develops interactive scenario-based safety training, equipment simulations, and operational software portals for global freight forwarders, maritime hubs, and warehouse distribution networks.',
    challenges: {
      heading: 'Ensuring Zero-Defect Safety Across High-Turnover Frontline Hubs',
      description: 'Logistics leaders must maintain strict safety compliance across hazardous warehouse environments, multi-modal cargo terminals, and international ground fleets without slowing fulfillment velocity.',
      frictionPoints: [
        'High rate of warehouse safety infractions and forklift operational accidents.',
        'Language and literacy variance across a diverse global frontline workforce.',
        'Dispersed terminals lacking centralized compliance verification and tracking.'
      ]
    },
    whatWeDeliver: {
      heading: 'Industrial Logistics Capabilities',
      description: 'Engineered for heavy operational environments and deskless workers.',
      pillars: [
        {
          title: 'Scenario-Based Hazardous Operational Simulations',
          description: 'Branching simulations covering hazardous cargo handling, forklift safety, and port crane operation.',
          deliverables: ['Branching Decision Scenarios', 'Multilingual Audio Tracks', 'Interactive Hazard Inspections']
        },
        {
          title: 'Offline-First Mobile Inspection & Training Apps',
          description: 'Responsive web and mobile applications engineered to cache content and sync data seamlessly in low-signal warehouse zones.',
          deliverables: ['Offline Caching PWA', 'Automated Sync Pipelines', 'Real-Time Telemetry Feeds']
        },
        {
          title: 'OSHA & Port Authority Compliance Verification',
          description: 'Audit-ready learning packages with granular xAPI telemetry capturing verification timestamps.',
          deliverables: ['SCORM 2004 Packages', 'Automated Certificate Engines', 'Executive Compliance Dashboards']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Warehouse Operational Safety',
        solutionDelivered: 'Scenario-based safety courses with branching hazard consequence logic.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Offline Mobile Inspection Apps',
        solutionDelivered: 'PWA architectures with local storage synchronization and secure APIs.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: 'Multilingual Audio & Equipment Visuals',
        solutionDelivered: 'Bespoke equipment vector graphics and studio-mastered voiceover in 4+ languages.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'B2B Logistics Lead Generation',
        solutionDelivered: 'Supply chain thought leadership whitepapers, technical SEO, and conversion optimization.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'Network Interruption & Mobile QA',
        solutionDelivered: 'Physical ruggedized tablet testing, offline recovery audits, and regression testing.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Scenario-Based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: 'Microlearning & Bite-Sized Content', slug: '/services/elearning/microlearning', category: 'eLearning' },
      { name: 'SCORM & xAPI Telemetry Engineering', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'QA Mobile & Web Application QA', slug: '/services/qa/app-testing', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Enterprise Safety & Multi-Modal Logistics Simulation Suite',
        slug: 'global-logistics-compliance-simulation',
        metric: '10,000+ Personnel Trained',
        summary: 'Standardized safety compliance across 24 regional terminals with zero regulatory audit defects.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Personnel Trained', value: '10,000+', desc: 'Operational workforce across 24 international logistics hubs.' },
        { label: 'Audit Clearance', value: '100%', desc: 'First-time clearance on subsequent regulatory safety inspections.' },
        { label: 'Onboarding Time', value: '45% Faster', desc: 'Reduced time-to-certification for new ramp personnel.' }
      ],
      strategicGains: [
        'Standardized critical safety protocols across maritime, air cargo, and ground terminals.',
        'Eliminated classroom logistical overhead through mobile-accessible microlearning.',
        'Delivered real-time executive compliance dashboards to regional safety vice presidents.'
      ]
    },
    technologiesAndStandards: {
      standards: ['OSHA Compliance', 'DOT / Maritime Safety Regulations', 'SCORM 2004', 'xAPI IEEE 9274.1.1', 'ISO 9001:2015'],
      platforms: ['HTML5 / React Canvas', 'Hexa Studio Engine', 'xAPI Dispatcher', 'SCORM Cloud']
    },
    faqs: [
      { question: 'How do you handle training delivery in warehouses with weak Wi-Fi or cellular signal?', answer: 'We engineer offline-first Progressive Web Applications (PWAs) that cache course assets locally on ruggedized tablets, allow full offline interaction, and automatically batch-sync xAPI completion data once connectivity is restored.' }
    ],
    relatedIndustries: [
      { name: 'Automotive & Manufacturing', slug: '/industries/automotive-manufacturing', tagline: 'Plant safety & technician SOPs' },
      { name: 'Energy & Utilities', slug: '/industries/energy-utilities', tagline: 'Plant safety & high-hazard operations' }
    ]
  },

  // =========================================================================
  // 9. Energy & Utilities
  // =========================================================================
  'energy-utilities': {
    id: 'energy-utilities',
    slug: 'energy-utilities',
    name: 'Energy & Utilities',
    eyebrow: 'CRITICAL INFRASTRUCTURE & SAFETY COMPLIANCE',
    shortDescription: 'Plant operations 3D animations, OSHA safety training, power grid SOPs, and hazard assessment modules.',
    heroHeadline: 'High-fidelity 3D simulations, plant safety systems, and infrastructure compliance training.',
    heroDescription: 'HexaLearn designs immersive 3D mechanical simulations, high-voltage switching decision modules, and regulatory compliance portals for power generation, renewable energy, and public utility organizations.',
    challenges: {
      heading: 'Training for Zero-Tolerance High-Hazard Infrastructure Environments',
      description: 'Power grid operators, turbine technicians, and substation engineers operate in environments where a single procedural error can cause catastrophic outages or severe physical injury.',
      frictionPoints: [
        'High danger and severe financial cost of on-the-job trial and error on active electrical substations.',
        'Retiring veteran workforce taking decades of unwritten operational knowledge with them.',
        'Strict NERC / FERC / OSHA compliance reporting and mandatory recertification cycles.'
      ]
    },
    whatWeDeliver: {
      heading: 'Critical Infrastructure Solutions',
      description: 'High-fidelity technical accuracy combined with rigorous safety pedagogy.',
      pillars: [
        {
          title: 'Substation & High-Voltage 3D Simulations',
          description: 'Photorealistic 3D interactive simulations allowing technicians to practice lockout/tagout and switching sequences safely.',
          deliverables: ['3D Substation Walkthroughs', 'Interactive Switchgear Simulators', 'Safety Protocol Assessments']
        },
        {
          title: 'SOP Knowledge Capture & Modernization',
          description: 'Transforming legacy paper manuals into searchable digital job aids and interactive video procedures.',
          deliverables: ['Digital Standard Operating Procedures', 'Technician Job Aids', 'Interactive Schematics']
        },
        {
          title: 'NERC / OSHA Compliance Automation',
          description: 'Automated recertification workflows, timestamped audit logs, and executive compliance dashboards.',
          deliverables: ['Compliance Certification Suites', 'Immutable Audit Trails', 'LMS Recertification Logic']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Substation Operational Procedures',
        solutionDelivered: 'Branching critical incident scenarios and safety decision trees.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Compliance Portals & Telemetry',
        solutionDelivered: 'Secure cloud training platforms with strict role-based access and automated reporting.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: '3D Turbine & Grid Animations',
        solutionDelivered: 'Cinema 4D and WebGL mechanical teardown animations of transformers and turbines.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'Energy B2B Thought Leadership',
        solutionDelivered: 'Clean tech whitepapers, executive reports, and search visibility.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'Simulation Logic & ISO Testing',
        solutionDelivered: 'Mathematical accuracy verification, regression suites, and cross-browser QA.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Scenario-Based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: '3D Product & Industrial Animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'SCORM & xAPI Telemetry Engineering', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'QA Test Automation Engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Enterprise Safety & Multi-Modal Logistics Simulation Suite',
        slug: 'global-logistics-compliance-simulation',
        metric: '100% Audit Clearance',
        summary: 'Delivered zero-defect safety compliance suites across distributed high-hazard operational hubs.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Safety Violations', value: 'Zero', desc: 'Zero real-world safety deviations recorded in post-training audits.' },
        { label: 'Knowledge Transfer', value: '100% Captured', desc: 'Legacy substation SOPs preserved into interactive digital formats.' },
        { label: 'Compliance Audit', value: 'Audit-Ready', desc: 'Instantaneous NERC/OSHA regulatory verification reporting.' }
      ],
      strategicGains: [
        'Mitigated life-safety hazards through risk-free virtual high-voltage switching practice.',
        'Captured critical institutional knowledge before senior engineer retirements.',
        'Streamlined annual regulatory recertification across regional utility crews.'
      ]
    },
    technologiesAndStandards: {
      standards: ['NERC / FERC Standards', 'OSHA 1910.269 Electrical Safety', 'ISO 9001:2015', 'SCORM / xAPI'],
      platforms: ['Hexa Studio 3D', 'Three.js / WebGL', 'React / TypeScript', 'SCORM Cloud']
    },
    faqs: [
      { question: 'Can you build interactive 3D simulations of proprietary power plant equipment?', answer: 'Yes. We convert your engineering CAD schematics and electrical wiring diagrams into photorealistic 3D WebGL simulations where technicians manipulate disconnect switches, breakers, and valves safely in a web browser.' }
    ],
    relatedIndustries: [
      { name: 'Automotive & Manufacturing', slug: '/industries/automotive-manufacturing', tagline: 'Plant safety & technician SOPs' },
      { name: 'Logistics & Supply Chain', slug: '/industries/logistics-supply-chain', tagline: 'Warehouse safety & fleet operations' }
    ]
  },

  // =========================================================================
  // 10. Professional Services
  // =========================================================================
  'professional-services': {
    id: 'professional-services',
    slug: 'professional-services',
    name: 'Professional Services',
    eyebrow: 'CONSULTING FIRMS & ENTERPRISE ADVISORY',
    shortDescription: 'Consultant onboarding academies, client methodology interactive guides, leadership development, and digital marketing.',
    heroHeadline: 'Consultant capability acceleration, methodology portals, and digital authority platforms.',
    heroDescription: 'HexaLearn empowers global management consultancies, accounting firms, and legal advisory enterprises to onboard junior practitioners rapidly, codify proprietary methodologies, and capture digital market authority.',
    challenges: {
      heading: 'Scaling Proprietary Advisory Methodologies Across Global Practices',
      description: 'Consultancies win business based on intellectual capital. When new consultants take months to master proprietary frameworks, project billability and client satisfaction suffer.',
      frictionPoints: [
        'Lengthy ramp time for newly hired analysts and lateral partners to master proprietary frameworks.',
        'Inconsistent delivery quality across decentralized regional consulting offices.',
        'Lack of authoritative digital thought leadership to nurture executive C-suite prospects.'
      ]
    },
    whatWeDeliver: {
      heading: 'Professional Services Solutions',
      description: 'Codifying expertise into high-retention digital learning and market authority.',
      pillars: [
        {
          title: 'Consultant Onboarding & Methodology Academies',
          description: 'Interactive case-study learning paths where consultants apply firm methodologies to realistic client scenarios.',
          deliverables: ['Consultant Onboarding Pathways', 'Interactive Client Case Simulators', 'Executive Evaluation Rubrics']
        },
        {
          title: 'Proprietary Methodology Portals & Toolkits',
          description: 'Secure digital toolkits providing consultants with instant access to benchmark data, slide templates, and financial models.',
          deliverables: ['Custom Method Web Portals', 'Searchable Benchmark Engines', 'Secure Role-Based Access']
        },
        {
          title: 'Executive Thought Leadership & Inbound SEO',
          description: 'High-impact whitepapers, research benchmarking reports, and technical SEO positioning partners as industry authorities.',
          deliverables: ['Executive Industry Whitepapers', 'C-Suite Lead Generation Landing Pages', 'Technical B2B SEO']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Consultant Methodology Mastery',
        solutionDelivered: 'Case-study based digital learning paths and leadership development modules.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Proprietary Advisory Toolkits',
        solutionDelivered: 'Secure React web applications hosting proprietary assessment models and algorithms.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: 'Executive Presentation Polish',
        solutionDelivered: 'Bespoke data visualization graphics, motion infographics, and executive video.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'C-Suite Inbound Authority',
        solutionDelivered: 'Research report publishing, executive SEO, and account-based marketing automation.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'Algorithmic QA & Security',
        solutionDelivered: 'Data model validation, security compliance audits, and cross-device testing.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning' },
      { name: 'Content & Thought Leadership', slug: '/services/marketing/content-strategy', category: 'Digital Marketing' },
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'Motion Graphics & Visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia' }
    ],
    caseStudyLinks: [
      {
        title: 'Mobile Health Digital Platform & Clinical Learning Architecture',
        slug: 'healthcare-mobile-health-platform',
        metric: '3.2x Adoption',
        summary: 'Streamlined complex methodological frameworks into intuitive digital user experiences.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Time-to-Billable', value: '40% Faster', desc: 'Accelerated consultant onboarding and project readiness.' },
        { label: 'Course Completion', value: '88% Rate', desc: 'High voluntary completion on methodology learning paths.' },
        { label: 'Lead Generation', value: '1,400+ Leads', desc: 'Executive downloads generated from research thought leadership.' }
      ],
      strategicGains: [
        'Codified firm intellectual property into reusable, scalable digital training assets.',
        'Standardized client deliverable quality across all international consulting offices.',
        'Established dominant search visibility for high-intent corporate advisory searches.'
      ]
    },
    technologiesAndStandards: {
      standards: ['ISO 27001 Data Privacy', 'SOC 2 Ready', 'WCAG 2.1 AA', 'SCORM / xAPI'],
      platforms: ['React / TypeScript', 'HubSpot CMS', 'Custom LMS Architectures', 'AWS S3/CloudFront']
    },
    faqs: [
      { question: 'How do you protect our firm’s proprietary consulting frameworks and client data?', answer: 'We operate under strict mutual Non-Disclosure Agreements (NDAs), ISO 27001:2022 certified data security procedures, and isolated infrastructure environments ensuring your intellectual capital remains 100% proprietary.' }
    ],
    relatedIndustries: [
      { name: 'BFSI & Banking', slug: '/industries/bfsi', tagline: 'Regulatory compliance & risk mitigation' },
      { name: 'Technology & Software', slug: '/industries/technology-software', tagline: 'SaaS architectures & developer enablement' }
    ]
  },

  // =========================================================================
  // 11. Aviation, Aerospace & Defense
  // =========================================================================
  'aviation-aerospace': {
    id: 'aviation-aerospace',
    slug: 'aviation-aerospace',
    name: 'Aviation, Aerospace & Defense',
    eyebrow: 'FLIGHT OPERATIONS & PRECISION DEFENSE SYSTEMS',
    shortDescription: 'Cockpit navigation software UI/UX, avionics simulations, FAA/EASA flight crew compliance, and high-precision optics training.',
    heroHeadline: 'Mission-critical aviation software, flight simulation courseware, and defense compliance systems.',
    heroDescription: 'HexaLearn partners with international airlines, aerospace manufacturers, and navigation software providers like Delta and Jeppesen to design interactive flight operations simulations, avionics training, and FAA/EASA compliance architectures.',
    challenges: {
      heading: 'Delivering Zero-Tolerance Precision in High-Risk Flight & Navigation Operations',
      description: 'Flight crews, maintenance engineers, and air traffic controllers operate under rigorous international oversight (FAA, EASA, ICAO) where procedural errors carry catastrophic risk.',
      frictionPoints: [
        'High cost and scheduling bottlenecks for physical flight simulator time.',
        'Rapidly changing cockpit avionics and electronic flight bag (EFB) software updates.',
        'Strict regulatory recertification mandates across international multi-fleet crew bases.',
        'High-density technical manuals requiring rapid on-demand digital lookup.'
      ]
    },
    whatWeDeliver: {
      heading: 'Aviation & Defense Capabilities',
      description: 'Engineered for high-stakes operational accuracy and international safety compliance.',
      pillars: [
        {
          title: 'Interactive Avionics & Flight SOP Simulators',
          description: 'Branching cockpit scenario modules and procedural trainers for pre-flight checklist and emergency protocol mastery.',
          deliverables: ['Cockpit Navigation Simulators', 'EFB Digital Workflow Guides', 'Emergency Triage Scenarios']
        },
        {
          title: '3D Aerospace & Mechanical Animations',
          description: 'Photorealistic 3D animations of aircraft turbine mechanics, optical systems, and hydraulic maintenance procedures.',
          deliverables: ['Turbine Teardown 3D Models', 'Avionics Wiring Schematics', 'Steiner Precision Optics SOPs']
        },
        {
          title: 'FAA / EASA Regulatory Compliance Engines',
          description: 'Granular xAPI tracking suites capturing pilot recertification timestamps with verifiable audit trails.',
          deliverables: ['FAA Part 121 / 135 Compliance', 'Granular Flight Crew Telemetry', 'Immutable Recertification Dashboards']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Flight Crew Procedure Mastery',
        solutionDelivered: 'Interactive scenario-based flight SOPs and emergency decision-tree modules.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Electronic Flight Bag & Cloud Portals',
        solutionDelivered: 'High-reliability tablet-optimized navigation web portals and offline PWA viewers.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: '3D Aircraft & Avionics Visuals',
        solutionDelivered: 'Cinema 4D and WebGL aircraft mechanical teardowns and optics schematics.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'Aerospace B2B Authority',
        solutionDelivered: 'Technical whitepapers, aviation search visibility, and defense procurement inbound SEO.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'Mission-Critical Reliability QA',
        solutionDelivered: 'Automated functional regression, mathematical accuracy validation, and tablet stress testing.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Scenario-Based eLearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: '3D Product & Industrial Animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'QA Test Automation Engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Global Aviation & Flight Navigation Training Architecture',
        slug: 'amazon-systems-training-atrops',
        metric: 'Zero Failure Rate',
        summary: 'Engineered high-fidelity navigation and procedural training simulations for international flight crews.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Simulation Accuracy', value: '100%', desc: 'Exact parity with FAA / EASA cockpit operating standards.' },
        { label: 'Recertification Time', value: '45% Faster', desc: 'Accelerated flight crew annual recertification cycles.' },
        { label: 'Safety Compliance', value: 'Audit-Proof', desc: 'Full compliance telemetry across distributed flight bases.' }
      ],
      strategicGains: [
        'Reduced costly physical simulator hours through browser-based pre-training.',
        'Standardized emergency procedures across multi-aircraft global fleets.',
        'Enabled offline mobile access for flight crews during international layovers.'
      ]
    },
    technologiesAndStandards: {
      standards: ['FAA Part 121 / 135', 'EASA Aircrew Standards', 'ISO 9001:2015', 'SCORM / xAPI IEEE'],
      platforms: ['React / TypeScript', 'Three.js / WebGL', 'Hexa Studio Engine', 'Offline PWA']
    },
    faqs: [
      { question: 'Can your aviation training simulations run on crew tablets without Wi-Fi in flight?', answer: 'Yes. We engineer offline-first Progressive Web Applications (PWAs) that cache all navigation diagrams, 3D models, and assessment modules locally on iPads and ruggedized tablets, auto-syncing completion logs when reconnected.' }
    ],
    relatedIndustries: [
      { name: 'Logistics & Supply Chain', slug: '/industries/logistics-supply-chain', tagline: 'Warehouse safety & fleet operations' },
      { name: 'Automotive & Manufacturing', slug: '/industries/automotive-manufacturing', tagline: 'Plant safety & technician SOPs' }
    ]
  },

  // =========================================================================
  // 12. Real Estate, Construction & Infrastructure
  // =========================================================================
  'real-estate-infrastructure': {
    id: 'real-estate-infrastructure',
    slug: 'real-estate-infrastructure',
    name: 'Real Estate, Construction & Infrastructure',
    eyebrow: 'GLOBAL PROPERTY NETWORKS & JOBSITE SAFETY',
    shortDescription: 'Broker onboarding academies, building materials 3D guides, urban development portals, and jobsite OSHA safety modules.',
    heroHeadline: 'Global property network academies, building material simulations, and construction safety platforms.',
    heroDescription: 'HexaLearn supports global real estate networks, building product manufacturers, and international development agencies like LeadingRE, Owens Corning, and UN-Habitat with agent onboarding academies, 3D architectural guides, and jobsite safety systems.',
    challenges: {
      heading: 'Empowering Dispersed Broker Networks and Enforcing Construction Jobsite Safety',
      description: 'Real estate enterprises and building material manufacturers manage thousands of independent brokers and jobsite contractors across disparate regional jurisdictions.',
      frictionPoints: [
        'High turnover among independent real estate agents requiring continuous onboarding.',
        'Severe jobsite fall and machinery hazards requiring verified OSHA training.',
        'Complex architectural and composite material installation specifications.'
      ]
    },
    whatWeDeliver: {
      heading: 'Real Estate & Construction Solutions',
      description: 'Combining broker enablement with industrial jobsite compliance.',
      pillars: [
        {
          title: 'Broker & Agent Onboarding Academies',
          description: 'Mobile learning paths teaching property valuation, client negotiation, and regulatory disclosure compliance.',
          deliverables: ['Agent Onboarding Pathways', 'Interactive Closing Simulators', 'Mobile Micro-Certificates']
        },
        {
          title: '3D Building Material & Installation Guides',
          description: 'Photorealistic 3D visualizers demonstrating correct composite material installation, roofing, and insulation techniques.',
          deliverables: ['3D Building Envelope Visuals', 'Interactive Installation SOPs', 'Contractor Job Aids']
        },
        {
          title: 'Jobsite OSHA Safety & Heavy Equipment Simulators',
          description: 'Multi-language mobile modules covering scaffolding safety, fall protection, and crane operation.',
          deliverables: ['OSHA Jobsite Safety Suites', 'Bilingual Audio Tracks', 'Automated Verification Feeds']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Broker Methodology & Jobsite Safety',
        solutionDelivered: 'Bite-sized mobile microlearning and branching safety hazard decision scenarios.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Multi-Tenant Broker Portals',
        solutionDelivered: 'Scalable cloud training platforms with branded franchise sub-portals and CRM integration.',
        color: '#004593'
      },
      {
        practiceName: 'Multimedia & Creative',
        practiceSlug: '/services/multimedia-creative',
        industryNeed: '3D Architectural & Material Visuals',
        solutionDelivered: 'High-precision 3D composite material cutaways and architectural walkthrough animations.',
        color: '#04d1d6'
      },
      {
        practiceName: 'Digital Marketing & Growth',
        practiceSlug: '/services/digital-marketing',
        industryNeed: 'Real Estate Inbound Lead Gen',
        solutionDelivered: 'High-intent property search SEO, whitepapers, and broker acquisition funnels.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'Multi-Device & Cross-Browser QA',
        solutionDelivered: 'Mobile device compatibility testing across budget smartphones and tablets.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Custom eLearning Development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Microlearning & Bite-Sized Content', slug: '/services/elearning/microlearning', category: 'eLearning' },
      { name: '3D Product & Industrial Animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'Custom Software Development', slug: '/services/software/custom-software', category: 'Software' }
    ],
    caseStudyLinks: [
      {
        title: 'Global Real Estate Network Agent Academy & Compliance Suite',
        slug: 'ikea-300-course-conversion',
        metric: '92% Completion Rate',
        summary: 'Streamlined international broker onboarding across 550+ premier real estate member firms.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Broker Ramp', value: '50% Faster', desc: 'Accelerated time-to-first-closing for newly affiliated agents.' },
        { label: 'Jobsite Incidents', value: '38% Drop', desc: 'Reduction in jobsite safety infractions post-training.' },
        { label: 'Mobile Adoption', value: '94%', desc: 'Voluntary mobile course completion across field contractors.' }
      ],
      strategicGains: [
        'Standardized brand service standards across international affiliate networks.',
        'Preserved intellectual capital in complex building material specifications.',
        'Mitigated worker liability risks with auditable mobile compliance tracking.'
      ]
    },
    technologiesAndStandards: {
      standards: ['OSHA 1926 Construction Standards', 'ISO 9001:2015', 'WCAG 2.1 AA', 'SCORM / xAPI'],
      platforms: ['React / TypeScript', 'HubSpot / Salesforce Sync', 'AWS CloudFront', 'BrowserStack Mobile']
    },
    faqs: [
      { question: 'Can you create multi-tenant branded learning portals for our franchise/affiliate network?', answer: 'Yes. We build white-labeled LMS architectures with automated onboarding, custom theme styling for each member brokerage, and centralized executive analytics dashboards.' }
    ],
    relatedIndustries: [
      { name: 'Energy & Utilities', slug: '/industries/energy-utilities', tagline: 'Plant safety & high-hazard operations' },
      { name: 'Retail & Consumer', slug: '/industries/retail-consumer', tagline: 'Product training & workforce enablement' }
    ]
  }
};
