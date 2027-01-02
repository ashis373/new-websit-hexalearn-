/**
 * HexaLearn Enterprise Centralized SEO Engine
 * Environment-Aware SEO Resolution & Head Management
 * 
 * Order of Resolution:
 * 1. Environment Crawl Policy (DEV = global noindex, nofollow, noarchive; PROD = Admin-driven)
 * 2. Admin Live Published Metadata (from LocalStorage / PHP API)
 * 3. Audited Canonical Route Registry Fallback (src/data/seoRegistry.ts)
 * 4. Safe Dynamic Route Fallback (strictly route-specific, NEVER homepage)
 */

import { useEffect, useState } from 'react';
import { getRouteSEOFallback, CanonicalSEORecord } from '../data/seoRegistry';
import { BusinessFactMap, FALLBACK_BUSINESS_FACTS } from '../data/businessFactsFallback';
import { interpolateBusinessFacts } from './businessFacts';
import { getApiUrl } from './urlHelper';

export interface BotDirectiveEntry {
  name: string;
  enabled: boolean;
  content: string;
}

export interface PageSEOPayload {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl: string;
  ogType?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  twitterUrl?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  robots?: string;
  googlebot?: string;
  botDirectives?: BotDirectiveEntry[];
  schema?: Record<string, any>;
  localBusinessSchema?: Record<string, any> | null;
  productReviewSchema?: Record<string, any> | null;
  faqSchema?: Record<string, any> | null;
  websiteSearchSchema?: Record<string, any> | null;
  environment: 'development' | 'production';
  isDevelopmentBlocked: boolean;
}

export interface SEOEnvironmentConfig {
  siteOrigin: string;
  basePath: string;
  environment: 'development' | 'production';
  globalRobotsOverride?: string;
}

/**
 * Enterprise Environment Configuration
 * Always respects admin-configured robots/indexability directives.
 */
export const isDevEnvironment = (): boolean => {
  return false;
};

export const getSeoEnvironmentConfig = (): SEOEnvironmentConfig => {
  return {
    siteOrigin: 'https://hexalearn.com',
    basePath: '',
    environment: 'production',
    globalRobotsOverride: undefined
  };
};

export const SEO_SITE_CONFIG: SEOEnvironmentConfig = {
  siteOrigin: 'https://hexalearn.com',
  basePath: '',
  environment: 'production',
  globalRobotsOverride: undefined
};

interface FaqEntry {
  name: string;
  text: string;
}

