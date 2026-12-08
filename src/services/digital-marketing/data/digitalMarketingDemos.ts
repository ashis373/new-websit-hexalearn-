export interface DigitalMarketingDemoItem {
  id: string;
  title: string;
  category: string;
  categorySlug: string;
  description: string;
  techToolTagPill: string;
  platformsOrTools: string[];
  kpiMetric: string;
  growthTimeframe: string;
  featured?: boolean;
  accentColor: string;
  thumbnailGradient: string;
  iconName: string;
  tags: string[];
  experimentSummary: string;
  playbookType: string;
  imageUrl: string;
  demoUrl: string;
}

export const DIGITAL_MARKETING_DEMO_CATEGORIES = [
  'All Growth Engines',
  'Enterprise SEO & GEO',
  'Content Strategy',
  'Paid Acquisition & ABM',
  'Social Marketing',
  'Marketing Automation',
  'Conversion Rate Optimization'
] as const;

export const DIGITAL_MARKETING_DEMOS_DATA: DigitalMarketingDemoItem[] = [
  // 1. SEO & AI OPTIMISATION ENGINE
  {
    id: 'seo-ai-optimisation-engine',
    title: 'SEO & AI Optimisation Engine',
    category: 'Enterprise SEO & GEO',
    categorySlug: 'enterprise-seo',
    description: 'Live campaign simulation demonstrating keyword gap analysis, AI-driven search visibility, and automated schema optimization for higher organic rankings.',
    techToolTagPill: '• AI Search Audit · Live SERP Tracker',
    platformsOrTools: ['Semrush', 'Schema.org', 'Google Search Console', 'Gemini GEO', 'Ahrefs'],
    kpiMetric: '+240% Search visibility',
    growthTimeframe: 'Live Simulation',
    featured: true,
    accentColor: '#0ea5e9',
    thumbnailGradient: 'linear-gradient(135deg, #082f49 0%, #0284c7 100%)',
    iconName: 'Search',
    tags: ['Keyword Gap Analysis', 'AI Search Visibility', 'Schema Optimization'],
    experimentSummary: 'Automated schema optimization and keyword gap analysis driving top positions across Google AI Overviews and traditional organic search.',
    playbookType: 'AI search & SEO architecture',
    imageUrl: '/images/marketing/demo/industrialized-catalog-transformation-factory.png',
    demoUrl: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fhexalearn.com%2Fdemocourses%2Fdigital%2520growth%2FHexaLearn_SEO_AI_Optimisation_Engine_Demo1.pptx'
  },

  // 2. CONTENT MARKETING & STRATEGY PLANNER
  {
    id: 'content-marketing-strategy-planner',
    title: 'Content Marketing & Strategy Planner',
    category: 'Content Strategy',
    categorySlug: 'content-strategy',
    description: 'Interactive workflow simulation mapping audience personas, omnichannel editorial calendars, and pillar-cluster architectures for sustained brand authority.',
    techToolTagPill: '• Editorial Matrix · Funnel Attribution',
    platformsOrTools: ['Ahrefs', 'Clearscope', 'HubSpot CMS', 'Notion', 'Figma'],
    kpiMetric: '+180% Inbound authority',
    growthTimeframe: 'Interactive Workflow',
    featured: true,
    accentColor: '#ec4899',
    thumbnailGradient: 'linear-gradient(135deg, #18181b 0%, #be185d 100%)',
    iconName: 'FileText',
    tags: ['Audience Personas', 'Editorial Calendars', 'Pillar-Cluster Architectures'],
    experimentSummary: 'Maps audience buying stages to targeted pillar-cluster topic architectures, driving continuous organic inbound pipeline.',
    playbookType: 'Omnichannel editorial matrix',
    imageUrl: '/images/marketing/demo/content-marketing.png',
    demoUrl: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fhexalearn.com%2Fdemocourses%2Fdigital%2520growth%2FContent_Marketing_Strategy_Planner_Demo1.pptx'
  },

  // 3. PERFORMANCE MARKETING & LEAD GENERATION SIMULATOR
  {
    id: 'performance-marketing-lead-gen-simulator',
    title: 'Performance Marketing & Lead Generation Simulator',
    category: 'Paid Acquisition & ABM',
    categorySlug: 'paid-acquisition',
    description: 'End-to-end paid acquisition sandbox modelling multi-channel ad bidding, conversion funnel optimization, and real-time tracking for high-intent leads.',
    techToolTagPill: '• Ad Spend Optimizer · Conversion Funnel',
    platformsOrTools: ['Google Ads', 'LinkedIn Ads', '6sense', 'Looker Studio', 'BigQuery'],
    kpiMetric: '4.8x Return on ad spend',
    growthTimeframe: 'Real-time Sandbox',
    featured: true,
    accentColor: '#10b981',
    thumbnailGradient: 'linear-gradient(135deg, #022c22 0%, #059669 100%)',
    iconName: 'TrendingUp',
    tags: ['Multi-Channel Bidding', 'Funnel Optimization', 'Real-Time Tracking'],
    experimentSummary: 'Models multi-channel ad bidding and real-time attribution, cutting blended customer acquisition costs by 38%.',
    playbookType: 'Paid acquisition sandbox',
    imageUrl: '/images/marketing/demo/lead.png',
    demoUrl: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fhexalearn.com%2Fdemocourses%2Fdigital%2520growth%2FPerformance_Marketing_Lead_Generation_Simulator_Demo1.pptx'
  },

  // 4. SOCIAL MEDIA MARKETING & ENGAGEMENT STUDIO
  {
    id: 'social-media-engagement-studio',
    title: 'Social Media Marketing & Engagement Studio',
    category: 'Social Marketing',
    categorySlug: 'social-marketing',
    description: 'Interactive campaign simulation showcasing multi-platform content scheduling, audience sentiment tracking, and viral reach analytics for community growth.',
    techToolTagPill: '• Social Listening · Engagement Analytics',
    platformsOrTools: ['Sprout Social', 'Brandwatch', 'Buffer', 'Canva', 'YouTube Studio'],
    kpiMetric: '+320% Community reach',
    growthTimeframe: 'Live Simulation',
    featured: true,
    accentColor: '#8b5cf6',
    thumbnailGradient: 'linear-gradient(135deg, #1e1b4b 0%, #7e22ce 100%)',
    iconName: 'Share2',
    tags: ['Multi-Platform Scheduling', 'Sentiment Tracking', 'Reach Analytics'],
    experimentSummary: 'Demonstrates cross-channel campaign choreography and audience sentiment scoring to accelerate viral brand advocacy.',
    playbookType: 'Community engagement studio',
    imageUrl: '/images/marketing/demo/social-media-engagement-studio.jpg',
    demoUrl: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fhexalearn.com%2Fdemocourses%2Fdigital%2520growth%2FHexaLearn_Social_Media_Engagement_Studio1.pptx'
  },

  // 5. MARKETING AUTOMATION & EMAIL LIFECYCLE ENGINE
  {
    id: 'marketing-automation-email-lifecycle-engine',
    title: 'Marketing Automation & Email Lifecycle Engine',
    category: 'Marketing Automation',
    categorySlug: 'automation',
    description: 'Interactive workflow simulation illustrating behavioral trigger sequences, dynamic audience segmentation, and automated drip campaigns for higher conversion retention.',
    techToolTagPill: '• Workflow Builder · Lead Scoring',
    platformsOrTools: ['Marketo', 'Salesforce CRM', 'Klaviyo', 'Segment CDP', 'Customer.io'],
    kpiMetric: '+65% Retention rate',
    growthTimeframe: 'Interactive Engine',
    featured: true,
    accentColor: '#67C84A',
    thumbnailGradient: 'linear-gradient(135deg, #022c22 0%, #15803d 100%)',
    iconName: 'Zap',
    tags: ['Trigger Sequences', 'Audience Segmentation', 'Automated Drips'],
    experimentSummary: 'Visualizes event-driven behavioral trigger branching and dynamic lead scoring matrix to reduce churn and elevate sales velocity.',
    playbookType: 'Behavioral lifecycle builder',
    imageUrl: '/images/marketing/demo/Lifecycl-1-1.jpg',
    demoUrl: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fhexalearn.com%2Fdemocourses%2Fdigital%2520growth%2FHexaLearn_Marketing_Automation_Email_Lifecycle_Engine1.pptx'
  },

  // 6. WEBSITE OPTIMISATION & ANALYTICS SUITE
  {
    id: 'website-optimisation-analytics-suite',
    title: 'Website Optimisation & Analytics Suite',
    category: 'Conversion Rate Optimization',
    categorySlug: 'cro',
    description: 'Interactive performance simulation demonstrating user behaviour heatmaps, A/B conversion testing, and real-time traffic attribution to maximize site engagement.',
    techToolTagPill: '• Heatmap Diagnostics · Conversion Attribution',
    platformsOrTools: ['Optimizely', 'Hotjar', 'Google Analytics 4', 'Mixpanel', 'FullStory'],
    kpiMetric: '+48% Conversion rate lift',
    growthTimeframe: 'Interactive Suite',
    featured: true,
    accentColor: '#f59e0b',
    thumbnailGradient: 'linear-gradient(135deg, #1c1917 0%, #d97706 100%)',
    iconName: 'Target',
    tags: ['Behavior Heatmaps', 'A/B Testing', 'Conversion Attribution'],
    experimentSummary: 'Pinpoints high-friction conversion roadblocks through real-time session heatmaps and multi-variant checkout optimization.',
    playbookType: 'CRO & attribution suite',
    imageUrl: '/images/marketing/demo/website-optimisation-analytics-suite.jpg',
    demoUrl: 'https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fhexalearn.com%2Fdemocourses%2Fdigital%2520growth%2FHexaLearn_Website_Optimisation_Analytics_Suite1.pptx'
  }
];

export const FEATURED_DIGITAL_MARKETING_DEMOS = DIGITAL_MARKETING_DEMOS_DATA.filter(d => d.featured);
