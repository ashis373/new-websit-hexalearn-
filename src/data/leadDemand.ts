export type LeadStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'OPPORTUNITY' | 'PROPOSAL' | 'WON' | 'LOST';
export type LeadPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'PRIORITY';

export interface EnterpriseLead {
  id: string;
  createdAt: string;
  contact: {
    name: string;
    email: string;
    company: string;
    jobTitle: string;
    country: string;
  };
  organization: {
    industry: string;
    companySize: string;
  };
  intent: {
    practice: string;
    service: string;
    industryContext: string;
    initiative: string;
    summary?: string;
  };
  source: {
    channel: string;
    landingPage: string;
    referrer: string;
  };
  qualification: {
    score: number; // 0 - 100
    priority: LeadPriority;
    status: LeadStatus;
    scoreJustification: string[];
  };
  ownership: {
    assignedTo: string;
    assignedRole: string;
    assignedAt: string;
  };
  timeline: {
    timestamp: string;
    event: string;
    details: string;
  }[];
}

export interface EnterpriseOpportunity {
  id: string;
  name: string;
  accountName: string;
  practice: string;
  industry: string;
  stage: 'QUALIFICATION' | 'DISCOVERY' | 'SOLUTION_DESIGN' | 'PROPOSAL' | 'NEGOTIATION' | 'WON' | 'LOST';
  estimatedValue: string;
  probability: number;
  expectedClose: string;
  owner: string;
}

export const INITIAL_LEADS: EnterpriseLead[] = [
  {
    id: 'lead-001',
    createdAt: '2026-08-21 10:57',
    contact: {
      name: 'Dr. Sarah Jenkins',
      email: 's.jenkins@globallifesciences.com',
      company: 'Global LifeSciences Corp',
      jobTitle: 'VP of Global Learning & Development',
      country: 'United States'
    },
    organization: {
      industry: 'Healthcare & Life Sciences',
      companySize: '10,000+ Employees'
    },
    intent: {
      practice: 'eLearning & LXD',
      service: 'Accessibility & WCAG 2.1 AA Compliance',
      industryContext: 'Healthcare & Life Sciences',
      initiative: 'Global LMS & Compliance Curriculum Accessibility Modernization'
    },
    source: {
      channel: 'Organic Search (High-Intent Serps)',
      landingPage: '/industries/healthcare-life-sciences',
      referrer: 'Google Search Console'
    },
    qualification: {
      score: 88,
      priority: 'PRIORITY',
      status: 'QUALIFIED',
      scoreJustification: [
        '+20: Submitted verified enterprise corporate domain',
        '+20: Navigated Industry -> Service -> Case Study journey',
        '+18: Targeted WCAG 2.1 AA healthcare compliance initiative',
        '+15: Company size exceeds 10,000 employees',
        '+15: Initiated executive scoping consultation request'
      ]
    },
    ownership: {
      assignedTo: 'eLearning Practice Lead',
      assignedRole: 'Practice Director',
      assignedAt: '2026-08-21 11:05'
    },
    timeline: [
      { timestamp: 'Aug 21 10:42', event: 'Landing Page Arrival', details: 'Landed on /industries/healthcare-life-sciences via organic search' },
      { timestamp: 'Aug 21 10:48', event: 'Deep Dive Exploration', details: 'Viewed /services/elearning/accessibility (2m 40s engagement)' },
      { timestamp: 'Aug 21 10:52', event: 'Proof & Trust Verification', details: 'Viewed Healthcare Case Study & ISO 27001 certification' },
      { timestamp: 'Aug 21 10:55', event: 'Consultation Modal Trigger', details: 'Opened Consultation Scoping Modal' },
      { timestamp: 'Aug 21 10:57', event: 'Consultation Form Submitted', details: 'Form payload received via backend/api/contact.php' },
      { timestamp: 'Aug 21 11:05', event: 'Intelligent Routing Match', details: 'Auto-routed to eLearning Practice Lead based on taxonomy rules' }
    ]
  },
  {
    id: 'lead-002',
    createdAt: '2026-08-21 09:15',
    contact: {
      name: 'Marcus Vance',
      email: 'm.vance@apexfinancial.co.uk',
      company: 'Apex Financial Technologies',
      jobTitle: 'Head of Digital Compliance',
      country: 'United Kingdom'
    },
    organization: {
      industry: 'Banking & Financial Services (BFSI)',
      companySize: '5,000 - 10,000 Employees'
    },
    intent: {
      practice: 'Software Engineering',
      service: 'Custom Software & Multi-Tenant LMS Development',
      industryContext: 'Banking & Financial Services (BFSI)',
      initiative: 'Microservices AML/KYC Scenario Training Engine'
    },
    source: {
      channel: 'LinkedIn Enterprise Inbound',
      landingPage: '/industries/bfsi',
      referrer: 'linkedin.com/feed'
    },
    qualification: {
      score: 76,
      priority: 'HIGH',
      status: 'CONTACTED',
      scoreJustification: [
        '+20: Verified financial services corporate domain',
        '+20: Specific multi-tenant microservices architecture intent',
        '+18: Visited BFSI vertical and software practice pages',
        '+18: Scoped 5,000+ seat employee rollout'
      ]
    },
    ownership: {
      assignedTo: 'Software Practice Lead',
      assignedRole: 'Engineering Practice Lead',
      assignedAt: '2026-08-21 09:30'
    },
    timeline: [
      { timestamp: 'Aug 21 09:02', event: 'Landing Page Arrival', details: 'Landed on /industries/bfsi' },
      { timestamp: 'Aug 21 09:08', event: 'Technical Service Exploration', details: 'Viewed /services/software/custom-software' },
      { timestamp: 'Aug 21 09:15', event: 'Consultation Form Submitted', details: 'Form payload received with technical brief' },
      { timestamp: 'Aug 21 09:30', event: 'Intelligent Routing Match', details: 'Auto-routed to Software Practice Lead' }
    ]
  }
];

export const INITIAL_OPPORTUNITIES: EnterpriseOpportunity[] = [
  {
    id: 'opp-001',
    name: 'Global LifeSciences WCAG Remediation & LMS Rollout',
    accountName: 'Global LifeSciences Corp',
    practice: 'eLearning & LXD',
    industry: 'Healthcare & Life Sciences',
    stage: 'SOLUTION_DESIGN',
    estimatedValue: '$185,000',
    probability: 70,
    expectedClose: '2026-10-15',
    owner: 'eLearning Practice Lead'
  },
  {
    id: 'opp-002',
    name: 'Apex Financial Multi-Tenant AML Simulation Engine',
    accountName: 'Apex Financial Technologies',
    practice: 'Software Engineering',
    industry: 'Banking & Financial Services (BFSI)',
    stage: 'DISCOVERY',
    estimatedValue: '$140,000',
    probability: 50,
    expectedClose: '2026-11-01',
    owner: 'Software Practice Lead'
  }
];
