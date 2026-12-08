export type FormKey = 
  | 'GENERAL_INQUIRY'
  | 'STRATEGIC_CONSULTATION'
  | 'ELEARNING_INQUIRY'
  | 'SOFTWARE_INQUIRY'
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
    name: 'General Enterprise Inquiry',
    category: 'General',
    purpose: 'For general enterprise visitors exploring HexaLearn without a pre-defined service scope.',
    targetPersona: 'Cross-functional Enterprise Stakeholder',
    defaultCta: 'Start a Conversation',
    leadClassification: 'INBOUND_GENERAL',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full Name', type: 'text', required: true, placeholder: 'e.g. Eleanor Vance' },
      { name: 'contact_email', label: 'Business Email', type: 'email', required: true, placeholder: 'e.g. eleanor@organization.com' },
      { name: 'company', label: 'Organization / Company', type: 'text', required: true, placeholder: 'e.g. Acme Corp' },
      { name: 'country', label: 'Country / Region', type: 'text', required: false, placeholder: 'e.g. United States' },
      { 
        name: 'practice_intent', 
        label: 'Area of Interest', 
        type: 'select', 
        required: false,
        options: [
          { label: 'Integrated Enterprise Solutions', value: 'Integrated Solutions' },
          { label: 'eLearning & Instructional Design', value: 'eLearning' },
          { label: 'Software & Cloud Engineering', value: 'Software' },
          { label: 'Multimedia & 3D Production', value: 'Multimedia' },
          { label: 'Digital Growth & Analytics', value: 'Digital' },
          { label: 'Other / General Inquiry', value: 'General' }
        ]
      },
      { name: 'initiative', label: 'Project Context & Message', type: 'textarea', required: true, placeholder: 'How can HexaLearn support your strategic initiatives?' }
    ]
  },

  STRATEGIC_CONSULTATION: {
    key: 'STRATEGIC_CONSULTATION',
    name: 'Enterprise Strategic Consultation',
    category: 'Executive',
    purpose: 'For executive decision-makers evaluating long-term technology, learning, or partner initiatives.',
    targetPersona: 'C-Suite, VP, Practice Director',
    defaultCta: 'Request an Enterprise Consultation',
    leadClassification: 'ENTERPRISE_STRATEGIC',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Executive Full Name', type: 'text', required: true, placeholder: 'e.g. Dr. Arthur Pendelton' },
      { name: 'contact_email', label: 'Corporate Work Email', type: 'email', required: true, placeholder: 'e.g. a.pendelton@globalcorp.com' },
      { name: 'company', label: 'Enterprise Company', type: 'text', required: true, placeholder: 'e.g. Global 2000 Organization' },
      { name: 'job_title', label: 'Job Title / Role', type: 'text', required: true, placeholder: 'e.g. VP of Global Learning & Technology' },
      { 
        name: 'company_size', 
        label: 'Organization Scale', 
        type: 'select', 
        required: false,
        options: [
          { label: 'Enterprise (5,000+ employees)', value: '5,000+' },
          { label: 'Large Corporate (1,000 - 5,000)', value: '1,000 - 5,000' },
          { label: 'Mid-Market (250 - 1,000)', value: '250 - 1,000' },
          { label: 'Growth Stage (< 250)', value: '< 250' }
        ]
      },
      { 
        name: 'timeline', 
        label: 'Expected Initiative Timeline', 
        type: 'select', 
        required: false,
        options: [
          { label: 'Immediate (Next 30 - 60 Days)', value: '30-60 Days' },
          { label: 'Next Quarter (Q1/Q2 Planning)', value: 'Next Quarter' },
          { label: 'Annual Strategic Planning (6+ Months)', value: '6+ Months' },
          { label: 'Exploratory / Discovery', value: 'Exploratory' }
        ]
      },
      { name: 'initiative', label: 'Executive Challenge & Objectives', type: 'textarea', required: true, placeholder: 'What business outcomes or platform goals are you seeking to achieve?' }
    ]
  },

  ELEARNING_INQUIRY: {
    key: 'ELEARNING_INQUIRY',
    name: 'eLearning & Learning Technology',
    category: 'Practice Specific',
    purpose: 'For organizations evaluating custom courseware, LMS modernizations, or WCAG compliance.',
    targetPersona: 'Chief Learning Officer, VP of L&D, Training Lead',
    defaultCta: 'Discuss Your Learning Program',
    leadClassification: 'PRACTICE_ELEARNING',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full Name', type: 'text', required: true, placeholder: 'e.g. Clara Oswald' },
      { name: 'contact_email', label: 'Work Email', type: 'email', required: true, placeholder: 'e.g. clara@enterprisesystems.com' },
      { name: 'company', label: 'Organization / Institution', type: 'text', required: true, placeholder: 'e.g. Healthcare Systems Ltd.' },
      { 
        name: 'service_intent', 
        label: 'Learning Focus Area', 
        type: 'select', 
        required: true,
        options: [
          { label: 'Custom eLearning & Scenario Modules', value: 'Custom eLearning' },
          { label: 'Flash to HTML5 / Legacy Content Modernization', value: 'Content Migration' },
          { label: 'WCAG 2.1 AA Accessibility & Remediation', value: 'WCAG Compliance' },
          { label: 'Microlearning & Mobile Learning', value: 'Microlearning' },
          { label: 'LMS Platform Architecture & Migration', value: 'LMS Migration' },
          { label: 'xAPI / Learning Analytics Setup', value: 'xAPI Analytics' }
        ]
      },
      { name: 'initiative', label: 'Target Audience Scale & Requirements', type: 'textarea', required: false, placeholder: 'Estimated learners, existing LMS platform (e.g. Cornerstone, Moodle, Canvas), or specific compliance requirements...' }
    ]
  },

  SOFTWARE_INQUIRY: {
    key: 'SOFTWARE_INQUIRY',
    name: 'Software & Digital Engineering',
    category: 'Practice Specific',
    purpose: 'For custom LMS development, web applications, API integrations, and cloud architectures.',
    targetPersona: 'CTO, VP of Engineering, Digital Architect',
    defaultCta: 'Scope Your Software Initiative',
    leadClassification: 'PRACTICE_SOFTWARE',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full Name', type: 'text', required: true, placeholder: 'e.g. David Tennant' },
      { name: 'contact_email', label: 'Engineering / Corporate Email', type: 'email', required: true, placeholder: 'e.g. david@techglobal.io' },
      { name: 'company', label: 'Company / Project Entity', type: 'text', required: true, placeholder: 'e.g. FinTech Global Platform' },
      { 
        name: 'service_intent', 
        label: 'Engineering Practice', 
        type: 'select', 
        required: true,
        options: [
          { label: 'Custom LMS & Portal Engineering', value: 'Custom LMS Portal' },
          { label: 'Enterprise Web Application Engineering', value: 'Web Applications' },
          { label: 'API Architecture & Systems Integration', value: 'API Integrations' },
          { label: 'QA & Automated Testing Automation', value: 'QA Automation' },
          { label: 'Cloud Architecture & Modernization', value: 'Cloud Modernization' }
        ]
      },
      { name: 'initiative', label: 'Architecture & Technical Challenge', type: 'textarea', required: true, placeholder: 'Describe your software scope, tech stack preferences, timeline, and architectural targets...' }
    ]
  },

  SERVICE_SPECIFIC: {
    key: 'SERVICE_SPECIFIC',
    name: 'Contextual Service Inquiry',
    category: 'Contextual',
    purpose: 'Embedded directly on canonical service pages. Pre-populates contextual metadata seamlessly.',
    targetPersona: 'Service-Specific Decision Maker',
    defaultCta: 'Discuss This Capability',
    leadClassification: 'SERVICE_QUALIFIED',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full Name', type: 'text', required: true, placeholder: 'e.g. Rose Tyler' },
      { name: 'contact_email', label: 'Business Email', type: 'email', required: true, placeholder: 'e.g. rose@enterprise.com' },
      { name: 'company', label: 'Company', type: 'text', required: true, placeholder: 'e.g. British Telecoms' },
      { name: 'initiative', label: 'Specific Requirements for this Service', type: 'textarea', required: true, placeholder: 'What are your immediate deliverables and milestones?' }
    ]
  },

  CASE_STUDY_DISCUSSION: {
    key: 'CASE_STUDY_DISCUSSION',
    name: 'Case Study & Capability Scoping',
    category: 'Proof Based',
    purpose: 'For visitors consuming client case studies seeking similar architectural outcomes.',
    targetPersona: 'Business & Practice Lead',
    defaultCta: 'Discuss a Similar Challenge',
    leadClassification: 'CASE_STUDY_INFLUENCED',
    leadType: 'ENTERPRISE_SALES',
    fields: [
      { name: 'contact_name', label: 'Full Name', type: 'text', required: true, placeholder: 'e.g. Martha Jones' },
      { name: 'contact_email', label: 'Business Email', type: 'email', required: true, placeholder: 'e.g. martha@healthtrust.org' },
      { name: 'company', label: 'Organization', type: 'text', required: true, placeholder: 'e.g. National Healthcare System' },
      { name: 'initiative', label: 'How does this case study relate to your current challenge?', type: 'textarea', required: true, placeholder: 'Share your current challenge, scale, and desired business outcomes...' }
    ]
  },

  PARTNERSHIP_INQUIRY: {
    key: 'PARTNERSHIP_INQUIRY',
    name: 'Strategic Partnership & Channel',
    category: 'Alliances',
    purpose: 'For technology, OEM, system integrator, or delivery partner inquiries.',
    targetPersona: 'Alliance Executive, Channel Director',
    defaultCta: 'Explore Partnership Opportunities',
    leadClassification: 'PARTNERSHIP_ALLIANCE',
    leadType: 'PARTNERSHIP',
    fields: [
      { name: 'contact_name', label: 'Full Name', type: 'text', required: true, placeholder: 'e.g. Rory Williams' },
      { name: 'contact_email', label: 'Partner / Alliance Email', type: 'email', required: true, placeholder: 'e.g. rory@alliancesolutions.com' },
      { name: 'company', label: 'Partner Organization', type: 'text', required: true, placeholder: 'e.g. CloudTech Integrators' },
      { 
        name: 'practice_intent', 
        label: 'Partnership Model', 
        type: 'select', 
        required: true,
        options: [
          { label: 'Technology / ISV Integration Partner', value: 'Technology ISV' },
          { label: 'System Integrator / Delivery Co-Pilot', value: 'System Integrator' },
          { label: 'Reseller / Global Channel Partner', value: 'Channel Reseller' },
          { label: 'Strategic Consulting Alliance', value: 'Consulting Alliance' }
        ]
      },
      { name: 'initiative', label: 'Alliance Proposal & Synergies', type: 'textarea', required: true, placeholder: 'Describe your collaboration model, market reach, and synergy points...' }
    ]
  },

  CAREERS_INQUIRY: {
    key: 'CAREERS_INQUIRY',
    name: 'Talent & Careers Application',
    category: 'Recruitment',
    purpose: 'Direct routing for global technical, instructional, and design talent without polluting sales pipeline.',
    targetPersona: 'Job Applicant, Candidate',
    defaultCta: 'Submit Career Profile',
    leadClassification: 'CAREER_APPLICATION',
    leadType: 'CAREER',
    fields: [
      { name: 'contact_name', label: 'Full Name', type: 'text', required: true, placeholder: 'e.g. Donna Noble' },
      { name: 'contact_email', label: 'Personal / Work Email', type: 'email', required: true, placeholder: 'e.g. donna@gmail.com' },
      { name: 'job_title', label: 'Role Applying For', type: 'text', required: true, placeholder: 'e.g. Senior Instructional Designer / Full-Stack Engineer' },
      { name: 'country', label: 'Current Location', type: 'text', required: true, placeholder: 'e.g. India / Remote' },
      { name: 'initiative', label: 'Professional Summary & Portfolio / LinkedIn URL', type: 'textarea', required: true, placeholder: 'Provide links to your LinkedIn profile, GitHub / Behance portfolio, and key highlights...' }
    ]
  }
};
