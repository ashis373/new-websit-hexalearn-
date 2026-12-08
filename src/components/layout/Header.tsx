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
  Award,
  Lightbulb,
  ChevronRight,
  GraduationCap,
  Code2,
  Palette,
  TrendingUp,
  ShieldCheck,
  Play,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { HexaLearnLogo } from '../ui/HexaLearnLogo';
import { MegaMenu } from './MegaMenu';
import { CompanyDropdown } from './CompanyDropdown';
import { ResourcesDropdown } from './ResourcesDropdown';
import { NAV_SERVICES_ARCHITECTURE, NAV_INDUSTRIES_ARCHITECTURE } from '../../data/navigation';
import { getAppUrl } from '../../services/urlHelper';
import { useBusinessFact } from '../../services/businessFacts';

const SERVICE_DEMO_MAP: Record<string, { label: string; route: string }> = {
  elearning: {
    label: 'eLearning & LXD Demos (30+ Courses)',
    route: '/elearning/demos'
  },
  software: {
    label: 'Software Engineering Demos',
    route: '/software/demos'
  },
  multimedia: {
    label: 'Multimedia & 3D WebGL Demos',
    route: '/multimedia/demos'
  },
  'digital-marketing': {
    label: 'Digital Growth & Playbook Demos',
    route: '/digital-marketing/demos'
  },
  'qa-testing': {
    label: 'QA & Quality Engineering Demos',
    route: '/qa/demos'
  },
  qa: {
    label: 'QA & Quality Engineering Demos',
    route: '/qa/demos'
  }
};

