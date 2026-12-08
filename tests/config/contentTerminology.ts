/**
 * HexaLearn Enterprise Website Quality Gate — Content Terminology Exceptions & Approved Terms Dictionary
 * Centralized Single Source of Truth for Approved Acronyms, Brand Names, Technical Terms,
 * Industry Labels, Controlled Terminology Taxonomy, Prohibited Terms, and Claim Rules.
 *
 * Used by:
 *  - CASE-TITLE-001 (Sentence Case QA Standard)
 *  - CONTENT-DISCIPLINE-* (Content Integrity QA)
 *  - BRAND-TERMINOLOGY-* (Brand Standards QA)
 *  - TECHNICAL-TERMINOLOGY-* (Technical Consistency QA)
 *  - CROSS-PAGE-CONSISTENCY-* (Cross-Page Consistency QA)
 */

// 1. Approved Acronyms & Standards
export const APPROVED_ACRONYMS: readonly string[] = [
  'AI',
  'AICC',
  'API',
  'APAC',
  'AWS',
  'BFSI',
  'CI/CD',
  'CRO',
  'CTO',
  'DOM',
  'EdTech',
  'EMEA',
  'EU',
  'GDPR',
  'GCP',
  'HIPAA',
  'HR',
  'HTML5',
  'IEC',
  'IoT',
  'ISMS',
  'ISO',
  'JSON',
  'K-12',
  'L&D',
  'LLM',
  'LLMs',
  'LMS',
  'LXD',
  'MSA',
  'NDA',
  'OWASP',
  'QA',
  'QMS',
  'RAG',
  'REST',
  'SaaS',
  'SAM',
  'SCORM',
  'SEO',
  'SME',
  'SMEs',
  'SOC',
  'SOC 2',
  'STEM',
  'TLS',
  'UAE',
  'UI',
  'UI/UX',
  'UK',
  'US',
  'USA',
  'UX',
  'VP',
  'VPAT',
  'WCAG',
  'WebGL',
  'xAPI'
];

// 2. Approved Brand & Product Terms
export const APPROVED_BRANDS: readonly string[] = [
  'HexaLearn',
  'Hexa Studio',
  'Amazon',
  'Appium',
  'Articulate',
  'Articulate 360',
  'Canvas',
  'Captivate',
  'Cornerstone',
  'Cypress',
  'Docker',
  'GitHub',
  'GitLab',
  'Google',
  'JavaScript',
  'Kubernetes',
  'Microsoft',
  'Moodle',
  'Newman',
  'Node.js',
  'Playwright',
  'PostgreSQL',
  'Postman',
  'Python',
  'React',
  'Redis',
  'Rise',
  'Selenium',
  'Storyline',
  'Three.js',
  'Totara',
  'TypeScript',
  'WordPress'
];

// 3. Approved Technical Terms & Formats
export const APPROVED_TECH_TERMS: readonly string[] = [
  'eLearning',
  'Microlearning',
  'Web',
  'Web Applications',
  'cmi5',
  'DevOps',
  'FinTech',
  'Microservices',
  'Pharma',
  '2D/3D',
  '360-Degree',
  'Bloom\'s',
  'GraphQL'
];

// 4. Approved Industry Terminology (used in specific standalone or multi-token contexts)
export const APPROVED_INDUSTRY_TERMS: readonly string[] = [
  'BFSI',
  'Banking',
  'Healthcare',
  'Life Sciences',
  'Media & Entertainment',
  'Retail',
  'E-commerce',
  'Manufacturing',
  'Industrial Engineering',
  'Industrial Operations',
  'Consumer Goods',
  'Higher Ed',
  'Publishing',
  'Energy',
  'Oil & Gas',
  'Utilities',
  'Professional Services',
  'Aerospace',
  'Aviation',
  'Telecommunications',
  'Pharmaceutical',
  'Consulting'
];

