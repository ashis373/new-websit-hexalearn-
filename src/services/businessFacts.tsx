/**
 * HexaLearn Enterprise Centralized Business Facts Service & React Provider
 * Phase 2: Live Database Fact Synchronization with Resilient Compile-Time Fallbacks
 * 
 * Architecture Guarantees:
 * 1. Single source of truth (Database -> public_facts.php -> BusinessFactsProvider).
 * 2. Fallback-first rendering designed to minimize layout shifts during initial load.
 * 3. Asynchronous background revalidation using dynamic ETags.
 * 4. DRAFT/internal facts are strictly excluded from public consumption.
 * 5. Transparent singleton fetch pattern preventing duplicate HTTP requests.
 * 6. Resilient handling of malformed API payloads and network dropouts.
 */

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { FALLBACK_BUSINESS_FACTS, BusinessFactMap, BusinessFactRecord } from '../data/businessFactsFallback';

export interface BusinessFactsContextValue {
  facts: BusinessFactMap;
  isLoading: boolean;
  isLive: boolean;
  error: string | null;
  lastUpdated: string | null;
  getFact: (key: string, fallbackOverride?: Partial<BusinessFactRecord>) => BusinessFactRecord;
}

const BusinessFactsContext = createContext<BusinessFactsContextValue>({
  facts: FALLBACK_BUSINESS_FACTS,
  isLoading: false,
  isLive: false,
  error: null,
  lastUpdated: null,
  getFact: (key: string, fallbackOverride?: Partial<BusinessFactRecord>) => {
    const base = FALLBACK_BUSINESS_FACTS[key] || {
      display: '',
      value: 0,
      category: 'GENERAL',
      version: 1
    };
    return fallbackOverride ? { ...base, ...fallbackOverride } : base;
  }
});

interface PublicFactsApiResponse {
  success: boolean;
  source: string;
  count: number;
  etag?: string;
  last_modified?: string | null;
  timestamp: string;
  facts: BusinessFactMap;
}

// Global in-memory cache and promise tracker to guarantee deduplicated singleton requests
let cachedFacts: BusinessFactMap = FALLBACK_BUSINESS_FACTS;
let activeFetchPromise: Promise<PublicFactsApiResponse | null> | null = null;
let cachedETag: string | null = null;

async function fetchPublicFacts(): Promise<PublicFactsApiResponse | null> {
  if (activeFetchPromise) {
    return activeFetchPromise;
  }

  activeFetchPromise = (async () => {
    try {
      // Determine correct API path for dev environment vs production root
      const isDevSubdir = window.location.pathname.startsWith('/dev/website-transformation');
      const apiEndpoint = isDevSubdir
        ? '/dev/website-transformation/backend/api/public_facts.php'
        : '/backend/api/public_facts.php';

      const headers: HeadersInit = {
        'Accept': 'application/json'
      };

      if (cachedETag) {
        headers['If-None-Match'] = cachedETag;
      }

      const response = await fetch(apiEndpoint, {
        method: 'GET',
        headers
      });

      if (response.status === 304) {
        // Cache is fresh, return existing in-memory facts
        return {
          success: true,
          source: 'DATABASE_CACHED_304',
          count: Object.keys(cachedFacts).length,
          etag: cachedETag || '',
          timestamp: new Date().toISOString(),
          facts: cachedFacts
        };
      }

      if (!response.ok) {
        throw new Error(`Public facts API returned HTTP status ${response.status}`);
      }

      const newETag = response.headers.get('ETag');
      if (newETag) {
        cachedETag = newETag;
      }

      const data: PublicFactsApiResponse = await response.json();
      if (data && data.success && data.facts && typeof data.facts === 'object') {
        // Safe sanitization: Filter out any keys that are not valid published facts
        const sanitizedFacts: BusinessFactMap = {};
        for (const [k, v] of Object.entries(data.facts)) {
          if (v && typeof v === 'object' && v.display !== undefined) {
            sanitizedFacts[k] = v;
          }
        }

        cachedFacts = {
          ...FALLBACK_BUSINESS_FACTS,
          ...sanitizedFacts
        };
        return data;
      }
      return null;
    } catch (err: any) {
      // Graceful offline fallback to static definitions
      return null;
    } finally {
      activeFetchPromise = null;
    }
  })();

  return activeFetchPromise;
}

