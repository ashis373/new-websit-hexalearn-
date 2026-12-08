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
  // 1. Banking & Financial Services (BFSI)
  // =========================================================================
  'bfsi': {
    id: 'bfsi',
    slug: 'bfsi',
    name: 'Banking & Financial Services (BFSI)',
    eyebrow: '',
    shortDescription: 'Regulatory compliance modules, AML/KYC interactive simulations, and secure enterprise fintech software platforms.',
    heroHeadline: 'Governed learning technology & secure digital platforms || For banking & financial services',
    heroDescription: 'HexaLearn partners with banks, asset management organizations, and fintech enterprises to deliver audit-proof regulatory compliance training, scenario-based fraud simulations, and top-grade & highly effective software architectures.',
    challenges: {
      heading: 'Navigating relentless regulatory scrutiny & rapidly changing financial products',
      description: 'Financial institutions operate under strict oversight from SEC, FINRA, SOX, and Basel III mandates. Dispersed retail branch staff and compliance officers need real-time, verifiable training on Cybersecurity, AML, credit risks, etc.',
      frictionPoints: [
        'High compliance audit defect rates caused by unverified or lost LMS completion records.',
        'Lengthy time-to-market when rolling out training for newly approved financial products and wealth instruments.',
        'High operational and legal risk of staff failing to identify sophisticated social engineering and AML red flags.',
        'Strict bank-grade data privacy, SOC 2, and ISO/IEC 27001:2022 isolation requirements across all software tools.'
      ]
    },
    whatWeDeliver: {
      heading: 'Integrated financial services capability',
      description: 'Combining instructional rigor, banking domain knowledge, and secure software engineering.',
      pillars: [
        {
          title: 'Regulatory & AML scenario simulations',
          description: 'Non-linear branching courseware immersing bankers in real-world suspicious transaction scenarios and audit gates.',
          deliverables: ['AML/KYC decision simulators', 'Sanctions & insider trading modules', 'Regulatory audit trail telemetry']
        },
        {
          title: 'Secure multi-tenant training portals',
          description: 'Dedicated, white-labeled LMS sub-instances with Azure AD/Okta SSO integration and instantaneous role provisioning.',
          deliverables: ['Custom multi-tenant LMS instance', 'HR system auto-roster synchronization', 'Automated recertification engines']
        },
        {
          title: 'Fintech software & core banking UI/UX',
          description: 'High-density, intuitive interfaces for advisor dashboards, loan origination workflows, and customer onboarding portals.',
          deliverables: ['Figma design system tokens', 'Secure React/TypeScript portals', 'Automated regression suites']
        }
      ]
    },
    practiceMapping: [
      {
        practiceName: 'eLearning & LXD',
        practiceSlug: '/services/elearning',
        industryNeed: 'Mandatory Cybersecurity, AML, & KYC Training',
        solutionDelivered: 'Scenario-based branching decision modules with verified xAPI audit tracking.',
        color: '#00d2d4'
      },
      {
        practiceName: 'Software Engineering',
        practiceSlug: '/services/software-engineering',
        industryNeed: 'Secure Multi-Tenant LMS & HR System Sync',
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
        solutionDelivered: 'Technical SEO, Generative Engine Optimization (GEO), and B2B content thought leadership.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'ISO/IEC 27001:2022 Security & UAT Governance',
        solutionDelivered: 'Automated functional regression, accessibility audits, and bank-grade penetration scans.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Custom learning development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Scenario-based elearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: 'SCORM & xAPI telemetry engineering', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'Enterprise application development', slug: '/services/software/enterprise-applications', category: 'Software' },
      { name: 'QA test automation engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Global financial services keynote & training portal',
        slug: 'healthcare-mobile-health-platform',
        metric: 'Zero Audit Defects',
        summary: 'Streamlined annual compliance certification across 35,000 international banking employees.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Audit clearance', value: '100%', desc: 'First-time regulatory compliance pass rate on AML inspections.' },
        { label: 'Ramp time', value: '50% faster', desc: 'Accelerated branch banker product certification cycles.' },
        { label: 'Data security', value: 'ISO/IEC 27001:2022', desc: 'Bank-grade encryption and zero data-leakage AI governance.' }
      ],
      strategicGains: [
        'Eliminated manual compliance tracking through automated xAPI certification feeds.',
        'Reduced branch error rates in identifying high-risk anti-money laundering transactions.',
        'Established full intellectual property ownership with zero ongoing per-seat SaaS penalties.'
      ]
    },
    technologiesAndStandards: {
      standards: ['SOX/Basel III regulatory standards', 'FINRA/SEC guidelines', 'FEMA act', 'ISO/IEC 27001:2022', 'WCAG, ADA, and 508 compliance', 'SCORM 2004 4th ed'],
      platforms: ['Custom Multi-Tenant LMS Architecture', 'React/TypeScript', 'PostgreSQL', 'AWS Well-Architected', 'Okta/Azure AD']
    },
    faqs: [
      { question: 'Can HexaLearn support strict banking data privacy and on-premise/hybrid deployments?', answer: 'Yes. We engineer solutions compliant with ISO/IEC 27001:2022 and SOC 2 guidelines, deployable within your private AWS/Azure VPC or secure hybrid cloud environments with zero external data leakage.' },
      { question: 'How do you handle rapid changes in banking regulatory mandates?', answer: 'Our modular curriculum architecture and proprietary CoCraft engine allow compliance teams to update legal policies and assessment questions in hours rather than weeks.' }
    ],
    relatedIndustries: [
      { name: 'Healthcare & Life Sciences', slug: '/industries/healthcare-life-sciences', tagline: 'Clinical compliance & patient safety' },
      { name: 'Technology & Software', slug: '/industries/technology-software', tagline: 'Saas architectures & developer enablement' }
    ]
  },

  // =========================================================================
  // 2. Healthcare & Life Sciences
  // =========================================================================
  'healthcare-life-sciences': {
    id: 'healthcare-life-sciences',
    slug: 'healthcare-life-sciences',
    name: 'Healthcare & Life Sciences',
    eyebrow: '',
    shortDescription: 'Clinical protocol simulations, medical device 3D animations, GCP compliance, and WCAG, ADA, and 508 compliance patient portal software.',
    heroHeadline: 'Mission-critical digital learning & accessible software || For healthcare leaders',
    heroDescription: 'HexaLearn builds HIPAA-compliant digital platforms, interactive clinical decision simulators, medical device animations, and WCAG, ADA, and 508 compliance portals for hospitals, med-tech providers, and life sciences organizations.',
    challenges: {
      heading: 'Bridging clinical complexity, regulatory mandates, and universal accessibility',
      description: 'Healthcare organizations face the continuous challenge of training multi-disciplinary clinical staff on evolving medical protocols, specialized equipment, and FDA/GCP guidelines without disrupting patient care.',
      frictionPoints: [
        'High cognitive fatigue among clinical staff navigating dense pharmacological manuals.',
        'Severe legal and operational risk of Section 508 and ADA non-compliance on patient portals.',
        'Inability to practice high-consequence medical procedures without clinical risk.',
        'Fragmented hospital LMS platforms with poor EHR and HR systems integration.'
      ]
    },
    whatWeDeliver: {
      heading: 'Comprehensive healthcare solutions',
      description: 'Engineered for medical accuracy, patient data privacy, and universal accessibility.',
      pillars: [
        {
          title: 'Interactive clinical decision simulators',
          description: 'Branching patient diagnostic scenarios, testing clinical triage, drug dosage calculation, and emergency response.',
          deliverables: ['Clinical triage simulators', 'Interactive dosage calculators', 'FDA/GCP conformance verification']
        },
        {
          title: 'Accessible patient & staff portals',
          description: 'Full-stack accessible web applications audited for screen readers, high contrast, and keyboard navigation.',
          deliverables: ['Custom Web healthcare portals', 'Certified VPAT 2.4 documentation', 'Sub-second data caching']
        },
        {
          title: 'Medical device 3D & technical visuals',
          description: 'High-fidelity 2D/3D animations depicting surgical equipment operations, cellular mechanisms, and hospital SOPs.',
          deliverables: ['3D anatomical & device models', 'Retina schematic diagrams', 'Micro-interaction animations']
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
        industryNeed: 'HIPAA-compliant Web Portals',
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
        industryNeed: 'WCAG, ADA, and 508 compliance audits',
        solutionDelivered: 'Certified VPAT testing with native screen-reader users and ISO/IEC 27001:2022 data checks.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Learning Experience Design (LXD)', slug: '/services/elearning/learning-experience-design', category: 'eLearning' },
      { name: 'Accessibility & WCAG compliance', slug: '/services/elearning/accessibility', category: 'eLearning' },
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'eLearning media production', slug: '/services/multimedia/elearning-media', category: 'Multimedia' },
      { name: 'QA accessibility & WCAG testing', slug: '/services/qa/accessibility-testing', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Digital travel healthcare & care coordination platform',
        slug: 'travel-healthcare-coordination-platform',
        metric: '5 Role Portals',
        summary: 'Connected patient, clinical, and operational workflows into a single travel-healthcare ecosystem with telehealth and live care coordination.'
      },
      {
        title: 'Mobile health digital platform & clinical learning architecture',
        slug: 'healthcare-mobile-health-platform',
        metric: '100% WCAG, ADA, and 508 compliance',
        summary: 'Engineered a secure web application paired with clinical simulations and sub-second load speeds.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Accessibility', value: '100% Conformance', desc: 'Full WCAG, ADA, and 508 compliance certification.' },
        { label: 'System uptime', value: '99.9%', desc: 'High availability during peak hospital shift handovers.' },
        { label: 'Latency', value: '< 400ms', desc: 'Sub-second mobile responsiveness for emergency clinical lookups.' }
      ],
      strategicGains: [
        'Streamlined clinical decision-making during high-pressure emergency department shifts.',
        'Eliminated accessibility legal risks through certified VPAT documentation.',
        'Accelerated onboarding for traveling nurses and resident physicians.'
      ]
    },
    technologiesAndStandards: {
      standards: ['FDA/GCP guidelines', 'HIPAA security standards', 'WCAG, ADA, and 508 compliance', 'ISO 9001:2015'],
      platforms: ['React/TypeScript', 'PostgreSQL', 'AWS S3/CloudFront', 'axe-core DevTools', 'JAWS/NVDA']
    },
    faqs: [
      { question: 'Do your healthcare solutions comply with accessibility standards?', answer: 'Yes. Every healthcare web portal, mobile app, and courseware module is built and tested for WCAG, ADA, and 508 compliance, accompanied by certified VPAT (Voluntary Product Accessibility Template) reports.' },
      { question: 'How do you ensure clinical accuracy in medical simulations?', answer: 'Our instructional architects collaborate directly with your clinical directors, pharmacological SMEs, and chief medical officers through structured review gates.' }
    ],
    relatedIndustries: [
      { name: 'Pharmaceuticals', slug: '/industries/pharmaceuticals', tagline: 'Clinical trial protocols & drug safety' },
      { name: 'Banking & Financial Services (BFSI)', slug: '/industries/bfsi', tagline: 'Regulatory compliance & risk mitigation' }
    ]
  },

  // =========================================================================
  // 3. Pharmaceuticals
  // =========================================================================
  'pharmaceuticals': {
    id: 'pharmaceuticals',
    slug: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    eyebrow: '',
    shortDescription: 'Good Clinical Practice (GCP) training, drug mechanism of action 3D animations, and secure RAG knowledge systems.',
    heroHeadline: 'Precision learning technology & governed AI knowledge || For pharmaceutical leaders',
    heroDescription: 'HexaLearn empowers global pharma and biotech companies with GxP compliance training, 3D Mechanism-Of-Action (MOA) visualizers, and isolated vector RAG knowledge assistants that eliminate hallucination risk.',
    challenges: {
      heading: 'Accelerating drug discovery knowledge while ensuring 21 CFR Part 11 compliance',
      description: 'Pharma organizations must train global field scientists, CRA monitors, and commercial reps on complex therapeutic areas while adhering to strict FDA 21 CFR Part 11 electronic records regulations.',
      frictionPoints: [
        'Lengthy ramp time for commercial reps to understand complex molecular mechanisms.',
        'Strict audit requirements for electronic signatures and training timestamp validation.',
        'Data privacy risks when attempting to apply AI knowledge assistants to proprietary clinical data.'
      ]
    },
    whatWeDeliver: {
      heading: 'GxP-compliant pharmaceutical solutions',
      description: 'Scientific precision combined with validated enterprise technology.',
      pillars: [
        {
          title: '3D Mechanism-Of-Action (MOA) visualizers',
          description: 'Cinema-quality 3D animations depicting cellular pathways, drug receptor interactions, and pharmacokinetic profiles.',
          deliverables: ['3D molecular animations', 'Interactive WebGL pathway visualizers', 'Retina scientific schematics']
        },
        {
          title: 'Governed RAG clinical knowledge assistants',
          description: 'Isolated enterprise AI assistants parsing thousands of clinical trial PDFs with 100% verified citation accuracy.',
          deliverables: ['Private vector DB setup', 'Anti-hallucination guardrails', 'Zero data-leakage cloud tenancy']
        },
        {
          title: '21 CFR Part 11 electronic compliance modules',
          description: 'SCORM & xAPI packages with tamper-proof timestamping and electronic signature verification.',
          deliverables: ['GCP/GMP compliance suites', 'Validated audit logs', 'LMS manifest certificates']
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
        industryNeed: '3D Mechanism-Of-Action Visuals',
        solutionDelivered: 'Cinema 4D/WebGL molecular animations and interactive drug interaction maps.',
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
      { name: 'AI application & RAG development', slug: '/services/software/ai-applications', category: 'Software' },
      { name: '3D product & industrial animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'SCORM & xAPI telemetry engineering', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'QA AI model & RAG output testing', slug: '/services/qa/ai-testing', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Clinical trial RAG knowledge assistant & compliance suite',
        slug: 'healthcare-mobile-health-platform',
        metric: '0.08% Hallucination Rate',
        summary: 'Cut technical protocol lookup time from 45 minutes to 30 seconds with 100% citation fidelity.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'AI accuracy', value: '99.9%', desc: 'Verified context precision on clinical knowledge retrieval.' },
        { label: 'Ramp time', value: '40% faster', desc: 'Commercial rep time-to-competency on complex molecules.' },
        { label: 'Compliance', value: '21 CFR Part 11', desc: 'Full electronic record and signature validation.' }
      ],
      strategicGains: [
        'Accelerated clinical trial site onboarding across global investigator networks.',
        'Unlocked instant, secure semantic search across 20+\u00A0years of internal clinical PDF archives.',
        'Reduced scientific miscommunication through photorealistic 3D mechanism visualizers.'
      ]
    },
    technologiesAndStandards: {
      standards: ['FDA 21 CFR Part 11', 'Good Clinical Practice (GCP)', 'ISO/IEC 27001:2022', 'OWASP top 10 for LLM'],
      platforms: ['CoCraft 3D', 'LangChain/Pinecone', 'Three.js/WebGL', 'AWS Bedrock Enterprise']
    },
    faqs: [
      { question: 'How do you prevent proprietary clinical data from leaking to public AI models?', answer: 'We deploy private enterprise LLM endpoints with legally binding Zero Data Retention (ZDR) agreements and isolated vector databases where your data is never used for model training.' }
    ],
    relatedIndustries: [
      { name: 'Healthcare & Life Sciences', slug: '/industries/healthcare-life-sciences', tagline: 'Clinical compliance & patient safety' },
      { name: 'Technology & Software', slug: '/industries/technology-software', tagline: 'Saas architectures & developer enablement' }
    ]
  },

  // =========================================================================
  // 4. Automotive & Manufacturing
  // =========================================================================
  'automotive-manufacturing': {
    id: 'automotive-manufacturing',
    slug: 'automotive-manufacturing',
    name: 'Automotive & Manufacturing',
    eyebrow: '',
    shortDescription: 'Dealer Management Software UI/UX, 3D industrial assembly simulations, technician SOPs, and plant safety systems.',
    heroHeadline: 'High-performance dealership software & 3D simulations || For automotive & manufacturing',
    heroDescription: 'HexaLearn helps automotive OEMs, tier-1 suppliers, and manufacturing enterprises Dealer Management Software (DMS), train service technicians on EV powertrains, and enforce zero-defect industrial safety protocols.',
    challenges: {
      heading: 'Managing rapid EV transition, complex dealership software, and plant safety',
      description: 'The shift toward Electric Vehicles (EVs) and smart factory automation requires rapid upskilling of thousands of service technicians, parts managers, and plant floor operators on complex high-voltage systems.',
      frictionPoints: [
        'Clunky legacy dealership software causing customer bottlenecks during service intake.',
        'Safety risks and physical equipment costs of training technicians on live high-voltage EV batteries.',
        'Inconsistent Standard Operating Procedure (SOP) Execution across distributed manufacturing plants.'
      ]
    },
    whatWeDeliver: {
      heading: 'Automotive & industrial capability',
      description: 'From dealership counter UI/UX to factory floor 3D simulations.',
      pillars: [
        {
          title: 'Dealer Management Software (DMS) UI/UX',
          description: 'Touch-optimized web portals that streamline parts inventory, technician scheduling, and customer check-in.',
          deliverables: ['Figma design system tokens', 'React single-page application', 'Offline state caching']
        },
        {
          title: '3D industrial assembly & EV training',
          description: 'Photorealistic 3D animated simulations of engine teardowns, transmission assemblies, and high-voltage safety.',
          deliverables: ['3D teardown animations', 'Interactive WebGL Part exploders', 'Microlearning job aids']
        },
        {
          title: 'Plant safety & OSHA compliance suites',
          description: 'Mobile-first scenario training enforcing Lockout/Tagout (LOTO), robotic cell safety, and PPE compliance.',
          deliverables: ['OSHA standard modules', 'Multi-language voiceovers', 'Real-time LMS completion feeds']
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
      { name: 'Enterprise application development', slug: '/services/software/enterprise-applications', category: 'Software' },
      { name: '3D product & industrial animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'UI/UX design & prototyping', slug: '/services/multimedia/ui-ux', category: 'Multimedia' },
      { name: 'Scenario-based elearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: 'QA test automation engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Dealer Management Software (DMS) UI/UX & Web portal',
        slug: 'automotive-dealer-management-software',
        metric: '60% Faster Intake',
        summary: 'Modernized dealership counter software with zero critical defects across 120+ European dealers.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Intake speed', value: '60% faster', desc: 'Customer check-in dropped from 8 minutes to under 3 minutes.' },
        { label: 'Technician ramp', value: '45% faster', desc: 'Accelerated EV powertrain certification time.' },
        { label: 'Defect rate', value: 'Zero critical', desc: 'Flawless commercial release across dealer networks.' }
      ],
      strategicGains: [
        'Streamlined service bay workflows through intuitive, tablet-first UI/UX.',
        'Eliminated physical equipment damage through risk-free 3D simulation training.',
        'Standardized manufacturing SOPs across international production facilities.'
      ]
    },
    technologiesAndStandards: {
      standards: ['OSHA safety standards', 'ISO 9001:2015 process control', 'OWASP top 10', 'SCORM & xAPI'],
      platforms: ['React/TypeScript', 'Three.js/WebGL', 'Cinema 4D', 'Docker', 'Cypress/Playwright']
    },
    faqs: [
      { question: 'Can you convert our existing 3D CAD engineering files into interactive learning simulations?', answer: 'Yes. We ingest standard CAD files (STEP, IGES, SolidWorks) and optimize them into lightweight WebGL and 3D animations that run smoothly in standard web browsers and mobile tablets.' }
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
    eyebrow: '',
    shortDescription: 'Technical product documentation, developer sandboxes, SaaS architectures, and cloud modernization.',
    heroHeadline: 'Scalable cloud engineering & customer enablement || For SaaS leaders',
    heroDescription: 'HexaLearn partners with B2B SaaS companies and software enterprises to build modern web applications, interactive product onboarding academies, developer sandboxes, and automated QA suites.',
    challenges: {
      heading: 'Driving rapid product adoption & reducing developer onboarding friction',
      description: 'SaaS companies spend millions acquiring users only to see high churn due to complex product interfaces, dry documentation, and slow customer onboarding cadences.',
      frictionPoints: [
        'High 30-day user drop-off caused by confusing product workflows and static text guides.',
        'Engineering bandwidth consumed by repetitive manual customer support and onboarding calls.',
        'Lack of automated regression suites slowing down production software releases.'
      ]
    },
    whatWeDeliver: {
      heading: 'Full-lifecycle SaaS acceleration',
      description: 'From core product engineering to customer education academies.',
      pillars: [
        {
          title: 'Interactive customer onboarding academies',
          description: 'LMS-powered learning hubs featuring interactive product walkthroughs, video tutorials, and certification tracks.',
          deliverables: ['Custom academy LMS instance', 'Interactive product simulators', 'Certified completion badges']
        },
        {
          title: 'Cloud-native SaaS product engineering',
          description: 'Scalable React/Node.js microservices architectures deployed on AWS ECS/Lambda with robust API gateways.',
          deliverables: ['Microservices codebase', 'GraphQL/REST APIs', 'Automated CI/CD pipelines']
        },
        {
          title: 'Automated QA & visual regression suites',
          description: 'Playwright and Cypress frameworks testing multi-browser user journeys on every Git pull request.',
          deliverables: ['Automated PR quality gates', 'Visual regression snapshots', 'Allure HTML test reports']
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
        solutionDelivered: 'Enterprise technical SEO, Generative Engine Optimization (GEO), and CRO funnels.',
        color: '#ffcd26'
      },
      {
        practiceName: 'QA & Quality Engineering',
        practiceSlug: '/services/qa-quality-engineering',
        industryNeed: 'CI/CD Automated Test Gates',
        solutionDelivered: 'End-to-end Playwright automation integrated into GitHub Actions/GitLab CI.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'LMS development & multi-tenant', slug: '/services/software/lms-development', category: 'Software' },
      { name: 'Motion graphics & visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia' },
      { name: 'Search & AI visibility (Enterprise SEO)', slug: '/services/marketing/enterprise-seo', category: 'Digital Marketing' },
      { name: 'QA test automation engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Global SaaS LMS automated regression suite',
        slug: 'automotive-dealer-management-software',
        metric: '28 Min Regression',
        summary: 'Cut QA regression cycle from 4 days to 28 minutes across 1,200 automated tests.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Feature adoption', value: '3.2x higher', desc: 'Increase in 30-day feature usage via interactive academy.' },
        { label: 'Release velocity', value: '4x faster', desc: 'Deployments enabled by automated CI/CD test gates.' },
        { label: 'Support deflection', value: '40% drop', desc: 'Reduction in tier-1 product support ticket volume.' }
      ],
      strategicGains: [
        'Accelerated customer time-to-value through self-serve digital onboarding.',
        'Eliminated late-stage production bugs with automated PR quality gates.',
        'Captured organic B2B search dominance across high-intent product keywords.'
      ]
    },
    technologiesAndStandards: {
      standards: ['AWS well-architected framework', 'OWASP top 10', 'REST/GraphQL APIs', 'ISO/IEC 27001:2022'],
      platforms: ['React/TypeScript', 'Node.js/Python', 'Playwright', 'AWS Lambda/ECS', 'PostgreSQL/Redis']
    },
    faqs: [
      { question: 'Can you integrate our customer academy directly into our SaaS product with Single Sign-On (SSO)?', answer: 'Yes. We embed learning widgets or full academies directly into your SaaS product using SAML 2.0, OAuth2, or JWT tokens, allowing users to learn seamlessly without a separate login.' }
    ],
    relatedIndustries: [
      { name: 'Education & EdTech', slug: '/industries/education-edtech', tagline: 'Curriculum platforms & learning tools' },
      { name: 'Banking & Financial Services (BFSI)', slug: '/industries/bfsi', tagline: 'Regulatory compliance & risk mitigation' }
    ]
  },

  // =========================================================================
  // 6. Education & EdTech
  // =========================================================================
  'education-edtech': {
    id: 'education-edtech',
    slug: 'education-edtech',
    name: 'Education & EdTech',
    eyebrow: '',
    shortDescription: 'K-12 and higher Ed digital curriculum, interactive authoring tools, Moodle LMS architectures, and LTI integrations.',
    heroHeadline: 'Scalable EdTech platforms & digital curriculum || For institutional learning',
    heroDescription: 'HexaLearn partners with HR & L&D of multinational organizations, global universities, leading publishers, and EdTech ventures to engineer interactive learning widgets, modernize legacy curriculum, build bespoke authoring tools, and scale 3rd Party LMS & Moodle platforms.',
    challenges: {
      heading: 'Modernizing legacy curriculum & scaling for high-concurrency student involvement',
      description: 'Educational institutions and publishers must deliver engaging, accessible STEM learning experiences that work seamlessly across Chromebooks, iPads, and diverse institutional LMS environments.',
      frictionPoints: [
        'Obsolete/Defunct legacy courseware threatening commercial viability/usability.',
        'Moodle LMS database crashes during synchronized state-wide exam hours.',
        'High cost of re-authoring thousands of interactive assets and smart assessments.'
      ]
    },
    whatWeDeliver: {
      heading: 'Comprehensive EdTech solutions',
      description: 'Built for pedagogical engagement, institutional scale, and standards conformance.',
      pillars: [
        {
          title: 'Catalog modernization & Flash-to-HTML5 factory',
          description: 'Industrialized conversion pipeline transforming legacy Flash assets into responsive, touch-friendly HTML5 widgets.',
          deliverables: ['7,400+ converted modules', 'Responsive viewport sizing', 'Chromebook/ipad optimization']
        },
        {
          title: 'High-concurrency Moodle & LMS architecture',
          description: 'Custom Moodle Workplace themes, bespoke grading plugins, and auto-scaling AWS infrastructure.',
          deliverables: ['Custom Moodle 4.X theme', 'Redis caching & aurora MySQL cluster', 'LTI 1.3 advantage integration']
        },
        {
          title: 'Interactive STEM & WebGL learning engines',
          description: 'Custom interactive physics simulations, chemistry lab widgets, and math equation builders.',
          deliverables: ['WebGL 3D interaction Canvas', 'Touch-optimized mobile UI', 'SCORM & xAPI telemetry wrappers']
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
        solutionDelivered: '2D/3D character animations, scientific schematics, and interactive infographics.',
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
        industryNeed: 'WCAG, ADA, and 508 compliance audits',
        solutionDelivered: 'Chromebook and iPad device testing labs with certified VPAT documentation.',
        color: '#10b981'
      }
    ],
    serviceLinks: [
      { name: 'Content & flash modernization', slug: '/services/elearning/content-conversion', category: 'eLearning' },
      { name: 'Moodle development & customization', slug: '/services/software/moodle', category: 'Software' },
      { name: 'Course authoring tool development', slug: '/services/software/authoring-tools', category: 'Software' },
      { name: 'Learning technology development', slug: '/services/software/learning-technology', category: 'Software' },
      { name: 'Accessibility & WCAG compliance', slug: '/services/elearning/accessibility', category: 'eLearning' }
    ],
    caseStudyLinks: [
      {
        title: 'Transitioning to fully responsive courses with dominKnow | One',
        slug: 'responsive-courses-dominknow-one',
        metric: '100% Multi-Device Parity',
        summary: 'Evaluated authoring platforms and developed working dominKnow | One POC for a top-tier research university.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Modules converted', value: '7,400+', desc: 'Complete legacy curriculum catalog modernized.' },
        { label: 'Device parity', value: '100%', desc: 'Flawless execution on chromebooks, ipads, and pcs.' },
        { label: 'Load time', value: '68% faster', desc: 'Reduction in Moodle page load times under high exam concurrency.' }
      ],
      strategicGains: [
        'Rescued valuable educational IP without expensive ground-up re-authoring.',
        'Enabled multi-district deployment through standard LTI 1.3 advantage interoperability.',
        'Guaranteed universal student inclusion through certified WCAG, ADA, and 508 compliance.'
      ]
    },
    technologiesAndStandards: {
      standards: ['LTI 1.3 Advantage', 'SCORM 1.2/2004', 'cmi5', 'WCAG, ADA, and 508 compliance'],
      platforms: ['CoCraft', 'Moodle LMS/Workplace', 'Canvas', 'TypeScript/HTML5 Canvas', 'AWS Aurora']
    },
    faqs: [
      { question: 'Can your learning modules distribute to multiple school district LMSs like Canvas and Blackboard?', answer: 'Yes. We build LTI 1.3 Advantage packages and cmi5 integrations that allow central hosting of content while securely streaming into hundreds of external university and K-12 LMS portals.' }
    ],
    relatedIndustries: [
      { name: 'Technology & Software', slug: '/industries/technology-software', tagline: 'Saas architectures & developer enablement' },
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
    eyebrow: '',
    shortDescription: 'Product knowledge interactive guides, retail management software, brand multimedia, and POS training.',
    heroHeadline: 'High-impact mobile microlearning & POS simulations || For retail & consumer brands',
    heroDescription: 'HexaLearn helps global retail brands, franchise networks, and consumer goods companies onboard high-turnover frontline staff rapidly, communicate seasonal product launches, and elevate store customer experience.',
    challenges: {
      heading: 'Overcoming high frontline turnover & fragmented store execution',
      description: 'Retail leaders struggle with high store associate turnover, rapid seasonal product changes, and inconsistent customer service execution across hundreds of geographically dispersed retail stores.',
      frictionPoints: [
        'High associate turnover requiring constant, repetitive, non-engaging, and non-measurable onboarding training.',
        'Field store workers lacking access to desktop training computers.',
        'Delayed product knowledge rollout during critical holiday shopping windows.'
      ]
    },
    whatWeDeliver: {
      heading: 'Mobile-first retail learning solutions',
      description: 'Engineered for fast-paced store environments and mobile devices.',
      pillars: [
        {
          title: 'Mobile microlearning & swipeable product guides',
          description: '2-to-3 minute bite-sized mobile modules teaching product features, selling points, and up-selling techniques.',
          deliverables: ['Mobile-first HTML5 micro-cards', 'Interactive selling simulations', 'Spaced retention nudges']
        },
        {
          title: 'POS & store operations simulations',
          description: 'Interactive checkout simulations and inventory scanning practice that prepare new hires before their first shift.',
          deliverables: ['POS interactive simulators', 'Inventory handling SOP guides', 'Loss prevention scenarios']
        },
        {
          title: 'Brand multimedia & visual merchandising',
          description: 'High-energy video guides and 3D visual merchandising plans demonstrating exact shelf layout standards.',
          deliverables: ['Visual merchandising 3D guides', 'Store associate video series', 'Retina product guides']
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
        industryNeed: 'SEO & eCommerce Conversion',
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
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning', category: 'eLearning' },
      { name: 'eLearning media production', slug: '/services/multimedia/elearning-media', category: 'Multimedia' },
      { name: 'Animated explainer videos', slug: '/services/multimedia/explainer-videos', category: 'Multimedia' },
      { name: 'Conversion & growth optimization (CRO)', slug: '/services/marketing/cro', category: 'Digital Marketing' }
    ],
    caseStudyLinks: [
      {
        title: 'Systems training program for new employee onboarding',
        slug: 'systems-training-employee-onboarding',
        metric: 'Risk-Free Simulations',
        summary: 'Designed role-based Storyline simulations with Bronze, Silver, and Gold certification pathways for Amazon.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Onboarding speed', value: '60% faster', desc: 'Associate time-to-productivity reduced from 2 weeks to 4 days.' },
        { label: 'Completion rate', value: '94%', desc: 'Voluntary mobile microlearning completion across retail stores.' },
        { label: 'Cross-sell lift', value: '22% increase', desc: 'Uptick in promotional product cross-selling post-training.' }
      ],
      strategicGains: [
        'Standardized brand customer experience across international franchise networks.',
        'Eliminated off-the-floor classroom training hours, returning associates to customer service.',
        'Rapidly deployed seasonal product updates simultaneously across thousands of stores.'
      ]
    },
    technologiesAndStandards: {
      standards: ['Mobile PWA standards', 'SCORM 1.2/2004', 'xAPI telemetry', 'WCAG, ADA, and 508 compliance'],
      platforms: ['CoCraft', 'React PWA', 'AWS CloudFront', 'BrowserStack mobile farm']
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
    eyebrow: '',
    shortDescription: 'High-consequence safety simulations, logistics tracking UI/UX, multi-modal fleet onboarding, and OSHA training.',
    heroHeadline: 'Mission-critical safety simulations & operational learning || For global logistics networks',
    heroDescription: 'HexaLearn develops interactive simulation & scenario-based safety training, equipment simulations, and operational software portals for global freight forwarders, maritime hubs, and warehouse distribution networks.',
    challenges: {
      heading: 'Ensuring zero-defect safety across high-turnover frontline hubs',
      description: 'Logistics leaders must maintain strict safety compliance across hazardous warehouse environments, multi-modal cargo terminals, and international ground fleets without slowing fulfillment velocity.',
      frictionPoints: [
        'High rate of warehouse safety infractions and forklift operational accidents.',
        'Language and literacy variance across a diverse global frontline workforce.',
        'Dispersed terminals lacking centralized compliance verification and tracking.'
      ]
    },
    whatWeDeliver: {
      heading: 'Industrial logistics capabilities',
      description: 'Engineered for heavy operational environments and deskless workers.',
      pillars: [
        {
          title: 'Scenario-based hazardous operational simulations',
          description: 'Branching simulations covering hazardous cargo handling, forklift safety, and port crane operations.',
          deliverables: ['Branching decision scenarios', 'Multilingual audio tracks', 'Interactive hazard inspections']
        },
        {
          title: 'Offline-first mobile inspection & training apps',
          description: 'Responsive web and mobile applications engineered to cache content and sync data seamlessly in low-signal warehouse zones.',
          deliverables: ['Offline caching PWA', 'Automated sync pipelines', 'Real-time telemetry feeds']
        },
        {
          title: 'OSHA & port authority compliance verification',
          description: 'Audit-ready learning packages with granular xAPI telemetry capturing verification timestamps.',
          deliverables: ['SCORM 2004 packages', 'Automated certificate engines', 'Executive compliance dashboards']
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
        solutionDelivered: 'Bespoke equipment vector graphics and studio-mastered voiceover in 40+ languages.',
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
      { name: 'Custom learning development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Scenario-based elearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning', category: 'eLearning' },
      { name: 'SCORM & xAPI telemetry engineering', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'QA mobile & Web application QA', slug: '/services/qa/app-testing', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Enterprise safety & multi-modal logistics simulation suite',
        slug: 'global-logistics-compliance-simulation',
        metric: '10,000+ Personnel Trained',
        summary: 'Standardized safety compliance across 24 regional terminals with zero regulatory audit defects.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Personnel trained', value: '10,000+', desc: 'Operational workforce across 24 international logistics hubs.' },
        { label: 'Audit clearance', value: '100%', desc: 'First-time clearance on subsequent regulatory safety inspections.' },
        { label: 'Onboarding time', value: '45% faster', desc: 'Reduced time-to-certification for new ramp personnel.' }
      ],
      strategicGains: [
        'Standardized critical safety protocols across maritime, air cargo, and ground terminals.',
        'Eliminated classroom logistical overhead through mobile-accessible microlearning.',
        'Delivered real-time executive compliance dashboards to regional safety vice presidents.'
      ]
    },
    technologiesAndStandards: {
      standards: ['OSHA compliance', 'DOT/Maritime safety regulations', 'SCORM 2004', 'xAPI IEEE 9274.1.1', 'ISO 9001:2015'],
      platforms: ['HTML5/React Canvas', 'CoCraft Engine', 'xAPI dispatcher', 'SCORM Cloud']
    },
    faqs: [
      { question: 'How do you handle training delivery in warehouses with weak wi-fi or cellular signal?', answer: 'We engineer offline-first Progressive Web Applications (PWAs) that cache course assets locally on ruggedized tablets, allow full offline interaction, and automatically batch-sync xAPI completion data once connectivity is restored.' }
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
    eyebrow: '',
    shortDescription: 'Plant operations 3D animations, OSHA safety training, power grid SOPs, and hazard assessment modules.',
    heroHeadline: 'High-fidelity 3D simulations & plant safety systems || For energy & utilities leaders',
    heroDescription: 'HexaLearn designs immersive 3D mechanical simulations, high-voltage switching decision modules, and regulatory compliance portals for power generation, renewable energy, and public utility organizations.',
    challenges: {
      heading: 'Training for zero-tolerance high-hazard infrastructure environments',
      description: 'Power grid operators, turbine technicians, and substation engineers operate in environments where a single procedural error can cause catastrophic outages or severe physical injury.',
      frictionPoints: [
        'High danger and severe financial impact of on-the-job trial and error on active electrical substations.',
        'Retiring veteran workforce taking decades of unwritten operational knowledge with them.',
        'Strict NERC/FERC/OSHA compliance reporting and mandatory recertification cycles.'
      ]
    },
    whatWeDeliver: {
      heading: 'Critical infrastructure solutions',
      description: 'High-fidelity technical accuracy combined with rigorous safety pedagogy.',
      pillars: [
        {
          title: 'Substation & high-voltage 3D simulations',
          description: 'Photorealistic 3D interactive simulations allowing technicians to practice Lockout/Tagout (LOTO) and switching sequences safely.',
          deliverables: ['3D substation walkthroughs', 'Interactive switchgear simulators', 'Safety protocol assessments']
        },
        {
          title: 'SOP knowledge capture & modernization',
          description: 'Transforming legacy paper manuals into searchable digital job aids and interactive video procedures.',
          deliverables: ['Digital standard operating procedures', 'Technician job aids', 'Interactive schematics']
        },
        {
          title: 'NERC/OSHA compliance automation',
          description: 'Automated recertification workflows, timestamped audit logs, and executive compliance dashboards.',
          deliverables: ['Compliance certification suites', 'Immutable audit trails', 'LMS recertification logic']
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
      { name: 'Scenario-based elearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: '3D product & industrial animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'SCORM & xAPI telemetry engineering', slug: '/services/elearning/scorm-xapi', category: 'eLearning' },
      { name: 'QA test automation engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Enterprise safety & multi-modal logistics simulation suite',
        slug: 'global-logistics-compliance-simulation',
        metric: '100% Audit Clearance',
        summary: 'Delivered zero-defect safety compliance suites across distributed high-hazard operational hubs.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Safety violations', value: 'Zero', desc: 'Zero real-world safety deviations recorded in post-training audits.' },
        { label: 'Knowledge transfer', value: '100% captured', desc: 'Legacy substation SOPs preserved into interactive digital formats.' },
        { label: 'Compliance audit', value: 'Audit-ready', desc: 'Instantaneous NERC and OSHA regulatory verification reporting.' }
      ],
      strategicGains: [
        'Mitigated life-safety hazards through risk-free virtual high-voltage switching practice.',
        'Captured critical institutional knowledge before senior engineer retirements.',
        'Streamlined annual regulatory recertification across regional utility crews.'
      ]
    },
    technologiesAndStandards: {
      standards: ['NERC/FERC standards', 'OSHA 1910.269 electrical safety', 'ISO 9001:2015', 'SCORM & xAPI'],
      platforms: ['CoCraft 3D', 'Three.js/WebGL', 'React/TypeScript', 'SCORM Cloud']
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
    eyebrow: '',
    shortDescription: 'Consultant onboarding academies, client methodology interactive guides, leadership development, and digital marketing.',
    heroHeadline: 'Consultant capability acceleration & methodology portals || For professional services',
    heroDescription: 'HexaLearn empowers global management consultancies, accounting firms, and legal advisory enterprises to onboard junior practitioners rapidly, codify proprietary methodologies, and capture digital market authority.',
    challenges: {
      heading: 'Scaling proprietary advisory methodologies across global practices',
      description: 'Consultancies win business based on intellectual capital. When new consultants take months to master proprietary frameworks, project billability, and client satisfaction suffer.',
      frictionPoints: [
        'Lengthy ramp time for newly hired analysts and lateral partners to master proprietary frameworks.',
        'Inconsistent delivery quality across decentralized regional consulting offices.',
        'Lack of authoritative digital thought leadership to nurture executive C\u2011suite prospects.'
      ]
    },
    whatWeDeliver: {
      heading: 'Professional services solutions',
      description: 'Codifying expertise into high-retention digital learning and market authority.',
      pillars: [
        {
          title: 'Consultant onboarding & methodology academies',
          description: 'Interactive case-study learning paths where consultants apply firm methodologies to realistic client scenarios.',
          deliverables: ['Consultant onboarding pathways', 'Interactive client case simulators', 'Executive evaluation rubrics']
        },
        {
          title: 'Proprietary methodology portals & toolkits',
          description: 'Secure digital toolkits providing consultants with instant access to benchmark data, slide templates, and financial models.',
          deliverables: ['Custom method Web portals', 'Searchable benchmark engines', 'Secure role-based access']
        },
        {
          title: 'Executive thought leadership & inbound SEO',
          description: 'High-impact whitepapers, research benchmarking reports, and technical SEO positioning partners as industry authorities.',
          deliverables: ['Executive industry whitepapers', 'C-Suite lead generation landing pages', 'Technical B2B SEO']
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
      { name: 'Content & thought leadership', slug: '/services/marketing/content-strategy', category: 'Digital Marketing' },
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' },
      { name: 'Motion graphics & visual FX', slug: '/services/multimedia/motion-graphics', category: 'Multimedia' }
    ],
    caseStudyLinks: [
      {
        title: 'Mobile health digital platform & clinical learning architecture',
        slug: 'healthcare-mobile-health-platform',
        metric: '3.2x Adoption',
        summary: 'Streamlined complex methodological frameworks into intuitive digital user experiences.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Time-to-billable', value: '40% faster', desc: 'Accelerated consultant onboarding and project readiness.' },
        { label: 'Course completion', value: '88% rate', desc: 'High voluntary completion on methodology learning paths.' },
        { label: 'Lead generation', value: '1,400+ leads', desc: 'Executive downloads generated from research thought leadership.' }
      ],
      strategicGains: [
        'Codified firm intellectual property into reusable, scalable digital training assets.',
        'Standardized client deliverable quality across all international consulting offices.',
        'Established dominant search visibility for high-intent corporate advisory searches.'
      ]
    },
    technologiesAndStandards: {
      standards: ['ISO/IEC 27001:2022 data privacy', 'SOC 2 ready', 'WCAG, ADA, and 508 compliance', 'SCORM & xAPI'],
      platforms: ['React/TypeScript', 'HubSpot CMS', 'Custom LMS architectures', 'AWS S3/CloudFront']
    },
    faqs: [
      { question: 'How do you protect our firm’s proprietary consulting frameworks and client data?', answer: 'We operate under strict mutual Non-Disclosure Agreements (NDAs), ISO/IEC 27001:2022 certified data security procedures, and isolated infrastructure environments ensuring your intellectual capital remains 100% proprietary.' }
    ],
    relatedIndustries: [
      { name: 'Banking & Financial Services (BFSI)', slug: '/industries/bfsi', tagline: 'Regulatory compliance & risk mitigation' },
      { name: 'Technology & Software', slug: '/industries/technology-software', tagline: 'Saas architectures & developer enablement' }
    ]
  },

  // =========================================================================
  // 11. Aviation, Aerospace & Defence
  // =========================================================================
  'aviation-aerospace': {
    id: 'aviation-aerospace',
    slug: 'aviation-aerospace',
    name: 'Aviation, Aerospace, & Defence',
    eyebrow: '',
    shortDescription: 'Cockpit navigation software UI/UX, avionics simulations, FAA/EASA flight crew compliance, and high-precision optics training.',
    heroHeadline: 'Mission-critical aviation software & flight simulations || For aerospace & defence',
    heroDescription: 'HexaLearn partners with international aviation companies, aerospace manufacturers, and navigation software providers to design interactive flight operations simulations, avionics training, and FAA/EASA compliance architectures.',
    challenges: {
      heading: 'Delivering zero-tolerance precision in high-risk flight & navigation operations',
      description: 'Flight crews, maintenance engineers, and air traffic controllers operate under rigorous international oversight (FAA, EASA, and ICAO) where procedural errors carry catastrophic risk.',
      frictionPoints: [
        'High cost and scheduling bottlenecks for physical flight simulator time.',
        'Rapidly changing cockpit avionics and Electronic Flight Bag (EFB) Software updates.',
        'Strict regulatory recertification mandates across international multi-fleet crew bases.',
        'High-density technical manuals requiring rapid on-demand digital lookup.'
      ]
    },
    whatWeDeliver: {
      heading: 'Aviation & defence capabilities',
      description: 'Engineered for high-stakes operational accuracy and international safety compliance.',
      pillars: [
        {
          title: 'Interactive avionics & flight SOP simulators',
          description: 'Branching cockpit scenario modules and procedural trainers for pre-flight checklist and emergency protocol mastery.',
          deliverables: ['Cockpit navigation simulators', 'EFB digital workflow guides', 'Emergency triage scenarios']
        },
        {
          title: '3D aerospace & mechanical animations',
          description: 'Photorealistic 3D animations of aircraft turbine mechanics, optical systems, and hydraulic maintenance procedures.',
          deliverables: ['Turbine teardown 3D models', 'Avionics wiring schematics', 'Steiner precision optics SOPs']
        },
        {
          title: 'FAA/EASA regulatory compliance engines',
          description: 'Granular xAPI tracking suites capturing pilot recertification timestamps with verifiable audit trails.',
          deliverables: ['FAA Part 121/135 compliance', 'Granular flight crew telemetry', 'Immutable recertification dashboards']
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
        solutionDelivered: 'Technical whitepapers, aviation search visibility, and defence procurement inbound SEO.',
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
      { name: 'Custom learning development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Scenario-based elearning', slug: '/services/elearning/scenario-based', category: 'eLearning' },
      { name: '3D product & industrial animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'QA test automation engineering', slug: '/services/qa/test-automation', category: 'QA' }
    ],
    caseStudyLinks: [
      {
        title: 'Global aviation & flight navigation training architecture',
        slug: 'systems-training-employee-onboarding',
        metric: 'Zero Failure Rate',
        summary: 'Engineered high-fidelity navigation and procedural training simulations for international flight crews.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Simulation accuracy', value: '100%', desc: 'Exact parity with FAA/EASA cockpit operating standards.' },
        { label: 'Recertification time', value: '45% faster', desc: 'Accelerated flight crew annual recertification cycles.' },
        { label: 'Safety compliance', value: 'Audit-proof', desc: 'Full compliance telemetry across distributed flight bases.' }
      ],
      strategicGains: [
        'Reduced costly physical simulator hours through browser-based pre-training.',
        'Standardized emergency procedures across multi-aircraft global fleets.',
        'Enabled offline mobile access for flight crews during international layovers.'
      ]
    },
    technologiesAndStandards: {
      standards: ['FAA part 121/135', 'EASA aircrew standards', 'ISO 9001:2015', 'SCORM & xAPI IEEE'],
      platforms: ['React/TypeScript', 'Three.js/WebGL', 'CoCraft Engine', 'Offline PWA']
    },
    faqs: [
      { question: 'Can your aviation training simulations run on crew tablets without wi-fi in flight?', answer: 'Yes. We engineer offline-first Progressive Web Applications (PWAs) that cache all navigation diagrams, 3D models, and assessment modules locally on iPads and ruggedized tablets, auto-syncing completion logs when reconnected.' }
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
    name: 'Real Estate, Construction, & Infrastructure',
    eyebrow: '',
    shortDescription: 'Broker onboarding academies, building materials 3D guides, urban development portals, and jobsite OSHA safety modules.',
    heroHeadline: 'Global property academies & building simulations || For construction & real estate',
    heroDescription: 'HexaLearn supports global real estate organizations, building product manufacturers, and international development agencies with agent onboarding programs, 3D architectural guides, and jobsite safety procedures.',
    challenges: {
      heading: 'Empowering dispersed broker networks and enforcing construction jobsite safety',
      description: 'Real estate enterprises and building material manufacturers manage thousands of independent brokers and jobsite contractors across disparate regional jurisdictions.',
      frictionPoints: [
        'High turnover among independent real estate agents requiring continuous onboarding.',
        'Severe jobsite fall and machinery hazards requiring verified OSHA training.',
        'Complex architectural and composite material installation specifications.'
      ]
    },
    whatWeDeliver: {
      heading: 'Real estate & construction solutions',
      description: 'Combining broker enablement with industrial jobsite compliance.',
      pillars: [
        {
          title: 'Broker & agent onboarding academies',
          description: 'Mobile learning paths teaching property valuation, client negotiation, and regulatory disclosure compliance.',
          deliverables: ['Agent onboarding pathways', 'Interactive closing simulators', 'Mobile micro-certificates']
        },
        {
          title: '3D building material & installation guides',
          description: 'Photorealistic 3D visualizers demonstrating correct composite material installation, roofing, and insulation techniques.',
          deliverables: ['3D building envelope visuals', 'Interactive installation SOPs', 'Contractor job aids']
        },
        {
          title: 'Jobsite OSHA safety & heavy equipment simulators',
          description: 'Multi-language mobile modules covering scaffolding safety, fall protection, and crane operations.',
          deliverables: ['OSHA jobsite safety suites', 'Bilingual audio tracks', 'Automated verification feeds']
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
      { name: 'Custom learning development', slug: '/services/elearning/custom-elearning', category: 'eLearning' },
      { name: 'Microlearning & bite-sized content', slug: '/services/elearning/microlearning', category: 'eLearning' },
      { name: '3D product & industrial animation', slug: '/services/multimedia/3d-animation', category: 'Multimedia' },
      { name: 'Custom software development', slug: '/services/software/custom-software', category: 'Software' }
    ],
    caseStudyLinks: [
      {
        title: 'Global real estate network agent academy & compliance suite',
        slug: '300-course-conversion-retail',
        metric: '92% Completion Rate',
        summary: 'Streamlined international broker onboarding across 550+ premier real estate member firms.'
      }
    ],
    outcomes: {
      highlights: [
        { label: 'Broker ramp', value: '50% faster', desc: 'Accelerated time-to-first-closing for newly affiliated agents.' },
        { label: 'Jobsite incidents', value: '38% drop', desc: 'Reduction in jobsite safety infractions post-training.' },
        { label: 'Mobile adoption', value: '94%', desc: 'Voluntary mobile course completion across field contractors.' }
      ],
      strategicGains: [
        'Standardized brand service standards across international affiliate networks.',
        'Preserved intellectual capital in complex building material specifications.',
        'Mitigated worker liability risks with auditable mobile compliance tracking.'
      ]
    },
    technologiesAndStandards: {
      standards: ['OSHA 1926 construction standards', 'ISO 9001:2015', 'WCAG, ADA, and 508 compliance', 'SCORM & xAPI'],
      platforms: ['React/TypeScript', 'HubSpot/Salesforce sync', 'AWS CloudFront', 'BrowserStack mobile']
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
