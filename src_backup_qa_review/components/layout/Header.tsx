import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight, 
  Phone, 
  Mail, 
  Globe, 
  Layers, 
  Shield,
  Sparkles,
  ChevronRight,
  GraduationCap,
  Code2,
  Palette,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { HexaLearnLogo } from '../ui/HexaLearnLogo';
import { MegaMenu } from './MegaMenu';
import { CompanyDropdown } from './CompanyDropdown';
import { ResourcesDropdown } from './ResourcesDropdown';
import { NAV_SERVICES_ARCHITECTURE, NAV_INDUSTRIES_ARCHITECTURE } from '../../data/navigation';

interface HeaderProps {
  currentPath?: string;
  onOpenConsultation: (dept?: string) => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigate?: (route: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath: propCurrentPath,
  onOpenConsultation,
  onNavigateSection,
  onNavigate
}) => {
  const [internalPath, setInternalPath] = useState<string>(() => window.location.pathname);
  const activePath = propCurrentPath || internalPath;
  const isLiveSubdirectory = activePath.startsWith('/dev/website-transformation');
  const basePath = isLiveSubdirectory ? '/dev/website-transformation' : '';
  const normalizedPath = isLiveSubdirectory && activePath.startsWith(basePath)
    ? activePath.slice(basePath.length) || '/'
    : activePath;

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'services' | 'resources' | 'company' | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (menuName: 'services' | 'resources' | 'company') => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 250);
  };

  useEffect(() => {
    const handlePopState = () => {
      setInternalPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);

    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('scroll', handleScroll);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const navigateTo = (route: string) => {
    if (onNavigate) {
      onNavigate(route);
    } else {
      const fullRoute = isLiveSubdirectory && route.startsWith('/') && !route.startsWith(basePath)
        ? `${basePath}${route}`
        : route;
      window.history.pushState({}, '', fullRoute);
      setInternalPath(fullRoute);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleMobileSection = (section: string) => {
    setMobileExpandedSection(mobileExpandedSection === section ? null : section);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.98)' : '#ffffff',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-light)',
        boxShadow: isScrolled ? '0 10px 30px rgba(0, 18, 56, 0.08)' : 'none',
        transition: 'all 0.25s ease'
      }}
    >
      {/* Top Utility Credibility Bar */}
      <div style={{
        backgroundColor: 'var(--brand-navy-950)',
        color: '#ffffff',
        fontSize: '0.75rem',
        padding: '0.4rem 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }} className="top-credibility-bar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#94a3b8' }}>
              <Shield size={13} color="var(--brand-cyan-300)" />
              <strong style={{ color: '#ffffff' }}>ISO 9001:2015 & ISO/IEC 27001:2022</strong> Certified
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <a href="mailto:contact-us@hexalearn.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#cbd5e1', textDecoration: 'none' }}>
              <Mail size={13} />
              contact-us@hexalearn.com
            </a>
            <a href="tel:+916742596874" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#cbd5e1', textDecoration: 'none' }}>
              <Phone size={13} />
              +91-674-2596874
            </a>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#94a3b8' }}>
              <Globe size={13} />
              India | USA | UAE
            </span>
          </div>
        </div>
      </div>

      {/* Main Enterprise Navigation Bar */}
      <div className="container-wide" style={{ height: '88px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0, marginRight: '2.5rem' }}>
          <a 
            href="/" 
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', cursor: 'pointer' }}
          >
            <HexaLearnLogo height={70} />
          </a>
        </div>

        {/* Desktop Primary Navigation (Refined Enterprise IA: HOME, WHY HEXALEARN, OUR EXPERTISE, SERVICES, INDUSTRIES, COMPANY, RESOURCES, CONTACT) */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.35rem', flex: 1, justifyContent: 'flex-end', marginRight: '1.75rem' }} className="desktop-nav">
          {/* 1. HOME */}
          <a 
            href="/" 
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            style={{ 
              fontSize: '0.835rem', 
              fontWeight: 700, 
              color: normalizedPath === '/' ? 'var(--brand-blue-600)' : 'var(--text-primary)', 
              textDecoration: 'none',
              letterSpacing: '0.015em',
              borderBottom: normalizedPath === '/' ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
              padding: '0.45rem 0',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = normalizedPath === '/' ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            HOME
          </a>

          {/* 2. WHY HEXALEARN (Dedicated Strategic Differentiation Experience) */}
          <a 
            href="/why-hexalearn" 
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/why-hexalearn');
            }}
            style={{ 
              fontSize: '0.835rem', 
              fontWeight: 700, 
              color: normalizedPath === '/why-hexalearn' ? 'var(--brand-blue-600)' : 'var(--text-primary)', 
              textDecoration: 'none',
              letterSpacing: '0.015em',
              borderBottom: normalizedPath === '/why-hexalearn' ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
              padding: '0.45rem 0',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = normalizedPath === '/why-hexalearn' ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            WHY HEXALEARN
          </a>

          {/* 3. OUR EXPERTISE (Dedicated Enterprise Capability Experience) */}
          <a 
            href="/our-expertise" 
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/our-expertise');
            }}
            style={{ 
              fontSize: '0.835rem', 
              fontWeight: 700, 
              color: (normalizedPath === '/our-expertise' || normalizedPath === '/expertise') ? 'var(--brand-blue-600)' : 'var(--text-primary)', 
              textDecoration: 'none',
              letterSpacing: '0.015em',
              borderBottom: (normalizedPath === '/our-expertise' || normalizedPath === '/expertise') ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
              padding: '0.45rem 0',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = (normalizedPath === '/our-expertise' || normalizedPath === '/expertise') ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            OUR EXPERTISE
          </a>

          {/* 4. SERVICES MEGA MENU */}
          <div 
            onMouseEnter={() => handleMouseEnter('services')}
            onMouseLeave={handleMouseLeave}
            style={{ display: 'flex', alignItems: 'center', height: '88px', position: 'relative' }}
          >
            <button
              onClick={() => setActiveMenu(activeMenu === 'services' ? null : 'services')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.28rem',
                fontSize: '0.835rem',
                fontWeight: 700,
                color: (activeMenu === 'services' || normalizedPath.startsWith('/services')) ? 'var(--brand-blue-600)' : 'var(--text-primary)',
                background: 'none',
                border: 'none',
                borderBottom: normalizedPath.startsWith('/services') ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
                padding: '0.45rem 0',
                cursor: 'pointer',
                letterSpacing: '0.015em',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
            >
              <span>SERVICES</span>
              <ChevronDown 
                size={12} 
                style={{ 
                  transform: activeMenu === 'services' ? 'rotate(180deg)' : 'none', 
                  transition: 'transform 0.2s ease',
                  color: (activeMenu === 'services' || normalizedPath.startsWith('/services')) ? 'var(--brand-blue-600)' : 'var(--text-muted)'
                }} 
              />
            </button>
          </div>

          {/* 5. INDUSTRIES */}
          <a 
            href="/industries" 
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/industries');
            }}
            style={{ 
              fontSize: '0.835rem', 
              fontWeight: 700, 
              color: normalizedPath.startsWith('/industries') ? 'var(--brand-blue-600)' : 'var(--text-primary)', 
              textDecoration: 'none',
              letterSpacing: '0.015em',
              borderBottom: normalizedPath.startsWith('/industries') ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
              padding: '0.45rem 0',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = normalizedPath.startsWith('/industries') ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            INDUSTRIES
          </a>

          {/* 6. COMPANY DROPDOWN */}
          <div 
            onMouseEnter={() => handleMouseEnter('company')}
            onMouseLeave={handleMouseLeave}
            style={{ display: 'flex', alignItems: 'center', height: '88px', position: 'relative' }}
          >
            <button
              onClick={() => setActiveMenu(activeMenu === 'company' ? null : 'company')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.28rem',
                fontSize: '0.835rem',
                fontWeight: 700,
                color: (activeMenu === 'company' || normalizedPath.startsWith('/company') || normalizedPath.startsWith('/global-reach') || normalizedPath.startsWith('/global-presence') || normalizedPath.startsWith('/about-hexalearn') || normalizedPath.startsWith('/how-we-work') || normalizedPath.startsWith('/quality-security')) ? 'var(--brand-blue-600)' : 'var(--text-primary)',
                background: 'none',
                border: 'none',
                borderBottom: (normalizedPath.startsWith('/company') || normalizedPath.startsWith('/global-reach') || normalizedPath.startsWith('/global-presence') || normalizedPath.startsWith('/about-hexalearn') || normalizedPath.startsWith('/how-we-work') || normalizedPath.startsWith('/quality-security')) ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
                padding: '0.45rem 0',
                cursor: 'pointer',
                letterSpacing: '0.015em',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
            >
              <span>COMPANY</span>
              <ChevronDown 
                size={12} 
                style={{ 
                  transform: activeMenu === 'company' ? 'rotate(180deg)' : 'none', 
                  transition: 'transform 0.2s ease',
                  color: (activeMenu === 'company' || normalizedPath.startsWith('/company') || normalizedPath.startsWith('/global-reach') || normalizedPath.startsWith('/global-presence') || normalizedPath.startsWith('/about-hexalearn') || normalizedPath.startsWith('/how-we-work') || normalizedPath.startsWith('/quality-security')) ? 'var(--brand-blue-600)' : 'var(--text-muted)'
                }} 
              />
            </button>

            {activeMenu === 'company' && (
              <CompanyDropdown 
                onClose={() => setActiveMenu(null)}
                onNavigate={(slug) => {
                  if (slug === '#contact') {
                    onNavigateSection('contact');
                  } else if (onNavigate) {
                    onNavigate(slug);
                  } else {
                    window.history.pushState({}, '', slug);
                    window.dispatchEvent(new PopStateEvent('popstate'));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                  setActiveMenu(null);
                }}
                onOpenConsultation={onOpenConsultation}
              />
            )}
          </div>

          {/* 7. RESOURCES DROPDOWN */}
          <div 
            onMouseEnter={() => handleMouseEnter('resources')}
            onMouseLeave={handleMouseLeave}
            style={{ display: 'flex', alignItems: 'center', height: '88px', position: 'relative' }}
          >
            <button
              onClick={() => setActiveMenu(activeMenu === 'resources' ? null : 'resources')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.28rem',
                fontSize: '0.835rem',
                fontWeight: 700,
                color: (activeMenu === 'resources' || normalizedPath.startsWith('/resources') || normalizedPath.startsWith('/case-studies')) ? 'var(--brand-blue-600)' : 'var(--text-primary)',
                background: 'none',
                border: 'none',
                borderBottom: (normalizedPath.startsWith('/resources') || normalizedPath.startsWith('/case-studies')) ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
                padding: '0.45rem 0',
                cursor: 'pointer',
                letterSpacing: '0.015em',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
            >
              <span>RESOURCES</span>
              <ChevronDown 
                size={12} 
                style={{ 
                  transform: activeMenu === 'resources' ? 'rotate(180deg)' : 'none', 
                  transition: 'transform 0.2s ease',
                  color: (activeMenu === 'resources' || normalizedPath.startsWith('/resources') || normalizedPath.startsWith('/case-studies')) ? 'var(--brand-blue-600)' : 'var(--text-muted)'
                }} 
              />
            </button>

            {activeMenu === 'resources' && (
              <ResourcesDropdown 
                onClose={() => setActiveMenu(null)}
                onNavigate={(slug) => {
                  if (slug.startsWith('#')) {
                    onNavigateSection(slug.replace('#', ''));
                  } else if (onNavigate) {
                    onNavigate(slug);
                  } else {
                    window.history.pushState({}, '', slug);
window.dispatchEvent(new PopStateEvent('popstate'));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                  setActiveMenu(null);
                }}
              />
            )}
          </div>

          {/* 8. CONTACT */}
          <a 
            href="/contact" 
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/contact');
            }}
            style={{ 
              fontSize: '0.835rem', 
              fontWeight: 700, 
              color: normalizedPath === '/contact' ? 'var(--brand-blue-600)' : 'var(--text-primary)', 
              textDecoration: 'none',
              letterSpacing: '0.015em',
              padding: '0.45rem 0',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
              borderBottom: normalizedPath === '/contact' ? '2px solid var(--brand-accent)' : '2px solid transparent'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = normalizedPath === '/contact' ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            CONTACT
          </a>
        </nav>

        {/* CTA Button ("LET'S TALK") & Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }} className="header-actions-wrap">
          <button
            onClick={() => onOpenConsultation('Executive Consultation')}
            className="btn btn-primary"
            style={{ 
              padding: '0.65rem 1.35rem', 
              fontSize: '0.84rem',
              fontWeight: 700,
              letterSpacing: '0.03em'
            }}
          >
            <span>LET'S TALK</span>
            <ArrowRight size={14} />
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="mobile-toggle"
            aria-label="Toggle navigation"
            style={{
              display: 'none',
              padding: '0.45rem',
              color: 'var(--brand-navy-950)',
              background: 'rgba(0, 18, 56, 0.04)',
              border: '1px solid var(--border-light)',
              borderRadius: '8px',
              cursor: 'pointer',
              flexShrink: 0,
              minWidth: '40px',
              minHeight: '40px'
            }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Full-width Services Mega Menu Dropdown */}
      {activeMenu === 'services' && (
        <div
          onMouseEnter={() => handleMouseEnter('services')}
          onMouseLeave={handleMouseLeave}
        >
          <MegaMenu
            onClose={() => setActiveMenu(null)}
            onSelectService={(serviceSlug) => {
              if (serviceSlug.startsWith('#')) {
                onNavigateSection(serviceSlug.replace('#', ''));
              } else if (onNavigate) {
                onNavigate(serviceSlug);
              } else {
                window.history.pushState({}, '', serviceSlug);
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
              setActiveMenu(null);
            }}
            onOpenConsultation={onOpenConsultation}
          />
        </div>
      )}

      {/* Mobile Backdrop & Drawer Navigation */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <div
            onClick={() => setIsMobileMenuOpen(false)}
            className="mobile-backdrop-animated"
            style={{
              position: 'fixed',
              top: '88px',
              left: 0,
              right: 0,
              bottom: 0,
              height: 'calc(100vh - 88px)',
              backgroundColor: 'rgba(0, 12, 34, 0.55)',
              zIndex: 998,
              cursor: 'pointer'
            }}
            aria-hidden="true"
          />

          {/* Premium Animated Mobile Drawer */}
          <div
            className="mobile-drawer-animated"
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: '#ffffff',
              borderBottom: '3px solid var(--brand-accent)',
              boxShadow: '0 24px 50px rgba(0, 12, 34, 0.25)',
              padding: '1.25rem 1.5rem 1.75rem',
              maxHeight: 'calc(85vh - 88px)',
              overflowY: 'auto',
              zIndex: 999,
              borderTop: '1px solid var(--border-light)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {/* Mobile Link 1: Home */}
              <div className="mobile-item-1">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    navigateTo('/');
                  }}
                  className={`mobile-nav-item ${normalizedPath === '/' ? 'active' : ''}`}
                >
                  <span>Home</span>
                  {normalizedPath === '/' && <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-accent)' }} />}
                </a>
              </div>

              {/* Mobile Link 2: Why HexaLearn */}
              <div className="mobile-item-2">
                <a
                  href="/why-hexalearn"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    navigateTo('/why-hexalearn');
                  }}
                  className={`mobile-nav-item ${normalizedPath === '/why-hexalearn' ? 'active' : ''}`}
                >
                  <span>Why HexaLearn</span>
                  {normalizedPath === '/why-hexalearn' && <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-accent)' }} />}
                </a>
              </div>

              {/* Mobile Link 3: Our Expertise */}
              <div className="mobile-item-3">
                <a
                  href="/our-expertise"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    navigateTo('/our-expertise');
                  }}
                  className={`mobile-nav-item ${(normalizedPath === '/our-expertise' || normalizedPath === '/expertise') ? 'active' : ''}`}
                >
                  <span>Our Expertise</span>
                  {(normalizedPath === '/our-expertise' || normalizedPath === '/expertise') && <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-accent)' }} />}
                </a>
              </div>

              {/* Mobile Link 4: Services Accordion */}
              <div className="mobile-item-4">
                <button
                  onClick={() => toggleMobileSection('services')}
                  className={`mobile-nav-item ${normalizedPath.startsWith('/services') ? 'active' : ''}`}
                >
                  <span>Services & Solutions</span>
                  <ChevronDown size={18} style={{ transform: mobileExpandedSection === 'services' ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)', color: 'var(--brand-accent)' }} />
                </button>

                {mobileExpandedSection === 'services' && (
                  <div className="mobile-accordion-panel">
                    {NAV_SERVICES_ARCHITECTURE.map((cat) => (
                      <div key={cat.id}>
                        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-accent)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.3rem' }}>
                          {cat.name}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          {cat.groups.map(g => g.items.slice(0, 3)).flat().map((srv) => (
                            <a
                              key={srv.id}
                              href={srv.slug}
                              onClick={(e) => {
                                e.preventDefault();
                                setIsMobileMenuOpen(false);
                                navigateTo(srv.slug);
                              }}
                              className="mobile-sub-link"
                            >
                              <span style={{ color: 'var(--brand-accent)', fontSize: '0.75rem' }}>›</span>
                              <span>{srv.name}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Link 5: Industries */}
              <div className="mobile-item-5">
                <a
                  href="/industries"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    navigateTo('/industries');
                  }}
                  className={`mobile-nav-item ${normalizedPath.startsWith('/industries') ? 'active' : ''}`}
                >
                  <span>Industries</span>
                  {normalizedPath.startsWith('/industries') && <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-accent)' }} />}
                </a>
              </div>

              {/* Mobile Link 6: Resources Accordion */}
              <div className="mobile-item-6">
                <button
                  onClick={() => toggleMobileSection('resources')}
                  className={`mobile-nav-item ${normalizedPath.startsWith('/resources') || normalizedPath.startsWith('/case-studies') ? 'active' : ''}`}
                >
                  <span>Resources & Insights</span>
                  <ChevronDown size={18} style={{ transform: mobileExpandedSection === 'resources' ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)', color: 'var(--brand-accent)' }} />
                </button>

                {mobileExpandedSection === 'resources' && (
                  <div className="mobile-accordion-panel">
                    <a href="/resources/insights" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/resources/insights'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> Insights & Strategic Perspectives</a>
                    <a href="/case-studies" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/case-studies'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> Verified Case Studies</a>
                    <a href="https://blog.hexalearn.com" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> Enterprise Learning Blog ↗</a>
                    <a href="/resources/glossary" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/resources/glossary'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> Industry Standards Glossary</a>
                  </div>
                )}
              </div>

              {/* Mobile Link 7: Company Accordion */}
              <div className="mobile-item-7">
                <button
                  onClick={() => toggleMobileSection('company')}
                  className={`mobile-nav-item ${(normalizedPath.startsWith('/company') || normalizedPath.startsWith('/global-reach') || normalizedPath.startsWith('/global-presence')) ? 'active' : ''}`}
                >
                  <span>Company & Leadership</span>
                  <ChevronDown size={18} style={{ transform: mobileExpandedSection === 'company' ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)', color: 'var(--brand-accent)' }} />
                </button>

                {mobileExpandedSection === 'company' && (
                  <div className="mobile-accordion-panel">
                    <a href="/company/about" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/about'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> About HexaLearn</a>
                    <a href="/global-reach" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/global-reach'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> Global Client Reach</a>
                    <a href="/company/how-we-work" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/how-we-work'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> How We Work</a>
                    <a href="/company/quality-security" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/quality-security'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> Quality & ISO Compliance</a>
                    <a href="/company/careers" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/careers'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> Careers & Culture</a>
                    <a href="/contact" onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/contact'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span> Contact Us</a>
                  </div>
                )}
              </div>

              {/* Mobile CTA: Let's Talk */}
              <div className="mobile-item-8" style={{ paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  onClick={() => {
                    onOpenConsultation('Mobile CTA');
                    setIsMobileMenuOpen(false);
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '0.9rem 1.5rem', borderRadius: '10px', boxShadow: '0 8px 20px rgba(73, 164, 41, 0.25)' }}
                >
                  <span>LET'S TALK</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
