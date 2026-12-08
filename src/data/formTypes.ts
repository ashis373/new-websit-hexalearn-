export type FormKey =
  | 'GENERAL_INQUIRY'
  | 'STRATEGIC_CONSULTATION'
  | 'ELEARNING_INQUIRY'
  | 'SOFTWARE_INQUIRY'
  | 'QA_INQUIRY'
  | 'MULTIMEDIA_INQUIRY'
  | 'DIGITAL_GROWTH_INQUIRY'
  | 'SERVICE_SPECIFIC'
  | 'CASE_STUDY_DISCUSSION'
  | 'PARTNERSHIP_INQUIRY'
  | 'CAREERS_INQUIRY';

export interface FormTypeDefinition {
  key: FormKey;
  name: string;
  category: 'General' | 'Executive' | 'Practice Specific' | 'Contextual' | 'Proof Based' | 'Alliances' | 'Recruitment';
  purpose: string;
  targetPersona: string;
  defaultCta: string;
  leadClassification: string;
  leadType: 'ENTERPRISE_SALES' | 'PARTNERSHIP' | 'CAREER' | 'GENERAL_CONTACT';
  fields: {
    name: string;
    label: string;
    type: 'text' | 'email' | 'tel' | 'select' | 'textarea';
    required: boolean;
    placeholder?: string;
    options?: { label: string; value: string }[];
  }[];
}