const ROUTE_FAQ_ITEMS: Record<string, FaqEntry[]> = {
  '/our-expertise': [
    {
      name: '1. What are the core areas of expertise at HexaLearn?',
      text: 'HexaLearn specializes in eLearning and Learning Experience Design (LXD), software engineering, multimedia development, digital marketing, and quality assurance. We combine technology, creativity, and industry expertise to deliver scalable digital solutions that meet business objectives.'
    },
    {
      name: 'How does HexaLearn help businesses with digital transformation?',
      text: 'HexaLearn helps businesses accelerate digital transformation through custom software development, cloud-based applications, enterprise learning platforms, interactive multimedia, and digital growth strategies. Our solutions are designed to improve operational efficiency, user experience, and business performance.'
    },
    {
      name: 'Does HexaLearn provide custom eLearning development services?',
      text: 'Yes, HexaLearn provides custom eLearning development services, including instructional design, interactive learning modules, scenario-based learning, microlearning, gamification, and responsive eLearning solutions tailored to organizational training requirements.'
    },
    {
      name: 'What technologies does HexaLearn use for software development?',
      text: 'HexaLearn works with modern web technologies and development frameworks, including React, Node.js, JavaScript, PHP, MySQL, and cloud-based technologies. We select the appropriate technology stack based on project requirements, scalability, security, and performance needs.'
    }
  ],
  '/services/elearning/custom-elearning': [
    {
      name: '1. What is custom eLearning development?',
      text: "Custom eLearning development is the process of creating tailored online training courses based on an organization's specific learning objectives, business needs, and employee requirements. It includes interactive content, multimedia, assessments, and engaging learning experiences."
    },
    {
      name: '2. What are the benefits of custom eLearning for businesses?',
      text: 'Custom eLearning helps businesses improve employee training, increase learner engagement, reduce training costs, maintain consistent learning experiences, and measure training performance. It also allows organizations to create learning programs aligned with their business goals.'
    },
    {
      name: '3. What types of custom eLearning solutions does HexaLearn offer?',
      text: 'HexaLearn offers customized eLearning solutions, including interactive training modules, scenario-based learning, microlearning, gamified learning, responsive eLearning courses, and multimedia-based training content.'
    },
    {
      name: '4. How does custom eLearning differ from off-the-shelf training courses?',
      text: "Custom eLearning is designed around an organization's specific requirements, branding, workflows, and learning objectives. Off-the-shelf courses provide ready-made content that may not fully address a company's unique training needs."
    },
    {
      name: '5. Can custom eLearning courses work on mobile devices?',
      text: 'Yes, custom eLearning courses can be developed with responsive design to support desktops, laptops, tablets, and smartphones. This allows learners to access training materials across different devices.'
    }
  ],
  '/services/elearning/scenario-based': [
    {
      name: 'What is scenario-based eLearning?',
      text: 'Scenario-based eLearning is an interactive training approach that places learners in realistic situations where they make decisions, solve problems, and experience the outcomes of their choices. It helps improve practical knowledge, critical thinking, and decision-making skills.'
    },
    {
      name: '2. What are the benefits of scenario-based eLearning?',
      text: 'Scenario-based eLearning improves learner engagement, critical thinking, problem-solving, decision-making, and knowledge retention. It allows employees to practice real-world situations in a safe and controlled learning environment.'
    },
    {
      name: '3. How does scenario-based learning work?',
      text: 'Scenario-based learning presents learners with realistic workplace situations, challenges, and decision-making opportunities. Learners select different responses, receive feedback, and understand the consequences of their decisions.'
    },
    {
      name: '4. What industries can benefit from scenario-based eLearning?',
      text: 'Industries such as healthcare, banking, manufacturing, retail, education, and information technology can benefit from scenario-based eLearning. It helps employees develop practical skills and handle industry-specific workplace challenges.'
    }
  ],
  '/services/elearning/learning-experience-design': [
    {
      name: '1. What is Learning Experience Design (LXD)?',
      text: 'Learning Experience Design (LXD) is a learner-centered approach to creating engaging, effective, and meaningful learning experiences. It combines instructional design, user experience (UX), learning psychology, and technology to help learners achieve better learning outcomes.'
    },
    {
      name: '2. What are the benefits of Learning Experience Design?',
      text: 'Learning Experience Design improves learner engagement, knowledge retention, motivation, and overall training effectiveness. It creates structured and interactive learning experiences that make complex information easier to understand and apply.'
    },
    {
      name: '3. How is Learning Experience Design different from instructional design?',
      text: 'Instructional design primarily focuses on developing effective learning content and achieving instructional objectives. Learning Experience Design takes a broader approach by considering the entire learner journey, including usability, accessibility, engagement, interaction, and emotional experience.'
    },
    {
      name: '4. Why is Learning Experience Design important for corporate training?',
      text: 'LXD makes corporate training more engaging, relevant, and accessible. It helps organizations create employee training programs that support skill development, improve knowledge retention, and align learning activities with business objectives.'
    }
  ],
  '/services/elearning/blended-learning': [
    {
      name: 'What are blended learning solutions?',
      text: 'Blended learning solutions combine traditional face-to-face training with digital learning methods such as online courses, virtual classrooms, interactive modules, and multimedia content. This approach provides learners with flexible and engaging learning experiences.'
    },
    {
      name: '2. What are the benefits of blended learning for businesses?',
      text: 'Blended learning helps businesses improve employee engagement, increase knowledge retention, reduce training costs, and provide flexible learning opportunities. It also allows organizations to combine instructor-led training with self-paced digital learning.'
    },
    {
      name: '3. How does blended learning work?',
      text: 'Blended learning combines classroom sessions, online learning modules, virtual instructor-led training, assessments, and collaborative activities. Learners can study digital content independently while participating in instructor-led sessions for discussions and practical activities.'
    },
    {
      name: '4. What are the different types of blended learning models?',
      text: 'Common blended learning models include the flipped classroom, rotation model, flex model, enriched virtual model, and self-blended model. Organizations can select the appropriate approach based on their training objectives and learner requirements.'
    }
  ],
  '/services/elearning/microlearning': [
    {
      name: 'What is microlearning?',
      text: 'Microlearning is a learning approach that delivers information through short, focused, and easy-to-understand learning modules. It helps learners acquire specific knowledge or skills in less time through videos, interactive content, quizzes, infographics, and short digital lessons.'
    },
    {
      name: '2. What are the benefits of microlearning for businesses?',
      text: 'Microlearning helps businesses improve employee engagement, knowledge retention, and training flexibility. It allows employees to learn at their own pace, access information quickly, and develop skills without spending long hours in traditional training sessions.'
    },
    {
      name: '3. What is bite-sized learning content?',
      text: 'Bite-sized learning content refers to small, focused learning materials designed to communicate one specific concept or skill at a time. Examples include short videos, interactive presentations, quick quizzes, infographics, and brief training modules.'
    },
    {
      name: '4. How does microlearning improve employee training?',
      text: 'Microlearning improves employee training by breaking complex topics into smaller and manageable lessons. Employees can focus on individual learning objectives, revisit important information, and apply their knowledge more effectively in real workplace situations.'
    },
    {
      name: '5. What types of content are used in microlearning?',
      text: 'Microlearning can include short educational videos, animated presentations, interactive quizzes, infographics, flashcards, podcasts, scenario-based activities, and mobile-friendly learning modules. The content format depends on the learning objectives and target audience.'
    }
  ],
  '/services/elearning/gamified-learning': [
    {
      name: '1. What is gamified learning?',
      text: 'Gamified learning is an educational approach that uses game elements such as points, badges, leaderboards, challenges, rewards, and progress tracking to make learning more interactive and engaging. It encourages learners to participate actively and achieve learning objectives.'
    },
    {
      name: '2. What are serious games in eLearning?',
      text: 'Serious games are interactive games designed primarily for educational, training, or skill-development purposes rather than entertainment alone. They allow learners to practice real-world situations, solve problems, and develop practical skills in an engaging environment.'
    },
    {
      name: '3. What are the benefits of gamified learning for businesses?',
      text: 'Gamified learning helps businesses increase employee engagement, encourage active participation, improve knowledge retention, and motivate employees to complete training programs. It also makes workplace learning more interactive and enjoyable.'
    },
    {
      name: '4. How does gamification improve employee training?',
      text: 'Gamification improves employee training by introducing challenges, rewards, competition, and interactive activities. These elements encourage employees to participate in training, track their progress, and apply their knowledge through practical learning experiences.'
    }
  ],
  '/services/elearning/360-degree': [
    {
      name: '1. What is 360-degree interactive eLearning?',
      text: '360-degree interactive eLearning is an immersive digital learning approach that uses panoramic visuals, interactive hotspots, and virtual environments to create engaging training experiences. It allows learners to explore realistic environments and interact with learning content from different viewing angles.'
    },
    {
      name: '2. What are the benefits of 360-degree interactive eLearning?',
      text: '360-degree interactive eLearning improves learner engagement, spatial understanding, knowledge retention, and practical learning. It allows learners to explore real-world environments virtually without needing to visit physical locations.'
    },
    {
      name: '3. How does 360-degree eLearning work?',
      text: '360-degree eLearning uses panoramic images or videos to create an interactive virtual environment. Learners can navigate through different areas, select interactive hotspots, view additional information, and complete learning activities within the environment.'
    },
    {
      name: '4. What industries can benefit from 360-degree interactive eLearning?',
      text: 'Industries such as healthcare, manufacturing, construction, hospitality, education, retail, and aviation can benefit from 360-degree interactive eLearning. It can support workplace safety, equipment familiarization, facility orientation, and operational training.'
    }
  ],
  '/services/elearning/scorm-xapi': [
    {
      name: '1. What is SCORM in eLearning?',
      text: 'SCORM (Sharable Content Object Reference Model) is a set of technical standards that allows eLearning courses to communicate with compatible Learning Management Systems (LMS). It helps track learner progress, course completion, assessment scores, and learning activity.'
    },
    {
      name: '2. What is xAPI in eLearning?',
      text: 'xAPI (Experience API), also known as Tin Can API, is a learning technology standard that records and tracks learning experiences across different platforms and environments. It allows organizations to collect learning activity data beyond traditional LMS-based courses.'
    },
    {
      name: '3. What is the difference between SCORM and xAPI?',
      text: 'SCORM mainly tracks learning activities within compatible LMS platforms, such as course completion, scores, and time spent. xAPI offers more flexible tracking of learning experiences across multiple environments, including mobile applications, simulations, offline learning, and workplace activities.'
    }
  ],
  '/services/elearning/lms-integration': [
    {
      name: '1. What is a Learning Management System (LMS)?',
      text: 'A Learning Management System (LMS) is a digital platform used to create, manage, deliver, and track online training programs. It helps organizations manage employee learning, monitor course progress, conduct assessments, and evaluate training performance from a centralized system.'
    },
    {
      name: '2. Why is LMS selection important for businesses?',
      text: 'Choosing the right LMS helps businesses manage training activities efficiently, improve employee learning experiences, and monitor training outcomes. The right platform should align with organizational goals, learner requirements, technical infrastructure, and future scalability.'
    },
    {
      name: '3. What factors should businesses consider when selecting an LMS?',
      text: 'Businesses should consider ease of use, scalability, security, mobile compatibility, reporting features, customization options, integration capabilities, pricing, and support for eLearning standards such as SCORM and xAPI.'
    },
    {
      name: '4. What is LMS integration?',
      text: 'LMS integration is the process of connecting a Learning Management System with other business applications, learning tools, and digital platforms. It enables organizations to streamline training operations, synchronize information, and improve learning management workflows.'
    }
  ],
  '/services/elearning/accessibility': [
    {
      name: '1. What is WCAG in eLearning accessibility?',
      text: 'WCAG (Web Content Accessibility Guidelines) is a set of international guidelines developed by the World Wide Web Consortium (W3C) to make digital content accessible to people with disabilities. These guidelines cover areas such as content readability, keyboard navigation, screen reader compatibility, and multimedia accessibility.'
    },
    {
      name: '2. What is ADA compliance for eLearning platforms?',
      text: 'ADA (Americans with Disabilities Act) is a US civil rights law that prohibits discrimination against individuals with disabilities. In digital learning, accessibility practices help make websites, online courses, and learning platforms usable by people with different abilities.'
    },
    {
      name: '3. What is Section 508 compliance?',
      text: 'Section 508 is a US federal requirement that mandates electronic and information technology developed, procured, maintained, or used by federal agencies to be accessible to people with disabilities. It includes accessibility requirements for digital documents, websites, software, and eLearning content.'
    },
    {
      name: '4. Why is accessibility important in eLearning development?',
      text: 'Accessibility in eLearning ensures that learners with visual, hearing, motor, and cognitive disabilities can access and participate in digital training. It creates inclusive learning experiences, improves usability, and helps organizations address applicable accessibility requirements.'
    }
  ]
};

