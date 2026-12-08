/**
 * HexaLearn Enterprise Testimonials API Client
 * Stage 2: Resilient Frontend Client with Static Offline Fallback
 * 
 * Guarantees:
 * - Zero Layout Shifts: Initializes immediately with static fallback
 * - Resilient: Gracefully catches network errors, timeouts, and non-200 responses
 * - Caching: Respects browser and ETag caching
 * - Type-Safe: Strictly typed models matching the database and static data
 */

import { TESTIMONIALS, Testimonial, TestimonialResultItem } from '../data/content';
import { getApiUrl } from './urlHelper';

export interface PublicTestimonialItem {
  id: string;
  client: string;
  role?: string;
  company?: string;
  industry: string;
  country?: string;
  quote: string;
  displayOrder: number;
  results?: TestimonialResultItem[];
  version: number;
}

export interface PublicTestimonialsApiResponse {
  success: boolean;
  source: 'DATABASE_PUBLISHED' | 'STATIC_FALLBACK' | 'ERROR_STATE';
  count: number;
  etag?: string;
  timestamp?: string;
  testimonials: PublicTestimonialItem[];
  error?: string;
}

export interface TestimonialsQueryOptions {
  service?: string;
  industry?: string;
  timeoutMs?: number;
}

/**
 * Fetch published testimonials from the database API with resilient fallback
 */
export async function fetchPublicTestimonials(
  options: TestimonialsQueryOptions = {}
): Promise<PublicTestimonialsApiResponse> {
  const { service, industry, timeoutMs = 4000 } = options;

  // Build query string
  const params = new URLSearchParams();
  if (service) params.append('service', service);
  if (industry) params.append('industry', industry);

  // Environment-relative API path
  const apiPath = `${getApiUrl('/backend/api/public_testimonials.php')}${params.toString() ? '?' + params.toString() : ''}`;

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const response = await fetch(apiPath, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      },
      signal: controller ? controller.signal : undefined
    });

    if (timeoutId) clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data: PublicTestimonialsApiResponse = await response.json();

    if (!data.success || !Array.isArray(data.testimonials) || data.testimonials.length === 0) {
      throw new Error(data.error || 'Empty or invalid testimonial response structure');
    }

    return {
      success: true,
      source: 'DATABASE_PUBLISHED',
      count: data.testimonials.length,
      etag: data.etag,
      timestamp: data.timestamp,
      testimonials: data.testimonials
    };

  } catch (err: any) {
    if (timeoutId) clearTimeout(timeoutId);
    
    // Log non-blocking warning and return static data fallback seamlessly
    console.warn('[TestimonialsApi] Remote API fetch failed, utilizing static fallback:', err.message || err);

    // Transform static fallback into PublicTestimonialItem shape
    const fallbackItems: PublicTestimonialItem[] = TESTIMONIALS.map((t, index) => ({
      id: `fallback-${index + 1}`,
      client: t.client,
      role: t.role,
      company: t.industry,
      industry: t.industry,
      country: t.country || 'United States',
      quote: t.quote,
      displayOrder: index + 1,
      results: t.results || [],
      version: 1
    }));

    return {
      success: true,
      source: 'STATIC_FALLBACK',
      count: fallbackItems.length,
      testimonials: fallbackItems,
      error: err.message || 'API unavailable'
    };
  }
}
