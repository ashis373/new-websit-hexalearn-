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
  Radio
} from 'lucide-react';
import { CANONICAL_SEO_REGISTRY, CanonicalSEORecord, getRouteSEOFallback } from '../../../data/seoRegistry';
import { SEO_SITE_CONFIG, resolveCanonicalUrl } from '../../../services/seo';

interface SeoManagementViewProps {
  onSaveSEO?: (updatedRecord: CanonicalSEORecord) => void;
}

export const SeoManagementView: React.FC<SeoManagementViewProps> = ({ onSaveSEO }) => {
  // Collect all known route keys
  const routeKeys = Object.keys(CANONICAL_SEO_REGISTRY);
  const [selectedRoute, setSelectedRoute] = useState<string>('/about-hexalearn');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'search' | 'social' | 'schema'>('search');
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [isApiConnected, setIsApiConnected] = useState<boolean>(true);

  // Active working record in editor
  const [formData, setFormData] = useState<CanonicalSEORecord>(() => {
    // Check if there is an admin override in localStorage first
    try {
      const raw = localStorage.getItem('hexalearn_admin_seo_store');
      if (raw) {
        const store = JSON.parse(raw);
        if (store['/about-hexalearn']) {
          return store['/about-hexalearn'];
        }
      }
    } catch (e) {}
    return CANONICAL_SEO_REGISTRY['/about-hexalearn'] || getRouteSEOFallback('/about-hexalearn');
  });

  // Load existing override when selecting route
  const handleSelectRoute = (route: string) => {
    setSelectedRoute(route);
    let record: CanonicalSEORecord = CANONICAL_SEO_REGISTRY[route] || getRouteSEOFallback(route);
    try {
      const raw = localStorage.getItem('hexalearn_admin_seo_store');
      if (raw) {
        const store = JSON.parse(raw);
        if (store[route]) {
          record = { ...record, ...store[route] };
        }
      }
    } catch (e) {}
    setFormData(record);
    setSaveSuccess(null);
  };

  const handleChange = (field: keyof CanonicalSEORecord, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSaveSuccess(null);
  };

  const handleSaveAndPublish = async (action: 'DRAFT' | 'PUBLISHED') => {
    setIsSaving(true);
    const nowIso = new Date().toISOString().replace('T', ' ').slice(0, 19);

    // 1. Persist to LocalStorage (Immediate client-side fast path)
    try {
      const raw = localStorage.getItem('hexalearn_admin_seo_store');
      const store = raw ? JSON.parse(raw) : {};
      store[formData.route] = {
        ...formData,
        status: action,
        last_modified: nowIso,
        modified_by: 'Admin Lead'
      };
      localStorage.setItem('hexalearn_admin_seo_store', JSON.stringify(store));
    } catch (e) {
      console.error('LocalStorage write error', e);
    }

    // 2. Transmit to PHP backend API (MySQL Database truth)
    try {
      const resp = await fetch('/backend/api/seo.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page_route: formData.route,
          page_name: formData.pageName,
          category: formData.category,
          meta_title: formData.defaultTitle,
          meta_description: formData.defaultDescription,
          canonical_url: resolveCanonicalUrl(formData.canonicalPath, SEO_SITE_CONFIG),
          robots_directive: formData.robotsDirective,
          googlebot_directive: formData.googlebotDirective,
          og_title: formData.ogTitle || formData.defaultTitle,
          og_description: formData.ogDescription || formData.defaultDescription,
          og_url: resolveCanonicalUrl(formData.canonicalPath, SEO_SITE_CONFIG),
          og_image_url: formData.ogImage,
          twitter_card: formData.twitterCard || 'summary_large_image',
          twitter_title: formData.twitterTitle || formData.defaultTitle,
          twitter_description: formData.twitterDescription || formData.defaultDescription,
          twitter_image_url: formData.twitterImage || formData.ogImage,
          schema_type: formData.schemaType || 'WebPage',
          is_indexable: formData.isIndexable ? 1 : 0,
          status: action,
          modified_by: 'Admin Lead'
        })
      });
      if (resp.ok) {
        setIsApiConnected(true);
      }
    } catch (e) {
      // Standalone development fallback
      setIsApiConnected(false);
    }

    if (onSaveSEO) {
      onSaveSEO(formData);
    }

    setIsSaving(false);
    setSaveSuccess(action === 'PUBLISHED' ? 'Published successfully! Active public site and head tags now use this updated SEO metadata.' : 'Draft saved successfully.');
    setTimeout(() => setSaveSuccess(null), 5000);
  };

  // Character counts & health checks
  const titleLength = (formData.defaultTitle || '').length;
  const descLength = (formData.defaultDescription || '').length;
  const isTitleOptimal = titleLength >= 30 && titleLength <= 60;
  const isDescOptimal = descLength >= 120 && descLength <= 160;

  // Environment-aware Canonical Previews
  const devCanonicalPreview = resolveCanonicalUrl(formData.canonicalPath, {
    siteOrigin: 'https://hexalearn.com',
    basePath: '/dev/website-transformation',
    environment: 'development'
  });

  const prodCanonicalPreview = resolveCanonicalUrl(formData.canonicalPath, {
    siteOrigin: 'https://hexalearn.com',
    basePath: '',
    environment: 'production'
  });

  // SEO Health Checks (Considers development indexing protection as intentional)
  const healthChecks = [
    { label: 'Meta Title Configured (30-60 chars)', passed: isTitleOptimal, warn: titleLength > 0 && !isTitleOptimal },
    { label: 'Meta Description Configured (120-160 chars)', passed: isDescOptimal, warn: descLength > 0 && !isDescOptimal },
    { label: 'Route-Specific Canonical Identity', passed: !!formData.canonicalPath, warn: false },
    { label: 'OpenGraph Share Card Configured', passed: !!(formData.ogTitle || formData.defaultTitle), warn: false },
    { label: 'Structured JSON-LD Schema Defined', passed: !!formData.schemaType, warn: false },
    { label: 'Page-Level Indexability Enabled', passed: formData.isIndexable && formData.robotsDirective.includes('index'), warn: false }
  ];
  const passedCount = healthChecks.filter(c => c.passed).length;
  const healthPercent = Math.round((passedCount / healthChecks.length) * 100);

  const categories = ['ALL', 'CORE', 'COMPANY', 'SERVICE', 'INDUSTRY', 'CASE_STUDY', 'CAREER'];

  const filteredRoutes = routeKeys.filter(r => {
    const item = CANONICAL_SEO_REGISTRY[r];
    const matchesSearch = r.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.pageName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategoryFilter === 'ALL' || item.category === activeCategoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="admin-seo-studio" style={{ color: 'var(--admin-text-primary, #1e293b)' }}>
      
      {/* GLOBAL DEVELOPMENT ENVIRONMENT POLICY BANNER */}
      {SEO_SITE_CONFIG.environment === 'development' && (
        <div style={{
          backgroundColor: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: '8px',
          padding: '0.85rem 1.25rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ padding: '0.35rem', borderRadius: '6px', backgroundColor: '#fef3c7', color: '#b45309', display: 'flex' }}>
              <Lock size={18} />
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#92400e' }}>
                Development Environment Indexing Protection: ACTIVE
              </div>
              <div style={{ fontSize: '0.775rem', color: '#b45309' }}>
                Search engines are globally blocked via <code>&lt;meta name="robots" content="noindex, nofollow, noarchive"&gt;</code> and <code>Disallow: /</code>. Page-level indexability settings below will automatically take effect when switched to production.
              </div>
            </div>
          </div>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.55rem', borderRadius: '4px', backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fcd34d' }}>
            ENV: DEVELOPMENT SUBDIRECTORY (/dev/website-transformation/)
          </span>
        </div>
      )}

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
            <h1 style={{ fontSize: '1.65rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
              SEO Management Studio
            </h1>
            <span style={{ 
              fontSize: '0.7rem', 
              fontWeight: 800, 
              padding: '0.2rem 0.6rem', 
              borderRadius: '12px', 
              backgroundColor: isApiConnected ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)', 
              color: isApiConnected ? '#10b981' : '#f59e0b',
              border: `1px solid ${isApiConnected ? '#10b981' : '#f59e0b'}`
            }}>
              {isApiConnected ? '● MySQL Connected' : '○ Standalone / Local Cache'}
            </span>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--admin-text-muted, #64748b)', margin: 0 }}>
            Govern and publish search engine metadata, canonical identities, OpenGraph cards, and schema across all {routeKeys.length} canonical routes.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button
            onClick={() => handleSaveAndPublish('DRAFT')}
            disabled={isSaving}
            style={{
              padding: '0.55rem 1.15rem',
              borderRadius: '6px',
              backgroundColor: 'var(--admin-surface, #ffffff)',
              color: 'var(--admin-text-primary, #1e293b)',
              border: '1px solid var(--admin-border, #cbd5e1)',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <Save size={15} />
            <span>Save Draft</span>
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

      {/* Main Studio Layout: 3 Column Structure (Route Selector | Form Editor | Live Simulation & Health) */}
      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
        
        {/* ========================================================================= */}
        {/* COLUMN 1: ROUTE INVENTORY SELECTOR */}
        {/* ========================================================================= */}
        <div style={{ 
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
              const item = CANONICAL_SEO_REGISTRY[route];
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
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
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-text-muted, #64748b)', textTransform: 'uppercase' }}>
                Active Route Identity
              </div>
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
                backgroundColor: 'rgba(16, 185, 129, 0.15)', 
                color: '#10b981' 
              }}>
                Status: Published
              </span>
              <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-muted, #64748b)', marginTop: '0.35rem' }}>
                Governed by Central Engine
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--admin-border, #e2e8f0)', paddingBottom: '0.5rem' }}>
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
              <span>Search Engine (SERP)</span>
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
              <span>Social & OpenGraph</span>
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
              <span>Structured Data (JSON-LD)</span>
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
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)' }}>
                    SEO Meta Title
                  </label>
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
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)' }}>
                    Meta Description
                  </label>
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

              {/* Logical Canonical Route & Environment Resolved Previews */}
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>
                  Logical Canonical Route (Managed by Admin)
                </label>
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
                    marginBottom: '0.5rem'
                  }}
                />

                {/* Resolved Previews for Both Environments */}
                <div style={{ backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--admin-border, #e2e8f0)', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--admin-text-muted, #64748b)', fontWeight: 700 }}>Dev Canonical (Active):</span>
                    <span style={{ fontFamily: 'monospace', color: 'var(--admin-brand-blue, #004593)', fontWeight: 600 }}>{devCanonicalPreview}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--admin-text-muted, #64748b)', fontWeight: 700 }}>Future Production:</span>
                    <span style={{ fontFamily: 'monospace', color: '#10b981', fontWeight: 600 }}>{prodCanonicalPreview}</span>
                  </div>
                </div>
              </div>

              {/* Robots & Indexability Directives */}
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>
                  Page-Level Indexability Directive
                </label>
                <select
                  value={formData.robotsDirective || 'index, follow'}
                  onChange={(e) => {
                    const val = e.target.value;
                    handleChange('robotsDirective', val);
                    handleChange('isIndexable', val.includes('index'));
                  }}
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
                  <option value="index, follow">Index, Follow (Standard Production Setting)</option>
                  <option value="noindex, follow">Noindex, Follow</option>
                  <option value="noindex, nofollow">Noindex, Nofollow (Hidden / Unlisted)</option>
                </select>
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
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>
                  OpenGraph (OG) Title
                </label>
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
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>
                  OpenGraph (OG) Description
                </label>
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
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>
                  Social Share Image URL (1200x630)
                </label>
                <input
                  type="text"
                  value={formData.ogImage || 'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg'}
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
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>
                    Twitter Card Type
                  </label>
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
                    <option value="summary">summary (Compact Square Thumbnail)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>
                    Twitter Handle
                  </label>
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
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--admin-text-primary, #1e293b)', display: 'block', marginBottom: '0.35rem' }}>
                  Primary Schema Type
                </label>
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
                  <option value="WebPage">WebPage (General Enterprise Page)</option>
                  <option value="WebSite">WebSite (Homepage only)</option>
                  <option value="AboutPage">AboutPage (Institutional Profile)</option>
                  <option value="Service">Service (Enterprise Capability)</option>
                  <option value="ItemPage">ItemPage (Case Study Portfolio)</option>
                  <option value="ContactPage">ContactPage (Consultation Hub)</option>
                </select>
              </div>

              <div style={{ 
                padding: '1rem', 
                backgroundColor: 'var(--admin-surface-subtle, #f8fafc)', 
                borderRadius: '6px', 
                border: '1px solid var(--admin-border, #e2e8f0)',
                fontSize: '0.8rem',
                color: 'var(--admin-text-muted, #64748b)',
                lineHeight: 1.5
              }}>
                <strong>Automated Graph Binding:</strong> Structured JSON-LD schemas generated by the central React SEO engine automatically attach to HexaLearn’s root Organization entity (<code>https://hexalearn.com/#organization</code>) and inject a valid 2-level <code>BreadcrumbList</code> hierarchy.
              </div>
            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* COLUMN 3: LIVE PREVIEW & SEO HEALTH METRICS */}
        {/* ========================================================================= */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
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
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#5f6368', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Google Search Appearance
              </span>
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
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Social Share Card (OpenGraph)
            </div>
            <div style={{ 
              borderRadius: '6px', 
              overflow: 'hidden', 
              border: '1px solid #e2e8f0', 
              backgroundColor: '#f8fafc' 
            }}>
              <div style={{ 
                height: '110px', 
                backgroundImage: `url(${formData.ogImage || 'https://hexalearn.com/wp-content/uploads/2022/05/socia_poster.jpg'})`,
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
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--admin-text-primary, #1e293b)' }}>
                  SEO Health Score
                </span>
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
