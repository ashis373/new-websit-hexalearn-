/**
 * HexaLearn Official Practice & Solutions Brochures
 * Comprehensive collateral for prospective clients, enterprise teams, and partners.
 */
import { getAssetUrl } from '../services/urlHelper';

export interface BrochureItem {
  id: string;
  title: string;
  category: 'ALL' | 'OVERVIEW' | 'ELEARNING' | 'SOFTWARE' | 'MULTIMEDIA' | 'MARKETING' | 'QA';
  categoryLabel: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  pdfUrl: string;
  fileSize: string;
  pages: string;
  imageUrl: string;
  accentColor: string;
  publishYear: string;
}

export const BROCHURE_CATEGORIES = [
  { id: 'ALL', label: 'All Collateral' },
  { id: 'OVERVIEW', label: 'Corporate Overview' },
  { id: 'ELEARNING', label: 'eLearning & LXD' },
  { id: 'SOFTWARE', label: 'Software Engineering' },
  { id: 'QA', label: 'Quality Assurance' },
  { id: 'MULTIMEDIA', label: 'Multimedia' },
  { id: 'MARKETING', label: 'Digital Growth' },
];

export const BROCHURES_DATA: BrochureItem[] = [
  {
    id: 'corporate-overview',
    title: 'HexaLearn Corporate Overview',
    category: 'OVERVIEW',
    categoryLabel: 'Corporate Overview',
    badge: 'Enterprise Profile',
    tagline: 'Global footprint, core services, delivery models, and leadership vision.',
    description: 'An executive introduction to HexaLearn, highlighting our 15+ years of digital innovation, multidisciplinary practices, ISO certifications, and client engagement models across North America, Europe, and APAC.',
    highlights: [
      'Company history, mission, and core leadership principles',
      'Integrated delivery across all five core service practices',
      'ISO 9001:2015 and ISO/IEC 27001:2022 certified governance',
      'Global presence, client roster, and engagement models'
    ],
    pdfUrl: 'https://hexalearn.com/pdf/HexaLearn_Company%20Overview_Brochure.pdf',
    fileSize: '2.4 MB',
    pages: '12 Pages',
    imageUrl: getAssetUrl('/images/brochures/HexaeLearn-Overview.jpg'),
    accentColor: '#004593',
    publishYear: 'Current Edition'
  },
  {
    id: 'elearning-solutions',
    title: 'eLearning & Learning Experience Design',
    category: 'ELEARNING',
    categoryLabel: 'eLearning & LXD',
    badge: 'Core Practice',
    tagline: 'Custom learning design, interactive modules, and global workforce enablement.',
    description: 'Deep dive into our custom learning design methodology. Covers scenario-based learning, microlearning content, gamification frameworks, authoring tool proficiencies, and seamless LMS integration.',
    highlights: [
      'Scenario-based and simulation-driven learning modules',
      'Microlearning, mobile learning, and bite-sized delivery',
      'Gamified learning mechanics and interactive assessments',
      'SCORM, xAPI, and LMS platform deployment standards'
    ],
    pdfUrl: 'https://hexalearn.com/pdf/brochure/HexaLearn_eLearning_Brochure.pdf',
    fileSize: '3.1 MB',
    pages: '16 Pages',
    imageUrl: getAssetUrl('/images/brochures/eLEARNING.jpg'),
    accentColor: '#00d2d4',
    publishYear: 'Current Edition'
  },
  {
    id: 'software-engineering',
    title: 'Custom Software & Cloud Engineering',
    category: 'SOFTWARE',
    categoryLabel: 'Software Engineering',
    badge: 'Core Practice',
    tagline: 'Enterprise cloud applications, scalable SaaS portals, and API integrations.',
    description: 'Technical overview of our full-stack engineering capabilities. Explores our modern tech stack, custom web portals, mobile application development (iOS/Android), cloud infrastructure on AWS, and LMS/CMS integrations.',
    highlights: [
      'Custom web and mobile application development',
      'Scalable multi-tenant SaaS architecture development',
      'REST and GraphQL APIs with secure HR systems integration',
      'AWS cloud infrastructure, containerization, and DevOps pipelines'
    ],
    pdfUrl: 'https://hexalearn.com/pdf/brochure/HexaLearn_Software_Brochure%20%5B3%5D.pdf',
    fileSize: '2.8 MB',
    pages: '14 Pages',
    imageUrl: getAssetUrl('/images/brochures/Software-4.jpg'),
    accentColor: '#0284c7',
    publishYear: 'Current Edition'
  },
  {
    id: 'qa-testing',
    title: 'QA & Quality Engineering',
    category: 'QA',
    categoryLabel: 'Quality Assurance',
    badge: 'Core Practice',
    tagline: 'Certified quality auditing, test automation, and compliance testing.',
    description: 'Explore HexaLearn’s quality assurance and software testing capabilities, including automated regression testing, functional testing, cross-browser and device compatibility testing, performance benchmarking, and accessibility testing aligned with WCAG, ADA, and 508 compliance requirements.',
    highlights: [
      'Automated test suites and continuous regression testing',
      'WCAG, ADA, and 508 compliance validation',
      'High-load performance and concurrency benchmarking',
      'ISO 9001:2015 and ISO/IEC 27001:2022 release verification'
    ],
    pdfUrl: 'https://hexalearn.com/pdf/brochure/HexaLearn_Quality%20Assurance_Brochure.pdf',
    fileSize: '1.9 MB',
    pages: '10 Pages',
    imageUrl: getAssetUrl('/images/brochures/QA-Testing-1.jpg'),
    accentColor: '#10b981',
    publishYear: 'Current Edition'
  },
  {
    id: 'multimedia-creative',
    title: 'Multimedia & Creative Design',
    category: 'MULTIMEDIA',
    categoryLabel: 'Multimedia',
    badge: 'Core Practice',
    tagline: 'High-impact 2D/3D animation, motion graphics, and corporate video.',
    description: 'Visual showcase of our creative studio including 2D character animation, 3D product visualization, industrial simulations, whiteboard explainer videos, corporate video production, UI/UX design, and audio/video post-production.',
    highlights: [
      '2D character animation and whiteboard explainer videos',
      '3D industrial rendering and product assembly simulations',
      'Corporate video production and AV post-production',
      'Interactive UI/UX prototyping and design system assets'
    ],
    pdfUrl: 'https://hexalearn.com/pdf/brochure/HexaLearn_%20Multimedia_Brochure.pdf',
    fileSize: '3.5 MB',
    pages: '14 Pages',
    imageUrl: getAssetUrl('/images/brochures/Multimedia-1.jpg'),
    accentColor: '#04d1d6',
    publishYear: 'Current Edition'
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & Growth',
    category: 'MARKETING',
    categoryLabel: 'Digital Marketing & Growth',
    badge: 'Core Practice',
    tagline: 'Enterprise search visibility, performance media, and conversion optimization.',
    description: 'Strategic guide to our B2B growth and digital marketing services. Outlines our data-driven approach to technical SEO, paid search/social campaigns, content thought leadership, and lead generation funnel optimization.',
    highlights: [
      'Enterprise technical SEO and keyword visibility',
      'Paid search (SEM) and targeted performance campaigns',
      'Content marketing and authoritative thought leadership',
      'Conversion rate optimization (CRO) and funnel analytics'
    ],
    pdfUrl: 'https://hexalearn.com/pdf/brochure/HexaLearn_Digital%20Marketing_Brochure%20%5B1%5D.pdf',
    fileSize: '2.2 MB',
    pages: '12 Pages',
    imageUrl: getAssetUrl('/images/brochures/Digital-Marketing-1.jpg'),
    accentColor: '#ffcd26',
    publishYear: 'Current Edition'
  },
  {
    id: 'video-to-elearning',
    title: 'Video to eLearning Transformation',
    category: 'ELEARNING',
    categoryLabel: 'Specialized Solution',
    badge: 'Specialized Solution',
    tagline: 'Transforming passive video webinars into trackable interactive modules.',
    description: 'Learn how HexaLearn converts passive recordings, Zoom webinars, training sessions, and raw video footage into high-retention, interactive digital learning modules equipped with knowledge checks, bookmarks, and SCORM/xAPI tracking.',
    highlights: [
      'Turn long recordings into structured bite-sized modules',
      'Interactive checkpoints, quizzes, and decision branches',
      'Searchable transcripts, closed captions, and multi-track audio',
      'Full LMS reporting: completion, scores, and time tracked'
    ],
    pdfUrl: 'https://hexalearn.com/pdf/latest/v1/HexaLearn_Video%20to%20eLearning%20Services.pdf',
    fileSize: '2.6 MB',
    pages: '8 Pages',
    imageUrl: getAssetUrl('/images/brochures/Video-to-eLearning-Services.jpg'),
    accentColor: '#3E8F2A',
    publishYear: 'Special Edition'
  },
  {
    id: 'translation-conversion',
    title: 'Course Translation & Legacy Conversion',
    category: 'ELEARNING',
    categoryLabel: 'Specialized Solution',
    badge: 'Specialized Solution',
    tagline: 'Multi-language course localization and responsive HTML5 modernization.',
    description: 'A detailed walkthrough of our course modernization and localization practice. We convert legacy courseware into responsive HTML5 and translate content into 40+ global languages with native voice-over and cultural nuance.',
    highlights: [
      'Legacy course migration to modern responsive HTML5',
      'Translation and localization across 40+ languages',
      'Native voice-over recording, syncing, and subtitling',
      'Strict quality validation to preserve instructional integrity'
    ],
    pdfUrl: 'https://hexalearn.com/pdf/brochure/HexaLearn_Translation%20and%20Conversion%20of%20eCourses_Brochure.pdf',
    fileSize: '2.1 MB',
    pages: '10 Pages',
    imageUrl: getAssetUrl('/images/brochures/Translation-and-conversion-of-E-courses.jpg'),
    accentColor: '#6366f1',
    publishYear: 'Special Edition'
  }
];