interface WebsiteSearchConfig {
  name: string;
  url: string;
  target?: string;
}

const ROUTE_WEBSITE_SEARCH_CONFIG: Record<string, WebsiteSearchConfig> = {
  '/services/elearning/custom-elearning': {
    name: 'Custom learning',
    url: 'https://hexalearn.com/services/elearning/custom-elearning'
  },
  '/services/elearning/scenario-based': {
    name: 'Scenario-based eLearning',
    url: 'https://hexalearn.com/services/elearning/scenario-based'
  },
  '/services/elearning/learning-experience-design': {
    name: 'Learning Experience Design (LXD)',
    url: 'https://hexalearn.com/services/elearning/learning-experience-design'
  },
  '/services/elearning/blended-learning': {
    name: 'Blended learning solutions',
    url: 'https://hexalearn.com/services/elearning/blended-learning'
  },
  '/services/elearning/microlearning': {
    name: 'Microlearning & bite-sized content',
    url: 'https://hexalearn.com/services/elearning/microlearning',
    target: 'https://hexalearn.com/services/elearning/microlearning{search_term_string}'
  },
  '/services/elearning/gamified-learning': {
    name: 'Gamified learning & serious games',
    url: 'https://hexalearn.com/services/elearning/gamified-learning',
    target: 'https://hexalearn.com/services/elearning/gamified-learning{search_term_string}'
  },
  '/services/elearning/360-degree': {
    name: '360-degree interactive eLearning',
    url: 'https://hexalearn.com/services/elearning/360-degree',
    target: 'https://hexalearn.com/services/elearning/360-degree{search_term_string}'
  },
  '/services/elearning/scorm-xapi': {
    name: 'SCORM & xAPI telemetry',
    url: 'https://hexalearn.com/services/elearning/scorm-xapi',
    target: 'https://hexalearn.com/services/elearning/scorm-xapi{search_term_string}'
  },
  '/services/elearning/lms-integration': {
    name: 'LMS selection & integration',
    url: 'https://hexalearn.com/services/elearning/lms-integration',
    target: 'https://hexalearn.com/services/elearning/lms-integration{search_term_string}'
  },
  '/services/elearning/accessibility': {
    name: 'WCAG, ADA, and 508 compliance',
    url: 'https://hexalearn.com/services/elearning/accessibility',
    target: 'https://hexalearn.com/services/elearning/accessibility{search_term_string}'
  }
};