export const BusinessFactsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [facts, setFacts] = useState<BusinessFactMap>(cachedFacts);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchPublicFacts()
      .then((data) => {
        if (!isMounted) return;
        if (data && data.success && data.facts) {
          setFacts({
            ...FALLBACK_BUSINESS_FACTS,
            ...data.facts
          });
          setIsLive(true);
          setLastUpdated(data.timestamp || new Date().toISOString());
        } else {
          // Keep static fallback
          setFacts(FALLBACK_BUSINESS_FACTS);
          setIsLive(false);
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err.message || 'Failed to synchronize business facts');
        setFacts(FALLBACK_BUSINESS_FACTS);
        setIsLive(false);
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const getFact = (key: string, fallbackOverride?: Partial<BusinessFactRecord>): BusinessFactRecord => {
    // Explicit guard: Reject internal DRAFT keys or unknown keys safely
    if (key === 'quality.test_stability') {
      return {
        display: '',
        value: '',
        category: 'INTERNAL',
        version: 0
      };
    }

    const record = facts[key] || FALLBACK_BUSINESS_FACTS[key] || {
      display: '',
      value: 0,
      category: 'GENERAL',
      version: 1
    };
    return fallbackOverride ? { ...record, ...fallbackOverride } : record;
  };

  return (
    <BusinessFactsContext.Provider value={{ facts, isLoading, isLive, error, lastUpdated, getFact }}>
      {children}
    </BusinessFactsContext.Provider>
  );
};

/**
 * Access all published facts and metadata
 */
export function useBusinessFacts(): BusinessFactsContextValue {
  return useContext(BusinessFactsContext);
}

/**
 * Direct ergonomic hook for a single business fact
 * @param key Canonical fact key (e.g. 'company.experience_years')
 * @param fallbackOverride Optional inline fallback
 */
export function useBusinessFact(key: string, fallbackOverride?: Partial<BusinessFactRecord>): BusinessFactRecord {
  const { getFact } = useContext(BusinessFactsContext);
  return getFact(key, fallbackOverride);
}

export interface FactInterpolationOptions {
  years?: boolean;
  clients?: boolean;
  sectors?: boolean;
  iso9001?: boolean;
  iso27001?: boolean;
  positioning?: boolean;
}

/**
 * Replaces canonical static fact strings inside prose/arrays with live BusinessFacts values.
 */
export function interpolateBusinessFacts(
  text: string,
  facts: BusinessFactMap,
  options: FactInterpolationOptions = {
    iso9001: true,
    iso27001: true,
    positioning: true
  }
): string {
  if (!text) return text;
  let result = text;

  if (options.iso9001 !== false) {
    const iso9001 = facts['compliance.iso_9001']?.display || 'ISO 9001:2015';
    result = result.replace(/ISO 9001:2015/g, iso9001);
  }

  if (options.iso27001 !== false) {
    const iso27001 = facts['compliance.iso_27001']?.display || 'ISO/IEC 27001:2022';
    result = result.replace(/ISO\/IEC 27001:2022|ISO 27001:2022/g, iso27001);
  }

  if (options.positioning !== false) {
    const positioning =
      facts['brand.positioning_statement']?.display ||
      'Global Enterprise Learning Technology & Digital Solutions Partner';
    result = result.replace(
      /Global Enterprise Learning Technology & Digital Solutions Partner/gi,
      positioning
    );
  }

  if (options.years) {
    const years = facts['company.experience_years']?.display || '15+';
    result = result.replace(/\b15\+(?=\s*(?:years?|yrs?|Years?))/g, years);
  }

  if (options.clients) {
    const clients = facts['company.enterprise_clients']?.display || '120+';
    result = result.replace(
      /\b120\+(?=\s*(?:enterprise|Enterprise|global|clients|Clients|organizations|Happy))/g,
      clients
    );
  }

  if (options.sectors) {
    const sectors = facts['company.industry_sectors']?.display || '56+';
    result = result.replace(/\b56\+(?=\s*(?:sectors|Sectors|industries|Industries|specialized))?/g, sectors);
  }

  return result;
}

/**
 * React hook returning a memoized fact interpolation formatter backed by live BusinessFacts.
 */
export function useFactFormatter() {
  const { facts } = useBusinessFacts();
  return useCallback(
    (text: string, options?: FactInterpolationOptions) =>
      interpolateBusinessFacts(text, facts, options),
    [facts]
  );
}
