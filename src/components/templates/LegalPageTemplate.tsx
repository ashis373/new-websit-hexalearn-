import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  Scale, 
  HelpCircle, 
  Compass, 
  ChevronRight, 
  ArrowRight, 
  Mail, 
  Phone, 
  Building2, 
  CheckCircle2, 
  ShieldCheck,
  FileText,
  Check,
  Layers,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Code2,
  Palette,
  TrendingUp
} from 'lucide-react';
import { 
  NAV_SERVICES_ARCHITECTURE, 
  NAV_INDUSTRIES_ARCHITECTURE, 
  NAV_COMPANY_ARCHITECTURE, 
  NAV_CORE_ARCHITECTURE 
} from '../../data/navigation';
import { 
  PRIVACY_POLICY_DATA, 
  TERMS_OF_SERVICE_DATA, 
  DISCLAIMER_DATA, 
  LegalDocumentData 
} from '../../data/legalContent';
import { getAppUrl } from '../../services/urlHelper';

export type LegalDocType = 'privacy-policy' | 'terms' | 'disclaimer' | 'sitemap';

interface LegalPageTemplateProps {
  type: LegalDocType;
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (topic?: string) => void;
}

export const LegalPageTemplate: React.FC<LegalPageTemplateProps> = ({
  type,
  onNavigate,
  onOpenConsultation
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [readProgress, setReadProgress] = useState<number>(0);
  const [completedSectionIds, setCompletedSectionIds] = useState<Set<string>>(new Set());
  const [isMobileTocOpen, setIsMobileTocOpen] = useState<boolean>(false);

  const getDocData = (): {
    data: LegalDocumentData | null;
    icon: React.ElementType;
    accentColor: string;
    badge: string;
    title: string;
    summary: string;
    lastUpdated: string;
    effectiveDate: string;
  } => {
    switch (type) {
      case 'privacy-policy':
        return {
          data: PRIVACY_POLICY_DATA,
          icon: Lock,
          accentColor: 'var(--brand-accent-vibrant, #67C84A)',
          badge: PRIVACY_POLICY_DATA.eyebrow,
          title: PRIVACY_POLICY_DATA.title,
          summary: PRIVACY_POLICY_DATA.summary,
          lastUpdated: PRIVACY_POLICY_DATA.lastUpdated,
          effectiveDate: PRIVACY_POLICY_DATA.effectiveDate
        };
      case 'terms':
        return {
          data: TERMS_OF_SERVICE_DATA,
          icon: Scale,
          accentColor: 'var(--brand-cyan-300, #00d2d4)',
          badge: TERMS_OF_SERVICE_DATA.eyebrow,
          title: TERMS_OF_SERVICE_DATA.title,
          summary: TERMS_OF_SERVICE_DATA.summary,
          lastUpdated: TERMS_OF_SERVICE_DATA.lastUpdated,
          effectiveDate: TERMS_OF_SERVICE_DATA.effectiveDate
        };
      case 'disclaimer':
        return {
          data: DISCLAIMER_DATA,
          icon: HelpCircle,
          accentColor: 'var(--brand-accent-vibrant, #67C84A)',
          badge: DISCLAIMER_DATA.eyebrow,
          title: DISCLAIMER_DATA.title,
          summary: DISCLAIMER_DATA.summary,
          lastUpdated: DISCLAIMER_DATA.lastUpdated,
          effectiveDate: DISCLAIMER_DATA.effectiveDate
        };
      case 'sitemap':
      default:
        return {
          data: null,
          icon: Compass,
          accentColor: 'var(--brand-accent-vibrant, #67C84A)',
          badge: 'INFORMATION ARCHITECTURE & DIRECTORY',
          title: 'Enterprise Sitemap & Directory',
          summary: 'A structured index of all HexaLearn digital learning practices, custom software engineering capabilities, industry solutions, and company resources.',
          lastUpdated: 'November 2026',
          effectiveDate: 'Active'
        };
    }
  };

  const doc = getDocData();
  const IconComponent = doc.icon;

  useEffect(() => {
    window.scrollTo(0, 0);
    setReadProgress(0);
    setCompletedSectionIds(new Set());
    if (doc.data && doc.data.sections.length > 0) {
      setActiveSectionId(doc.data.sections[0].id);
    }
  }, [type]);

  // ScrollSpy & Progress Tracker
  useEffect(() => {
    if (!doc.data || doc.data.sections.length === 0) return;

    const sections = doc.data.sections;

    const handleScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;

      const progress = documentHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollY / documentHeight) * 100))) : 0;
      setReadProgress(progress);

      const completed = new Set<string>();
      let currentActiveId = sections[0].id;
      const offsetMargin = 160;

      sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const topFromViewport = rect.top;
          const bottomFromViewport = rect.bottom;

          if (topFromViewport <= offsetMargin) {
            currentActiveId = sec.id;
          }

          if (bottomFromViewport < offsetMargin || progress === 100) {
            completed.add(sec.id);
          }
        }
      });

      setActiveSectionId(currentActiveId);
      setCompletedSectionIds(completed);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [doc.data]);

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    setIsMobileTocOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 145;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const totalSections = doc.data?.sections.length || 0;
  const completedCount = completedSectionIds.size;
  const currentActiveIdx = doc.data?.sections.findIndex(s => s.id === activeSectionId) ?? -1;
  const displayCurrentNumber = currentActiveIdx >= 0 ? currentActiveIdx + 1 : 1;

  // Interactive demo portals for sitemap with topic-specific icons
  const demoPortals = [
    { name: 'eLearning Demo Library (30+ Demos)', slug: '/elearning/demos', accent: 'var(--brand-primary, #49A429)', icon: GraduationCap },
    { name: 'Software Engineering Demos', slug: '/software/demos', accent: 'var(--brand-blue-600, #004593)', icon: Code2 },
    { name: 'Multimedia & Creative Demos', slug: '/multimedia/demos', accent: '#00d2d4', icon: Palette },
    { name: 'Digital Growth Playbook Demos', slug: '/digital-marketing/demos', accent: 'var(--brand-accent, #49A429)', icon: TrendingUp },
    { name: 'QA & Test Engineering Demos', slug: '/qa/demos', accent: '#10b981', icon: ShieldCheck }
  ];

  return (
    <div className="legal-page-root" style={{ backgroundColor: '#ffffff', minHeight: '80vh', color: 'var(--brand-navy-950, #000c22)' }}>
      {/* ========================================================================= */}
      {/* 01. HERO/DOCUMENT HEADER (DARK NAVY #070b14 WITH ACCENT BADGE)          */}
      {/* ========================================================================= */}
      <header
        style={{
          backgroundColor: '#070b14',
          color: '#ffffff',
          paddingTop: 'calc(118px + clamp(1rem, 2vw, 1.75rem))',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle geometric mesh grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            opacity: 0.8,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Breadcrumb Hierarchy */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.45rem',
              fontSize: '0.80rem',
              color: 'rgba(255, 255, 255, 0.7)'
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/');
              }}
              style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none', transition: 'color 0.15s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--brand-accent-vibrant, #67C84A)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)')}
            >
              Home
            </a>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: 'rgba(255, 255, 255, 0.7)' }}>Legal &amp; governance</span>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: doc.accentColor, fontWeight: 700 }}>{doc.title}</span>
          </nav>

          {/* Eyebrow Pill */}
          <div
            className="badge-pill dark"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full, 9999px)',
              backgroundColor: 'rgba(0, 210, 212, 0.12)',
              border: '1px solid rgba(0, 210, 212, 0.35)',
              fontSize: '0.80rem',
              fontWeight: 800,
              color: doc.accentColor,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '1.25rem'
            }}
          >
            <IconComponent size={14} color={doc.accentColor} />
            <span>{doc.badge}</span>
          </div>

          {/* Hero H1 Headline (Strict 42.4px Desktop Standard) */}
          <h1
            style={{
              fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
              color: '#ffffff',
              fontWeight: 800,
              margin: '0 0 1rem 0',
              lineHeight: 1.18,
              letterSpacing: '-0.035em'
            }}
          >
            {doc.title}
          </h1>

          {/* Hero Description (Strict 19.2px Desktop Standard, Max-Width 65ch) */}
          <p
            style={{
              fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
              color: 'var(--text-inverse-muted, #94a3b8)',
              maxWidth: '65ch',
              lineHeight: 1.65,
              margin: '0 0 1.5rem 0'
            }}
          >
            {doc.summary}
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.75rem',
              fontSize: '0.82rem',
              color: 'rgba(255, 255, 255, 0.72)',
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              paddingTop: '1rem'
            }}
          >
            <div>Effective date: <strong style={{ color: '#ffffff' }}>{doc.effectiveDate}</strong></div>
            <div>Last updated: <strong style={{ color: '#ffffff' }}>{doc.lastUpdated}</strong></div>
            <div>
              Corporate entity: <strong style={{ color: '#ffffff' }}>HexaLearn Solutions Private Limited</strong>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 02. MAIN BODY CONTENT (DOCUMENT & SITEMAP VIEWS)                          */}
      {/* ========================================================================= */}
      <main style={{ padding: 'clamp(3.5rem, 5.5vw, 5rem) 0', backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          {type === 'sitemap' ? (
            /* ========================================================================= */
            /* COMPLETE ENTERPRISE SITEMAP VIEW                                          */
            /* ========================================================================= */
            <div className="legal-sitemap-grid">
              {/* Pillar 1: Core Navigation Pages */}
              <div
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  padding: '2rem',
                  borderRadius: '16px',
                  border: '1.5px solid var(--border-light, #e2e8f0)'
                }}
              >
                <h2
                  style={{
                    fontSize: '1.18rem',
                    fontWeight: 800,
                    marginBottom: '1.25rem',
                    color: 'var(--brand-navy-950, #000c22)',
                    borderBottom: '2px solid var(--brand-accent, #49A429)',
                    paddingBottom: '0.5rem'
                  }}
                >
                  Core pages
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {NAV_CORE_ARCHITECTURE.map((item) => (
                    <li key={item.slug}>
                      <a
                        href={getAppUrl(item.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigate) {
                            onNavigate(item.slug);
                          } else {
                            window.location.href = getAppUrl(item.slug);
                          }
                        }}
                        style={{
                          color: 'var(--brand-blue-600, #004593)',
                          fontWeight: 600,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.92rem'
                        }}
                      >
                        <ChevronRight size={13} color="var(--brand-accent, #49A429)" />
                        <span>{item.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pillar 2: 5 Specialist Practices & Disciplines with ALL Capability Pages */}
              <div
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  padding: '2rem',
                  borderRadius: '16px',
                  border: '1.5px solid var(--border-light, #e2e8f0)'
                }}
              >
                <h2
                  style={{
                    fontSize: '1.18rem',
                    fontWeight: 800,
                    marginBottom: '1.25rem',
                    color: 'var(--brand-navy-950, #000c22)',
                    borderBottom: '2px solid var(--brand-blue-600, #004593)',
                    paddingBottom: '0.5rem'
                  }}
                >
                  Services &amp; capabilities
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {NAV_SERVICES_ARCHITECTURE.map((srv) => (
                    <div key={srv.id} style={{ borderBottom: '1px solid var(--border-light, #e2e8f0)', paddingBottom: '0.85rem' }}>
                      <a
                        href={getAppUrl(srv.viewAllLink)}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigate) {
                            onNavigate(srv.viewAllLink);
                          } else {
                            window.location.href = getAppUrl(srv.viewAllLink);
                          }
                        }}
                        style={{
                          color: 'var(--brand-navy-950, #000c22)',
                          fontWeight: 800,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.94rem',
                          marginBottom: '0.45rem'
                        }}
                      >
                        <ChevronRight size={13} color="var(--brand-blue-600, #004593)" />
                        <span>{srv.name}</span>
                      </a>

                      <ul style={{ listStyle: 'none', paddingLeft: '1.2rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        {srv.groups.flatMap((g) => g.items).map((item) => (
                          <li key={item.id}>
                            <a
                              href={getAppUrl(item.slug)}
                              onClick={(e) => {
                                e.preventDefault();
                                if (onNavigate) {
                                  onNavigate(item.slug);
                                } else {
                                  window.location.href = getAppUrl(item.slug);
                                }
                              }}
                              style={{
                                color: 'var(--text-secondary, #334155)',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                                fontSize: '0.84rem',
                                lineHeight: 1.35,
                                transition: 'color 0.2s ease'
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600, #004593)'}
                              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary, #334155)'}
                            >
                              <span style={{ color: '#94a3b8', fontSize: '0.65rem' }}>•</span>
                              <span>{item.name}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Sub-Section: Interactive Demo Portals with Topic-Based Icons */}
                <h3
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 800,
                    marginTop: '1.5rem',
                    marginBottom: '0.75rem',
                    color: 'var(--brand-navy-950, #000c22)',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-light, #e2e8f0)'
                  }}
                >
                  Interactive demo showcases
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {demoPortals.map((demo) => {
                    const DemoIcon = demo.icon;
                    return (
                      <li key={demo.slug}>
                        <a
                          href={getAppUrl(demo.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            if (onNavigate) {
                              onNavigate(demo.slug);
                            } else {
                              window.location.href = getAppUrl(demo.slug);
                            }
                          }}
                          style={{
                            color: 'var(--brand-navy-950, #000c22)',
                            fontWeight: 600,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            fontSize: '0.85rem',
                            transition: 'color 0.2s ease'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.color = demo.accent}
                          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--brand-navy-950, #000c22)'}
                        >
                          <DemoIcon size={14} color={demo.accent} style={{ flexShrink: 0 }} />
                          <span>{demo.name}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Pillar 3: Industry Sectors */}
              <div
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  padding: '2rem',
                  borderRadius: '16px',
                  border: '1.5px solid var(--border-light, #e2e8f0)'
                }}
              >
                <h2
                  style={{
                    fontSize: '1.18rem',
                    fontWeight: 800,
                    marginBottom: '1.25rem',
                    color: 'var(--brand-navy-950, #000c22)',
                    borderBottom: '2px solid var(--brand-cyan-500, #00b4b8)',
                    paddingBottom: '0.5rem'
                  }}
                >
                  Industry verticals
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <li>
                    <a
                      href={getAppUrl('/industries')}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate('/industries');
                        } else {
                          window.location.href = getAppUrl('/industries');
                        }
                      }}
                      style={{ color: 'var(--brand-accent, #49A429)', fontWeight: 800, textDecoration: 'none', fontSize: '0.92rem' }}
                    >
                      All industries overview
                    </a>
                  </li>
                  {NAV_INDUSTRIES_ARCHITECTURE.map((ind) => (
                    <li key={ind.id}>
                      <a
                        href={getAppUrl(ind.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigate) {
                            onNavigate(ind.slug);
                          } else {
                            window.location.href = getAppUrl(ind.slug);
                          }
                        }}
                        style={{
                          color: 'var(--text-secondary, #334155)',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.90rem'
                        }}
                      >
                        <ChevronRight size={13} color="#94a3b8" />
                        <span>{ind.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pillar 4: Company & Governance */}
              <div
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  padding: '2rem',
                  borderRadius: '16px',
                  border: '1.5px solid var(--border-light, #e2e8f0)'
                }}
              >
                <h2
                  style={{
                    fontSize: '1.18rem',
                    fontWeight: 800,
                    marginBottom: '1.25rem',
                    color: 'var(--brand-navy-950, #000c22)',
                    borderBottom: '2px solid var(--brand-gold-400, #ffcd26)',
                    paddingBottom: '0.5rem'
                  }}
                >
                  Company &amp; governance
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {NAV_COMPANY_ARCHITECTURE.map((comp) => (
                    <li key={comp.slug}>
                      <a
                        href={getAppUrl(comp.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigate) {
                            onNavigate(comp.slug);
                          } else {
                            window.location.href = getAppUrl(comp.slug);
                          }
                        }}
                        style={{
                          color: 'var(--brand-navy-950, #000c22)',
                          fontWeight: 600,
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.92rem'
                        }}
                      >
                        <ChevronRight size={13} color="var(--brand-navy-950, #000c22)" />
                        <span>{comp.title}</span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={getAppUrl('/privacy-policy')}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate('/privacy-policy');
                        } else {
                          window.location.href = getAppUrl('/privacy-policy');
                        }
                      }}
                      style={{ color: 'var(--text-secondary, #334155)', textDecoration: 'none', fontSize: '0.90rem' }}
                    >
                      Privacy policy
                    </a>
                  </li>
                  <li>
                    <a
                      href={getAppUrl('/terms')}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate('/terms');
                        } else {
                          window.location.href = getAppUrl('/terms');
                        }
                      }}
                      style={{ color: 'var(--text-secondary, #334155)', textDecoration: 'none', fontSize: '0.90rem' }}
                    >
                      Terms of service
                    </a>
                  </li>
                  <li>
                    <a
                      href={getAppUrl('/disclaimer')}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate('/disclaimer');
                        } else {
                          window.location.href = getAppUrl('/disclaimer');
                        }
                      }}
                      style={{ color: 'var(--text-secondary, #334155)', textDecoration: 'none', fontSize: '0.90rem' }}
                    >
                      Disclaimer
                    </a>
                  </li>
                  <li>
                    <a
                      href={getAppUrl('/sitemap')}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate('/sitemap');
                        } else {
                          window.location.href = getAppUrl('/sitemap');
                        }
                      }}
                      style={{ color: 'var(--brand-primary, #3E8F2A)', fontWeight: 700, textDecoration: 'none', fontSize: '0.90rem' }}
                    >
                      Sitemap &amp; directory
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            /* ========================================================================= */
            /* STRUCTURED LEGAL DOCUMENT LAYOUT (SIDEBAR NAV + ARTICLE BODY)             */
            /* ========================================================================= */
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'clamp(290px, 26vw, 340px) 1fr',
                gap: 'clamp(2rem, 3.5vw, 3.5rem)',
                alignItems: 'start'
              }}
              className="legal-document-layout"
            >
              {/* Sticky Table of Contents Sidebar with Real-Time Progress Indicator */}
              <aside
                style={{
                  position: 'sticky',
                  top: '145px',
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  borderRadius: '16px',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  padding: '1.5rem',
                  maxHeight: 'calc(100vh - 170px)',
                  overflowY: 'auto',
                  boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)',
                  zIndex: 10
                }}
                className="legal-toc-sidebar"
                aria-label="Table of contents"
              >
                {/* Mobile Quick Collapsible Bar */}
                <button
                  type="button"
                  className="legal-toc-mobile-bar"
                  onClick={() => setIsMobileTocOpen(!isMobileTocOpen)}
                  aria-expanded={isMobileTocOpen}
                  aria-label="Toggle table of contents"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', minWidth: 0 }}>
                    <FileText size={15} color={doc.accentColor} style={{ flexShrink: 0 }} />
                    <span style={{ fontWeight: 800, fontSize: '0.80rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--brand-navy-950, #000c22)' }}>
                      Table of contents
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', whiteSpace: 'nowrap' }}>
                      ({displayCurrentNumber}/{totalSections})
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
                    <span
                      style={{
                        fontFamily: 'monospace',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: doc.accentColor,
                        backgroundColor: 'rgba(0, 18, 56, 0.05)',
                        padding: '2px 5px',
                        borderRadius: '4px'
                      }}
                    >
                      {readProgress}%
                    </span>
                    {isMobileTocOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </button>

                {/* Header & Overall Reading Progress Metrics (Desktop) */}
                <div className="legal-toc-desktop-head" style={{ marginBottom: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: 'var(--text-muted, #64748b)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em'
                      }}
                    >
                      TABLE OF CONTENTS
                    </span>
                    <span
                      style={{
                        fontFamily: 'monospace',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        color: doc.accentColor,
                        backgroundColor: 'rgba(0, 18, 56, 0.05)',
                        padding: '2px 6px',
                        borderRadius: '4px'
                      }}
                    >
                      {readProgress}% READ
                    </span>
                  </div>

                  {/* Visual Progress Bar */}
                  <div
                    style={{
                      width: '100%',
                      height: '6px',
                      backgroundColor: 'rgba(0, 18, 56, 0.08)',
                      borderRadius: '3px',
                      overflow: 'hidden',
                      marginBottom: '0.5rem'
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${readProgress}%`,
                        backgroundColor: doc.accentColor,
                        borderRadius: '3px',
                        transition: 'width 0.2s ease-out'
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
                    <span>Active: Section {displayCurrentNumber} of {totalSections}</span>
                   
                  </div>
                </div>

                {/* Section Navigation List with Active Elevation & Completed Badges */}
                <nav className={`legal-toc-nav ${isMobileTocOpen ? 'is-open' : ''}`} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {doc.data?.sections.map((section) => {
                    const isActive = activeSectionId === section.id;
                    const isCompleted = completedSectionIds.has(section.id);
                    return (
                      <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        style={{
                          textAlign: 'left',
                          padding: '0.65rem 0.85rem',
                          borderRadius: '8px',
                          border: isActive ? `1.5px solid ${doc.accentColor}` : '1.5px solid transparent',
                          backgroundColor: isActive ? '#ffffff' : 'transparent',
                          color: isActive ? 'var(--brand-navy-950, #000c22)' : isCompleted ? '#64748b' : 'var(--text-secondary, #334155)',
                          fontWeight: isActive ? 800 : 500,
                          fontSize: '0.825rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          width: '100%',
                          transition: 'all 0.18s ease',
                          boxShadow: isActive ? '0 2px 8px rgba(0, 18, 56, 0.06)' : 'none'
                        }}
                        className="toc-item-btn"
                      >
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', minWidth: 0, flex: 1 }}>
                          <span
                            style={{
                              fontFamily: 'monospace',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              color: isActive ? doc.accentColor : isCompleted ? '#94a3b8' : '#64748b',
                              flexShrink: 0,
                              marginTop: '2px'
                            }}
                          >
                            {section.number}.
                          </span>
                          <span style={{ whiteSpace: 'normal', wordBreak: 'break-word', lineHeight: 1.35 }}>
                            {section.title}
                          </span>
                        </div>

                        {/* Status Icon */}
                        {/* Status Icon */}
{isCompleted && !isActive ? (
  <Check
    size={13}
    color="var(--brand-accent, #49A429)"
    style={{
      flex: '0 0 13px',
      width: '13px',
      height: '13px',
      minWidth: '13px',
      display: 'block',
      marginTop: '3px'
    }}
  />
) : isActive ? (
  <span
    style={{
      display: 'block',
      width: '7px',
      height: '7px',
      minWidth: '7px',
      minHeight: '7px',
      flex: '0 0 7px',
      borderRadius: '50%',
      backgroundColor: doc.accentColor,
      boxShadow: `0 0 8px ${doc.accentColor}`,
      marginTop: '5px',
      boxSizing: 'border-box'
    }}
  />
) : null}
                      </button>
                    );
                  })}
                </nav>
              </aside>

              {/* Main Document Content Article */}
              <article
                style={{
                  maxWidth: '820px',
                  lineHeight: 1.8,
                  fontSize: '1rem',
                  color: 'var(--text-secondary, #334155)'
                }}
              >
                {doc.data?.sections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <section
                      key={section.id}
                      id={section.id}
                      style={{
                        marginBottom: '3rem',
                        paddingBottom: '2.5rem',
                        borderBottom: '1px solid var(--border-light, #e2e8f0)',
                        transition: 'all 0.25s ease',
                        position: 'relative'
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          color: isActive ? doc.accentColor : 'var(--brand-blue-600, #004593)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          marginBottom: '0.4rem',
                          backgroundColor: isActive ? 'rgba(0, 69, 147, 0.06)' : 'transparent',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '4px'
                        }}
                      >
                        <span>SECTION {section.number}</span>
                        {isActive && <span style={{ color: doc.accentColor, fontWeight: 700 }}>• ACTIVE</span>}
                      </div>

                      <h2
                        style={{
                          fontSize: 'clamp(1.4rem, 2vw, 1.75rem)',
                          color: 'var(--brand-navy-950, #000c22)',
                          fontWeight: 800,
                          margin: '0 0 1.25rem 0',
                          letterSpacing: '-0.015em',
                          lineHeight: 1.3
                        }}
                      >
                        {section.number}. {section.title}
                      </h2>

                      {section.paragraphs?.map((para, pIdx) => (
                        <p key={pIdx} style={{ marginBottom: '1rem', lineHeight: 1.75 }}>
                          {para}
                        </p>
                      ))}

                      {section.subsections && (
                        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                          {section.subsections.map((sub, sIdx) => (
                            <div
                              key={sIdx}
                              className="legal-subsection-card"
                              style={{
                                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                                borderRadius: '12px',
                                padding: '1.5rem',
                                border: '1px solid var(--border-light, #e2e8f0)'
                              }}
                            >
                              <h3
                                style={{
                                  fontSize: '1.05rem',
                                  color: 'var(--brand-navy-950, #000c22)',
                                  fontWeight: 800,
                                  margin: '0 0 0.85rem 0'
                                }}
                              >
                                {sub.subtitle}
                              </h3>

                              {sub.text && <p style={{ margin: '0 0 0.75rem 0', lineHeight: 1.65 }}>{sub.text}</p>}

                              {sub.points && (
                                <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                                  {sub.points.map((pt, ptIdx) => (
                                    <li key={ptIdx} style={{ fontSize: '0.925rem', lineHeight: 1.65 }}>
                                      {pt}
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}

                {/* Direct Legal & Governance Inquiries Banner */}
                <div
                  style={{
                    marginTop: '2rem',
                    padding: '2rem 2.5rem',
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: '16px',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1.5rem'
                  }}
                  className="legal-inquiry-box"
                >
                  <div style={{ maxWidth: '500px' }}>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.25rem 0' }}>
                      Questions regarding legal terms or compliance?
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', margin: 0 }}>
                      Our operations and governance team is available for direct inquiries regarding our policies and agreements.
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => onOpenConsultation?.(`${doc.title} Governance Inquiry`)}
                      className="btn btn-primary"
                      style={{
                        padding: '0.75rem 1.65rem',
                        fontSize: '15.2px',
                        fontWeight: 700,
                        borderRadius: 'var(--radius-full, 9999px)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      <span>Submit inquiry</span>
                      <ArrowRight size={14} />
                    </button>

                    <button
                      onClick={() => onNavigate?.('/contact')}
                      className="btn btn-secondary"
                      style={{
                        padding: '0.75rem 1.45rem',
                        fontSize: '15.2px',
                        fontWeight: 700,
                        borderRadius: 'var(--radius-full, 9999px)'
                      }}
                    >
                      <span>Contact us</span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          )}
        </div>
      </main>

      <style>{`
        .legal-page-root {
          overflow-x: hidden;
          width: 100%;
          max-width: 100vw;
        }

        .legal-page-root header {
          width: 100%;
          overflow-x: hidden;
        }

        .legal-page-root header .badge-pill {
          max-width: 100%;
          white-space: normal;
        }

        .legal-page-root header h1,
        .legal-page-root header p {
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .legal-sitemap-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
          gap: 2rem;
          width: 100%;
        }

        .legal-document-layout {
          width: 100%;
          max-width: 100%;
        }

        .legal-document-layout > * {
          min-width: 0;
          max-width: 100%;
        }

        .legal-toc-sidebar {
          min-width: 0;
          max-width: 100%;
          box-sizing: border-box;
        }

        .legal-document-layout article {
          min-width: 0;
          width: 100%;
          max-width: 100%;
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .legal-document-layout article p,
        .legal-document-layout article a,
        .legal-document-layout article li,
        .legal-document-layout article h2,
        .legal-document-layout article h3 {
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .toc-item-btn {
          width: 100% !important;
          min-width: 0 !important;
          box-sizing: border-box !important;
        }

        .toc-item-btn > div {
          min-width: 0 !important;
          flex: 1 !important;
        }

        @media (max-width: 1024px) {
          .legal-document-layout {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 1.75rem !important;
          }
          .legal-toc-sidebar {
            position: relative !important;
            top: 0 !important;
            max-height: none !important;
            width: 100% !important;
            padding: 1rem 1.15rem !important;
          }
          .legal-toc-mobile-bar {
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            background: transparent;
            border: none;
            padding: 0;
            cursor: pointer;
          }
          .legal-toc-desktop-head {
            display: none !important;
          }
          .legal-toc-nav {
            display: none !important;
            margin-top: 0.85rem;
            max-height: 280px;
            overflow-y: auto;
          }
          .legal-toc-nav.is-open {
            display: flex !important;
          }
        }

        @media (min-width: 1025px) {
          .legal-toc-mobile-bar {
            display: none !important;
          }
          .legal-toc-desktop-head {
            display: block !important;
          }
          .legal-toc-nav {
            display: flex !important;
          }
        }

        @media (max-width: 768px) {
          .legal-sitemap-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .legal-inquiry-box {
            padding: 1.35rem 1rem !important;
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .legal-inquiry-box > div {
            max-width: 100% !important;
            width: 100% !important;
          }
          .legal-inquiry-box .btn {
            width: 100% !important;
            justify-content: center !important;
          }
        }

        @media (max-width: 640px) {
          .legal-subsection-card {
            padding: 1.15rem 1rem !important;
          }
        }
      `}</style>
    </div>
  );
};