const TWITTER_URL_ROUTES: Record<string, string> = {
  '/our-expertise': 'https://hexalearn.com/our-expertise',
  '/services/elearning/custom-elearning': 'https://hexalearn.com/services/elearning/custom-elearning'
};

/** Build FAQPage JSON-LD structure for routes with configured FAQ entries. */
function buildFaqSchema(route: string): Record<string, any> | null {
  const entries = ROUTE_FAQ_ITEMS[route];
  if (!entries || entries.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.name,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.text
      }
    }))
  };
}

/** Build WebSite SearchAction JSON-LD structure for routes with site search schema config. */
function buildWebsiteSearchSchema(route: string): Record<string, any> | null {
  const cfg = ROUTE_WEBSITE_SEARCH_CONFIG[route];
  if (!cfg) return null;
  return {
    '@context': 'https://schema.org/',
    '@type': 'WebSite',
    name: cfg.name,
    url: cfg.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: cfg.target || '{search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };
}

/** Create, update, or remove a head JSON-LD script element cleanly by ID. */
function syncJsonLdScript(id: string, payload: Record<string, any> | null | undefined): void {
  let scriptEl = document.getElementById(id) as HTMLScriptElement | null;
  if (payload) {
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = id;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(payload, null, 2);
  } else if (scriptEl) {
    scriptEl.remove();
  }
}

/**
 * Clean & normalize logical route path
 */
export function normalizeRoute(path: string): string {
  if (!path || path === '/') return '/';
  const clean = '/' + path.replace(/^\/+|\/+$/g, '');
  return clean === '//' ? '/' : clean;
}

/**
 * Resolve full environment-aware canonical URL
 * Combines siteOrigin + environment basePath + normalized route without double slashes
 */
export function resolveCanonicalUrl(logicalRoute: string, config: SEOEnvironmentConfig = SEO_SITE_CONFIG): string {
  const norm = normalizeRoute(logicalRoute);
  const cleanBasePath = config.basePath ? '/' + config.basePath.replace(/^\/+|\/+$/g, '') : '';
  
  if (norm === '/') {
    return `${config.siteOrigin}${cleanBasePath}/`;
  }
  return `${config.siteOrigin}${cleanBasePath}${norm}`;
}

let liveSeoCache: Record<string, any> | null = null;
let globalBotsCache: BotDirectiveEntry[] = [];
let liveSeoFetchPromise: Promise<Record<string, any>> | null = null;

export async function refreshLiveSeoCache(): Promise<Record<string, any>> {
  if (typeof window === 'undefined') return {};
  liveSeoFetchPromise = fetch(getApiUrl('/backend/api/seo.php?action=published_map'))
    .then((r) => r.json())
    .then((json) => {
      if (json && json.success) {
        if (Array.isArray(json.global_bots)) {
          globalBotsCache = json.global_bots;
        }
        if (json.data && typeof json.data === 'object') {
          liveSeoCache = json.data;
          return liveSeoCache!;
        }
      }
      return liveSeoCache || {};
    })
    .catch(() => liveSeoCache || {});
  return liveSeoFetchPromise;
}

function getLiveSeoCache(): Promise<Record<string, any>> {
  if (liveSeoCache) return Promise.resolve(liveSeoCache);
  if (liveSeoFetchPromise) return liveSeoFetchPromise;
  return refreshLiveSeoCache();
}

/**
 * Retrieve Admin Override (from MySQL live cache)
 */
function getAdminPublishedOverride(route: string): (Partial<CanonicalSEORecord> & Record<string, any>) | null {
  if (liveSeoCache && liveSeoCache[route] && liveSeoCache[route].status === 'PUBLISHED') {
    return liveSeoCache[route];
  }
  return null;
}

/**
 * Resolve final unified SEO payload for any given route
 */
export function resolveRouteSEO(
  currentRoute: string,
  envConfig?: SEOEnvironmentConfig,
  facts: BusinessFactMap = FALLBACK_BUSINESS_FACTS
): PageSEOPayload {
  const activeConfig = envConfig || getSeoEnvironmentConfig();
  const normRoute = normalizeRoute(currentRoute);
  const fallback = getRouteSEOFallback(normRoute);
  const adminOverride = getAdminPublishedOverride(normRoute);

  const fmt = (val: string) =>
    interpolateBusinessFacts(val, facts, {
      years: true,
      clients: true,
      sectors: true,
      iso9001: true,
      iso27001: true,
      positioning: true
    });

  const title = fmt(adminOverride?.defaultTitle || adminOverride?.meta_title || fallback.defaultTitle);
  const description = fmt(adminOverride?.defaultDescription || adminOverride?.meta_description || fallback.defaultDescription);
  const keywords = adminOverride?.keywords || fallback.keywords;
  
  // Environment-aware canonical resolution (respects editable Dev & Prod canonical URLs from MySQL)
  const isDev = activeConfig.environment === 'development';
  const logicalCanonicalPath = adminOverride?.logical_canonical_route || adminOverride?.canonicalPath || fallback.canonicalPath;
  let canonicalUrl = resolveCanonicalUrl(logicalCanonicalPath, activeConfig);
  if (isDev && adminOverride?.dev_canonical_url) {
    canonicalUrl = String(adminOverride.dev_canonical_url);
  } else if (!isDev && (adminOverride?.prod_canonical_url || adminOverride?.canonical_url)) {
    canonicalUrl = String(adminOverride.prod_canonical_url || adminOverride.canonical_url);
  }

  // Environment-aware Robots Resolution
  const adminRobots = adminOverride?.robotsDirective || adminOverride?.robots_directive || fallback.robotsDirective;
  const finalRobots = isDev ? (activeConfig.globalRobotsOverride || 'noindex, nofollow, noarchive') : (adminRobots || 'index, follow');
  const finalGooglebot = isDev ? (activeConfig.globalRobotsOverride || 'noindex, nofollow, noarchive') : (adminOverride?.googlebot_directive || adminOverride?.googlebotDirective || adminRobots || 'index, follow');

  const ogTitle = fmt(adminOverride?.ogTitle || adminOverride?.og_title || title);
  const ogDescription = fmt(adminOverride?.ogDescription || adminOverride?.og_description || description);
  const ogUrl = canonicalUrl;
  const ogImage = adminOverride?.ogImage || adminOverride?.og_image_url || fallback.ogImage;
  const twitterCard = (adminOverride?.twitterCard || adminOverride?.twitter_card || fallback.twitterCard) as 'summary' | 'summary_large_image';
  const twitterTitle = fmt(adminOverride?.twitterTitle || adminOverride?.twitter_title || title);
  const twitterDescription = fmt(adminOverride?.twitterDescription || adminOverride?.twitter_description || description);
  const twitterImage = adminOverride?.twitterImage || adminOverride?.twitter_image_url || fallback.twitterImage;

  // Generate standardized JSON-LD schema with environment-resolved URLs
  const schema: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': normRoute === '/' ? 'WebSite' : (fallback.schemaType || 'WebPage'),
    '@id': `${canonicalUrl}#${normRoute === '/' ? 'website' : 'webpage'}`,
    'url': canonicalUrl,
    'name': title,
    'description': description,
    'isPartOf': {
      '@id': `${resolveCanonicalUrl('/', envConfig)}#website`
    },
    'about': {
      '@id': 'https://hexalearn.com/#organization'
    }
  };

  let customBreadcrumb: any = null;
  if (adminOverride?.breadcrumb_json) {
    try {
      const parsedBc = typeof adminOverride.breadcrumb_json === 'string'
        ? JSON.parse(adminOverride.breadcrumb_json)
        : adminOverride.breadcrumb_json;
      if (parsedBc && Array.isArray(parsedBc.itemListElement) && parsedBc.itemListElement.length > 0) {
        customBreadcrumb = parsedBc;
      }
    } catch {}
  }

  if (customBreadcrumb) {
    schema['breadcrumb'] = customBreadcrumb;
  } else if (normRoute !== '/') {
    schema['breadcrumb'] = {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': resolveCanonicalUrl('/', envConfig)
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': fallback.pageName,
          'item': canonicalUrl
        }
      ]
    };
  }

  let localBusinessSchema: Record<string, any> | null = null;
  if (adminOverride?.local_business_json) {
    try {
      const parsedLb = typeof adminOverride.local_business_json === 'string'
        ? JSON.parse(adminOverride.local_business_json)
        : adminOverride.local_business_json;
      if (parsedLb && parsedLb.enabled !== false) {
        const { enabled: _ignored, ...cleanLb } = parsedLb;
        localBusinessSchema = cleanLb;
      }
    } catch {}
  }

  if (!localBusinessSchema && normRoute === '/why-hexalearn') {
    localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'HexaLearn',
      image: 'https://hexalearn.com/live/hexalearn_solutions.png',
      '@id': 'https://hexalearn.com/#localbusiness',
      url: 'https://hexalearn.com/',
      telephone: '+916742596874',
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Ekamra Marg S, Forest Park, Bhubaneswar, Odisha 751009',
        addressLocality: 'Bhubaneswar',
        addressRegion: 'Odisha',
        postalCode: '751009',
        addressCountry: 'IN'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 20.2549888,
        longitude: 85.8260332
      },
      openingHoursSpecification: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: day,
        opens: '10:00',
        closes: '19:00'
      }))
    };
  }

  // Global bot directives apply across all 79 routes; page-level override only if explicitly enabled
  let botDirectives: BotDirectiveEntry[] = globalBotsCache;
  if (adminOverride?.schema_json) {
    try {
      const parsedExtra = typeof adminOverride.schema_json === 'string'
        ? JSON.parse(adminOverride.schema_json)
        : adminOverride.schema_json;
      if (parsedExtra && parsedExtra.override_global_bots === true && Array.isArray(parsedExtra.bot_directives)) {
        botDirectives = parsedExtra.bot_directives;
      }
    } catch {}
  }

  const productReviewSchema: Record<string, any> | null = normRoute === '/why-hexalearn'
    ? {
        '@context': 'https://schema.org/',
        '@type': 'Product',
        name: 'HexaLearn',
        image: 'https://hexalearn.com/live/hexalearn_solutions.png',
        description: 'HexaLearn is a connected enterprise learning and technology solutions provider offering custom eLearning development, interactive learning experiences, LMS integration, gamified learning, SCORM and xAPI solutions, and digital learning technologies. It helps organizations improve employee training, learning engagement, and business performance through innovative and scalable learning solutions.',
        brand: {
          '@type': 'Brand',
          name: 'HexaLearn'
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '5',
          bestRating: '5',
          worstRating: '1',
          ratingCount: '5'
        }
      }
    : null;

  const faqSchema = buildFaqSchema(normRoute);
  const websiteSearchSchema = buildWebsiteSearchSchema(normRoute);
  const twitterUrl = TWITTER_URL_ROUTES[normRoute];

  return {
    title,
    description,
    keywords,
    canonicalUrl,
    robots: finalRobots,
    googlebot: finalGooglebot,
    botDirectives,
    ogType: normRoute === '/' ? 'website' : 'article',
    ogTitle,
    ogDescription,
    ogUrl,
    ogImage,
    twitterCard,
    twitterUrl,
    twitterTitle,
    twitterDescription,
    twitterImage,
    schema,
    localBusinessSchema,
    productReviewSchema,
    faqSchema,
    websiteSearchSchema,
    environment: activeConfig.environment,
    isDevelopmentBlocked: isDev
  };
}

