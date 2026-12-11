/**
 * Enterprise Subdirectory-Aware URL Resolution Helper
 * 
 * Automatically handles routing and link generation across:
 * 1. Staging/Subdirectory: https://hexalearn.com/dev/website-transformation/
 * 2. Localhost: http://localhost:3000/
 * 3. Live Production Root: https://hexalearn.com/
 * 
 * Ensures hover link previews and Ctrl+click (open in new tab) always resolve correctly.
 */

/**
 * Detect the active base subdirectory path
 */
export const getBaseSubdirectory = (): string => {
  if (typeof window !== 'undefined') {
    // Staging development path
    if (window.location.pathname.startsWith('/dev/website-transformation')) {
      return '/dev/website-transformation';
    }
    // Production root: if hostname is hexalearn.com and not in /dev/, base MUST be root ''
    if (window.location.origin.includes('hexalearn.com')) {
      return '';
    }
  }
  if (import.meta.env?.BASE_URL && import.meta.env.BASE_URL !== '/') {
    return import.meta.env.BASE_URL.replace(/\/$/, '');
  }
  return '';
};

/**
 * Generate an environment-aware link href.
 * 
 * Examples:
 * - getAppUrl('/why-hexalearn')
 *   -> In staging: '/dev/website-transformation/why-hexalearn'
 *   -> On localhost / live root: '/why-hexalearn'
 * - External URLs (https://..., mailto:, tel:) are left untouched.
 */
export const getAppUrl = (path?: string | null): string => {
  if (!path) return '';

  // Preserve external URLs, anchors, and protocols
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('#') ||
    path.startsWith('javascript:')
  ) {
    return path;
  }

  const base = getBaseSubdirectory();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  // If already prefixed with base, return as-is
  if (base && cleanPath.startsWith(base)) {
    return cleanPath;
  }

  return `${base}${cleanPath}`;
};

/**
 * Normalizes an internal route for SPA state by stripping any subdirectory prefix.
 */
export const normalizeAppRoute = (path: string): string => {
  if (!path) return '/';
  const base = getBaseSubdirectory();
  if (base && path.startsWith(base)) {
    const stripped = path.slice(base.length);
    return stripped.startsWith('/') ? stripped : `/${stripped}`;
  }
  return path.startsWith('/') ? path : `/${path}`;
};

/**
 * Alias for getAppUrl
 */
export const getHref = getAppUrl;
export const getAssetUrl = getAppUrl;

/**
 * Resolves an API endpoint with environment-aware prefix
 */
export const getApiUrl = (endpoint: string): string => {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const base = getBaseSubdirectory();
  if (base && !cleanEndpoint.startsWith(base)) {
    return `${base}${cleanEndpoint}`;
  }
  return cleanEndpoint;
};

/**
 * Returns prioritized candidate URLs for a backend API endpoint
 */
export const getApiCandidateUrls = (endpoint: string): string[] => {
  const clean = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const primary = getApiUrl(clean);
  const candidates: string[] = [primary];

  if (typeof window !== 'undefined') {
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isLocal) {
      // Never fall back to production when running locally
      candidates.push(clean);
    } else if (window.location.pathname.startsWith('/dev/website-transformation')) {
      candidates.push(`/dev/website-transformation${clean}`);
      candidates.push(`https://hexalearn.com/dev/website-transformation${clean}`);
    } else {
      candidates.push(clean);
      candidates.push(`https://hexalearn.com${clean}`);
    }
  }

  candidates.push(clean);

  // Deduplicate preserving order
  return Array.from(new Set(candidates)).filter(Boolean);
};

export interface VerifiableRouteTarget {
  label: string;
  href: string;
}

const SINGLE_ROUTE_ALIASES: Record<string, { label: string; path: string }> = {
  'all pages': { label: '/ (Homepage)', path: '/' },
  'global header': { label: '/ (Homepage)', path: '/' },
  'all forms & /contact': { label: '/contact', path: '/contact' },
  '/services/*': { label: '/services/elearning', path: '/services/elearning' },
  '/services/...': { label: '/services/elearning', path: '/services/elearning' },
  '/services/software/*': { label: '/services/software/custom-software', path: '/services/software/custom-software' },
  '/industries/*': { label: '/industries', path: '/industries' },
  '/demos': { label: '/elearning/demos', path: '/elearning/demos' },
  '/services/software/cloud-lms': { label: '/services/software/lms-development', path: '/services/software/lms-development' }
};

/**
 * Resolves curated route descriptors (exact paths, wildcards, or comma-separated routes)
 * into clickable environment-aware live URLs for Admin verification.
 */
export const resolveVerifiableRoutes = (routeDescriptor: string): VerifiableRouteTarget[] => {
  const raw = (routeDescriptor || '').trim();
  if (!raw) return [];

  const parts = raw.includes(',')
    ? raw.split(',').map((part) => part.trim()).filter(Boolean)
    : [raw];

  const seen = new Set<string>();
  const targets: VerifiableRouteTarget[] = [];

  for (const part of parts) {
    const alias = SINGLE_ROUTE_ALIASES[part.toLowerCase()];
    const path = alias ? alias.path : part.startsWith('/') ? part : `/${part}`;
    const label = alias ? alias.label : path;
    const href = getAppUrl(path);
    if (href && !seen.has(href)) {
      seen.add(href);
      targets.push({ label, href });
    }
  }

  return targets;
};
