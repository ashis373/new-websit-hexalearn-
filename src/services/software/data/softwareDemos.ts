import { getAppUrl } from '../../urlHelper';

export interface SoftwareDemoItem {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  shortBadge: string;
  description: string;
  techStack: string[];
  architectureType: string;
  throughputOrScale: string;
  featured?: boolean;
  accentColor: string;
  thumbnailGradient?: string;
  imageUrl?: string;
  demoUrl?: string;
  iconName?: string;
  tags: string[];
  keyHighlight: string;
  githubOrDemoType?: string;
}

export const SOFTWARE_DEMO_CATEGORIES = [
  'All Solutions',
  'Enterprise ERP & CRM',
  'Retail & E-Commerce',
  'Supply Chain & Logistics',
  'PropTech & Real Estate',
  'HealthTech & Mobile'
] as const;

export const SOFTWARE_DEMOS_DATA: SoftwareDemoItem[] = [
  // --- USER LIVE PRODUCTION BUILDS ---
  {
    id: 'educore-multi-school-erp',
    title: 'EduCore Multi-School ERP',
    category: 'Enterprise ERP & CRM',
    categorySlug: 'enterprise-erp',
    shortBadge: 'Campus ERP',
    description: 'Unified ERP platform for multi-campus institutions with admissions, academics, finance, HR systems, and analytics.',
    techStack: ['React', 'Node.js', 'MySQL', 'AWS'],
    architectureType: 'Multi-campus educational ERP',
    throughputOrScale: '42k students · 15 campuses',
    featured: true,
    accentColor: '#0284c7',
    thumbnailGradient: 'linear-gradient(135deg, #001238 0%, #0369a1 100%)',
    imageUrl: getAppUrl('images/software/project-healthcare.jpg'),
    demoUrl: 'https://demo.hexalearn.com/school_erp',
    iconName: 'Server',
    tags: ['Multi-Campus', 'Admissions & Fee Engine', 'HR Systems'],
    keyHighlight: 'Integrated student academic records, automated fee reconciliation, and staff HR system management across multi-campus operations.',
    githubOrDemoType: 'Live production build'
  },
  {
    id: 'fashionloop-commerce-suite',
    title: 'FashionLoop Commerce Suite',
    category: 'Retail & E-Commerce',
    categorySlug: 'retail-ecommerce',
    shortBadge: 'E-Commerce',
    description: 'Scalable e-commerce ecosystem featuring secure payments, inventory control, promotions, and customer engagement.',
    techStack: ['Laravel', 'React', 'MySQL', 'Stripe'],
    architectureType: 'Headless storefront & inventory engine',
    throughputOrScale: '<200ms checkout · Stripe 3D',
    featured: true,
    accentColor: '#0d9488',
    thumbnailGradient: 'linear-gradient(135deg, #022c22 0%, #0d9488 100%)',
    imageUrl: getAppUrl('images/software/project-ecommerce.jpg'),
    demoUrl: 'https://demo.hexalearn.com/fashionloop/',
    iconName: 'Layers',
    tags: ['E-Commerce', 'Stripe Payments', 'Inventory Control'],
    keyHighlight: 'High-conversion checkout workflow with live stock reservation, automated coupons, and customer behavioral retargeting.',
    githubOrDemoType: 'Live production build'
  },
  {
    id: 'bookflow-crm',
    title: 'BookFlow CRM',
    category: 'Enterprise ERP & CRM',
    categorySlug: 'enterprise-erp',
    shortBadge: 'Smart CRM',
    description: 'Smart CRM for play zones with online bookings, GST billing, memberships, payments, and multi-branch operations.',
    techStack: ['React', 'PHP', 'MySQL', 'Stripe'],
    architectureType: 'Multi-branch booking & POS CRM',
    throughputOrScale: 'Multi-branch · POS sync',
    featured: true,
    accentColor: '#f59e0b',
    thumbnailGradient: 'linear-gradient(135deg, #451a03 0%, #d97706 100%)',
    imageUrl: getAppUrl('images/software/kidsplayzone.webp'),
    demoUrl: 'https://demo.hexalearn.com/playzone/',
    iconName: 'Activity',
    tags: ['Entertainment CRM', 'POS & GST Billing', 'Branch Sync'],
    keyHighlight: 'Automated time-slot ticketing, membership pass issuance, and unified multi-location GST accounting.',
    githubOrDemoType: 'Live production build'
  },
  {
    id: 'primeestate-platform',
    title: 'PrimeEstate Platform',
    category: 'PropTech & Real Estate',
    categorySlug: 'proptech-realestate',
    shortBadge: 'PropTech',
    description: 'Modern real estate platform with premium listings, lead management, and immersive property experiences.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    architectureType: 'SSR real estate marketplace',
    throughputOrScale: 'Virtual tours · <1s query',
    featured: true,
    accentColor: '#6366f1',
    thumbnailGradient: 'linear-gradient(135deg, #1e1b4b 0%, #4f46e5 100%)',
    imageUrl: getAppUrl('images/software/project-corporate.jpg'),
    demoUrl: 'https://demo.hexalearn.com/real_estate',
    iconName: 'Globe',
    tags: ['PropTech', 'Virtual Tours', 'Lead Management'],
    keyHighlight: 'Interactive property showcase featuring geospatial map filtering, automated lead distribution, and scheduled agent viewings.',
    githubOrDemoType: 'Live production build'
  },
  {
    id: 'logitrack-erp',
    title: 'LogiTrack ERP',
    category: 'Supply Chain & Logistics',
    categorySlug: 'logistics-supplychain',
    shortBadge: 'Logistics',
    description: 'Advanced logistics management system with fleet monitoring, shipment tracking, and operational analytics.',
    techStack: ['React', 'Node.js', 'MongoDB', 'AWS'],
    architectureType: 'Fleet telemetry & routing engine',
    throughputOrScale: '5k+ fleets · Live GPS',
    featured: true,
    accentColor: '#0284c7',
    thumbnailGradient: 'linear-gradient(135deg, #082f49 0%, #0284c7 100%)',
    imageUrl: getAppUrl('images/software/project-crm.jpg'),
    demoUrl: 'https://demo.hexalearn.com/Logistics',
    iconName: 'Server',
    tags: ['Supply Chain', 'Fleet GPS', 'Warehouse Telemetry'],
    keyHighlight: 'Real-time vehicle position telemetry, automated geofencing exception alerts, and end-to-end consignment tracking.',
    githubOrDemoType: 'Live production build'
  },
  {
    id: 'fitsync-mobile',
    title: 'FitSync Mobile',
    category: 'HealthTech & Mobile',
    categorySlug: 'healthtech-mobile',
    shortBadge: 'HealthTech',
    description: 'Cross-platform fitness application with personalized workouts, activity tracking, and wearable integration.',
    techStack: ['React Native', 'Firebase', 'REST API'],
    architectureType: 'Offline-first reactive mobile client',
    throughputOrScale: 'Wearables BLE · Offline-first',
    featured: false,
    accentColor: '#ec4899',
    thumbnailGradient: 'linear-gradient(135deg, #500724 0%, #db2777 100%)',
    imageUrl: getAppUrl('images/software/project-fitness.jpg'),
    demoUrl: 'https://travelhealth.navalaglobal.com/app',
    iconName: 'Smartphone',
    tags: ['HealthTech', 'Wearables Bluetooth', 'Personalized Workouts'],
    keyHighlight: 'Seamless offline workout caching, real-time Bluetooth LE biometric synchronization, and dynamic interval pacing.',
    githubOrDemoType: 'Live mobile portal'
  },
  {
    id: 'buildcore-erp',
    title: 'BuildCore ERP',
    category: 'Enterprise ERP & CRM',
    categorySlug: 'enterprise-erp',
    shortBadge: 'Construction ERP',
    description: 'Comprehensive construction ERP for project planning, workforce management, equipment tracking, and cost control.',
    techStack: ['React', 'Node.js', 'MongoDB', 'AI'],
    architectureType: 'Job-site telemetry & project ERP',
    throughputOrScale: '80+ sites · Equipment logs',
    featured: true,
    accentColor: '#ea580c',
    thumbnailGradient: 'linear-gradient(135deg, #431407 0%, #c2410c 100%)',
    imageUrl: getAppUrl('images/software/1.png'),
    demoUrl: 'https://demo.hexalearn.com/Construction_erp/',
    iconName: 'Cpu',
    tags: ['Construction ERP', 'Equipment Tracking', 'Cost Analytics'],
    keyHighlight: 'Automated equipment uptime telemetry, job-site subcontractor labor logs, and real-time raw material procurement tracking.',
    githubOrDemoType: 'Live production build'
  },
 
  // {
  //   id: 'learnsphere-enterprise-lms',
  //   title: 'LearnSphere Enterprise LMS',
  //   category: 'Enterprise ERP & CRM',
  //   categorySlug: 'enterprise-erp',
  //   shortBadge: 'Enterprise LMS',
  //   description: 'Unified enterprise learning portal featuring competency tracking, automated course assignments, and xAPI audit logging.',
  //   techStack: ['React', 'Node.js', 'PostgreSQL', 'SCORM/xAPI'],
  //   architectureType: 'LMS & competency evaluation engine',
  //   throughputOrScale: 'SCORM/xAPI · SSO sync',
  //   featured: false,
  //   accentColor: '#2563eb',
  //   thumbnailGradient: 'linear-gradient(135deg, #082f49 0%, #1d4ed8 100%)',
  //   imageUrl: getAppUrl('images/software/project-elearning.jpg'),
  //   demoUrl: 'https://demo.hexalearn.com/school_erp',
  //   iconName: 'Server',
  //   tags: ['SCORM 1.2/2004', 'xAPI Telemetry', 'Competency Mapping'],
  //   keyHighlight: 'Full compatibility with SCORM 1.2/2004, xAPI learning records, and enterprise HR system single sign-on synchronization.',
  //   githubOrDemoType: 'Live production build'
  // },
 
];

export const FEATURED_SOFTWARE_DEMOS = SOFTWARE_DEMOS_DATA.filter(d => d.featured);
