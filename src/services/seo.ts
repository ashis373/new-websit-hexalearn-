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

  const faqSchema: Record<string, any> | null = normRoute === '/our-expertise'
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '1. What are the core areas of expertise at HexaLearn?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'HexaLearn specializes in eLearning and Learning Experience Design (LXD), software engineering, multimedia development, digital marketing, and quality assurance. We combine technology, creativity, and industry expertise to deliver scalable digital solutions that meet business objectives.'
            }
          },
          {
            '@type': 'Question',
            name: 'How does HexaLearn help businesses with digital transformation?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'HexaLearn helps businesses accelerate digital transformation through custom software development, cloud-based applications, enterprise learning platforms, interactive multimedia, and digital growth strategies. Our solutions are designed to improve operational efficiency, user experience, and business performance.'
            }
          },
          {
            '@type': 'Question',
            name: 'Does HexaLearn provide custom eLearning development services?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, HexaLearn provides custom eLearning development services, including instructional design, interactive learning modules, scenario-based learning, microlearning, gamification, and responsive eLearning solutions tailored to organizational training requirements.'
            }
          },
          {
            '@type': 'Question',
            name: 'What technologies does HexaLearn use for software development?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'HexaLearn works with modern web technologies and development frameworks, including React, Node.js, JavaScript, PHP, MySQL, and cloud-based technologies. We select the appropriate technology stack based on project requirements, scalability, security, and performance needs.'
            }
          }
        ]
      }
    : normRoute === '/services/elearning/custom-elearning'
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: '1. What is custom eLearning development?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Custom eLearning development is the process of creating tailored online training courses based on an organization's specific learning objectives, business needs, and employee requirements. It includes interactive content, multimedia, assessments, and engaging learning experiences."
              }
            },
            {
              '@type': 'Question',
              name: '2. What are the benefits of custom eLearning for businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Custom eLearning helps businesses improve employee training, increase learner engagement, reduce training costs, maintain consistent learning experiences, and measure training performance. It also allows organizations to create learning programs aligned with their business goals.'
              }
            },
            {
              '@type': 'Question',
              name: '3. What types of custom eLearning solutions does HexaLearn offer?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'HexaLearn offers customized eLearning solutions, including interactive training modules, scenario-based learning, microlearning, gamified learning, responsive eLearning courses, and multimedia-based training content.'
              }
            },
            {
              '@type': 'Question',
              name: '4. How does custom eLearning differ from off-the-shelf training courses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Custom eLearning is designed around an organization's specific requirements, branding, workflows, and learning objectives. Off-the-shelf courses provide ready-made content that may not fully address a company's unique training needs."
              }
            },
            {
              '@type': 'Question',
              name: '5. Can custom eLearning courses work on mobile devices?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, custom eLearning courses can be developed with responsive design to support desktops, laptops, tablets, and smartphones. This allows learners to access training materials across different devices.'
              }
            }
          ]
        }
      : null;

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
    twitterUrl: normRoute === '/our-expertise' ? 'https://hexalearn.com/our-expertise' : undefined,
    twitterTitle,
    twitterDescription,
    twitterImage,
    schema,
    localBusinessSchema,
    productReviewSchema,
    faqSchema,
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

  // 3b. Optional Additional Bot Directives (only modify/remove if explicitly configured in Global/Page Bot Settings)
  const configuredBots = config.botDirectives || [];
  for (const bot of configuredBots) {
    if (!bot.name || bot.name.toLowerCase() === 'robots' || bot.name.toLowerCase() === 'googlebot') continue;
    if (bot.enabled) {
      setMeta('name', bot.name, bot.content || robotsVal);
    } else {
      const existingEl = document.querySelector(`meta[name="${bot.name}"]`);
      if (existingEl) existingEl.remove();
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
  const localBizId = 'local-business-json-ld';
  let localBizScript = document.getElementById(localBizId) as HTMLScriptElement | null;
  if (config.localBusinessSchema) {
    if (!localBizScript) {
      localBizScript = document.createElement('script');
      localBizScript.id = localBizId;
      localBizScript.type = 'application/ld+json';
      document.head.appendChild(localBizScript);
    }
    localBizScript.textContent = JSON.stringify(config.localBusinessSchema, null, 2);
  } else if (localBizScript) {
    localBizScript.remove();
  }

  // 9. Product / AggregateRating Reviews JSON-LD (only for /why-hexalearn)
  const productReviewId = 'product-review-json-ld';
  let productReviewScript = document.getElementById(productReviewId) as HTMLScriptElement | null;
  if (config.productReviewSchema) {
    if (!productReviewScript) {
      productReviewScript = document.createElement('script');
      productReviewScript.id = productReviewId;
      productReviewScript.type = 'application/ld+json';
      document.head.appendChild(productReviewScript);
    }
    productReviewScript.textContent = JSON.stringify(config.productReviewSchema, null, 2);
  } else if (productReviewScript) {
    productReviewScript.remove();
  }

  // 10. FAQPage JSON-LD (only for /our-expertise)
  const faqSchemaId = 'faq-page-json-ld';
  let faqScript = document.getElementById(faqSchemaId) as HTMLScriptElement | null;
  if (config.faqSchema) {
    if (!faqScript) {
      faqScript = document.createElement('script');
      faqScript.id = faqSchemaId;
      faqScript.type = 'application/ld+json';
      document.head.appendChild(faqScript);
    }
    faqScript.textContent = JSON.stringify(config.faqSchema, null, 2);
  } else if (faqScript) {
    faqScript.remove();
  }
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