// 5. Approved Complete Phrases (Evaluated exactly before individual words)
export const APPROVED_PHRASES: readonly string[] = [
  // Industry & Vertical Labels
  'BFSI & Banking',
  'Banking & Financial Services',
  'Banking & Financial Services (BFSI)',
  'Financial Services & Banking',
  'Healthcare & Life Sciences',
  'Healthcare & Pharma',
  'Pharmaceutical & Clinical Research',
  'Manufacturing & Industrial Operations',
  'Automotive & Mobility',
  'Retail, E-commerce & Consumer Goods',
  'Higher Education & Academic Publishing',
  'Software, SaaS & Technology',
  'Technology & Software',
  'Energy, Renewables & Utilities',
  'Telecommunications & Media',
  'Aviation, Aerospace & Defense',
  'Aviation, Aerospace, & Defense',
  'Real Estate, Construction, & Infrastructure',
  'Real Estate, Construction & Infrastructure',
  'Real Estate & Infrastructure',
  'Professional & Legal Services',
  'Professional Services',
  'Professional Services & Consulting',
  'Education & EdTech',
  'Publishing & EdTech',
  'Logistics & Supply Chain',
  'Automotive & Manufacturing',
  'Energy & Utilities',
  'Media & Entertainment',
  'Technology & Enterprise SaaS',
  'Manufacturing & Industrial Engineering',
  'Retail & Consumer',
  'Retail & Consumer Goods',
  'Education, Higher Ed & Publishing',
  'Education, Higher Ed & EdTech',
  'Energy, Oil & Gas Utilities',
  'Retail & E-commerce',
  'Retail & FMCG',
  'Fire & Safety',
  'Legal & Compliance',
  'Higher Education & Research',
  'Global Technology & Retail',
  'Transformation Spotlight',

  // Official Canonical Service Names & Capabilities
  'eLearning & LXD',
  'Software Engineering',
  'Multimedia',
  'Digital Growth',
  'Quality Assurance',
  'eLearning & LXD Services',
  'Software Engineering Services',
  'Software Engineering Capabilities',
  'Digital Growth Services',
  'Quality Assurance Services',
  'Multimedia Services',

  // Service Offerings & Engineering Titles
  'AI & Machine Learning',
  'Enterprise AI & Machine Learning',
  'SCORM & xAPI',
  'SCORM & xAPI Telemetry',
  'Gamified Learning & Serious Games',
  '360-Degree Interactive Learning',
  'Learning Experience Design (LXD)',
  'Custom eLearning Development',
  'Scenario-Based eLearning',
  'Blended Learning Solutions',
  'Custom Software Development',
  'Enterprise Web Applications',
  'Cross-Platform Mobile Apps',
  'Cloud Architecture & DevOps',
  'API Engineering & Integration',
  'Legacy System Modernization',
  'Custom LMS & Learning Portals',
  '2D/3D Technical Animation',
  'Corporate Motion Graphics',
  'Interactive Media & Simulations',
  'Instructional Video Production',
  'Enterprise Technical SEO',
  'B2B Content & Strategy',
  'Conversion Rate Optimization (CRO)',
  'Automated QA & CI/CD Testing',
  'WCAG 2.1 AA Accessibility QA',
  'Performance & Concurrency Profiling',
  'Application Security & OWASP Audits',
  'Cross-LMS & Multi-Device Course QA',

  // Case Studies & Trust Labels
  'Amazon Transportation ATROPS Training',
  'Global Pharma GCP Regulatory Compliance',
  'Tier-1 Banking Microservices Transformation',
  'Multinational Retail Frontline Onboarding',
  'Industrial IoT Digital Twin Simulation',
  'Enterprise SaaS WCAG 2.1 AA Remediations',
  'Higher Ed STEM Gamified Interactive Lab',

  // Standards, Compliance & Legal
  'HexaLearn Solutions Private Limited',
  'ISO 9001:2015',
  'ISO/IEC 27001:2022',
  'ISO 27001:2022',
  'WCAG 2.1 AA',
  'WCAG 2.2 AA',
  'Section 508',
  'VPAT 2.4',
  'SCORM 1.2',
  'SCORM 2004',
  'Fortune 500',
  'Terms of Service',
  'Privacy Policy'
];

