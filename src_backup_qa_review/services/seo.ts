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

import { useEffect } from 'react';
import { getRouteSEOFallback, CanonicalSEORecord } from '../data/seoRegistry';

export interface PageSEOPayload {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
  ogImage?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  robots?: string;
  googlebot?: string;
  schema?: Record<string, any>;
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
 * Current: Development at /dev/website-transformation/
 * Future Production: Switch environment to 'production' and basePath to ''
 */
export const SEO_SITE_CONFIG: SEOEnvironmentConfig = {
  siteOrigin: 'https://hexalearn.com',
  basePath: '/dev/website-transformation',
  environment: 'development', // Toggle to 'production' for root deployment
  globalRobotsOverride: 'noindex, nofollow, noarchive'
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

/**
 * Retrieve Admin Override (if published in live browser store)
 */
function getAdminPublishedOverride(route: string): (Partial<CanonicalSEORecord> & Record<string, any>) | null {
  try {
    const raw = localStorage.getItem('hexalearn_admin_seo_store');
    if (raw) {
      const store = JSON.parse(raw);
      if (store && store[route] && store[route].status === 'PUBLISHED') {
        return store[route];
      }
    }
  } catch (e) {
    // Graceful fallback
  }
  return null;
}

/**
 * Resolve final unified SEO payload for any given route
 */
export function resolveRouteSEO(currentRoute: string, envConfig: SEOEnvironmentConfig = SEO_SITE_CONFIG): PageSEOPayload {
  const normRoute = normalizeRoute(currentRoute);
  const fallback = getRouteSEOFallback(normRoute);
  const adminOverride = getAdminPublishedOverride(normRoute);

  const title = adminOverride?.defaultTitle || adminOverride?.meta_title || fallback.defaultTitle;
  const description = adminOverride?.defaultDescription || adminOverride?.meta_description || fallback.defaultDescription;
  
  // Environment-aware canonical resolution
  const logicalCanonicalPath = adminOverride?.canonicalPath || adminOverride?.canonical_url || fallback.canonicalPath;
  const canonicalUrl = resolveCanonicalUrl(logicalCanonicalPath, envConfig);

  // Environment-aware Robots Resolution
  const isDev = envConfig.environment === 'development';
  const adminRobots = adminOverride?.robotsDirective || adminOverride?.robots_directive || fallback.robotsDirective;
  const finalRobots = isDev ? (envConfig.globalRobotsOverride || 'noindex, nofollow, noarchive') : adminRobots;
  const finalGooglebot = isDev ? (envConfig.globalRobotsOverride || 'noindex, nofollow, noarchive') : (adminOverride?.googlebotDirective || fallback.googlebotDirective || adminRobots);

  const ogTitle = adminOverride?.ogTitle || adminOverride?.og_title || title;
  const ogDescription = adminOverride?.ogDescription || adminOverride?.og_description || description;
  const ogUrl = canonicalUrl;
  const ogImage = adminOverride?.ogImage || adminOverride?.og_image_url || fallback.ogImage;
  const twitterCard = (adminOverride?.twitterCard || adminOverride?.twitter_card || fallback.twitterCard) as 'summary' | 'summary_large_image';
  const twitterTitle = adminOverride?.twitterTitle || adminOverride?.twitter_title || title;
  const twitterDescription = adminOverride?.twitterDescription || adminOverride?.twitter_description || description;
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

  if (normRoute !== '/') {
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

  return {
    title,
    description,
    canonicalUrl,
    robots: finalRobots,
    googlebot: finalGooglebot,
    ogType: normRoute === '/' ? 'website' : 'article',
    ogTitle,
    ogDescription,
    ogUrl,
    ogImage,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage,
    schema,
    environment: envConfig.environment,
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

  // 2. Meta Description
  setMeta('name', 'description', config.description);

  // 3. Robots & Googlebot (Enforces global development noindex override)
  const robotsVal = config.robots || 'noindex, nofollow, noarchive';
  const googlebotVal = config.googlebot || robotsVal;
  setMeta('name', 'robots', robotsVal);
  setMeta('name', 'googlebot', googlebotVal);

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
}

/**
 * Universal Route-Aware SEO React Hook
 * Automatically applies resolved route SEO on mount or route transition
 */
export function useRouteSEO(currentRoute: string) {
  useEffect(() => {
    const config = resolveRouteSEO(currentRoute);
    applySEOToHead(config);
  }, [currentRoute]);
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