/**
 * Apply SEO payload directly to document head
 */
export function applySEOToHead(config: PageSEOPayload): void {
  // 1. Title
  document.title = config.title;

  // Helper for meta tags
  const setMeta = (attribute: 'name' | 'property', attrValue: string, content: string) => {
    let el = document.querySelector(`meta[${attribute}="${attrValue}"]`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attribute, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  // 2. Meta Description & Optional Route Keywords
  setMeta('name', 'description', config.description);
  if (config.keywords) {
    setMeta('name', 'keywords', config.keywords);
  }

  // 3. Robots & Googlebot (Always preserved, never removed)
  const defaultRobots = 'index, follow';
  const robotsVal = config.robots || defaultRobots;
  const googlebotVal = config.googlebot || robotsVal;
  setMeta('name', 'robots', robotsVal);
  setMeta('name', 'googlebot', googlebotVal);

  // 3b. Optional Additional Bot Directives (sync to noindex if page is non-indexable)
  const isNoIndexPage = robotsVal.toLowerCase().includes('noindex');
  const configuredBots = config.botDirectives || [];
  if (configuredBots.length > 0) {
    for (const bot of configuredBots) {
      if (!bot.name || bot.name.toLowerCase() === 'robots' || bot.name.toLowerCase() === 'googlebot') continue;
      if (bot.enabled) {
        setMeta('name', bot.name, isNoIndexPage ? robotsVal : (bot.content || robotsVal));
      } else {
        const existingEl = document.querySelector(`meta[name="${bot.name}"]`);
        if (existingEl) existingEl.remove();
      }
    }
  } else {
    for (const fallbackBot of ['bingbot', 'Yandexbot', 'DuckDuckbot']) {
      const el = document.querySelector(`meta[name="${fallbackBot}"]`) as HTMLMetaElement | null;
      if (el) {
        el.setAttribute('content', isNoIndexPage ? robotsVal : 'index, follow');
      }
    }
  }

  // 4. Canonical
  let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', config.canonicalUrl);

  // 5. Open Graph
  setMeta('property', 'og:type', config.ogType || 'website');
  setMeta('property', 'og:site_name', 'HexaLearn');
  setMeta('property', 'og:url', config.ogUrl || config.canonicalUrl);
  setMeta('property', 'og:title', config.ogTitle || config.title);
  setMeta('property', 'og:description', config.ogDescription || config.description);
  if (config.ogImage) {
    setMeta('property', 'og:image', config.ogImage);
  }

  // 6. Twitter / X
  setMeta('name', 'twitter:card', config.twitterCard || 'summary_large_image');
  setMeta('name', 'twitter:site', '@hexalearn');
  if (config.twitterUrl) {
    let twitterUrlEl = document.querySelector('meta[name="twitter:url"]') as HTMLMetaElement | null;
    if (!twitterUrlEl) {
      twitterUrlEl = document.createElement('meta');
      twitterUrlEl.setAttribute('name', 'twitter:url');
      const twitterSiteEl = document.querySelector('meta[name="twitter:site"]');
      if (twitterSiteEl && twitterSiteEl.parentNode) {
        twitterSiteEl.parentNode.insertBefore(twitterUrlEl, twitterSiteEl.nextSibling);
      } else {
        document.head.appendChild(twitterUrlEl);
      }
    }
    twitterUrlEl.setAttribute('content', config.twitterUrl);
  } else {
    const existingTwitterUrl = document.querySelector('meta[name="twitter:url"]');
    if (existingTwitterUrl) existingTwitterUrl.remove();
  }
  setMeta('name', 'twitter:title', config.twitterTitle || config.title);
  setMeta('name', 'twitter:description', config.twitterDescription || config.description);
  if (config.twitterImage) {
    setMeta('name', 'twitter:image', config.twitterImage);
  }

  // 7. Structured Data JSON-LD
  const schemaScriptId = 'page-specific-json-ld';
  let schemaScript = document.getElementById(schemaScriptId) as HTMLScriptElement | null;
  if (config.schema) {
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = schemaScriptId;
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(config.schema, null, 2);
  } else if (schemaScript) {
    schemaScript.remove();
  }

  // 8. LocalBusiness JSON-LD (if enabled for this route)
  syncJsonLdScript('local-business-json-ld', config.localBusinessSchema);

  // 9. Product / AggregateRating Reviews JSON-LD (for /why-hexalearn)
  syncJsonLdScript('product-review-json-ld', config.productReviewSchema);

  // 10. FAQPage JSON-LD (configured routes in ROUTE_FAQ_ITEMS)
  syncJsonLdScript('faq-page-json-ld', config.faqSchema);

  // 11. WebSite SearchAction JSON-LD (configured routes in ROUTE_WEBSITE_SEARCH_CONFIG)
  syncJsonLdScript('website-search-json-ld', config.websiteSearchSchema);
}

/**
 * Universal Route-Aware SEO React Hook
 * Automatically applies resolved route SEO on mount or route transition and syncs with MySQL
 */
export function useRouteSEO(currentRoute: string, facts?: BusinessFactMap) {
  const [cacheVersion, setCacheVersion] = useState(0);

  useEffect(() => {
    let mounted = true;
    getLiveSeoCache().then(() => {
      if (mounted) setCacheVersion((v) => v + 1);
    });
    return () => {
      mounted = false;
    };
  }, [currentRoute]);

  useEffect(() => {
    const config = resolveRouteSEO(currentRoute, undefined, facts);
    applySEOToHead(config);
  }, [currentRoute, facts, cacheVersion]);
}

/**
 * Backward compatibility helper for direct manual updates
 */
export function updatePageSEO(config: PageSEOPayload): () => void {
  applySEOToHead(config);
  return () => {
    // Route listener in App.tsx will automatically restore on navigation
  };
}