/**
 * Official Service Names Taxonomy (Governance Standard)
 * The 5 canonical service categories for HexaLearn:
 * 1. eLearning & LXD
 * 2. Software Engineering
 * 3. Multimedia
 * 4. Digital Growth
 * 5. Quality Assurance
 */
export const OFFICIAL_SERVICE_NAMES: readonly string[] = [
  'eLearning & LXD',
  'Software Engineering',
  'Multimedia',
  'Digital Growth',
  'Quality Assurance'
];

export type OfficialServiceName = (typeof OFFICIAL_SERVICE_NAMES)[number];

/**
 * 6. Structured Taxonomy & Prohibited Terms Mapping for Machine Validation
 */
export interface ControlledTermRule {
  id: string;
  category: 'REQUIRED' | 'PREFERRED' | 'CONTEXT_DEPENDENT' | 'PROHIBITED';
  concept: string;
  approvedForm: string;
  pattern: RegExp;
  recommendation: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
}

export const CONTROLLED_TERMINOLOGY_RULES: readonly ControlledTermRule[] = [
  // A. Brand Casing Standard (AGENTS.md & Brand Standard)
  {
    id: 'BRAND-NAME-001',
    category: 'REQUIRED',
    concept: 'Company Brand Name',
    approvedForm: 'HexaLearn',
    pattern: /\b(?:Hexalearn|HEXAlearn|hexalearn|Hexa\s+Learn)\b(?![.@/\w-])/i,
    recommendation: 'The company name must always be formatted with exact CamelCase as "HexaLearn" (Capital H and Capital L).',
    severity: 'CRITICAL'
  },
  // B. eLearning Spelling Standard
  {
    id: 'TERM-ELEARNING-001',
    category: 'REQUIRED',
    concept: 'eLearning Spelling',
    approvedForm: 'eLearning',
    pattern: /\b(?:Elearning|E-learning|e-Learning|elearning|E-Learning)\b/,
    recommendation: 'Always format as "eLearning" (small "e" with capital "L"), never hyphenated or fully lowercased/uppercased.',
    severity: 'HIGH'
  },
  // C. Microlearning Spelling Standard
  {
    id: 'TERM-MICROLEARNING-001',
    category: 'REQUIRED',
    concept: 'Microlearning Spelling',
    approvedForm: 'Microlearning / microlearning',
    pattern: /\b(?:Micro-learning|micro-learning|Micro\s+learning|micro\s+learning)\b/i,
    recommendation: 'Always write as a single solid word: "Microlearning" or "microlearning".',
    severity: 'HIGH'
  },
  // D. ISO Security Standard
  {
    id: 'TERM-ISO-27001-001',
    category: 'REQUIRED',
    concept: 'Information Security Certification',
    approvedForm: 'ISO/IEC 27001:2022 (or ISO 27001:2022)',
    pattern: /\bISO\s*27001\b(?!\s*:\s*2022|\s*\/\s*IEC)/i,
    recommendation: 'Use the official versioned standard name: "ISO/IEC 27001:2022" or "ISO 27001:2022".',
    severity: 'MEDIUM'
  },
  // E. ISO Quality Standard
  {
    id: 'TERM-ISO-9001-001',
    category: 'REQUIRED',
    concept: 'Quality Management Certification',
    approvedForm: 'ISO 9001:2015',
    pattern: /\bISO\s*9001\b(?!\s*:\s*2015)/i,
    recommendation: 'Specify the versioned standard name: "ISO 9001:2015".',
    severity: 'MEDIUM'
  },
  // F. Prohibited AI Marketing Fluff & Exaggerations
  {
    id: 'PROHIBITED-FLUFF-001',
    category: 'PROHIBITED',
    concept: 'Generic AI Marketing Buzzwords',
    approvedForm: 'Precise, outcome-oriented enterprise wording',
    pattern: /\b(?:delve\s+into|unlock(?:ing)?\s+(?:the\s+power|synergy)|supercharge|game-changing|paradigm\s+shift|in\s+today's\s+fast-paced\s+world|seamlessly\s+integrate\s+cutting-edge)\b/i,
    recommendation: 'Avoid generic AI marketing buzzwords. Use concrete enterprise outcomes and precise engineering terminology.',
    severity: 'HIGH'
  },
  // G. Unverifiable Market Leader Claims
  {
    id: 'CLAIM-UNVERIFIED-001',
    category: 'PROHIBITED',
    concept: 'Unverifiable Superlative Claims',
    approvedForm: 'Evidence-backed capability description',
    pattern: /\b(?:best\s+in\s+the\s+world|unrivaled\s+#?1|world's\s+leading\s+provider|guaranteed\s+100%\s+roi|unmatched\s+in\s+the\s+industry)\b/i,
    recommendation: 'Never use unverified superlative claims. Frame capabilities in terms of verified standards and measurable enterprise outcomes.',
    severity: 'HIGH'
  },
  // H. Client / Partner Terminology
  {
    id: 'TERM-CLIENT-001',
    category: 'PREFERRED',
    concept: 'Client Relationship Terminology',
    approvedForm: 'enterprise clients / partners',
    pattern: /\b(?:offshore\s+body\s+shop|cheap\s+outsourc(?:ing|er)|customers\s+and\s+buyers)\b/i,
    recommendation: 'Refer to business relationships as "enterprise clients", "partners", or "global organizations".',
    severity: 'HIGH'
  },
  // I. QA & Testing Specificity
  {
    id: 'TERM-TESTING-001',
    category: 'CONTEXT_DEPENDENT',
    concept: 'Quality Assurance & Testing Terminology',
    approvedForm: 'Automated QA & CI/CD Testing / Cross-LMS Course QA / WCAG, ADA, and 508 compliance testing',
    pattern: /\b(?:bug\s+finding|generic\s+sanity\s+checks|test\s+validation\s+service)\b/i,
    recommendation: 'Use precise engineering testing terminology: "Automated QA & CI/CD Testing", "WCAG, ADA, and 508 compliance QA", or "Cross-LMS Course QA".',
    severity: 'MEDIUM'
  },
  // J. Invented Certification / Capability Claims
  {
    id: 'CLAIM-CERT-001',
    category: 'PROHIBITED',
    concept: 'Invented Compliance or Location Claims',
    approvedForm: 'Verified certifications (ISO/IEC 27001:2022, ISO 9001:2015, WCAG, ADA, and 508 compliance)',
    pattern: /\b(?:CMMI\s+Level\s+5|HIPAA\s+compliant\s+datacenter\s+facility|50\+\s+global\s+offices|presence\s+in\s+every\s+country)\b/i,
    recommendation: 'Only display verified institutional credentials: ISO/IEC 27001:2022, ISO 9001:2015, WCAG, ADA, and 508 compliance, and verified delivery locations.',
    severity: 'CRITICAL'
  },
  // K. HR System Terminology Standard (Prohibit HRIS acronym)
  {
    id: 'TERM-HR-SYSTEM-001',
    category: 'REQUIRED',
    concept: 'HR System Terminology Standard',
    approvedForm: 'HR system / HR systems',
    pattern: /\bHRIS\b/,
    recommendation: 'Use "HR system" or "HR systems" instead of the acronym "HRIS".',
    severity: 'HIGH'
  },
  // L. Accessibility Standard Reference Baseline (AGENTS.md)
  {
    id: 'TERM-A11Y-STANDARD-001',
    category: 'REQUIRED',
    concept: 'Accessibility Standards Reference Standard',
    approvedForm: 'WCAG, ADA, and 508 compliance',
    pattern: /\b(?:WCAG\s+2\.[12]\s+(?:Level\s+)?AA\s+(?:Compliance|Testing|Audits?)|WCAG\s+Compliance\s+Only)\b/i,
    recommendation: 'Standardize global accessibility copy to: "WCAG, ADA, and 508 compliance" (with Oxford comma and lowercase "and").',
    severity: 'HIGH'
  },
  // M. Suspicious Hardcoded Business Fact Copies (Fact Drift)
  {
    id: 'FACT-DRIFT-001',
    category: 'PREFERRED',
    concept: 'Hardcoded Experience Milestone',
    approvedForm: 'useBusinessFact("company.experience_years")',
    pattern: /\b(?:over\s+15\s+years|15\+\s+Years(?!\s+of\s+Experience)|more\s+than\s+15\s+years|16\+\s+years(?!\s+ago))\b/i,
    recommendation: 'Prefer consuming centrally managed business fact "company.experience_years" instead of ad-hoc hardcoded variations.',
    severity: 'MEDIUM'
  },
  {
    id: 'FACT-DRIFT-002',
    category: 'PREFERRED',
    concept: 'Hardcoded Enterprise Client Count',
    approvedForm: 'useBusinessFact("company.enterprise_clients")',
    pattern: /\b(?:over\s+120\s+clients|120\+\s+Clients|more\s+than\s+120\s+enterprise\s+clients|125\+\s+clients|130\+\s+clients)\b/i,
    recommendation: 'Prefer consuming centrally managed business fact "company.enterprise_clients".',
    severity: 'MEDIUM'
  },
  {
    id: 'FACT-DRIFT-003',
    category: 'PREFERRED',
    concept: 'Hardcoded Modules Count',
    approvedForm: 'useBusinessFact("learning.modules_created")',
    pattern: /\b(?:14,?000\+\s+modules|14,?300\+\s+modules|over\s+14,?000\s+modules|15,?000\+\s+modules)\b/i,
    recommendation: 'Prefer consuming centrally managed business fact "learning.modules_created" (14,306+).',
    severity: 'MEDIUM'
  },
  {
    id: 'FACT-DRIFT-004',
    category: 'PREFERRED',
    concept: 'Hardcoded Projects Delivered Count',
    approvedForm: 'useBusinessFact("company.projects_delivered")',
    pattern: /\b(?:7,?500\+\s+projects|7,?000\+\s+projects|over\s+7,?000\s+projects|7,?300\+\s+projects)\b/i,
    recommendation: 'Prefer consuming centrally managed business fact "company.projects_delivered" (7,290+).',
    severity: 'MEDIUM'
  },
  {
    id: 'FACT-DRIFT-005',
    category: 'PREFERRED',
    concept: 'Hardcoded Flash Conversion Count',
    approvedForm: 'useBusinessFact("learning.modules_converted")',
    pattern: /\b(?:7,?500\+\s+courses\s+converted|over\s+7,?000\s+legacy\s+courses)\b/i,
    recommendation: 'Prefer consuming centrally managed business fact "learning.modules_converted" (7,400+).',
    severity: 'MEDIUM'
  },
  {
    id: 'FACT-DRIFT-006',
    category: 'PREFERRED',
    concept: 'Hardcoded Corporate Geographic Reach List',
    approvedForm: 'useBusinessFact("company.global_regions")',
    pattern: /\b(?:across\s+India,\s+North\s+America,\s+EMEA,\s+(?:and\s+)?APAC|serving\s+India,\s+North\s+America,\s+EMEA,\s+(?:and\s+)?APAC)\b/i,
    recommendation: 'Corporate geographic reach is a governed business fact. Prefer consuming "company.global_regions" instead of hardcoding reusable corporate region lists.',
    severity: 'MEDIUM'
  },
  {
    id: 'TERM-GLOBAL-REACH-001',
    category: 'REQUIRED',
    concept: 'Global Reach Label Terminology',
    approvedForm: 'Global reach',
    pattern: /\bGlobal\s+reached\b/i,
    recommendation: 'Use "Global reach" rather than "Global reached", "Global coverage reached", or "Worldwide offices".',
    severity: 'HIGH'
  },
  // N. Unsupported Business Claims & Superiority Claims
  {
    id: 'CLAIM-SUPERIORITY-001',
    category: 'PROHIBITED',
    concept: 'Unsupported Superiority Claim',
    approvedForm: 'Evidence-backed capability description',
    pattern: /\b(?:number\s+one\s+(?:in|for|of|provider)|#1\s+in\s+the\s+world|industry(?:'s)?\s+fastest|unmatched\s+efficiency|100%\s+bug-free|zero\s+defect\s+guarantee)\b/i,
    recommendation: 'Flagged for Content QA review: Avoid absolute superiority claims unless verified by objective 3rd party audit.',
    severity: 'HIGH'
  },
  {
    id: 'CLAIM-INVENTED-METRICS-001',
    category: 'PROHIBITED',
    concept: 'Unverified Scale or Headcount Claim',
    approvedForm: 'Canonical registry numbers',
    pattern: /\b(?:1,?000\+\s+engineers|500\+\s+in-house\s+developers|50\+\s+delivery\s+centers|10,?000\+\s+happy\s+clients)\b/i,
    recommendation: 'Flagged for Content QA review: Unverified scale claim contradicts canonical registry facts.',
    severity: 'CRITICAL'
  },
  // O. Official Service Category Names Standard
  {
    id: 'TERM-SERVICE-ELEARNING-LXD-001',
    category: 'REQUIRED',
    concept: 'Official Service Name: eLearning & LXD',
    approvedForm: 'eLearning & LXD',
    pattern: /\b(?:eLearning\s+(?:&|and)\s+experience\s+design|eLearning\s+experience\s+design)\b/i,
    recommendation: 'Use canonical service category name "eLearning & LXD" (retaining exact capital LXD even in sentence context).',
    severity: 'HIGH'
  },
  {
    id: 'TERM-SERVICE-DIGITAL-GROWTH-001',
    category: 'REQUIRED',
    concept: 'Official Service Name: Digital Growth',
    approvedForm: 'Digital Growth / digital growth',
    pattern: /\b(?:Digital\s+Marketing\s+Services|digital\s+marketing\s+services)\b/i,
    recommendation: 'Use canonical service category name "Digital Growth" (or "digital growth" in sentence context) instead of "Digital Marketing Services".',
    severity: 'HIGH'
  },
  {
    id: 'TERM-SERVICE-QA-001',
    category: 'REQUIRED',
    concept: 'Official Service Name: Quality Assurance',
    approvedForm: 'Quality Assurance / quality assurance',
    pattern: /\b(?:Quality\s+Assurance\s+(?:&|\/|and)\s+Testing|quality\s+assurance\s+(?:&|\/|and)\s+testing)\b/i,
    recommendation: 'Use canonical service category name "Quality Assurance" (or "quality assurance" in sentence context) instead of "Quality Assurance/Testing".',
    severity: 'HIGH'
  },
  {
    id: 'TERM-SERVICE-SOFTWARE-001',
    category: 'REQUIRED',
    concept: 'Official Service Name: Software Engineering',
    approvedForm: 'Software Engineering / software engineering',
    pattern: /\b(?:Software\s+Engineering\s+(?:&|and)\s+Development|software\s+engineering\s+(?:&|and)\s+development)\b/i,
    recommendation: 'Use canonical service category name "Software Engineering" (or "software engineering" in sentence context).',
    severity: 'HIGH'
  },
  {
    id: 'TERM-SERVICE-LXD-CASING-001',
    category: 'REQUIRED',
    concept: 'eLearning & LXD Casing Standard',
    approvedForm: 'eLearning & LXD',
    pattern: /\beLearning\s+&\s+(?:Lxd|lxd)\b/,
    recommendation: 'Always capitalize the acronym "LXD" in "eLearning & LXD", even in sentence/body-copy context.',
    severity: 'HIGH'
  }
];

/**
 * 7. Cross-Page Concept Synonyms Mapping (for cross-page conflict detection)
 */
export interface CrossPageConceptMapping {
  conceptKey: string;
  category: 'REQUIRED' | 'PREFERRED' | 'CONTEXT_DEPENDENT';
  approvedTerm: string;
  prohibitedSynonyms: { synonym: string; reason: string }[];
}

export const CROSS_PAGE_CONCEPT_REGISTRY: readonly CrossPageConceptMapping[] = [
  {
    conceptKey: 'ELEARNING_LXD',
    category: 'REQUIRED',
    approvedTerm: 'eLearning & LXD',
    prohibitedSynonyms: [
      { synonym: 'eLearning & experience design', reason: 'Official canonical service category name is "eLearning & LXD".' },
      { synonym: 'eLearning and experience design', reason: 'Official canonical service category name is "eLearning & LXD".' },
      { synonym: 'eLearning experience design', reason: 'Official canonical service category name is "eLearning & LXD".' }
    ]
  },
  {
    conceptKey: 'SOFTWARE_ENGINEERING',
    category: 'PREFERRED',
    approvedTerm: 'Software engineering / Custom software development',
    prohibitedSynonyms: [
      { synonym: 'Software engineering & development', reason: 'Official canonical service name is "Software Engineering".' },
      { synonym: 'Software coding', reason: 'Use "Software engineering" or "Custom software development".' },
      { synonym: 'IT dev', reason: 'Use "Software engineering".' },
      { synonym: 'Tech development', reason: 'Use "Software engineering".' }
    ]
  },
  {
    conceptKey: 'DIGITAL_GROWTH',
    category: 'PREFERRED',
    approvedTerm: 'Digital Growth / digital growth',
    prohibitedSynonyms: [
      { synonym: 'Digital marketing services', reason: 'Official canonical service name is "Digital Growth".' },
      { synonym: 'Digital marketing practice', reason: 'Official canonical service name is "Digital Growth".' }
    ]
  },
  {
    conceptKey: 'QUALITY_ASSURANCE',
    category: 'CONTEXT_DEPENDENT',
    approvedTerm: 'Quality assurance / Automated QA & CI/CD Testing / Cross-LMS Course QA',
    prohibitedSynonyms: [
      { synonym: 'Quality assurance & testing', reason: 'Official canonical service name is "Quality Assurance".' },
      { synonym: 'Quality assurance/testing', reason: 'Official canonical service name is "Quality Assurance".' },
      { synonym: 'Quality assurance and testing', reason: 'Official canonical service name is "Quality Assurance".' },
      { synonym: 'Bug validation', reason: 'Context-dependent: Use "Quality assurance" or specific QA capability.' },
      { synonym: 'Quality testing', reason: 'Use "Quality assurance" or "Automated QA & CI/CD Testing".' }
    ]
  },
  {
    conceptKey: 'DIGITAL_LEARNING_CONTENT',
    category: 'PREFERRED',
    approvedTerm: 'eLearning / Digital learning experiences',
    prohibitedSynonyms: [
      { synonym: 'E-learning modules', reason: 'Use "eLearning modules" or "digital learning experiences".' },
      { synonym: 'Web courses', reason: 'Use "digital courseware" or "custom eLearning".' }
    ]
  },
  {
    conceptKey: 'EXPERIENCE_HERITAGE',
    category: 'REQUIRED',
    approvedTerm: '15+ Years of Experience',
    prohibitedSynonyms: [
      { synonym: '15 years of excellence', reason: 'Consistent baseline is "15+ Years of Experience".' },
      { synonym: 'Over two decades', reason: 'Factually unverified; use "15+ Years of Experience".' },
      { synonym: '10+ years', reason: 'Outdated milestone; use "15+ Years of Experience".' }
    ]
  },
  {
    conceptKey: 'ENTERPRISE_REACH',
    category: 'REQUIRED',
    approvedTerm: '120+ Enterprise Clients',
    prohibitedSynonyms: [
      { synonym: 'Hundreds of clients', reason: 'Use verified fact "120+ Enterprise Clients".' },
      { synonym: 'Thousands of customers', reason: 'Unverified claim; use "120+ Enterprise Clients".' }
    ]
  },
  {
    conceptKey: 'DELIVERY_ECOSYSTEM',
    category: 'PREFERRED',
    approvedTerm: 'Unified delivery ecosystem',
    prohibitedSynonyms: [
      { synonym: 'Full service agency', reason: 'Use "Unified delivery ecosystem" or "Enterprise delivery partner".' },
      { synonym: 'One stop shop', reason: 'Informal/unapproved: Use "Unified delivery ecosystem".' }
    ]
  },
  {
    conceptKey: 'HR_SYSTEMS',
    category: 'REQUIRED',
    approvedTerm: 'HR system / HR systems',
    prohibitedSynonyms: [
      { synonym: 'HRIS', reason: 'Use "HR system" or "HR systems" instead of the acronym "HRIS".' },
      { synonym: 'HRIS platforms', reason: 'Use "HR systems" or "enterprise HR platforms".' },
      { synonym: 'HRIS systems', reason: 'Use "HR systems".' }
    ]
  }
];

/**
 * Consolidated list of individual whitelist words for word-level checks.
 */
export const ALL_APPROVED_WORDS: readonly string[] = Array.from(
  new Set([
    ...APPROVED_ACRONYMS,
    ...APPROVED_BRANDS,
    ...APPROVED_TECH_TERMS
  ])
);

/**
 * Normalizes text by removing non-alphanumeric trailing punctuation while preserving hyphens and slashes.
 */
function normalizeToken(token: string): string {
  return token.trim().toLowerCase();
}

const APPROVED_WORDS_SET = new Set(ALL_APPROVED_WORDS.map(normalizeToken));
const APPROVED_PHRASES_SORTED = [...APPROVED_PHRASES].sort((a, b) => b.length - a.length);

/**
 * Checks if a word is an approved term, brand, or acronym.
 */
export function isApprovedWord(word: string): boolean {
  if (!word) return false;
  const clean = word.replace(/^[(\["'“]+|[)\],."'”?:;!]+$/g, '');
  if (APPROVED_WORDS_SET.has(normalizeToken(clean))) {
    return true;
  }
  // Check acronym or versioned patterns (e.g., WCAG, VPAT, ISO9001, v2.0, 15+, 2D/3D)
  if (/^[A-Z0-9.\-_+/]+$/.test(clean) || /\d/.test(clean)) {
    return true;
  }
  return false;
}

/**
 * Checks if the entire text string exactly matches an approved phrase.
 */
export function isApprovedPhrase(text: string): boolean {
  const normText = text.trim().toLowerCase();
  return APPROVED_PHRASES.some((phrase) => phrase.toLowerCase() === normText);
}

/**
 * Masks all approved multi-word phrases inside a text string so that their capitalization
 * does not trigger false positive sentence case violations.
 */
export function maskApprovedPhrases(text: string): string {
  let masked = text;
  for (const phrase of APPROVED_PHRASES_SORTED) {
    // Case-insensitive replacement of whole phrases with neutral placeholder
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|\\s|["'(])(${escaped})([)"',:;!?]|\\s|$)`, 'gi');
    masked = masked.replace(regex, (_match, prefix, captured, suffix) => {
      // Replace with lowercased placeholder of identical token length to preserve word positions
      const tokens = captured.split(/\s+/);
      const replacementTokens = tokens.map((_: string, idx: number) => `approvedtoken${idx}`);
      return `${prefix}${replacementTokens.join(' ')}${suffix}`;
    });
  }
  return masked;
}