export const FORM_REGISTRY: Record<FormKey, FormTypeDefinition> = {
  GENERAL_INQUIRY: {
    key: 'GENERAL_INQUIRY',
    name: 'General enterprise enquiry',
    category: 'General',
    purpose: 'Connect with our experts to explore the right solution for your business.',
    targetPersona: 'Cross-functional Enterprise Stakeholder',
    defaultCta: 'Start a conversation',
    leadClassification: 'INBOUND_GENERAL',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Organization/company', type: 'text', required: false, placeholder: 'Enter your company or organization' },
      { name: 'country', label: 'Country/region', type: 'text', required: false, placeholder: 'Enter your country or region' },
      {
        name: 'practice_intent',
        label: 'Area of interest',
        type: 'select',
        required: false,
        options: [
          { label: 'Integrated enterprise solutions', value: 'Integrated Solutions' },
          { label: 'eLearning & LXD', value: 'eLearning' },
          { label: 'Software Engineering', value: 'Software' },
          { label: 'Multimedia', value: 'Multimedia' },
          { label: 'Digital Growth', value: 'Digital' },
          { label: 'Quality Assurance', value: 'QA Services' },
          { label: 'Other/general inquiry', value: 'General' }
        ]
      },
      { name: 'initiative', label: 'Project context & message', type: 'textarea', required: true, placeholder: 'How can HexaLearn support your strategic initiatives?' }
    ]
  },

  STRATEGIC_CONSULTATION: {
    key: 'STRATEGIC_CONSULTATION',
    name: 'Enterprise strategic consultation',
    category: 'Executive',
    purpose: 'For executive decision-makers exploring long-term technology, learning, or strategic partnership initiatives.',
    targetPersona: 'C-Suite, VP, Practice Director',
    defaultCta: 'Request an enterprise consultation',
    leadClassification: 'ENTERPRISE_STRATEGIC',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Corporate email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Company name', type: 'text', required: true, placeholder: 'Enter your company name' },
      { name: 'job_title', label: 'Job title / role', type: 'text', required: true, placeholder: 'e.g. VP of Global Learning & Technology' },
      {
        name: 'company_size',
        label: 'Organization size',
        type: 'select',
        required: false,
        options: [
          { label: 'Enterprise (5,000+ employees)', value: '5,000+' },
          { label: 'Large corporate (1,000–5,000 employees)', value: '1,000 - 5,000' },
          { label: 'Mid-market (250–1,000 employees)', value: '250 - 1,000' },
          { label: 'Growth stage (fewer than 250 employees)', value: '< 250' }
        ]
      },
      {
        name: 'timeline',
        label: 'Expected initiative timeline',
        type: 'select',
        required: false,
        options: [
          { label: 'Immediate (next 30–60 days)', value: '30-60 Days' },
          { label: 'Next quarter (quarterly planning)', value: 'Next Quarter' },
          { label: 'Annual strategic planning (6+ months)', value: '6+ Months' },
          { label: 'Exploratory / discovery', value: 'Exploratory' }
        ]
      },
      { name: 'initiative', label: 'Strategic challenges & objectives', type: 'textarea', required: true, placeholder: 'What business outcomes or platform goals are you seeking to achieve?' }
    ]
  },

  ELEARNING_INQUIRY: {
    key: 'ELEARNING_INQUIRY',
    name: 'eLearning & learning technology',
    category: 'Practice Specific',
    purpose: 'For organizations evaluating custom courseware, LMS modernizations, or WCAG compliance.',
    targetPersona: 'Chief Learning Officer, VP of L&D, Training Lead',
    defaultCta: 'Discuss your learning program',
    leadClassification: 'PRACTICE_ELEARNING',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Work email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Organization/institution', type: 'text', required: true, placeholder: 'Enter your organization or institution' },
      {
        name: 'service_intent',
        label: 'Learning focus area',
        type: 'select',
        required: true,
        options: [
          { label: 'Custom learning & scenario modules', value: 'Custom learning' },
          { label: 'Flash to HTML5/legacy content modernization', value: 'Content Migration' },
          { label: 'WCAG 2.1 AA accessibility & remediation', value: 'WCAG Compliance' },
          { label: 'Microlearning & mobile learning', value: 'Microlearning' },
          { label: 'LMS platform architecture & migration', value: 'LMS Migration' },
          { label: 'xAPI/learning analytics setup', value: 'xAPI Analytics' }
        ]
      },
      { name: 'initiative', label: 'Target audience scale & requirements', type: 'textarea', required: false, placeholder: 'Estimated learners, existing LMS platform (e.g. Cornerstone, Moodle, Canvas), or specific compliance requirements...' }
    ]
  },

  SOFTWARE_INQUIRY: {
    key: 'SOFTWARE_INQUIRY',
    name: 'Software & digital engineering',
    category: 'Practice Specific',
    purpose: 'For custom LMS development, web applications, API integrations, and cloud architectures.',
    targetPersona: 'CTO, VP of Engineering, Digital Architect',
    defaultCta: 'Scope your software initiative',
    leadClassification: 'PRACTICE_SOFTWARE',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Engineering/corporate email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Company/project entity', type: 'text', required: true, placeholder: 'Enter your company or organization' },
      {
        name: 'service_intent',
        label: 'Engineering practice',
        type: 'select',
        required: true,
        options: [
          { label: 'Custom LMS & portal engineering', value: 'Custom LMS Portal' },
          { label: 'Enterprise web application engineering', value: 'Web Applications' },
          { label: 'API architecture & systems integration', value: 'API Integrations' },
          { label: 'QA & automated testing automation', value: 'QA Automation' },
          { label: 'Cloud architecture & modernization', value: 'Cloud Modernization' }
        ]
      },
      { name: 'initiative', label: 'Architecture & technical challenge', type: 'textarea', required: true, placeholder: 'Describe your software scope, tech stack preferences, timeline, and architectural targets...' }
    ]
  },

  QA_INQUIRY: {
    key: 'QA_INQUIRY',
    name: 'Quality assurance & testing services',
    category: 'Practice Specific',
    purpose: 'For automated test suites, functional testing, performance benchmarks, and compliance audits.',
    targetPersona: 'Head of QA, Engineering Manager, Compliance Lead',
    defaultCta: 'Scope your QA initiative',
    leadClassification: 'PRACTICE_QA',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Engineering/corporate email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Company/project entity', type: 'text', required: true, placeholder: 'Enter your company or organization' },
      {
        name: 'service_intent',
        label: 'Quality engineering focus',
        type: 'select',
        required: true,
        options: [
          { label: 'Automated test suite & regression suites', value: 'Test Automation' },
          { label: 'Functional, cross-browser & mobile testing', value: 'Functional Testing' },
          { label: 'WCAG, ADA, and 508 compliance validation', value: 'Accessibility Audits' },
          { label: 'High-load performance & concurrency benchmarking', value: 'Performance Testing' },
          { label: 'ISO/IEC 27001:2022 security release verification', value: 'Security Verification' },
          { label: 'API & system integration testing', value: 'API Testing' }
        ]
      },
      { name: 'initiative', label: 'Testing scope & quality targets', type: 'textarea', required: true, placeholder: 'Describe your testing scope, target devices/browsers, compliance requirements, or release timeline...' }
    ]
  },

  MULTIMEDIA_INQUIRY: {
    key: 'MULTIMEDIA_INQUIRY',
    name: 'Multimedia & creative design',
    category: 'Practice Specific',
    purpose: 'For 2D/3D animations, product simulations, explainer videos, and UI/UX design.',
    targetPersona: 'Creative Director, Product Marketing Manager, VP of Brand',
    defaultCta: 'Discuss your creative project',
    leadClassification: 'PRACTICE_MULTIMEDIA',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Corporate work email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Company/brand entity', type: 'text', required: true, placeholder: 'Enter your company or brand name' },
      {
        name: 'service_intent',
        label: 'Creative focus area',
        type: 'select',
        required: true,
        options: [
          { label: '2D character animation & motion graphics', value: '2D Animation' },
          { label: '3D industrial machine & product simulations', value: '3D Simulations' },
          { label: 'Whiteboard & corporate explainer videos', value: 'Explainer Videos' },
          { label: 'UI/UX interface prototyping & design systems', value: 'UI/UX Design' },
          { label: 'Audio/video post-production & multilingual localization', value: 'Video Localization' }
        ]
      },
      { name: 'initiative', label: 'Project vision & creative deliverables', type: 'textarea', required: true, placeholder: 'Describe your creative scope, deliverable formats, visual style, and timeline...' }
    ]
  },

  DIGITAL_GROWTH_INQUIRY: {
    key: 'DIGITAL_GROWTH_INQUIRY',
    name: 'Digital marketing & growth',
    category: 'Practice Specific',
    purpose: 'For enterprise technical SEO, performance marketing, content strategy, and funnel analytics.',
    targetPersona: 'Chief Marketing Officer, VP of Demand Gen, Growth Director',
    defaultCta: 'Discuss your growth strategy',
    leadClassification: 'PRACTICE_DIGITAL_GROWTH',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Corporate work email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Company/brand entity', type: 'text', required: true, placeholder: 'Enter your company or brand name' },
      {
        name: 'service_intent',
        label: 'Growth initiative',
        type: 'select',
        required: true,
        options: [
          { label: 'Enterprise technical SEO & keyword visibility', value: 'Technical SEO' },
          { label: 'Paid search (SEM) & performance campaigns', value: 'Paid Search' },
          { label: 'Content marketing & authoritative thought leadership', value: 'Content Marketing' },
          { label: 'Conversion rate optimization (CRO) & funnel analytics', value: 'CRO & Analytics' }
        ]
      },
      { name: 'initiative', label: 'Growth goals & acquisition targets', type: 'textarea', required: true, placeholder: 'Describe your target audience, growth objectives, current acquisition channels, and timeline...' }
    ]
  },

  SERVICE_SPECIFIC: {
    key: 'SERVICE_SPECIFIC',
    name: 'Contextual service inquiry',
    category: 'Contextual',
    purpose: 'Embedded directly on canonical service pages. Pre-populates contextual metadata seamlessly.',
    targetPersona: 'Service-Specific Decision Maker',
    defaultCta: 'Discuss this capability',
    leadClassification: 'SERVICE_QUALIFIED',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Business email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Company', type: 'text', required: true, placeholder: 'Enter your company name' },
      { name: 'initiative', label: 'Specific requirements for this service', type: 'textarea', required: true, placeholder: 'What are your immediate deliverables and milestones?' }
    ]
  },

  CASE_STUDY_DISCUSSION: {
    key: 'CASE_STUDY_DISCUSSION',
    name: 'Case study & capability scoping',
    category: 'Proof Based',
    purpose: 'For visitors consuming client case studies seeking similar architectural outcomes.',
    targetPersona: 'Business & Practice Lead',
    defaultCta: 'Discuss a similar challenge',
    leadClassification: 'CASE_STUDY_INFLUENCED',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Business email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Organization', type: 'text', required: true, placeholder: 'Enter your organization name' },
      { name: 'initiative', label: 'How does this case study relate to your current challenge?', type: 'textarea', required: true, placeholder: 'Share your current challenge, scale, and desired business outcomes...' }
    ]
  },

  PARTNERSHIP_INQUIRY: {
    key: 'PARTNERSHIP_INQUIRY',
    name: 'Strategic partnership & channel',
    category: 'Alliances',
    purpose: 'For technology, OEM, system integrator, or delivery partner inquiries.',
    targetPersona: 'Alliance Executive, Channel Director',
    defaultCta: 'Explore partnership opportunities',
    leadClassification: 'PARTNERSHIP_ALLIANCE',
    leadType: 'PARTNERSHIP',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Partner/alliance email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'company', label: 'Partner organization', type: 'text', required: true, placeholder: 'Enter your partner organization' },
      {
        name: 'practice_intent',
        label: 'Partnership model',
        type: 'select',
        required: true,
        options: [
          { label: 'Technology/ISV integration partner', value: 'Technology ISV' },
          { label: 'System integrator/delivery co-pilot', value: 'System Integrator' },
          { label: 'Reseller/global channel partner', value: 'Channel Reseller' },
          { label: 'Strategic consulting alliance', value: 'Consulting Alliance' }
        ]
      },
      { name: 'initiative', label: 'Alliance proposal & synergies', type: 'textarea', required: true, placeholder: 'Describe your collaboration model, market reach, and synergy points...' }
    ]
  },

  CAREERS_INQUIRY: {
    key: 'CAREERS_INQUIRY',
    name: 'Talent & careers application',
    category: 'Recruitment',
    purpose: 'Direct routing for global technical, instructional, and design talent without polluting sales pipeline.',
    targetPersona: 'Job Applicant, Candidate',
    defaultCta: 'Submit career profile',
    leadClassification: 'CAREER_APPLICATION',
    leadType: 'CAREER',
    fields: [
      { name: 'contact_name', label: 'Full name', type: 'text', required: true, placeholder: 'Enter your full name' },
      { name: 'contact_email', label: 'Personal/work email', type: 'email', required: true, placeholder: 'name@domain.com' },
      { name: 'job_title', label: 'Role applying for', type: 'text', required: true, placeholder: 'e.g. Senior Instructional Designer/Full-Stack Engineer' },
      { name: 'country', label: 'Current location', type: 'text', required: true, placeholder: 'Enter your current city or country' },
      { name: 'initiative', label: 'Professional summary & portfolio/LinkedIn URL', type: 'textarea', required: true, placeholder: 'Provide links to your LinkedIn profile, GitHub/Behance portfolio, and key highlights...' }
    ]
  }
};
