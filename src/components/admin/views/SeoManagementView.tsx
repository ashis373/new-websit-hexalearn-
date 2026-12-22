import React, { useState, useEffect } from 'react';
import {
  Search,
  Globe2,
  CheckCircle2,
  AlertTriangle,
  Save,
  UploadCloud,
  Eye,
  Share2,
  FileText,
  ShieldCheck,
  ExternalLink,
  Code,
  Sparkles,
  Info,
  Layers,
  ArrowRight,
  Lock,
  Radio,
  History,
  RotateCcw,
  Trash2,
  Plus
} from 'lucide-react';
import { CANONICAL_SEO_REGISTRY, CanonicalSEORecord, getRouteSEOFallback } from '../../../data/seoRegistry';
import { SEO_SITE_CONFIG, resolveCanonicalUrl, refreshLiveSeoCache, BotDirectiveEntry } from '../../../services/seo';
import { getApiUrl } from '../../../services/urlHelper';
import { getAuthenticatedAdminUser } from '../../../services/adminAuth';

interface BreadcrumbEntry {
  position: number;
  name: string;
  item: string;
}

interface LocalBusinessConfig {
  enabled: boolean;
  name: string;
  businessType: string;
  image: string;
  url: string;
  telephone: string;
  priceRange: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
  latitude: string;
  longitude: string;
  openingHours: string;
}

interface SeoVersionEntry {
  id: string;
  seo_id: string;
  page_route: string;
  version: number;
  action_type: 'CREATE' | 'UPDATE' | 'SOFT_DELETE' | 'RESTORE';
  snapshot_json: string;
  change_note: string | null;
  changed_by: string;
  changed_at: string;
}

const DEFAULT_LOCAL_BUSINESS: LocalBusinessConfig = {
  enabled: false,
  name: 'HexaLearn',
  businessType: 'LocalBusiness',
  image: 'https://hexalearn.com/live/hexalearn_solutions.png',
  url: 'https://hexalearn.com/',
  telephone: '+916742596874',
  priceRange: '₹₹',
  streetAddress: 'Ekamra Marg S, Forest Park, Bhubaneswar, Odisha 751009',
  addressLocality: 'Bhubaneswar',
  addressRegion: 'Odisha',
  postalCode: '751009',
  addressCountry: 'IN',
  latitude: '20.2549888',
  longitude: '85.8260332',
  openingHours: 'Mo-Fr 10:00-19:00'
};

const DEFAULT_BOT_DIRECTIVES: BotDirectiveEntry[] = [
  { name: 'bingbot', enabled: true, content: 'index, follow' },
  { name: 'Yandexbot', enabled: true, content: 'index, follow' },
  { name: 'DuckDuckbot', enabled: true, content: 'index, follow' }
];

interface SeoStudioExtendedRecord extends CanonicalSEORecord {
  devCanonicalUrl?: string;
  prodCanonicalUrl?: string;
  status?: 'PUBLISHED' | 'DRAFT' | 'IN_REVIEW';
  isDeleted?: boolean;
  version?: number;
  lastModified?: string;
  modifiedBy?: string;
  breadcrumbItems?: BreadcrumbEntry[];
  localBusiness?: LocalBusinessConfig;
  overrideGlobalBots?: boolean;
  botDirectives?: BotDirectiveEntry[];
}

interface SeoManagementViewProps {
  onSaveSEO?: (updatedRecord: CanonicalSEORecord) => void;
}