const getCategoryIcon = (iconName: string, color: string, size = 16) => {
  switch (iconName) {
    case 'GraduationCap': return <GraduationCap size={size} color={color} />;
    case 'Code2': return <Code2 size={size} color={color} />;
    case 'Palette': return <Palette size={size} color={color} />;
    case 'TrendingUp': return <TrendingUp size={size} color={color} />;
    case 'ShieldCheck': return <ShieldCheck size={size} color={color} />;
    default: return <Layers size={size} color={color} />;
  }
};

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
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const [activeMenu, setActiveMenu] = useState<'services' | 'resources' | 'company' | null>(null);
  const [isMenuPinned, setIsMenuPinned] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (menuName: 'services' | 'resources' | 'company') => {
    if (isMenuPinned) return;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveMenu(menuName);
  };

  const handleMouseLeave = () => {
    if (isMenuPinned) return;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 350);
  };

  const handleMenuClick = (menuName: 'services' | 'resources' | 'company') => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (activeMenu === menuName && isMenuPinned) {
      setActiveMenu(null);
      setIsMenuPinned(false);
    } else {
      setActiveMenu(menuName);
      setIsMenuPinned(true);
    }
  };

  // Close pinned menus on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
        setIsMenuPinned(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  // Lock body scroll and handle ESC when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isMobileMenuOpen) setIsMobileMenuOpen(false);
        if (activeMenu) {
          setActiveMenu(null);
          setIsMenuPinned(false);
        }
      }
    };
    window.addEventListener('keydown', handleEscKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscKey);
    };
  }, [isMobileMenuOpen, activeMenu]);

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
      ref={headerRef}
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
        <div className="container-wide" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#94a3b8' }}>
              <Lightbulb size={13} color="var(--brand-cyan-300)" style={{ flexShrink: 0 }} />
              <strong style={{ color: '#ffffff' }}>Learning, Technology & AI Innovation</strong>
            </span>
            <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: '#94a3b8' }}>
              <Award size={14} color="var(--brand-cyan-300)" style={{ flexShrink: 0 }} />
              <strong style={{ color: '#ffffff' }}>{iso9001Fact.display || 'ISO 9001:2015'} &amp; {iso27001Fact.display || 'ISO/IEC 27001:2022'}</strong>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <a href="mailto:contact-us@hexalearn.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#cbd5e1', textDecoration: 'none' }}>
              <Mail size={13} />
              contact-us@hexalearn.com
            </a>
            <a href="tel:+919938339054" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#cbd5e1', textDecoration: 'none' }}>
              <Phone size={13} />
              +91-993-833-9054
            </a>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#94a3b8' }}>
              <Globe size={13} />
              India
            </span>
          </div>
        </div>
      </div>

      {/* Main Enterprise Navigation Bar */}
      <div className="container-wide" style={{ height: '84px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0, marginRight: '2rem' }}>
          <a
            href={getAppUrl('/')}
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', cursor: 'pointer' }}
          >
            <HexaLearnLogo height={52} />
          </a>
        </div>

        {/* Desktop Primary Navigation (Refined Enterprise IA: Home, Why HexaLearn, Our expertise, Services, Industries, Company, Resources, Contact) */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.55rem, 1.1vw, 1.4rem)', flex: 1, justifyContent: 'flex-end', marginRight: 'clamp(0.75rem, 1.5vw, 1.5rem)', height: '100%', flexWrap: 'nowrap' }} className="desktop-nav">
          {/* 1. Home */}
          <a
            href={getAppUrl('/')}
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
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = normalizedPath === '/' ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            Home
          </a>

          {/* 2. Why HexaLearn (Dedicated Strategic Differentiation Experience) */}
          <a
            href={getAppUrl('/why-hexalearn')}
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
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = normalizedPath === '/why-hexalearn' ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            Why HexaLearn
          </a>

          {/* 3. Our expertise (Dedicated Enterprise Capability Experience) */}
          <a
            href={getAppUrl('/our-expertise')}
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/our-expertise');
            }}
            style={{
              fontSize: '0.835rem',
              fontWeight: 700,
              color: (normalizedPath === '/our-expertise' || normalizedPath === '/expertise' || normalizedPath === '/services') ? 'var(--brand-blue-600)' : 'var(--text-primary)',
              textDecoration: 'none',
              letterSpacing: '0.015em',
              borderBottom: (normalizedPath === '/our-expertise' || normalizedPath === '/expertise' || normalizedPath === '/services') ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
              padding: '0.45rem 0',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = (normalizedPath === '/our-expertise' || normalizedPath === '/expertise' || normalizedPath === '/services') ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            Our expertise
          </a>

          {/* 4. Services MEGA MENU */}
          <div
            onMouseEnter={() => handleMouseEnter('services')}
            onMouseLeave={handleMouseLeave}
            style={{ display: 'flex', alignItems: 'center', height: '84px', position: 'relative' }}
          >
            <button
              onClick={() => handleMenuClick('services')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.28rem',
                fontSize: '0.835rem',
                fontWeight: 700,
                color: (activeMenu === 'services' || (normalizedPath.startsWith('/services') && normalizedPath !== '/services')) ? 'var(--brand-blue-600)' : 'var(--text-primary)',
                background: 'none',
                border: 'none',
                borderBottom: (normalizedPath.startsWith('/services') && normalizedPath !== '/services') ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
                padding: '0.45rem 0',
                cursor: 'pointer',
                letterSpacing: '0.015em',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
            >
              <span>Services</span>
              <ChevronDown
                size={12}
                style={{
                  transform: activeMenu === 'services' ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s ease',
                  color: (activeMenu === 'services' || (normalizedPath.startsWith('/services') && normalizedPath !== '/services')) ? 'var(--brand-blue-600)' : 'var(--text-muted)'
                }}
              />
            </button>
          </div>

          {/* 5. Industries */}
          <a
            href={getAppUrl('/industries')}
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
              whiteSpace: 'nowrap',
              display: 'inline-flex',
              alignItems: 'center'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = normalizedPath.startsWith('/industries') ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            Industries
          </a>

          {/* 6. Company DROPDOWN */}
          <div
            onMouseEnter={() => handleMouseEnter('company')}
            onMouseLeave={handleMouseLeave}
            style={{ display: 'flex', alignItems: 'center', height: '84px', position: 'relative' }}
          >
            <button
              onClick={() => handleMenuClick('company')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.28rem',
                fontSize: '0.835rem',
                fontWeight: 700,
                color: (activeMenu === 'company' || normalizedPath.startsWith('/company') || normalizedPath.startsWith('/leadership') || normalizedPath.startsWith('/global-reach') || normalizedPath.startsWith('/global-presence') || normalizedPath.startsWith('/about-hexalearn') || normalizedPath.startsWith('/how-we-work') || normalizedPath.startsWith('/quality-security')) ? 'var(--brand-blue-600)' : 'var(--text-primary)',
                background: 'none',
                border: 'none',
                borderBottom: (normalizedPath.startsWith('/company') || normalizedPath.startsWith('/leadership') || normalizedPath.startsWith('/global-reach') || normalizedPath.startsWith('/global-presence') || normalizedPath.startsWith('/about-hexalearn') || normalizedPath.startsWith('/how-we-work') || normalizedPath.startsWith('/quality-security')) ? '2px solid var(--brand-blue-600)' : '2px solid transparent',
                padding: '0.45rem 0',
                cursor: 'pointer',
                letterSpacing: '0.015em',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
            >
              <span>Company</span>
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
              <div
                onMouseEnter={() => handleMouseEnter('company')}
                onMouseLeave={handleMouseLeave}
              >
                <CompanyDropdown
                  onClose={() => {
                    setActiveMenu(null);
                    setIsMenuPinned(false);
                  }}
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
                    setIsMenuPinned(false);
                  }}
                  onOpenConsultation={onOpenConsultation}
                />
              </div>
            )}
          </div>

          {/* 7. Resources DROPDOWN */}
          <div
            onMouseEnter={() => handleMouseEnter('resources')}
            onMouseLeave={handleMouseLeave}
            style={{ display: 'flex', alignItems: 'center', height: '84px', position: 'relative' }}
          >
            <button
              onClick={() => handleMenuClick('resources')}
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
              <span>Resources</span>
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
              <div
                onMouseEnter={() => handleMouseEnter('resources')}
                onMouseLeave={handleMouseLeave}
              >
                <ResourcesDropdown
                  onClose={() => {
                    setActiveMenu(null);
                    setIsMenuPinned(false);
                  }}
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
                    setIsMenuPinned(false);
                  }}
                />
              </div>
            )}
          </div>

          {/* 8. Contact */}
          <a
            href={getAppUrl('/contact')}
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
              display: 'inline-flex',
              alignItems: 'center',
              borderBottom: normalizedPath === '/contact' ? '2px solid var(--brand-accent)' : '2px solid transparent'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-blue-600)'}
            onMouseLeave={(e) => e.currentTarget.style.color = normalizedPath === '/contact' ? 'var(--brand-blue-600)' : 'var(--text-primary)'}
          >
            Contact
          </a>
        </nav>

        {/* CTA Button ("Start a conversation") & Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', height: '100%', gap: '0.6rem', flexShrink: 0 }} className="header-actions-wrap">
          <button
            onClick={() => onOpenConsultation('Executive Consultation')}
            className="btn btn-primary header-desktop-cta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem',
              padding: '0.6rem 1.35rem',
              fontSize: '0.84rem',
              fontWeight: 700,
              lineHeight: 1,
              borderRadius: 'var(--radius-full)'
            }}
          >
            <span>Start a conversation</span>
            <ArrowRight size={14} />
          </button>

          <style>{`
            @media (max-width: 1024px) {
              .header-desktop-cta,
              .header-actions-wrap .btn {
                display: none !important;
              }
            }
          `}</style>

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
            onClose={() => {
              setActiveMenu(null);
              setIsMenuPinned(false);
            }}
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
              setIsMenuPinned(false);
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
              top: '84px',
              left: 0,
              right: 0,
              bottom: 0,
              height: 'calc(100vh - 84px)',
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
              maxHeight: 'calc(85vh - 84px)',
              overflowY: 'auto',
              zIndex: 999,
              borderTop: '1px solid var(--border-light)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {/* Mobile Link 1: Home */}
              <div className="mobile-item-1">
                <a
                  href={getAppUrl('/')}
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
                  href={getAppUrl('/why-hexalearn')}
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
                  href={getAppUrl('/our-expertise')}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    navigateTo('/our-expertise');
                  }}
                  className={`mobile-nav-item ${(normalizedPath === '/our-expertise' || normalizedPath === '/expertise' || normalizedPath === '/services') ? 'active' : ''}`}
                >
                  <span>Our expertise</span>
                  {(normalizedPath === '/our-expertise' || normalizedPath === '/expertise' || normalizedPath === '/services') && <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-accent)' }} />}
                </a>
              </div>

              {/* Mobile Link 4: Services Accordion */}
              <div className="mobile-item-4">
                <button
                  onClick={() => toggleMobileSection('services')}
                  className={`mobile-nav-item ${(normalizedPath.startsWith('/services') && normalizedPath !== '/services') ? 'active' : ''}`}
                >
                  <span>Services</span>
                  <ChevronDown size={18} style={{ transform: mobileExpandedSection === 'services' ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)', color: 'var(--brand-accent)' }} />
                </button>

                {mobileExpandedSection === 'services' && (
                  <div className="mobile-accordion-panel">
                    {NAV_SERVICES_ARCHITECTURE.map((cat) => {
                      const demoInfo = SERVICE_DEMO_MAP[cat.id];
                      return (
                        <div key={cat.id} style={{ marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid rgba(0, 69, 147, 0.08)' }}>
                          {/* Category Header with Practice Name & Overview Link */}
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '0.35rem 0',
                              marginBottom: '0.45rem'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <div
                                style={{
                                  width: '26px',
                                  height: '26px',
                                  borderRadius: '6px',
                                  backgroundColor: `${cat.accentColor}18`,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                {getCategoryIcon(cat.icon, cat.accentColor, 15)}
                              </div>
                              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--brand-navy-950)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                                {cat.name}
                              </span>
                            </div>

                            <a
                              href={getAppUrl(cat.slug)}
                              onClick={(e) => {
                                e.preventDefault();
                                setIsMobileMenuOpen(false);
                                navigateTo(cat.slug);
                              }}
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                color: 'var(--brand-blue-600)',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.2rem',
                                textDecoration: 'none',
                                padding: '0.2rem 0.5rem',
                                borderRadius: '4px',
                                backgroundColor: 'rgba(0, 69, 147, 0.06)'
                              }}
                            >
                              <span>Overview</span>
                              <ArrowRight size={11} />
                            </a>
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                            {/* 1. Practice Section Landing Page Link */}
                            {/* <a
                              href={getAppUrl(cat.slug)}
                              onClick={(e) => {
                                e.preventDefault();
                                setIsMobileMenuOpen(false);
                                navigateTo(cat.slug);
                              }}
                              className="mobile-sub-link"
                              style={{
                                backgroundColor: 'rgba(0, 69, 147, 0.06)',
                                fontWeight: 700,
                                color: 'var(--brand-navy-950)',
                                borderLeft: `3px solid ${cat.accentColor}`
                              }}
                            >
                              <span style={{ color: cat.accentColor, fontSize: '0.75rem', fontWeight: 800 }}>★</span>
                              <span style={{ flex: 1 }}>{cat.name} Landing Page</span>
                              <ArrowRight size={12} color="var(--brand-blue-600)" />
                            </a> */}

                            {/* 2. Practice Demo Suite Link */}
                            {demoInfo && (
                              <a
                                href={getAppUrl(demoInfo.route)}
                                onClick={(e) => {
                                  e.preventDefault();
                                  setIsMobileMenuOpen(false);
                                  navigateTo(demoInfo.route);
                                }}
                                className="mobile-sub-link"
                                style={{
                                  backgroundColor: 'rgba(62, 143, 42, 0.08)',
                                  fontWeight: 700,
                                  color: 'var(--brand-primary, #3E8F2A)',
                                  borderLeft: '3px solid var(--brand-primary, #3E8F2A)'
                                }}
                              >
                                <Play size={11} fill="var(--brand-primary, #3E8F2A)" color="var(--brand-primary, #3E8F2A)" />
                                <span style={{ flex: 1 }}>{demoInfo.label}</span>
                                <ExternalLink size={11} />
                              </a>
                            )}

                            {/* 3. Sub-Services Capability Links */}
                            {cat.groups.flatMap(g => g.items).map((srv) => (
                              <a
                                key={srv.id}
                                href={getAppUrl(srv.slug)}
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
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Mobile Link 4B: Interactive Demos Dedicated Menu */}
              {/* <div className="mobile-item-demos">
                <button
                  onClick={() => toggleMobileSection('demos')}
                  className={`mobile-nav-item ${normalizedPath.includes('/demos') ? 'active' : ''}`}
                  style={{
                    borderLeft: '3px solid var(--brand-accent, #67C84A)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    <Play size={15} fill="var(--brand-accent, #67C84A)" color="var(--brand-accent, #67C84A)" />
                    <span style={{ fontWeight: 800 }}>Interactive Demos</span>
                    <span
                      style={{
                        fontSize: '0.62rem',
                        fontWeight: 800,
                        backgroundColor: 'rgba(62, 143, 42, 0.15)',
                        color: 'var(--brand-primary, #3E8F2A)',
                        padding: '0.15rem 0.5rem',
                        borderRadius: '9999px',
                        letterSpacing: '0.04em'
                      }}
                    >
                      5 SUITES
                    </span>
                  </div>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: mobileExpandedSection === 'demos' ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                      color: 'var(--brand-accent)'
                    }}
                  />
                </button>

                {mobileExpandedSection === 'demos' && (
                  <div className="mobile-accordion-panel" style={{ borderLeftColor: 'var(--brand-accent, #67C84A)' }}>
                    <a
                      href={getAppUrl('/elearning/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsMobileMenuOpen(false);
                        navigateTo('/elearning/demos');
                      }}
                      className="mobile-sub-link"
                      style={{ fontWeight: 600 }}
                    >
                      <Play size={11} fill="#00d2d4" color="#00d2d4" />
                      <span>eLearning & LXD Demos (30+ Courses)</span>
                    </a>

                    <a
                      href={getAppUrl('/software/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsMobileMenuOpen(false);
                        navigateTo('/software/demos');
                      }}
                      className="mobile-sub-link"
                      style={{ fontWeight: 600 }}
                    >
                      <Play size={11} fill="#004593" color="#004593" />
                      <span>Software Engineering Demos</span>
                    </a>

                    <a
                      href={getAppUrl('/multimedia/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsMobileMenuOpen(false);
                        navigateTo('/multimedia/demos');
                      }}
                      className="mobile-sub-link"
                      style={{ fontWeight: 600 }}
                    >
                      <Play size={11} fill="#04d1d6" color="#04d1d6" />
                      <span>Multimedia & 3D WebGL Demos</span>
                    </a>

                    <a
                      href={getAppUrl('/digital-marketing/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsMobileMenuOpen(false);
                        navigateTo('/digital-marketing/demos');
                      }}
                      className="mobile-sub-link"
                      style={{ fontWeight: 600 }}
                    >
                      <Play size={11} fill="#f59e0b" color="#f59e0b" />
                      <span>Digital Marketing & Growth Playbooks</span>
                    </a>

                    <a
                      href={getAppUrl('/qa/demos')}
                      onClick={(e) => {
                        e.preventDefault();
                        setIsMobileMenuOpen(false);
                        navigateTo('/qa/demos');
                      }}
                      className="mobile-sub-link"
                      style={{ fontWeight: 600 }}
                    >
                      <Play size={11} fill="#10b981" color="#10b981" />
                      <span>QA & Quality Engineering Demos</span>
                    </a>
                  </div>
                )}
              </div> */}

              {/* Mobile Link 5: Industries */}
              <div className="mobile-item-5">
                <a
                  href={getAppUrl('/industries')}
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

              {/* Mobile Link 6: Company Accordion */}
              <div className="mobile-item-6">
                <button
                  onClick={() => toggleMobileSection('company')}
                  className={`mobile-nav-item ${(normalizedPath.startsWith('/company') || normalizedPath.startsWith('/leadership') || normalizedPath.startsWith('/global-reach') || normalizedPath.startsWith('/global-presence')) ? 'active' : ''}`}
                >
                  <span>Company</span>
                  <ChevronDown size={18} style={{ transform: mobileExpandedSection === 'company' ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)', color: 'var(--brand-accent)' }} />
                </button>

                {mobileExpandedSection === 'company' && (
                  <div className="mobile-accordion-panel">
                    <a href={getAppUrl('/company/about')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/about'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>About HexaLearn</a>
                    <a href={getAppUrl('/company/leadership')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/leadership'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>Leadership</a>
                    <a href={getAppUrl('/global-reach')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/global-reach'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>Global client reach</a>
                    <a href={getAppUrl('/company/how-we-work')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/how-we-work'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>How we work</a>
                    <a href={getAppUrl('/company/quality-security')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/quality-security'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>Quality & security</a>
                    <a href={getAppUrl('/company/life-at-hexalearn')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/life-at-hexalearn'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>Life at HexaLearn</a>
                    <a href={getAppUrl('/company/careers')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/company/careers'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>Careers & culture</a>
                  </div>
                )}
              </div>

              {/* Mobile Link 7: Resources Accordion */}
              <div className="mobile-item-7">
                <button
                  onClick={() => toggleMobileSection('resources')}
                  className={`mobile-nav-item ${normalizedPath.startsWith('/resources') || normalizedPath.startsWith('/case-studies') ? 'active' : ''}`}
                >
                  <span>Resources</span>
                  <ChevronDown size={18} style={{ transform: mobileExpandedSection === 'resources' ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)', color: 'var(--brand-accent)' }} />
                </button>

                {mobileExpandedSection === 'resources' && (
                  <div className="mobile-accordion-panel">
                    <a href={getAppUrl('/resources/brochures')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/resources/brochures'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>Practice brochures</a>
                    <a href={getAppUrl('/case-studies')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/case-studies'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>Enterprise case studies</a>
                    <a href="https://blog.hexalearn.com" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>Enterprise Learning Blog</a>
                    <a href={getAppUrl('/resources/glossary')} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); navigateTo('/resources/glossary'); }} className="mobile-sub-link"><span style={{ color: 'var(--brand-accent)' }}>›</span>Industry standards glossary</a>
                  </div>
                )}
              </div>

              {/* Mobile Link 8: Contact */}
              <div className="mobile-item-8">
                <a
                  href={getAppUrl('/contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    navigateTo('/contact');
                  }}
                  className={`mobile-nav-item ${normalizedPath === '/contact' ? 'active' : ''}`}
                >
                  <span>Contact</span>
                  {normalizedPath === '/contact' && <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-accent)' }} />}
                </a>
              </div>

              {/* Mobile CTA: Start a conversation */}
              <div className="mobile-item-9" style={{ paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                <button
                  onClick={() => {
                    onOpenConsultation('Mobile CTA');
                    setIsMobileMenuOpen(false);
                  }}
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '0.9rem 1.5rem', borderRadius: '10px', boxShadow: '0 8px 20px rgba(73, 164, 41, 0.25)' }}
                >
                  <span>Start a conversation</span>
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
