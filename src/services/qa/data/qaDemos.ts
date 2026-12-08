export interface QaDemoItem {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  description: string;
  techToolTagPill: string;
  primaryCtaText: string;
  imageUrl: string;
  videoUrl: string;
  testTools: string[];
  testCoverage: string;
  executionSpeed: string;
  featured?: boolean;
  accentColor: string;
  thumbnailGradient: string;
  iconName: string;
  tags: string[];
  qualityMetric: string;
  frameworkType: string;
}

export const QA_DEMO_CATEGORIES = [
  'All QA Suites',
  'Content & Learning Accuracy',
  'Functional Validation',
  'Test Automation Frameworks',
  'Cross Environment Validation',
  'Multi-Device Experience',
  'Learning Platform Validation',
  'Accessibility & Screen Readers',
  'Performance & Load Stress'
] as const;

export const QA_DEMOS_DATA: QaDemoItem[] = [
  // 01. Content Testing
  {
    id: 'content-testing',
    title: 'Content Testing',
    category: 'Content & Learning Accuracy',
    categorySlug: 'content-testing',
    description: 'Review digital content for accuracy, consistency, readability, media integrity, instructional flow, and localization readiness.',
    techToolTagPill: 'Proofreading · Media checks · Localization',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/qa/demo/Content-Testing.png',
    videoUrl: 'https://hexalearn.com/democourses/qa/ContentTesting.mp4',
    testTools: ['Proofreading', 'Media Auditing', 'Copy Localization', 'Style Guides'],
    testCoverage: '100% Content accuracy',
    executionSpeed: 'Zero typographical defects',
    featured: true,
    accentColor: '#3E8F2A',
    thumbnailGradient: 'linear-gradient(135deg, #022c22 0%, #15803d 100%)',
    iconName: 'FileCheck',
    tags: ['Proofreading', 'Media Checks', 'Localization', 'Readability'],
    qualityMetric: 'Verified 100% accuracy across digital instructional modules and localized assets.',
    frameworkType: 'Content integrity audit'
  },

  // 02. Interaction Testing
  {
    id: 'interaction-testing',
    title: 'Interaction Testing',
    category: 'Functional Validation',
    categorySlug: 'interaction-testing',
    description: 'Validate buttons, forms, navigation, workflows, user actions, and interactive components to ensure every feature behaves as intended.',
    techToolTagPill: 'Forms · Navigation · UI controls',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/qa/demo/Interaction-Testing.png',
    videoUrl: 'https://hexalearn.com/democourses/qa/InteractionTesting.mp4',
    testTools: ['UI State Machine', 'DOM Validation', 'Event Triggers', 'Form Controls'],
    testCoverage: '100% User flows verified',
    executionSpeed: '0ms UI state latency',
    featured: true,
    accentColor: '#06b6d4',
    thumbnailGradient: 'linear-gradient(135deg, #001238 0%, #0e7490 100%)',
    iconName: 'MousePointer',
    tags: ['Forms', 'Navigation', 'UI Controls', 'Workflows'],
    qualityMetric: 'Eliminated interactive drop-off points with verified zero-latency user flows.',
    frameworkType: 'Interactive journey test harness'
  },

  // 03. Web App Automation Testing
  {
    id: 'automation-testing',
    title: 'Web App Automation Testing',
    category: 'Test Automation Frameworks',
    categorySlug: 'test-automation',
    description: 'Automate end-to-end application journeys, regression suites, API interactions, and release validation through repeatable test pipelines.',
    techToolTagPill: 'Playwright · Selenium · API testing · CI/CD',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/qa/demo/Web App Automation Testing.png',
    videoUrl: 'https://hexalearn.com/democourses/qa/Automation%20Testing%20Demo.mp4',
    testTools: ['Playwright', 'Selenium Grid', 'TypeScript', 'Docker', 'Allure'],
    testCoverage: '98% Critical flows',
    executionSpeed: '3.8 Mins · 32 Workers',
    featured: true,
    accentColor: '#38bdf8',
    thumbnailGradient: 'linear-gradient(135deg, #022c22 0%, #0284c7 100%)',
    iconName: 'Cpu',
    tags: ['Playwright', 'Selenium', 'API Testing', 'CI/CD Pipelines'],
    qualityMetric: 'Reduced deployment regression defects by 94% across 8 bi-weekly releases.',
    frameworkType: 'Cloud-parallelized test automation'
  },

  // 04. Browser Testing (Cross-browser)
  {
    id: 'browser-testing',
    title: 'Browser Testing',
    category: 'Cross Environment Validation',
    categorySlug: 'browser-testing',
    description: 'Verify functional consistency, rendering, navigation, and interactive behaviour across modern browsers and browser versions.',
    techToolTagPill: 'Chrome · Firefox · Safari · Edge',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/qa/demo/Browser Testing.png',
    videoUrl: 'https://hexalearn.com/democourses/qa/Cross-browser%20Testing%20Demo.mp4',
    testTools: ['Chrome', 'Firefox', 'Safari', 'Edge', 'BrowserStack'],
    testCoverage: '100% Cross-browser matrix',
    executionSpeed: 'Zero UI rendering divergence',
    featured: true,
    accentColor: '#10b981',
    thumbnailGradient: 'linear-gradient(135deg, #001238 0%, #059669 100%)',
    iconName: 'Globe',
    tags: ['Cross-Browser', 'Rendering Parity', 'Multi-Engine', 'Compatibility'],
    qualityMetric: 'Maintained 100% pixel-perfect rendering consistency across all major browser rendering engines.',
    frameworkType: 'Cross-browser compatibility suite'
  },

  // 05. Responsive Testing
  {
    id: 'responsive-testing',
    title: 'Responsive Testing',
    category: 'Multi-Device Experience',
    categorySlug: 'responsive-testing',
    description: 'Validate layouts, typography, navigation, and media behaviour across desktop, tablet, and mobile screen sizes and orientations.',
    techToolTagPill: 'Desktop · Tablet · Mobile · Orientation',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/qa/demo/Responsive-Testing.jpg',
    videoUrl: 'https://hexalearn.com/democourses/qa/Responsive%20Testing%20Demo.mp4',
    testTools: ['Viewport Matrix', 'Orientation Emulation', 'Breakpoints CI', 'Device Lab'],
    testCoverage: '40+ Viewport resolutions',
    executionSpeed: 'Zero layout shifting (CLS < 0.05)',
    featured: true,
    accentColor: '#67C84A',
    thumbnailGradient: 'linear-gradient(135deg, #042f2e 0%, #16a34a 100%)',
    iconName: 'Smartphone',
    tags: ['Desktop', 'Tablet', 'Mobile', 'Orientation Matrix'],
    qualityMetric: 'Guaranteed fluid responsive transitions with zero horizontal scroll across all device viewports.',
    frameworkType: 'Multi-device responsive benchmark'
  },

  // 06. LMS Testing
  {
    id: 'lms-testing',
    title: 'LMS Testing',
    category: 'Learning Platform Validation',
    categorySlug: 'lms-testing',
    description: 'Test course delivery, learner progression, assessments, tracking, reporting, and LMS integrations across SCORM and xAPI environments.',
    techToolTagPill: 'SCORM · xAPI · Assessments · LRS',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/qa/demo/LMS Testing.png',
    videoUrl: 'https://hexalearn.com/democourses/qa/LMS%20TestingDemo.mp4',
    testTools: ['SCORM 1.2/2004', 'xAPI (Tin Can)', 'Moodle', 'Canvas', 'SuccessFactors'],
    testCoverage: '100% LMS compliance',
    executionSpeed: 'Certified telemetry handshake',
    featured: true,
    accentColor: '#a855f7',
    thumbnailGradient: 'linear-gradient(135deg, #1e1b4b 0%, #7e22ce 100%)',
    iconName: 'GraduationCap',
    tags: ['SCORM 1.2/2004', 'xAPI (Tin Can)', 'Assessments', 'LMS Handshake'],
    qualityMetric: 'Verified full compliance with enterprise LMS standards and accurate completion tracking.',
    frameworkType: 'LMS interoperability suite'
  },

  // 07. Accessibility Suite (Enterprise Showcase)
  {
    id: 'wcag-508-accessibility-testbed',
    title: 'Enterprise WCAG, ADA, and 508 compliance audit suite',
    category: 'Accessibility & Screen Readers',
    categorySlug: 'accessibility',
    description: 'Dual automated and assistive testing protocol combining axe-core rule engines with certified manual JAWS, NVDA, and VoiceOver screen reader inspection.',
    techToolTagPill: 'axe-core · NVDA · JAWS · VoiceOver',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/qa/demo/Content-Testing.png',
    videoUrl: 'https://hexalearn.com/democourses/qa/ContentTesting.mp4',
    testTools: ['axe-core', 'NVDA', 'JAWS', 'VoiceOver', 'Lighthouse', 'Pa11y'],
    testCoverage: '100% WCAG, ADA, and 508 compliance checkpoints',
    executionSpeed: 'Zero critical accessibility defects',
    featured: false,
    accentColor: '#10b981',
    thumbnailGradient: 'linear-gradient(135deg, #001238 0%, #059669 100%)',
    iconName: 'Award',
    tags: ['WCAG, ADA, and 508 compliance', 'Screen Reader Labs', 'VPAT 2.4/ACR Ready'],
    qualityMetric: 'Generated verifiable VPAT 2.4/ACR reports achieving federal Section 508 approval.',
    frameworkType: 'Accessibility certification suite'
  },

  // 08. Performance Load Suite
  {
    id: 'k6-distributed-load-stress-lab',
    title: 'Distributed 50,000 concurrent user load stress console',
    category: 'Performance & Load Stress',
    categorySlug: 'performance',
    description: 'High-concurrency performance harness simulating sudden traffic spikes, database contention bottlenecks, and auto-scaling elasticity thresholds.',
    techToolTagPill: 'k6 Cloud · Grafana · Prometheus · AWS',
    primaryCtaText: 'Launch Demo',
    imageUrl: '/images/qa/demo/Web App Automation Testing.png',
    videoUrl: 'https://hexalearn.com/democourses/qa/Automation%20Testing%20Demo.mp4',
    testTools: ['k6 Cloud', 'Grafana', 'Prometheus', 'AWS Fargate', 'JMeter'],
    testCoverage: '50k Concurrent users',
    executionSpeed: 'Sub-800ms response under peak load',
    featured: false,
    accentColor: '#3b82f6',
    thumbnailGradient: 'linear-gradient(135deg, #001738 0%, #1d4ed8 100%)',
    iconName: 'Activity',
    tags: ['k6 Load Test', 'Grafana Telemetry', 'Auto-Scale Verification'],
    qualityMetric: 'Prevented Black Friday outage by identifying connection pool exhaustion prior to release.',
    frameworkType: 'Distributed performance benchmark'
  }
];

export const FEATURED_QA_DEMOS = QA_DEMOS_DATA.filter(d => d.featured);