export const SeoManagementView: React.FC<SeoManagementViewProps> = ({ onSaveSEO }) => {
  const isLocalHost = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  const defaultDevOrigin = isLocalHost ? window.location.origin : 'https://hexalearn.com';
  // Collect all known route keys (registry + any extra routes in MySQL)
  const [dbRecords, setDbRecords] = useState<Record<string, SeoStudioExtendedRecord>>({});
  const routeKeys = Array.from(new Set([...Object.keys(CANONICAL_SEO_REGISTRY), ...Object.keys(dbRecords)]));
  const [selectedRoute, setSelectedRoute] = useState<string>('/');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'search' | 'social' | 'schema' | 'history'>('search');
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isApiConnected, setIsApiConnected] = useState<boolean>(true);
  const [versions, setVersions] = useState<SeoVersionEntry[]>([]);
  const [loadingVersions, setLoadingVersions] = useState<boolean>(false);
  const [changeNote, setChangeNote] = useState<string>('');
  const [globalBots, setGlobalBots] = useState<BotDirectiveEntry[]>(() => DEFAULT_BOT_DIRECTIVES.map(b => ({ ...b })));
  const [showGlobalBotsPanel, setShowGlobalBotsPanel] = useState<boolean>(false);
  const [expandedVersionId, setExpandedVersionId] = useState<string | null>(null);

  const buildDefaultBreadcrumbs = (route: string, pageName: string): BreadcrumbEntry[] => {
    if (route === '/') return [];
    return [
      { position: 1, name: 'Home', item: 'https://hexalearn.com/' },
      { position: 2, name: pageName, item: `https://hexalearn.com${route}` }
    ];
  };

  const mapDbRowToRecord = (row: any): SeoStudioExtendedRecord => {
    const base = CANONICAL_SEO_REGISTRY[row.page_route] || getRouteSEOFallback(row.page_route);
    let parsedBreadcrumbs: BreadcrumbEntry[] = buildDefaultBreadcrumbs(row.page_route, row.page_name || base.pageName);
    if (row.breadcrumb_json) {
      try {
        const parsed = typeof row.breadcrumb_json === 'string' ? JSON.parse(row.breadcrumb_json) : row.breadcrumb_json;
        if (Array.isArray(parsed?.itemListElement)) {
          parsedBreadcrumbs = parsed.itemListElement.map((el: any, idx: number) => ({
            position: el.position || idx + 1,
            name: String(el.name || ''),
            item: String(el.item || '')
          }));
        } else if (Array.isArray(parsed)) {
          parsedBreadcrumbs = parsed;
        }
      } catch { }
    }

    let parsedLocalBiz: LocalBusinessConfig = {
      ...DEFAULT_LOCAL_BUSINESS,
      enabled: row.page_route === '/' || row.page_route === '/contact' || row.page_route === '/why-hexalearn'
    };
    if (row.local_business_json) {
      try {
        const lb = typeof row.local_business_json === 'string' ? JSON.parse(row.local_business_json) : row.local_business_json;
        if (lb && typeof lb === 'object') {
          parsedLocalBiz = {
            enabled: lb.enabled !== undefined ? Boolean(lb.enabled) : true,
            name: lb.name || DEFAULT_LOCAL_BUSINESS.name,
            businessType: lb['@type'] || lb.businessType || DEFAULT_LOCAL_BUSINESS.businessType,
            image: lb.image || DEFAULT_LOCAL_BUSINESS.image,
            url: lb.url || DEFAULT_LOCAL_BUSINESS.url,
            telephone: lb.telephone || DEFAULT_LOCAL_BUSINESS.telephone,
            priceRange: lb.priceRange || DEFAULT_LOCAL_BUSINESS.priceRange,
            streetAddress: lb.address?.streetAddress || lb.streetAddress || DEFAULT_LOCAL_BUSINESS.streetAddress,
            addressLocality: lb.address?.addressLocality || lb.addressLocality || DEFAULT_LOCAL_BUSINESS.addressLocality,
            addressRegion: lb.address?.addressRegion || lb.addressRegion || DEFAULT_LOCAL_BUSINESS.addressRegion,
            postalCode: lb.address?.postalCode || lb.postalCode || DEFAULT_LOCAL_BUSINESS.postalCode,
            addressCountry: lb.address?.addressCountry || lb.addressCountry || DEFAULT_LOCAL_BUSINESS.addressCountry,
            latitude: String(lb.geo?.latitude ?? lb.latitude ?? DEFAULT_LOCAL_BUSINESS.latitude),
            longitude: String(lb.geo?.longitude ?? lb.longitude ?? DEFAULT_LOCAL_BUSINESS.longitude),
            openingHours: lb.openingHours || DEFAULT_LOCAL_BUSINESS.openingHours
          };
        }
      } catch { }
    }

    let parsedBots: BotDirectiveEntry[] = DEFAULT_BOT_DIRECTIVES.map(b => ({ ...b }));
    let parsedOverrideBots = false;
    if (row.schema_json) {
      try {
        const extra = typeof row.schema_json === 'string' ? JSON.parse(row.schema_json) : row.schema_json;
        if (extra && typeof extra === 'object') {
          parsedOverrideBots = Boolean(extra.override_global_bots);
          if (Array.isArray(extra.bot_directives) && extra.bot_directives.length > 0) {
            parsedBots = extra.bot_directives;
          }
        }
      } catch { }
    }

    const robots = row.robots_directive || base.robotsDirective || 'index, follow';
    return {
      ...base,
      id: row.id || base.id,
      route: row.page_route,
      pageName: row.page_name || base.pageName,
      category: row.category || base.category,
      defaultTitle: row.meta_title || base.defaultTitle,
      defaultDescription: row.meta_description || base.defaultDescription,
      canonicalPath: row.logical_canonical_route || row.page_route || base.canonicalPath,
      devCanonicalUrl: row.dev_canonical_url || `${defaultDevOrigin}${row.page_route}`,
      prodCanonicalUrl: row.prod_canonical_url || row.canonical_url || `https://hexalearn.com${row.page_route}`,
      robotsDirective: robots,
      googlebotDirective: row.googlebot_directive || robots,
      ogTitle: row.og_title || row.meta_title || base.ogTitle,
      ogDescription: row.og_description || row.meta_description || base.ogDescription,
      ogImage: row.og_image_url || base.ogImage,
      twitterCard: row.twitter_card || base.twitterCard,
      twitterTitle: row.twitter_title || row.meta_title || base.twitterTitle,
      twitterDescription: row.twitter_description || row.meta_description || base.twitterDescription,
      twitterImage: row.twitter_image_url || row.og_image_url || base.twitterImage,
      schemaType: row.schema_type || base.schemaType,
      isIndexable: row.is_indexable !== undefined ? Number(row.is_indexable) === 1 : !robots.includes('noindex'),
      status: row.status || 'PUBLISHED',
      isDeleted: Number(row.is_deleted || 0) === 1,
      version: Number(row.version || 1),
      lastModified: row.last_modified || '',
      modifiedBy: row.modified_by || '',
      breadcrumbItems: parsedBreadcrumbs,
      localBusiness: parsedLocalBiz,
      overrideGlobalBots: parsedOverrideBots,
      botDirectives: parsedBots
    };
  };

  const toInitialExtended = (route: string): SeoStudioExtendedRecord => {
    const base = CANONICAL_SEO_REGISTRY[route] || getRouteSEOFallback(route);
    return {
      ...base,
      devCanonicalUrl: `${defaultDevOrigin}${base.canonicalPath}`,
      prodCanonicalUrl: `https://hexalearn.com${base.canonicalPath}`,
      status: 'PUBLISHED',
      isDeleted: false,
      version: 1,
      breadcrumbItems: buildDefaultBreadcrumbs(base.route, base.pageName),
      localBusiness: {
        ...DEFAULT_LOCAL_BUSINESS,
        enabled: base.route === '/' || base.route === '/contact' || base.route === '/why-hexalearn'
      },
      overrideGlobalBots: false,
      botDirectives: DEFAULT_BOT_DIRECTIVES.map(b => ({ ...b }))
    };
  };

  // Active working record in editor
  const [formData, setFormData] = useState<SeoStudioExtendedRecord>(() => toInitialExtended('/'));

  const getAuthHeaders = (): Record<string, string> => {
    const admin = getAuthenticatedAdminUser();
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (admin?.token) {
      headers['Authorization'] = `Bearer ${admin.token}`;
    }
    return headers;
  };

  const loadVersionHistory = async (route: string) => {
    setLoadingVersions(true);
    try {
      const resp = await fetch(getApiUrl(`/backend/api/seo.php?action=history&route=${encodeURIComponent(route)}`), {
        headers: getAuthHeaders()
      });
      const json = await resp.json();
      if (resp.ok && json.success && Array.isArray(json.data)) {
        setVersions(json.data);
      } else {
        setVersions([]);
      }
    } catch {
      setVersions([]);
    } finally {
      setLoadingVersions(false);
    }
  };

  const loadAllFromMySQL = async (activeRouteToSelect?: string) => {
    try {
      const resp = await fetch(getApiUrl('/backend/api/seo.php?action=list'), {
        headers: getAuthHeaders()
      });
      const json = await resp.json();
      if (!resp.ok || !json.success || !Array.isArray(json.data)) {
        setIsApiConnected(false);
        return;
      }

      setIsApiConnected(true);
      if (Array.isArray(json.global_bots) && json.global_bots.length > 0) {
        const merged = DEFAULT_BOT_DIRECTIVES.map(def => {
          const found = json.global_bots.find((g: any) => g.name === def.name);
          return found ? { name: found.name, enabled: Boolean(found.enabled), content: found.content || 'index, follow' } : { ...def };
        });
        const extras = json.global_bots.filter((g: any) => !DEFAULT_BOT_DIRECTIVES.some(d => d.name === g.name));
        setGlobalBots([...merged, ...extras]);
      }
      const map: Record<string, SeoStudioExtendedRecord> = {};
      for (const row of json.data) {
        map[row.page_route] = mapDbRowToRecord(row);
      }

      // Sync any missing routes from CANONICAL_SEO_REGISTRY into MySQL (preserving existing rows)
      const missingRoutes = Object.values(CANONICAL_SEO_REGISTRY).filter((r) => !map[r.route]);
      if (missingRoutes.length > 0) {
        const syncPayload = missingRoutes.map((r) => ({
          id: r.id,
          page_route: r.route,
          page_name: r.pageName,
          category: r.category,
          meta_title: r.defaultTitle,
          meta_description: r.defaultDescription,
          logical_canonical_route: r.canonicalPath,
          dev_canonical_url: `${defaultDevOrigin}${r.canonicalPath}`,
          prod_canonical_url: `https://hexalearn.com${r.canonicalPath}`,
          canonical_url: `https://hexalearn.com${r.canonicalPath}`,
          robots_directive: r.robotsDirective,
          googlebot_directive: r.googlebotDirective,
          og_title: r.ogTitle || r.defaultTitle,
          og_description: r.ogDescription || r.defaultDescription,
          og_image_url: r.ogImage,
          twitter_card: r.twitterCard || 'summary_large_image',
          twitter_title: r.twitterTitle || r.defaultTitle,
          twitter_description: r.twitterDescription || r.defaultDescription,
          schema_type: r.schemaType || (r.route === '/' ? 'WebSite' : 'WebPage'),
          is_indexable: r.isIndexable ? 1 : 0
        }));

        const syncResp = await fetch(getApiUrl('/backend/api/seo.php'), {
          method: 'POST',
          headers: getAuthHeaders(),
          body: JSON.stringify({
            action: 'sync_registry',
            modified_by: getAuthenticatedAdminUser()?.username || 'System Sync',
            routes: syncPayload
          })
        });
        if (syncResp.ok) {
          const reloadResp = await fetch(getApiUrl('/backend/api/seo.php?action=list'), {
            headers: getAuthHeaders()
          });
          const reloadJson = await reloadResp.json();
          if (reloadResp.ok && reloadJson.success && Array.isArray(reloadJson.data)) {
            for (const row of reloadJson.data) {
              map[row.page_route] = mapDbRowToRecord(row);
            }
          }
        }
      }

      setDbRecords(map);
      const target = activeRouteToSelect || selectedRoute;
      if (map[target]) {
        setFormData(map[target]);
      }
      loadVersionHistory(target);
    } catch {
      setIsApiConnected(false);
    }
  };

  useEffect(() => {
    loadAllFromMySQL('/');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load selected route from MySQL state
  const handleSelectRoute = (route: string) => {
    setSelectedRoute(route);
    setFormData(dbRecords[route] || toInitialExtended(route));
    setSaveSuccess(null);
    setSaveError(null);
    setChangeNote('');
    loadVersionHistory(route);
  };

  const handleChange = (field: keyof SeoStudioExtendedRecord, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSaveSuccess(null);
    setSaveError(null);
  };

  const buildBreadcrumbSchemaObj = (items: BreadcrumbEntry[]) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: it.item
    }))
  });

  const buildLocalBusinessSchemaObj = (lb: LocalBusinessConfig) => ({
    '@context': 'https://schema.org',
    '@type': lb.businessType || 'LocalBusiness',
    enabled: lb.enabled,
    name: lb.name,
    image: lb.image,
    '@id': lb.url,
    url: lb.url,
    telephone: lb.telephone,
    priceRange: lb.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: lb.streetAddress,
      addressLocality: lb.addressLocality,
      addressRegion: lb.addressRegion,
      postalCode: lb.postalCode,
      addressCountry: lb.addressCountry
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: Number(lb.latitude) || 20.2549888,
      longitude: Number(lb.longitude) || 85.8260332
    },
    openingHoursSpecification: (() => {
      const m = (lb.openingHours || 'Mo-Fr 10:00-19:00').match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
      const opens = m ? m[1] : '10:00';
      const closes = m ? m[2] : '19:00';
      return ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: day,
        opens,
        closes
      }));
    })()
  });

  const handleSaveAndPublish = async (action: 'DRAFT' | 'PUBLISHED') => {
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(null);

    const admin = getAuthenticatedAdminUser();
    const actorName = admin?.username || 'Admin Lead';
    const prodCanon = (formData.prodCanonicalUrl || '').trim() || `https://hexalearn.com${formData.canonicalPath || formData.route}`;
    const devCanon = (formData.devCanonicalUrl || '').trim() || `${defaultDevOrigin}${formData.canonicalPath || formData.route}`;
    const logicalCanon = (formData.canonicalPath || formData.route).trim();
    const breadcrumbPayload = (formData.breadcrumbItems && formData.breadcrumbItems.length > 0)
      ? buildBreadcrumbSchemaObj(formData.breadcrumbItems)
      : null;
    const localBizPayload = formData.localBusiness?.enabled
      ? buildLocalBusinessSchemaObj(formData.localBusiness)
      : null;

    try {
      const resp = await fetch(getApiUrl('/backend/api/seo.php'), {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          page_route: formData.route,
          page_name: formData.pageName,
          category: formData.category,
          meta_title: formData.defaultTitle,
          meta_description: formData.defaultDescription,
          canonical_url: prodCanon,
          logical_canonical_route: logicalCanon,
          dev_canonical_url: devCanon,
          prod_canonical_url: prodCanon,
          robots_directive: formData.robotsDirective,
          googlebot_directive: formData.googlebotDirective || formData.robotsDirective,
          og_title: formData.ogTitle || formData.defaultTitle,
          og_description: formData.ogDescription || formData.defaultDescription,
          og_url: prodCanon,
          og_image_url: formData.ogImage,
          twitter_card: formData.twitterCard || 'summary_large_image',
          twitter_title: formData.twitterTitle || formData.defaultTitle,
          twitter_description: formData.twitterDescription || formData.defaultDescription,
          twitter_image_url: formData.twitterImage || formData.ogImage,
          schema_type: formData.schemaType || 'WebPage',
          schema_json: formData.overrideGlobalBots
            ? { override_global_bots: true, bot_directives: formData.botDirectives || DEFAULT_BOT_DIRECTIVES }
            : { override_global_bots: false },
          breadcrumb_json: breadcrumbPayload,
          local_business_json: localBizPayload,
          is_indexable: formData.isIndexable ? 1 : 0,
          status: action,
          modified_by: actorName,
          change_note: changeNote.trim() || `Saved as ${action}`
        })
      });
      const json = await resp.json().catch(() => ({}));
      if (!resp.ok || !json.success) {
        setIsApiConnected(false);
        setSaveError(json.error || 'Failed to save SEO configuration to MySQL.');
        setIsSaving(false);
        return;
      }

      setIsApiConnected(true);
      setChangeNote('');
      await loadAllFromMySQL(formData.route);
      await refreshLiveSeoCache();

      if (onSaveSEO) {
        onSaveSEO(formData);
      }

      setSaveSuccess(
        action === 'PUBLISHED'
          ? `Published v${json.version} to MySQL! Live website <head> tags now reflect this configuration.`
          : `Saved draft v${json.version} to MySQL (previous version preserved in history).`
      );
      setTimeout(() => setSaveSuccess(null), 5000);
    } catch {
      setIsApiConnected(false);
      setSaveError('Network error: Unable to reach MySQL SEO API.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSoftDelete = async () => {
    if (!window.confirm(`Soft-delete SEO configuration for ${formData.route}? Previous versions remain recoverable in History.`)) {
      return;
    }
    setIsSaving(true);
    setSaveError(null);
    const actorName = getAuthenticatedAdminUser()?.username || 'Admin Lead';
    try {
      const resp = await fetch(getApiUrl('/backend/api/seo.php'), {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          action: 'soft_delete',
          page_route: formData.route,
          modified_by: actorName,
          change_note: changeNote.trim() || 'Soft deleted from SEO Management Studio'
        })
      });
      const json = await resp.json().catch(() => ({}));
      if (resp.ok && json.success) {
        await loadAllFromMySQL(formData.route);
        await refreshLiveSeoCache();
        setSaveSuccess(`Soft-deleted ${formData.route} (v${json.version}). You can restore it anytime from History & Restore.`);
      } else {
        setSaveError(json.error || 'Soft delete failed.');
      }
    } catch {
      setSaveError('Network error during soft delete.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleRestoreVersion = async (versionId: string, versionNum: number) => {
    setIsSaving(true);
    setSaveError(null);
    const actorName = getAuthenticatedAdminUser()?.username || 'Admin Lead';
    try {
      const resp = await fetch(getApiUrl('/backend/api/seo.php'), {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          action: 'restore',
          page_route: formData.route,
          version_id: versionId,
          modified_by: actorName
        })
      });
      const json = await resp.json().catch(() => ({}));
      if (resp.ok && json.success) {
        await loadAllFromMySQL(formData.route);
        await refreshLiveSeoCache();
        setSaveSuccess(`Restored ${formData.route} from v${versionNum} (now v${json.version}). Live <head> updated.`);
      } else {
        setSaveError(json.error || 'Failed to restore version.');
      }
    } catch {
      setSaveError('Network error during restore.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveGlobalBots = async () => {
    setIsSaving(true);
    setSaveError(null);
    setSaveSuccess(null);
    const actorName = getAuthenticatedAdminUser()?.username || 'Admin Lead';
    try {
      const resp = await fetch(getApiUrl('/backend/api/seo.php'), {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          action: 'save_global_bots',
          bot_directives: globalBots,
          modified_by: actorName
        })
      });
      const json = await resp.json().catch(() => ({}));
      if (resp.ok && json.success) {
        await refreshLiveSeoCache();
        setSaveSuccess(`Global Bot Settings saved (v${json.version}) and applied across all 79 routes!`);
        setTimeout(() => setSaveSuccess(null), 5000);
      } else {
        setSaveError(json.error || 'Failed to save global bot settings.');
      }
    } catch {
      setSaveError('Network error while saving global bot settings.');
    } finally {
      setIsSaving(false);
    }
  };

  // Character counts & health checks (Meta Title: 50-60 recommended, Meta Description: 140-160 recommended)
  const titleLength = (formData.defaultTitle || '').length;
  const descLength = (formData.defaultDescription || '').length;
  const isTitleOptimal = titleLength >= 50 && titleLength <= 60;
  const isDescOptimal = descLength >= 140 && descLength <= 160;

  const devCanonicalPreview = formData.devCanonicalUrl || resolveCanonicalUrl(formData.canonicalPath, {
    siteOrigin: 'http://localhost:3000',
    basePath: '',
    environment: 'development'
  });

  const prodCanonicalPreview = formData.prodCanonicalUrl || resolveCanonicalUrl(formData.canonicalPath, {
    siteOrigin: 'https://hexalearn.com',
    basePath: '',
    environment: 'production'
  });

  // SEO Health Checks (Considers development indexing protection as intentional)
  const healthChecks = [
    { label: 'Meta Title Configured (50-60 chars)', passed: isTitleOptimal, warn: titleLength > 0 && !isTitleOptimal },
    { label: 'Meta Description Configured (140-160 chars)', passed: isDescOptimal, warn: descLength > 0 && !isDescOptimal },
    { label: 'Route-Specific Canonical Identity', passed: !!(formData.canonicalPath && prodCanonicalPreview), warn: false },
    { label: 'OpenGraph Share Card Configured', passed: !!(formData.ogTitle || formData.defaultTitle), warn: false },
    { label: 'Structured JSON-LD Schema Defined', passed: !!formData.schemaType, warn: false },
    { label: 'Page-Level Indexability Enabled', passed: formData.isIndexable && formData.robotsDirective.includes('index') && !formData.isDeleted, warn: false }
  ];
  const passedCount = healthChecks.filter(c => c.passed).length;
  const healthPercent = Math.round((passedCount / healthChecks.length) * 100);

  const categories = ['ALL', 'CORE', 'COMPANY', 'SERVICE', 'INDUSTRY', 'CASE_STUDY', 'RESOURCE', 'CAREER'];

  const filteredRoutes = routeKeys.filter(r => {
    const item = dbRecords[r] || CANONICAL_SEO_REGISTRY[r] || getRouteSEOFallback(r);
    const matchesSearch = r.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.pageName || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategoryFilter === 'ALL' || item.category === activeCategoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="admin-seo-studio" style={{ color: 'var(--admin-text-primary, #1e293b)' }}>
      {/* Header Banner */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.75rem',
        flexWrap: 'wrap',
        gap: '1rem',
        paddingBottom: '1.25rem',
        borderBottom: '1px solid var(--admin-border, #e2e8f0)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.35rem' }}>
            <div style={{
              padding: '0.4rem',
              borderRadius: '8px',
              backgroundColor: 'var(--admin-brand-blue, #004593)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Search size={20} />
            </div>
            <h1 style={{ fontSize: '1.65rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>SEO management Studio</h1>
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 800,
              padding: '0.2rem 0.6rem',
              borderRadius: '12px',
              backgroundColor: isApiConnected ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
              color: isApiConnected ? '#10b981' : '#f59e0b',
              border: `1px solid ${isApiConnected ? '#10b981' : '#f59e0b'}`
            }}>
              {isApiConnected ? '● MySQL Connected' : '○ Standalone/Local Cache'}
            </span>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--admin-text-muted, #64748b)', margin: 0 }}>
            Govern and publish search engine metadata, canonical identities, OpenGraph cards, and schema across all {routeKeys.length} canonical routes.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowGlobalBotsPanel((v) => !v)}
            style={{
              padding: '0.55rem 0.95rem',
              borderRadius: '6px',
              backgroundColor: showGlobalBotsPanel ? 'var(--admin-brand-blue, #004593)' : 'var(--admin-surface, #ffffff)',
              color: showGlobalBotsPanel ? '#ffffff' : 'var(--admin-text-primary, #1e293b)',
              border: showGlobalBotsPanel ? '1px solid var(--admin-brand-cyan, #38bdf8)' : '1px solid var(--admin-border, #cbd5e1)',
              boxShadow: showGlobalBotsPanel ? '0 0 0 2px rgba(56, 189, 248, 0.25)' : 'none',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Globe2 size={14} color={showGlobalBotsPanel ? '#38bdf8' : 'currentColor'} />
            <span>Global Bot Settings{globalBots.filter(b => b.enabled).length > 0 ? ` (${globalBots.filter(b => b.enabled).length} ON)` : ''}</span>
          </button>

          <button
            onClick={() => handleSaveAndPublish('PUBLISHED')}
            disabled={isSaving}
            style={{
              padding: '0.55rem 1.35rem',
              borderRadius: '6px',
              backgroundColor: 'var(--admin-brand-blue, #004593)',
              color: '#ffffff',
              border: 'none',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: '0 2px 8px rgba(0, 69, 147, 0.35)'
            }}
          >
            <UploadCloud size={16} />
            <span>{isSaving ? 'Publishing...' : 'Publish to Live Site'}</span>
          </button>
        </div>
      </div>

      {saveError && (
        <div style={{
          padding: '0.85rem 1.25rem',
          backgroundColor: 'rgba(239, 68, 68, 0.12)',
          border: '1px solid #ef4444',
          borderRadius: '6px',
          color: '#ef4444',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.875rem',
          fontWeight: 600
        }}>
          <AlertTriangle size={18} />
          <span>{saveError}</span>
        </div>
      )}

      {saveSuccess && (
        <div style={{
          padding: '0.85rem 1.25rem',
          backgroundColor: 'rgba(16, 185, 129, 0.12)',
          border: '1px solid #10b981',
          borderRadius: '6px',
          color: '#10b981',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.875rem',
          fontWeight: 600
        }}>
          <CheckCircle2 size={18} />
          <span>{saveSuccess}</span>
        </div>
      )}

      {showGlobalBotsPanel && (
        <div style={{
          backgroundColor: 'var(--admin-surface, #ffffff)',
          border: '1px solid var(--admin-brand-blue, #004593)',
          borderRadius: '8px',
          padding: '1.25rem',
          marginBottom: '1.5rem',
          boxShadow: '0 2px 10px rgba(0, 69, 147, 0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.85rem' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800, color: 'var(--admin-text-primary, #1e293b)' }}>
                Global Search Engine Bot Directives (Applies to all {routeKeys.length} routes)
              </h3>
              <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--admin-text-muted, #64748b)' }}>
                <code>robots</code> and <code>googlebot</code> are always active globally and cannot be removed. Configure optional bots once here.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setGlobalBots((prev) => [...prev, { name: '', enabled: true, content: 'index, follow' }])}
                style={{ padding: '0.4rem 0.75rem', borderRadius: '6px', border: '1px solid var(--admin-brand-blue, #004593)', backgroundColor: 'transparent', color: 'var(--admin-brand-blue, #004593)', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <Plus size={13} /> Add Custom Bot
              </button>
              <button
                type="button"
                disabled={isSaving}
                onClick={handleSaveGlobalBots}
                style={{ padding: '0.4rem 0.95rem', borderRadius: '6px', border: 'none', backgroundColor: '#10b981', color: '#ffffff', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
              >
                {isSaving ? 'Saving...' : 'Save Global Bot Settings'}
              </button>
              <button
                type="button"
                onClick={() => setShowGlobalBotsPanel(false)}
                style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', border: '1px solid var(--admin-border, #cbd5e1)', backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', color: 'var(--admin-text-primary, #1e293b)', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer' }}
              >
                ← Back / Close
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.6rem' }}>
            {globalBots.map((bot, idx) => (
              <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 130px auto auto', gap: '0.45rem', alignItems: 'center', padding: '0.5rem 0.65rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', border: '1px solid var(--admin-border, #e2e8f0)' }}>
                <input
                  type="text"
                  value={bot.name}
                  placeholder="Bot name (e.g. bingbot)"
                  onChange={(e) => setGlobalBots((prev) => prev.map((x, i) => i === idx ? { ...x, name: e.target.value } : x))}
                  style={{ padding: '0.4rem 0.6rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.78rem', fontFamily: 'monospace' }}
                />
                <select
                  value={bot.content || 'index, follow'}
                  onChange={(e) => setGlobalBots((prev) => prev.map((x, i) => i === idx ? { ...x, content: e.target.value } : x))}
                  style={{ padding: '0.4rem 0.5rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.76rem' }}
                >
                  <option value="index, follow">index, follow</option>
                  <option value="noindex, follow">noindex, follow</option>
                  <option value="noindex, nofollow">noindex, nofollow</option>
                </select>
                <button
                  type="button"
                  onClick={() => setGlobalBots((prev) => prev.map((x, i) => i === idx ? { ...x, enabled: !x.enabled } : x))}
                  style={{ padding: '0.35rem 0.7rem', borderRadius: '9999px', border: 'none', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer', backgroundColor: bot.enabled ? '#10b981' : '#64748b', color: '#ffffff', minWidth: '58px' }}
                >
                  {bot.enabled ? 'ON' : 'OFF'}
                </button>
                {idx >= 3 ? (
                  <button
                    type="button"
                    onClick={() => setGlobalBots((prev) => prev.filter((_, i) => i !== idx))}
                    style={{ padding: '0.35rem 0.5rem', borderRadius: '5px', border: '1px solid rgba(239,68,68,0.35)', backgroundColor: 'rgba(239,68,68,0.08)', color: '#ef4444', fontSize: '0.72rem', cursor: 'pointer' }}
                  >
                    ×
                  </button>
                ) : <span />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Studio Layout: 3 Column Responsive Structure */}
      <style>{`
        .seo-studio-grid {
          display: grid;
          grid-template-columns: minmax(230px, 270px) minmax(0, 1fr) minmax(260px, 320px);
          gap: 1.25rem;
          align-items: start;
        }
        @media (max-width: 1240px) {
          .seo-studio-grid {
            grid-template-columns: minmax(220px, 260px) minmax(0, 1fr);
          }
        }
        @media (max-width: 860px) {
          .seo-studio-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}</style>
      <div className="seo-studio-grid">

        {/* ========================================================================= */}
        {/* COLUMN 1: ROUTE INVENTORY SELECTOR */}
        {/* ========================================================================= */}
        <div style={{
          minWidth: 0,
          backgroundColor: 'var(--admin-surface, #ffffff)',
          borderRadius: '8px',
          border: '1px solid var(--admin-border, #e2e8f0)',
          padding: '1rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
        }}>
          <div style={{ marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Page Inventory ({filteredRoutes.length})
              </label>
            </div>

            <input
              type="text"
              placeholder="Search route or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 0.65rem',
                borderRadius: '6px',
                backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                border: '1px solid var(--admin-input-border, #cbd5e1)',
                color: 'var(--admin-input-text, #0f172a)',
                fontSize: '0.825rem',
                marginBottom: '0.5rem'
              }}
            />

            {/* Category Filter Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.5rem' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryFilter(cat)}
                  style={{
                    padding: '0.15rem 0.45rem',
                    borderRadius: '4px',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: activeCategoryFilter === cat ? 'var(--admin-brand-blue, #004593)' : 'var(--admin-surface-subtle, #f1f5f9)',
                    color: activeCategoryFilter === cat ? '#ffffff' : 'var(--admin-text-muted, #64748b)'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div style={{ maxHeight: '640px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.35rem', paddingRight: '0.25rem' }}>
            {filteredRoutes.map(route => {
              const item = dbRecords[route] || CANONICAL_SEO_REGISTRY[route] || getRouteSEOFallback(route);
              const isSelected = selectedRoute === route;
              return (
                <button
                  key={route}
                  onClick={() => handleSelectRoute(route)}
                  style={{
                    textAlign: 'left',
                    padding: '0.6rem 0.75rem',
                    borderRadius: '6px',
                    backgroundColor: isSelected ? 'rgba(0, 69, 147, 0.12)' : 'transparent',
                    border: isSelected ? '1px solid var(--admin-brand-blue, #004593)' : '1px solid transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.2rem',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                      fontSize: '0.825rem',
                      fontWeight: 700,
                      color: isSelected ? 'var(--admin-brand-blue, #004593)' : 'var(--admin-text-primary, #1e293b)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: '190px'
                    }}>
                      {item.pageName}
                    </span>
                    <span style={{ fontSize: '0.6rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-surface-subtle, #f1f5f9)', color: 'var(--admin-text-muted, #64748b)' }}>
                      {item.category}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.725rem', color: 'var(--admin-text-dim, #94a3b8)', fontFamily: 'monospace' }}>
                    {item.route}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* COLUMN 2: SEO EDITING CONTROLS */}
        {/* ========================================================================= */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', minWidth: 0 }}>

          {/* Active Route Identity Card */}
          <div style={{
            backgroundColor: 'var(--admin-surface, #ffffff)',
            padding: '1rem 1.25rem',
            borderRadius: '8px',
            border: '1px solid var(--admin-border, #e2e8f0)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-text-muted, #64748b)', textTransform: 'uppercase' }}>Active route identity</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--admin-brand-blue, #004593)' }}>
                {formData.pageName}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-dim, #94a3b8)', fontFamily: 'monospace' }}>
                Logical Path: {formData.route}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '0.25rem 0.65rem',
                borderRadius: '4px',
                backgroundColor: formData.isDeleted ? 'rgba(239, 68, 68, 0.15)' : formData.status === 'DRAFT' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                color: formData.isDeleted ? '#ef4444' : formData.status === 'DRAFT' ? '#f59e0b' : '#10b981'
              }}>
                Status: {formData.isDeleted ? 'Soft deleted' : (formData.status || 'PUBLISHED')} · v{formData.version || 1}
              </span>
              <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-muted, #64748b)', marginTop: '0.35rem' }}>
                {formData.lastModified ? `Updated ${formData.lastModified} by ${formData.modifiedBy || 'Admin'}` : 'Governed by MySQL SEO Engine'}
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', borderBottom: '1px solid var(--admin-border, #e2e8f0)', paddingBottom: '0.5rem' }}>
            <button
              onClick={() => setActiveTab('search')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'search' ? 'var(--admin-brand-blue, #004593)' : 'var(--admin-surface, #ffffff)',
                color: activeTab === 'search' ? '#ffffff' : 'var(--admin-text-muted, #64748b)',
                border: '1px solid var(--admin-border, #e2e8f0)',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Search size={14} />
              <span>Search engine (SERP)</span>
            </button>

            <button
              onClick={() => setActiveTab('social')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'social' ? 'var(--admin-brand-blue, #004593)' : 'var(--admin-surface, #ffffff)',
                color: activeTab === 'social' ? '#ffffff' : 'var(--admin-text-muted, #64748b)',
                border: '1px solid var(--admin-border, #e2e8f0)',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Share2 size={14} />
              <span>Social & opengraph</span>
            </button>

            <button
              onClick={() => setActiveTab('schema')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'schema' ? 'var(--admin-brand-blue, #004593)' : 'var(--admin-surface, #ffffff)',
                color: activeTab === 'schema' ? '#ffffff' : 'var(--admin-text-muted, #64748b)',
                border: '1px solid var(--admin-border, #e2e8f0)',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Code size={14} />
              <span>Structured data (JSON-LD)</span>
            </button>

            <button
              onClick={() => setActiveTab('history')}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'history' ? 'var(--admin-brand-blue, #004593)' : 'var(--admin-surface, #ffffff)',
                color: activeTab === 'history' ? '#ffffff' : 'var(--admin-text-muted, #64748b)',
                border: '1px solid var(--admin-border, #e2e8f0)',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <History size={14} />
              <span>Version History ({versions.length})</span>
            </button>
          </div>

          {/* TAB 1: SERP CONTROLS */}
          {activeTab === 'search' && (
            <div style={{
              backgroundColor: 'var(--admin-surface, #ffffff)',
              padding: '1.5rem',
              borderRadius: '8px',
              border: '1px solid var(--admin-border, #e2e8f0)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
            }}>
              {/* Meta Title */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)' }}>SEO meta title</label>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: isTitleOptimal ? '#10b981' : '#f59e0b'
                  }}>
                    {titleLength} / 60 Chars {isTitleOptimal ? '(Recommended)' : '(Potentially short/long)'}
                  </span>
                </div>
                <input
                  type="text"
                  value={formData.defaultTitle || ''}
                  onChange={(e) => handleChange('defaultTitle', e.target.value)}
                  placeholder="Enter page SEO title..."
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                    border: '1px solid var(--admin-input-border, #cbd5e1)',
                    color: 'var(--admin-input-text, #0f172a)',
                    fontSize: '0.9rem',
                    fontWeight: 600
                  }}
                />
              </div>

              {/* Meta Description */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)' }}>Meta description</label>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: isDescOptimal ? '#10b981' : '#f59e0b'
                  }}>
                    {descLength} / 160 Chars {isDescOptimal ? '(Recommended)' : '(Potentially short/long)'}
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={formData.defaultDescription || ''}
                  onChange={(e) => handleChange('defaultDescription', e.target.value)}
                  placeholder="Enter comprehensive meta description for search snippets..."
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                    border: '1px solid var(--admin-input-border, #cbd5e1)',
                    color: 'var(--admin-input-text, #0f172a)',
                    fontSize: '0.875rem',
                    lineHeight: 1.5,
                    resize: 'vertical'
                  }}
                />
              </div>

              {/* Logical Canonical Route & Editable Dev/Prod Canonicals */}
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>Logical canonical route (Editable)</label>
                <input
                  type="text"
                  value={formData.canonicalPath || formData.route}
                  onChange={(e) => {
                    let val = e.target.value.replace('https://hexalearn.com', '').replace('/dev/website-transformation', '');
                    if (!val.startsWith('/')) val = '/' + val;
                    handleChange('canonicalPath', val);
                  }}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                    border: '1px solid var(--admin-input-border, #cbd5e1)',
                    color: 'var(--admin-input-text, #0f172a)',
                    fontSize: '0.85rem',
                    fontFamily: 'monospace',
                    marginBottom: '0.75rem'
                  }}
                />

                <div style={{ display: 'grid', gridTemplateColumns: isLocalHost ? '1fr 1fr' : '1fr', gap: '0.75rem' }}>
                  {isLocalHost && (
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--admin-text-muted, #64748b)', display: 'block', marginBottom: '0.25rem' }}>Active Dev Canonical (Editable)</label>
                    <input
                      type="text"
                      value={formData.devCanonicalUrl || ''}
                      onChange={(e) => handleChange('devCanonicalUrl', e.target.value)}
                      placeholder={`${defaultDevOrigin}${formData.route}`}
                      style={{
                        width: '100%',
                        padding: '0.55rem 0.75rem',
                        borderRadius: '6px',
                        backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                        border: '1px solid var(--admin-input-border, #cbd5e1)',
                        color: 'var(--admin-input-text, #0f172a)',
                        fontSize: '0.8rem',
                        fontFamily: 'monospace'
                      }}
                    />
                  </div>
                  )}
                  <div>
                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--admin-text-muted, #64748b)', display: 'block', marginBottom: '0.25rem' }}>
                      {isLocalHost ? 'Future Production Canonical (Editable)' : 'Production Canonical URL (Editable)'}
                    </label>
                    <input
                      type="text"
                      value={formData.prodCanonicalUrl || ''}
                      onChange={(e) => handleChange('prodCanonicalUrl', e.target.value)}
                      placeholder={`https://hexalearn.com${formData.route}`}
                      style={{
                        width: '100%',
                        padding: '0.55rem 0.75rem',
                        borderRadius: '6px',
                        backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                        border: '1px solid var(--admin-input-border, #cbd5e1)',
                        color: 'var(--admin-input-text, #0f172a)',
                        fontSize: '0.8rem',
                        fontFamily: 'monospace'
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Google Index Management & Indexability Directives */}
              <div style={{ padding: '0.9rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', border: '1px solid var(--admin-border, #e2e8f0)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)' }}>Google Index Management</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted, #64748b)' }}>
                    Current status: <strong style={{ color: formData.isIndexable ? '#10b981' : '#ef4444' }}>{formData.isIndexable ? 'ON (index, follow)' : `OFF (${formData.robotsDirective})`}</strong>
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>Page-level indexability directive</label>
                  <select
                    value={formData.robotsDirective || 'index, follow'}
                    onChange={(e) => {
                      const val = e.target.value;
                      handleChange('robotsDirective', val);
                      handleChange('googlebotDirective', val);
                      handleChange('isIndexable', !val.includes('noindex'));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.85rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-input-bg, #ffffff)',
                      border: '1px solid var(--admin-input-border, #cbd5e1)',
                      color: 'var(--admin-input-text, #0f172a)',
                      fontSize: '0.85rem',
                      fontWeight: 600
                    }}
                  >
                    <option value="index, follow">Index, Follow (Standard production setting)</option>
                    <option value="noindex, follow">Noindex, Follow</option>
                    <option value="noindex, nofollow">Noindex, Nofollow (Hidden/unlisted)</option>
                  </select>
                </div>

                {/* Page-Level Override for Global Bot Directives (Optional) */}
                <div style={{ marginTop: '0.5rem', paddingTop: '0.75rem', borderTop: '1px dashed var(--admin-border, #cbd5e1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: formData.overrideGlobalBots ? '0.6rem' : 0 }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)' }}>
                        Additional Bot Directives: <span style={{ color: formData.overrideGlobalBots ? '#f59e0b' : '#10b981' }}>{formData.overrideGlobalBots ? 'Page Override Active' : 'Inherited from Global Settings'}</span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted, #64748b)' }}>
                        Managed globally across all {routeKeys.length} routes. Enable override only if this page needs different bot tags.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleChange('overrideGlobalBots', !formData.overrideGlobalBots)}
                      style={{ padding: '0.35rem 0.75rem', borderRadius: '9999px', border: 'none', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer', backgroundColor: formData.overrideGlobalBots ? '#f59e0b' : '#64748b', color: '#ffffff' }}
                    >
                      {formData.overrideGlobalBots ? 'OVERRIDE: ON' : 'OVERRIDE: OFF'}
                    </button>
                  </div>

                  {formData.overrideGlobalBots && (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.45rem' }}>
                        <button
                          type="button"
                          onClick={() => {
                            const cur = [...(formData.botDirectives || DEFAULT_BOT_DIRECTIVES)];
                            cur.push({ name: '', enabled: true, content: 'index, follow' });
                            handleChange('botDirectives', cur);
                          }}
                          style={{ padding: '0.3rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-brand-blue, #004593)', backgroundColor: 'transparent', color: 'var(--admin-brand-blue, #004593)', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                        >
                          <Plus size={12} /> Add Bot
                        </button>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {(formData.botDirectives || DEFAULT_BOT_DIRECTIVES).map((bot, idx) => (
                          <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 140px auto auto', gap: '0.45rem', alignItems: 'center' }}>
                            <input
                              type="text"
                              value={bot.name}
                              placeholder="Bot name (e.g. bingbot)"
                              onChange={(e) => {
                                const updated = [...(formData.botDirectives || DEFAULT_BOT_DIRECTIVES)];
                                updated[idx] = { ...updated[idx], name: e.target.value };
                                handleChange('botDirectives', updated);
                              }}
                              style={{ padding: '0.4rem 0.6rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.78rem', fontFamily: 'monospace' }}
                            />
                            <select
                              value={bot.content || 'index, follow'}
                              onChange={(e) => {
                                const updated = [...(formData.botDirectives || DEFAULT_BOT_DIRECTIVES)];
                                updated[idx] = { ...updated[idx], content: e.target.value };
                                handleChange('botDirectives', updated);
                              }}
                              style={{ padding: '0.4rem 0.5rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.76rem' }}
                            >
                              <option value="index, follow">index, follow</option>
                              <option value="noindex, follow">noindex, follow</option>
                              <option value="noindex, nofollow">noindex, nofollow</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => {
                                const updated = [...(formData.botDirectives || DEFAULT_BOT_DIRECTIVES)];
                                updated[idx] = { ...updated[idx], enabled: !updated[idx].enabled };
                                handleChange('botDirectives', updated);
                              }}
                              style={{
                                padding: '0.35rem 0.7rem',
                                borderRadius: '9999px',
                                border: 'none',
                                fontSize: '0.72rem',
                                fontWeight: 800,
                                cursor: 'pointer',
                                backgroundColor: bot.enabled ? '#10b981' : '#64748b',
                                color: '#ffffff',
                                minWidth: '58px'
                              }}
                            >
                              {bot.enabled ? 'ON' : 'OFF'}
                            </button>
                            {idx >= 3 ? (
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = (formData.botDirectives || DEFAULT_BOT_DIRECTIVES).filter((_, i) => i !== idx);
                                  handleChange('botDirectives', updated);
                                }}
                                style={{ padding: '0.35rem 0.5rem', borderRadius: '5px', border: '1px solid rgba(239,68,68,0.35)', backgroundColor: 'rgba(239,68,68,0.08)', color: '#ef4444', fontSize: '0.72rem', cursor: 'pointer' }}
                              >
                                ×
                              </button>
                            ) : <span />}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Audit Change Note */}
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--admin-text-muted, #64748b)', display: 'block', marginBottom: '0.35rem' }}>Audit change note (optional)</label>
                <input
                  type="text"
                  value={changeNote}
                  onChange={(e) => setChangeNote(e.target.value)}
                  placeholder="Describe why this SEO setting was updated..."
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.85rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                    border: '1px solid var(--admin-input-border, #cbd5e1)',
                    color: 'var(--admin-input-text, #0f172a)',
                    fontSize: '0.82rem'
                  }}
                />
              </div>

            </div>
          )}

          {/* TAB 2: SOCIAL & OPEN GRAPH */}
          {activeTab === 'social' && (
            <div style={{
              backgroundColor: 'var(--admin-surface, #ffffff)',
              padding: '1.5rem',
              borderRadius: '8px',
              border: '1px solid var(--admin-border, #e2e8f0)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
            }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>Opengraph (OG) Title</label>
                <input
                  type="text"
                  value={formData.ogTitle || formData.defaultTitle || ''}
                  onChange={(e) => handleChange('ogTitle', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                    border: '1px solid var(--admin-input-border, #cbd5e1)',
                    color: 'var(--admin-input-text, #0f172a)',
                    fontSize: '0.875rem'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>Opengraph (OG) Description</label>
                <textarea
                  rows={2}
                  value={formData.ogDescription || formData.defaultDescription || ''}
                  onChange={(e) => handleChange('ogDescription', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                    border: '1px solid var(--admin-input-border, #cbd5e1)',
                    color: 'var(--admin-input-text, #0f172a)',
                    fontSize: '0.875rem'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>Social share image URL (1200x630)</label>
                <input
                  type="text"
                  value={formData.ogImage || 'https://hexalearn.com/live/hexalearn_solutions.png'}
                  onChange={(e) => handleChange('ogImage', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                    border: '1px solid var(--admin-input-border, #cbd5e1)',
                    color: 'var(--admin-input-text, #0f172a)',
                    fontSize: '0.825rem',
                    fontFamily: 'monospace'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>Twitter card type</label>
                  <select
                    value={formData.twitterCard || 'summary_large_image'}
                    onChange={(e) => handleChange('twitterCard', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                      border: '1px solid var(--admin-input-border, #cbd5e1)',
                      color: 'var(--admin-input-text, #0f172a)',
                      fontSize: '0.85rem'
                    }}
                  >
                    <option value="summary_large_image">summary_large_image (Large Hero Card)</option>
                    <option value="summary">Summary (Compact square thumbnail)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>Twitter handle</label>
                  <input
                    type="text"
                    disabled
                    value="@hexalearn"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-surface-subtle, #f1f5f9)',
                      border: '1px solid var(--admin-input-border, #cbd5e1)',
                      color: 'var(--admin-text-dim, #94a3b8)',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: STRUCTURED DATA */}
          {activeTab === 'schema' && (
            <div style={{
              backgroundColor: 'var(--admin-surface, #ffffff)',
              padding: '1.5rem',
              borderRadius: '8px',
              border: '1px solid var(--admin-border, #e2e8f0)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
            }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>Primary schema type</label>
                <select
                  value={formData.schemaType || 'WebPage'}
                  onChange={(e) => handleChange('schemaType', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg, #f8fafc)',
                    border: '1px solid var(--admin-input-border, #cbd5e1)',
                    color: 'var(--admin-input-text, #0f172a)',
                    fontSize: '0.85rem',
                    fontWeight: 600
                  }}
                >
                  <option value="WebPage">Webpage (General enterprise page)</option>
                  <option value="WebSite">Website (Homepage only)</option>
                  <option value="AboutPage">Aboutpage (Institutional profile)</option>
                  <option value="Service">Service (Enterprise capability)</option>
                  <option value="ItemPage">Itempage (Case study portfolio)</option>
                  <option value="ContactPage">Contactpage (Consultation hub)</option>
                </select>
              </div>

              {/* BreadcrumbList Schema Editor */}
              <div style={{ padding: '1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', border: '1px solid var(--admin-border, #e2e8f0)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--admin-text-primary, #1e293b)' }}>BreadcrumbList Schema</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted, #64748b)' }}>Configure per-page breadcrumb hierarchy (auto-generates JSON-LD)</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const items = [...(formData.breadcrumbItems || [])];
                      items.push({ position: items.length + 1, name: '', item: 'https://hexalearn.com/' });
                      handleChange('breadcrumbItems', items);
                    }}
                    style={{ padding: '0.35rem 0.7rem', borderRadius: '5px', backgroundColor: 'var(--admin-brand-blue, #004593)', color: '#fff', border: 'none', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <Plus size={13} /> Add Level
                  </button>
                </div>

                {(formData.breadcrumbItems || []).length === 0 ? (
                  <div style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted, #64748b)', fontStyle: 'italic' }}>
                    No BreadcrumbList items configured for this route (recommended for root homepage `/`).
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {(formData.breadcrumbItems || []).map((bItem, bIdx) => (
                      <div key={bIdx} style={{ display: 'grid', gridTemplateColumns: '48px 1fr 1.5fr auto', gap: '0.5rem', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-muted, #64748b)', textAlign: 'center' }}>#{bIdx + 1}</span>
                        <input
                          type="text"
                          value={bItem.name}
                          placeholder="Label (e.g. Why HexaLearn)"
                          onChange={(e) => {
                            const updated = [...(formData.breadcrumbItems || [])];
                            updated[bIdx] = { ...updated[bIdx], name: e.target.value, position: bIdx + 1 };
                            handleChange('breadcrumbItems', updated);
                          }}
                          style={{ padding: '0.45rem 0.6rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }}
                        />
                        <input
                          type="text"
                          value={bItem.item}
                          placeholder="https://hexalearn.com/..."
                          onChange={(e) => {
                            const updated = [...(formData.breadcrumbItems || [])];
                            updated[bIdx] = { ...updated[bIdx], item: e.target.value, position: bIdx + 1 };
                            handleChange('breadcrumbItems', updated);
                          }}
                          style={{ padding: '0.45rem 0.6rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem', fontFamily: 'monospace' }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = (formData.breadcrumbItems || []).filter((_, i) => i !== bIdx).map((x, i) => ({ ...x, position: i + 1 }));
                            handleChange('breadcrumbItems', updated);
                          }}
                          style={{ padding: '0.4rem 0.55rem', borderRadius: '5px', border: '1px solid rgba(239,68,68,0.35)', backgroundColor: 'rgba(239,68,68,0.08)', color: '#ef4444', cursor: 'pointer', fontSize: '0.75rem' }}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    <pre style={{ margin: '0.25rem 0 0', padding: '0.65rem', borderRadius: '5px', backgroundColor: '#0f172a', color: '#e2e8f0', fontSize: '0.72rem', overflowX: 'auto', whiteSpace: 'pre-wrap', wordBreak: 'break-word', maxWidth: '100%' }}>
                      {JSON.stringify(buildBreadcrumbSchemaObj(formData.breadcrumbItems || []), null, 2)}
                    </pre>
                  </div>
                )}
              </div>

              {/* Full Live <head> JSON-LD Preview */}
              <div style={{ padding: '1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', border: '1px solid var(--admin-border, #e2e8f0)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--admin-text-primary, #1e293b)' }}>
                  Live &lt;head&gt; JSON-LD Output Preview ({formData.route})
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted, #64748b)' }}>
                  Exact structured data injected into <code>&lt;script id="page-specific-json-ld"&gt;</code> on the live page.
                </div>
                <pre style={{ margin: 0, padding: '0.75rem', borderRadius: '5px', backgroundColor: '#0f172a', color: '#e2e8f0', fontSize: '0.72rem', overflowX: 'auto', whiteSpace: 'pre-wrap', wordBreak: 'break-word', maxWidth: '100%' }}>
                  {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': formData.route === '/' ? 'WebSite' : (formData.schemaType || 'WebPage'),
                    '@id': `${prodCanonicalPreview}#${formData.route === '/' ? 'website' : 'webpage'}`,
                    url: prodCanonicalPreview,
                    name: formData.defaultTitle,
                    description: formData.defaultDescription,
                    isPartOf: { '@id': 'https://hexalearn.com/#website' },
                    about: { '@id': 'https://hexalearn.com/#organization' },
                    ...((formData.breadcrumbItems && formData.breadcrumbItems.length > 0)
                      ? { breadcrumb: buildBreadcrumbSchemaObj(formData.breadcrumbItems) }
                      : {})
                  }, null, 2)}
                </pre>
              </div>

              {/* LocalBusiness Schema Editor */}
              <div style={{ padding: '1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', border: '1px solid var(--admin-border, #e2e8f0)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--admin-text-primary, #1e293b)' }}>LocalBusiness Schema</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted, #64748b)' }}>Enable & configure LocalBusiness JSON-LD for this page</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const cur = formData.localBusiness || { ...DEFAULT_LOCAL_BUSINESS };
                      handleChange('localBusiness', { ...cur, enabled: !cur.enabled });
                    }}
                    style={{
                      padding: '0.35rem 0.85rem',
                      borderRadius: '9999px',
                      border: 'none',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      backgroundColor: formData.localBusiness?.enabled ? '#10b981' : '#64748b',
                      color: '#ffffff'
                    }}
                  >
                    {formData.localBusiness?.enabled ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>

                {formData.localBusiness?.enabled && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                      <input type="text" value={formData.localBusiness.name} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, name: e.target.value })} placeholder="Business Name (HexaLearn)" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                      <input type="text" value={formData.localBusiness.businessType} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, businessType: e.target.value })} placeholder="Schema @type (e.g. LocalBusiness)" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                      <input type="text" value={formData.localBusiness.telephone} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, telephone: e.target.value })} placeholder="Telephone (+916742596874)" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                      <input type="text" value={formData.localBusiness.priceRange} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, priceRange: e.target.value })} placeholder="Price Range (₹₹)" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                    </div>
                    <input type="text" value={formData.localBusiness.image} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, image: e.target.value })} placeholder="Logo / Image URL" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                    <input type="text" value={formData.localBusiness.streetAddress} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, streetAddress: e.target.value })} placeholder="Street Address" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 100px 70px', gap: '0.5rem' }}>
                      <input type="text" value={formData.localBusiness.addressLocality} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, addressLocality: e.target.value })} placeholder="City (Bhubaneswar)" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                      <input type="text" value={formData.localBusiness.addressRegion} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, addressRegion: e.target.value })} placeholder="State (Odisha)" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                      <input type="text" value={formData.localBusiness.postalCode} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, postalCode: e.target.value })} placeholder="PIN" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                      <input type="text" value={formData.localBusiness.addressCountry} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, addressCountry: e.target.value })} placeholder="IN" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.5fr', gap: '0.5rem' }}>
                      <input type="text" value={formData.localBusiness.latitude} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, latitude: e.target.value })} placeholder="Latitude" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                      <input type="text" value={formData.localBusiness.longitude} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, longitude: e.target.value })} placeholder="Longitude" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                      <input type="text" value={formData.localBusiness.openingHours} onChange={(e) => handleChange('localBusiness', { ...formData.localBusiness!, openingHours: e.target.value })} placeholder="Mo-Fr 10:00-19:00" style={{ padding: '0.5rem 0.65rem', borderRadius: '5px', border: '1px solid var(--admin-input-border, #cbd5e1)', backgroundColor: 'var(--admin-input-bg, #fff)', color: 'var(--admin-input-text, #0f172a)', fontSize: '0.8rem' }} />
                    </div>
                    <pre style={{ margin: '0.25rem 0 0', padding: '0.65rem', borderRadius: '5px', backgroundColor: '#0f172a', color: '#e2e8f0', fontSize: '0.72rem', overflowX: 'auto', whiteSpace: 'pre-wrap', wordBreak: 'break-word', maxWidth: '100%' }}>
                      {JSON.stringify(buildLocalBusinessSchemaObj(formData.localBusiness), null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: VERSION HISTORY & RESTORE */}
          {activeTab === 'history' && (
            <div style={{
              backgroundColor: 'var(--admin-surface, #ffffff)',
              padding: '1.5rem',
              borderRadius: '8px',
              border: '1px solid var(--admin-border, #e2e8f0)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800, color: 'var(--admin-text-primary, #1e293b)' }}>SEO Configuration Version History</h3>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--admin-text-muted, #64748b)' }}>
                    Every edit is automatically recorded. View old vs new changes and revert to a previous version if needed.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => loadVersionHistory(formData.route)}
                  style={{ padding: '0.4rem 0.75rem', borderRadius: '5px', border: '1px solid var(--admin-border, #cbd5e1)', backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', color: 'var(--admin-text-primary, #1e293b)', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  Refresh
                </button>
              </div>

              {loadingVersions ? (
                <div style={{ fontSize: '0.82rem', color: 'var(--admin-text-muted, #64748b)' }}>Loading version history...</div>
              ) : versions.length === 0 ? (
                <div style={{ fontSize: '0.82rem', color: 'var(--admin-text-muted, #64748b)' }}>No historical snapshots recorded for this route yet.</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxHeight: '560px', overflowY: 'auto' }}>
                  {versions.map((ver, vIdx) => {
                    let snap: Record<string, any> = {};
                    let prevSnap: Record<string, any> | null = null;
                    try {
                      snap = JSON.parse(ver.snapshot_json) || {};
                    } catch { }
                    if (vIdx + 1 < versions.length) {
                      try {
                        prevSnap = JSON.parse(versions[vIdx + 1].snapshot_json) || null;
                      } catch { }
                    }

                    const diffFields: { label: string; from: string; to: string }[] = [];
                    if (prevSnap) {
                      const checks: [string, string][] = [
                        ['meta_title', 'Meta Title'],
                        ['meta_description', 'Meta Description'],
                        ['prod_canonical_url', 'Prod Canonical'],
                        ['dev_canonical_url', 'Dev Canonical'],
                        ['logical_canonical_route', 'Logical Route'],
                        ['robots_directive', 'Robots'],
                        ['status', 'Status'],
                        ['breadcrumb_json', 'BreadcrumbList'],
                        ['local_business_json', 'LocalBusiness'],
                        ['schema_json', 'Bot Directives']
                      ];
                      for (const [key, label] of checks) {
                        const oldVal = String(prevSnap[key] ?? '');
                        const newVal = String(snap[key] ?? '');
                        if (oldVal !== newVal) {
                          let isEquivalentJson = false;
                          if (key === 'local_business_json' || key === 'breadcrumb_json' || key === 'schema_json') {
                            try {
                              if (oldVal && newVal) {
                                isEquivalentJson = JSON.stringify(JSON.parse(oldVal)) === JSON.stringify(JSON.parse(newVal));
                              }
                            } catch { }
                          }
                          if (isEquivalentJson) continue;

                          const formatVal = (val: string) => {
                            if (!val) return '(empty)';
                            if (key === 'breadcrumb_json') {
                              try {
                                const parsed = JSON.parse(val);
                                if (Array.isArray(parsed?.itemListElement)) {
                                  return parsed.itemListElement.map((x: any) => `${x.position}. ${x.name} (${x.item})`).join(' › ');
                                }
                              } catch { }
                            }
                            return val;
                          };
                          diffFields.push({ label, from: formatVal(oldVal), to: formatVal(newVal) });
                        }
                      }
                    }

                    const isExpanded = expandedVersionId === ver.id;

                    return (
                      <div key={ver.id} style={{ padding: '0.85rem 1rem', borderRadius: '6px', border: '1px solid var(--admin-border, #e2e8f0)', backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                              <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: '4px', backgroundColor: 'var(--admin-brand-blue, #004593)', color: '#fff' }}>v{ver.version}</span>
                              <span style={{ fontSize: '0.72rem', fontWeight: 800, color: ver.action_type === 'SOFT_DELETE' ? '#ef4444' : ver.action_type === 'RESTORE' ? '#10b981' : '#3b82f6' }}>{ver.action_type}</span>
                              <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted, #64748b)' }}>{ver.changed_at} · by <strong>{ver.changed_by}</strong></span>
                            </div>
                            {snap.meta_title && (
                              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--admin-text-primary, #1e293b)', marginTop: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {snap.meta_title}
                              </div>
                            )}
                            {ver.change_note && (
                              <div style={{ fontSize: '0.74rem', color: 'var(--admin-text-muted, #64748b)', marginTop: '0.15rem' }}>{ver.change_note}</div>
                            )}
                            {diffFields.length > 0 && (
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.45rem' }}>
                                {diffFields.map((d, dIdx) => (
                                  <span
                                    key={dIdx}
                                    title={`${d.label}: ${d.from} → ${d.to}`}
                                    style={{ fontSize: '0.7rem', fontWeight: 700, padding: '0.15rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(59, 130, 246, 0.12)', color: '#60a5fa', border: '1px solid rgba(59, 130, 246, 0.25)' }}
                                  >
                                    Changed: {d.label}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          <div style={{ display: 'flex', gap: '0.45rem', flexShrink: 0, alignItems: 'center' }}>
                            {vIdx === 0 && (
                              <span style={{ padding: '0.35rem 0.65rem', borderRadius: '5px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10b981', fontSize: '0.72rem', fontWeight: 800 }}>
                                Current
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => setExpandedVersionId(isExpanded ? null : ver.id)}
                              style={{ padding: '0.45rem 0.75rem', borderRadius: '5px', border: '1px solid var(--admin-border, #cbd5e1)', backgroundColor: 'var(--admin-surface, #ffffff)', color: 'var(--admin-text-primary, #1e293b)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                            >
                              <Eye size={13} /> {isExpanded ? 'Hide' : 'View'}
                            </button>
                          </div>
                        </div>

                        {isExpanded && (
                          <div style={{ padding: '0.75rem', borderRadius: '5px', backgroundColor: 'var(--admin-surface, #ffffff)', border: '1px solid var(--admin-border, #cbd5e1)', fontSize: '0.76rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            {diffFields.length > 0 && (
                              <div style={{ marginBottom: '0.35rem', paddingBottom: '0.45rem', borderBottom: '1px dashed var(--admin-border, #cbd5e1)' }}>
                                <div style={{ fontWeight: 800, color: 'var(--admin-text-primary, #1e293b)', marginBottom: '0.35rem' }}>Comparison (Old vs New):</div>
                                {diffFields.map((d, dIdx) => (
                                  <div key={dIdx} style={{ fontSize: '0.73rem', color: 'var(--admin-text-muted, #64748b)', marginBottom: '0.35rem', padding: '0.35rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', wordBreak: 'break-word' }}>
                                    <div style={{ fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', marginBottom: '0.15rem' }}>{d.label}</div>
                                    <div><span style={{ fontWeight: 700, color: '#ef4444' }}>Old:</span> {d.from}</div>
                                    <div><span style={{ fontWeight: 700, color: '#10b981' }}>New:</span> {d.to}</div>
                                  </div>
                                ))}
                              </div>
                            )}
                            <div><strong>Meta Title:</strong> {snap.meta_title || '—'}</div>
                            <div><strong>Meta Description:</strong> {snap.meta_description || '—'}</div>
                            <div><strong>Canonical:</strong> {snap.prod_canonical_url || snap.canonical_url || '—'}</div>
                            <div><strong>Robots:</strong> {snap.robots_directive || '—'} | <strong>Status:</strong> {snap.status || '—'}</div>
                            <div><strong>BreadcrumbList:</strong> {snap.breadcrumb_json ? 'Configured' : 'None'} | <strong>LocalBusiness:</strong> {snap.local_business_json ? 'Enabled' : 'Disabled'}</div>
                            {vIdx > 0 && (
                              <div style={{ marginTop: '0.4rem', paddingTop: '0.5rem', borderTop: '1px solid var(--admin-border, #e2e8f0)', display: 'flex', justifyContent: 'flex-end' }}>
                                <button
                                  type="button"
                                  disabled={isSaving}
                                  onClick={() => {
                                    if (window.confirm(`Restore ${formData.route} to v${ver.version} ("${snap.meta_title || ''}")?`)) {
                                      handleRestoreVersion(ver.id, ver.version);
                                    }
                                  }}
                                  style={{ padding: '0.4rem 0.85rem', borderRadius: '5px', border: 'none', backgroundColor: '#10b981', color: '#fff', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                                >
                                  <RotateCcw size={13} /> Restore this version (v{ver.version})
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* COLUMN 3: LIVE PREVIEW & SEO HEALTH METRICS */}
        {/* ========================================================================= */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', minWidth: 0 }}>

          {/* 1. Google SERP Simulator Card */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            padding: '1.25rem',
            border: '1px solid var(--admin-border, #e2e8f0)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.75rem' }}>
              <Globe2 size={15} color="#5f6368" />
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#5f6368', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Google search appearance</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#202124', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <span style={{ fontWeight: 600 }}>HexaLearn</span>
                <span style={{ color: '#5f6368' }}>› {formData.canonicalPath.replace(/^\//, '')}</span>
              </div>
              <div style={{ fontSize: '1.15rem', color: '#1a0dab', fontWeight: 600, lineHeight: 1.3 }}>
                {formData.defaultTitle || 'Untitled Page'}
              </div>
              <div style={{ fontSize: '0.825rem', color: '#4d5156', lineHeight: 1.45, marginTop: '0.25rem' }}>
                {formData.defaultDescription || 'No description configured yet.'}
              </div>
            </div>
          </div>

          {/* 2. Social Card Preview */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            padding: '1rem',
            border: '1px solid var(--admin-border, #e2e8f0)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
          }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Social share card (Opengraph)</div>
            <div style={{
              borderRadius: '6px',
              overflow: 'hidden',
              border: '1px solid #e2e8f0',
              backgroundColor: '#f8fafc'
            }}>
              <div style={{
                height: '110px',
                backgroundImage: `url(${formData.ogImage || 'https://hexalearn.com/live/hexalearn_solutions.png'})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }} />
              <div style={{ padding: '0.75rem' }}>
                <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>hexalearn.com</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {formData.ogTitle || formData.defaultTitle}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.2rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {formData.ogDescription || formData.defaultDescription}
                </div>
              </div>
            </div>
          </div>

          {/* 3. SEO Health Checklist Panel */}
          <div style={{
            backgroundColor: 'var(--admin-surface, #ffffff)',
            padding: '1.25rem',
            borderRadius: '8px',
            border: '1px solid var(--admin-border, #e2e8f0)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <ShieldCheck size={16} color="var(--admin-brand-blue, #004593)" />
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--admin-text-primary, #1e293b)' }}>SEO health score</span>
              </div>
              <span style={{
                fontSize: '0.85rem',
                fontWeight: 800,
                color: healthPercent >= 80 ? '#10b981' : healthPercent >= 50 ? '#f59e0b' : '#ef4444'
              }}>
                {healthPercent}%
              </span>
            </div>

            {/* Health Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {healthChecks.map((chk, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem' }}>
                  {chk.passed ? (
                    <CheckCircle2 size={14} color="#10b981" />
                  ) : chk.warn ? (
                    <AlertTriangle size={14} color="#f59e0b" />
                  ) : (
                    <div style={{ width: '14px', height: '14px', borderRadius: '50%', border: '1px solid #cbd5e1' }} />
                  )}
                  <span style={{ color: chk.passed ? 'var(--admin-text-primary, #1e293b)' : 'var(--admin-text-muted, #64748b)' }}>
                    {chk.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
