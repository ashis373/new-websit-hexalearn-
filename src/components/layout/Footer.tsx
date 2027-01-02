import React, { useState } from 'react';
import { HexaLearnLogo } from '../ui/HexaLearnLogo';
import {
  NAV_SERVICES_ARCHITECTURE,
  NAV_INDUSTRIES_ARCHITECTURE,
  NAV_RESOURCES_ARCHITECTURE,
  NAV_COMPANY_ARCHITECTURE,
  NAV_SOLUTIONS_ARCHITECTURE,
  NAV_LEGAL_LINKS
} from '../../data/navigation';
import { ArrowRight, ChevronDown, ShieldCheck, Mail, Phone, Globe, ChevronRight, Layers, Sparkles } from 'lucide-react';
import { useBusinessFact } from '../../services/businessFacts';
import { getAppUrl } from '../../services/urlHelper';

interface FooterProps {
  onOpenConsultation?: (topic?: string) => void;
  onNavigate?: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation, onNavigate }) => {
  const yearsFact = useBusinessFact('company.experience_years');

  // Mobile accordion collapse state (allows toggling any section on mobile)
  const [expandedMobileSections, setExpandedMobileSections] = useState<Record<string, boolean>>({});

  const toggleMobileSection = (key: string) => {
    setExpandedMobileSections(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--brand-navy-950, #000c22)',
        color: '#ffffff',
        borderTop: '2px solid rgba(73, 164, 41, 0.35)',
        paddingTop: '4.5rem',
        position: 'relative',
        overflow: 'hidden'
      }}
      aria-label="HexaLearn enterprise mega footer"
    >
      {/* 1. Custom HexaLearn Vortex Contour & Constellation Waves */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: 0.1,
          zIndex: 0,
          overflow: 'hidden'
        }}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="footerWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.8" />
            <stop offset="50%" stopColor="var(--brand-blue-500, #49A429)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="footerWaveGrad2" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="var(--brand-cyan-300, #00d2d4)" stopOpacity="0.6" />
            <stop offset="70%" stopColor="var(--brand-accent, #49A429)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d="M-100,620 C300,580 500,380 900,420 C1200,450 1350,250 1600,200" fill="none" stroke="url(#footerWaveGrad1)" strokeWidth="1.75" />
        <path d="M-100,560 C350,520 580,320 950,360 C1250,390 1400,190 1600,140" fill="none" stroke="url(#footerWaveGrad1)" strokeWidth="1.2" strokeDasharray="6 8" />
        <path d="M-50,700 C400,650 700,480 1100,520 C1300,540 1450,400 1600,340" fill="none" stroke="url(#footerWaveGrad2)" strokeWidth="1.5" />

        <circle cx="850" cy="380" r="140" fill="none" stroke="var(--brand-accent, #49A429)" strokeWidth="1" opacity="0.3" strokeDasharray="4 6" />
        <circle cx="850" cy="380" r="70" fill="none" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1" opacity="0.4" />
        <circle cx="850" cy="380" r="3" fill="var(--brand-accent, #49A429)" opacity="0.8" />
      </svg>

      {/* 2. Ambient Atmosphere Light Flare */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '10%',
          width: '750px',
          height: '750px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--brand-accent, #49A429) 0%, rgba(73, 164, 41, 0.1) 40%, transparent 70%)',
          opacity: 0.15,
          filter: 'blur(100px)',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>

        {/* ========================================================================= */}
        {/* ROW 1: BRAND POSITIONING, COMPANY, INDUSTRIES, ACCELERATORS & RESOURCES  */}
        {/* ========================================================================= */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr',
          gap: '2.5rem',
          paddingBottom: '3.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }} className="footer-top-grid">

          {/* Column 1: Brand & Heritage */}
          <div>
            <div style={{ marginBottom: '1.25rem' }}>
              <HexaLearnLogo variant="light" height={70} />
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              A global partner in eLearning & LXD, software engineering, multimedia, digital growth, and quality assurance, with {yearsFact.display || '15+'} years of experience in enterprise delivery.
            </p>

            {/* Official Certification Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              <img
                src="https://hexalearn.com/wp-content/uploads/2024/05/ISO-logo-9001-2015-1.png"
                alt="ISO 9001:2015 certified"
                style={{ height: '52px', width: 'auto', objectFit: 'contain' }}
                loading="lazy"
              />
              <img
                src="https://hexalearn.com/wp-content/uploads/2024/05/iso_27001_2022.png"
                alt="ISO/IEC 27001:2022 certified"
                style={{ height: '52px', width: 'auto', objectFit: 'contain' }}
                loading="lazy"
              />
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '5px 10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.15)'
                }}
                title="Comodo SSL secured"
              >
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--brand-accent, #49A429)', letterSpacing: '0.04em' }}>
                  🔒 SSL SECURED
                </span>
              </div>
            </div>

            {/* Verified Social Channels */}
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <a
                href="https://www.linkedin.com/company/hexalearn-solutions-private-limited/mycompany/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', transition: 'all 0.2s ease', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                aria-label="LinkedIn"
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0a66c2'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.65 1.65 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.66 1.66 1.66 0 0 0 1.66-1.66c0-.92-.74-1.66-1.66-1.66Z" /></svg>
              </a>
              <a
                href="https://www.facebook.com/Hexalearn"
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', transition: 'all 0.2s ease', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                aria-label="Facebook"
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1877f2'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" /></svg>
              </a>
              <a
                href="https://x.com/hexalearn"
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', transition: 'all 0.2s ease', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                aria-label="X twitter"
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#000000'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              <a
                href="https://www.youtube.com/c/hexalearnsolutions"
                target="_blank"
                rel="noopener noreferrer"
                style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', transition: 'all 0.2s ease', border: '1px solid rgba(255, 255, 255, 0.1)' }}
                aria-label="YouTube"
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#ff0000'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Company & Governance */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.85rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
              Company
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
              <li>
                <a
                  href={getAppUrl('/')}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('/');
                    }
                  }}
                  style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none' }}
                >
                  Enterprise home
                </a>
              </li>
              <li>
                <a
                  href={getAppUrl('/why-hexalearn')}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('/why-hexalearn');
                    }
                  }}
                  style={{ color: 'var(--brand-accent, #49A429)', fontWeight: 700, textDecoration: 'none' }}
                >
                  Why HexaLearn
                </a>
              </li>
              <li>
                <a
                  href={getAppUrl('/our-expertise')}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('/our-expertise');
                    }
                  }}
                  style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none' }}
                >
                  Our expertise
                </a>
              </li>
              {NAV_COMPANY_ARCHITECTURE.map((item) => (
                <li key={item.slug}>
                  <a
                    href={getAppUrl(item.slug)}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(item.slug);
                      }
                    }}
                    style={{ color: 'var(--text-inverse-muted, #94a3b8)', fontWeight: 500, textDecoration: 'none' }}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Industries */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.85rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
              Industries
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
              <li>
                <a
                  href={getAppUrl('/industries')}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('/industries');
                    }
                  }}
                  style={{ color: 'var(--brand-accent, #49A429)', fontWeight: 700, textDecoration: 'none' }}
                >
                  All industries overview
                </a>
              </li>
              {NAV_INDUSTRIES_ARCHITECTURE.map((ind) => (
                <li key={ind.id}>
                  <a
                    href={getAppUrl(ind.slug)}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(ind.slug);
                      }
                    }}
                    style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none' }}
                  >
                    {ind.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Proprietary Accelerators */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.85rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
              Accelerators
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
              {NAV_SOLUTIONS_ARCHITECTURE.map((sol, idx) => (
                <li key={idx}>
                  <a
                    href={getAppUrl(sol.slug)}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        onNavigate(sol.slug);
                      }
                    }}
                    style={{ color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700, textDecoration: 'none' }}
                  >
                    {sol.name}
                  </a>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>
                    {sol.tagline}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Resources & Contact */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.85rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800 }}>
              Resources & reach
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.25rem 0', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
              {NAV_RESOURCES_ARCHITECTURE.map((res, idx) => (
                <li key={idx}>
                  <a
                    href={res.isExternal ? res.slug : getAppUrl(res.slug)}
                    target={res.isExternal ? '_blank' : undefined}
                    rel={res.isExternal ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (!res.isExternal && onNavigate) {
                        e.preventDefault();
                        onNavigate(res.slug);
                      }
                    }}
                    style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none' }}
                  >
                    {res.title} {res.isExternal && <span style={{ fontSize: '0.75rem' }}>↗</span>}
                  </a>
                </li>
              ))}
            </ul>

            <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div>
                <strong style={{ color: '#ffffff' }}>OFFICE LOCATIONS:</strong><br />
                Bhubaneswar & Noida, India
              </div>
              <div>
                <a href="mailto:contact-us@hexalearn.com" style={{ color: 'var(--brand-accent, #49A429)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Mail size={13} />
                  contact-us@hexalearn.com
                </a>
              </div>
              <div>
                <a href="tel:+919938339054" style={{ color: 'var(--brand-accent, #49A429)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Phone size={13} />
                  +91-993-833-9054
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* ROW 2: COMPLETE SERVICES DETAIL DIRECTORY (FULL NESTED SERVICES TREE)     */}
        {/* ========================================================================= */}
        {/* ========================================================================= */}
        {/* ROW 2: COMPLETE SERVICES DETAIL DIRECTORY (FULL NESTED SERVICES TREE)     */}
        {/* ========================================================================= */}
        <div style={{
          paddingTop: '3.5rem',
          paddingBottom: '3.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }} className="footer-services-section">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.25rem', flexWrap: 'wrap', gap: '1rem' }} className="footer-services-header">
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Complete enterprise practice directory
              </div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', margin: '0.25rem 0 0 0' }}>
                All services & specialized engineering practices
              </h3>
            </div>
            <a
              href={getAppUrl('/services')}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/services');
                }
              }}
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                color: 'var(--brand-accent, #49A429)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 1rem',
                borderRadius: '6px',
                backgroundColor: 'rgba(73, 164, 41, 0.12)',
                border: '1px solid rgba(73, 164, 41, 0.3)'
              }}
            >
              <span>Explore all services</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {/* 5-Column Practice & Child Service Matrix (Desktop standard, Mobile accordion) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '2rem'
          }} className="footer-services-grid">
            {NAV_SERVICES_ARCHITECTURE.map((category) => {
              const isExpanded = !!expandedMobileSections[category.id];

              return (
                <div key={category.id} className={`footer-service-column ${isExpanded ? 'is-expanded' : 'is-collapsed'}`} style={{ display: 'flex', flexDirection: 'column' }}>
                  {/* Department Parent Heading */}
                  <div
                    className="footer-category-header"
                    onClick={() => toggleMobileSection(category.id)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleMobileSection(category.id);
                      }
                    }}
                    style={{
                      fontSize: '1rem',
                      fontWeight: 800,
                      color: '#ffffff',
                      textDecoration: 'none',
                      paddingBottom: '0.65rem',
                      marginBottom: '1rem',
                      borderBottom: '2px solid var(--brand-accent, #49A429)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer'
                    }}
                  >
                    <a
                      href={getAppUrl(category.slug)}
                      className="footer-category-title-link"
                      onClick={(e) => {
                        // On mobile, allow clicking text to expand or navigate
                        if (typeof window !== 'undefined' && window.innerWidth <= 768) {
                          e.preventDefault();
                          toggleMobileSection(category.id);
                        } else if (onNavigate) {
                          e.preventDefault();
                          onNavigate(category.slug);
                        }
                      }}
                      style={{ color: '#ffffff', textDecoration: 'none' }}
                      onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-accent, #49A429)'}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}
                    >
                      {category.name}
                    </a>

                    {/* Desktop Right Chevron */}
                    <span className="footer-cat-chevron-desktop">
                      <ChevronRight size={14} color="var(--brand-accent, #49A429)" />
                    </span>

                    {/* Mobile Accordion Toggle Chevron */}
                    <span className="footer-cat-chevron-mobile">
                      <ChevronDown
                        size={16}
                        style={{
                          transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s ease',
                          color: isExpanded ? 'var(--brand-accent, #49A429)' : 'rgba(255, 255, 255, 0.7)'
                        }}
                      />
                    </span>
                  </div>

                  {/* Nested Service Groups & All Child Services (Collapsible on mobile) */}
                  <div className={`footer-service-groups-wrapper ${isExpanded ? 'is-open' : 'is-collapsed'}`}>
                    <div className="footer-service-groups-inner" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      {category.groups.map((group, gIdx) => (
                        <div key={gIdx}>
                          <div style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            color: 'rgba(255, 255, 255, 0.85)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.07em',
                            marginBottom: '0.55rem',
                            paddingBottom: '0.25rem',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.12)'
                          }}>
                            {group.groupName}
                          </div>

                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            {group.items.map((service) => (
                              <li key={service.id}>
                                <a
                                  href={getAppUrl(service.slug)}
                                  onClick={(e) => {
                                    if (onNavigate) {
                                      e.preventDefault();
                                      onNavigate(service.slug);
                                    }
                                  }}
                                  style={{
                                    fontSize: '0.82rem',
                                    color: 'var(--text-inverse-muted, #94a3b8)',
                                    textDecoration: 'none',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.35rem',
                                    transition: 'all 0.18s ease',
                                    lineHeight: 1.35
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.color = 'var(--brand-accent, #49A429)';
                                    e.currentTarget.style.transform = 'translateX(2px)';
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.color = 'var(--text-inverse-muted, #94a3b8)';
                                    e.currentTarget.style.transform = 'none';
                                  }}
                                >
                                  <span>{service.name}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ROW 3: CONVERSION CALLOUT & DIRECT LEADERSHIP INTAKE                      */}
        {/* ========================================================================= */}
        <div style={{
          padding: '2.5rem 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }} className="footer-conversion-bar">
          <div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>
              Have an enterprise challenge that spans learning, engineering, or creative design?
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>
              Let’s bring together the right mix of expertise to achieve your objectives.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenConsultation?.('Enterprise Mega Footer Action')}
              className="btn btn-primary"
              style={{
                padding: '0.75rem 1.65rem',
                fontSize: '0.88rem',
                fontWeight: 800,
                backgroundColor: 'var(--brand-accent, #49A429)',
                borderColor: 'var(--brand-accent, #49A429)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              <span>Talk to HexaLearn</span>
              <ArrowRight size={14} />
            </button>

            <a
              href={getAppUrl('/contact')}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('/contact');
                }
              }}
              className="btn btn-secondary"
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '0.88rem',
                fontWeight: 700,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                borderColor: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '6px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              <span>Direct contact</span>
            </a>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ROW 4: LEGAL, POLICY & SITEMAP UTILITY BAR                                */}
        {/* ========================================================================= */}
        <div style={{
          padding: '2rem 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.825rem',
          color: 'var(--text-inverse-muted, #94a3b8)'
        }}>
          <div>
            © 2011–{Math.max(2027, new Date().getFullYear())} HexaLearn Solutions Private Limited. All Rights Reserved.
          </div>

          <nav aria-label="Legal and utility links" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {NAV_LEGAL_LINKS.map((legal, idx) => {
              const isExternal = legal.url.startsWith('http');
              return (
                <a
                  key={idx}
                  href={isExternal ? legal.url : getAppUrl(legal.url)}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (!isExternal && onNavigate) {
                      e.preventDefault();
                      onNavigate(legal.url);
                    }
                  }}
                  style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none', transition: 'color 0.2s ease' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-inverse-muted, #94a3b8)'}
                >
                  {legal.title}
                </a>
              );
            })}
          </nav>
        </div>

      </div>

      <style>{`
        /* Desktop: Standard view */
        .footer-cat-chevron-desktop {
          display: inline-flex;
          align-items: center;
        }
        .footer-cat-chevron-mobile {
          display: none;
        }
        .footer-service-groups-wrapper {
          display: block;
        }

        @media (max-width: 1200px) {
          .footer-top-grid {
            grid-template-columns: 1fr 1fr 1fr !important;
            gap: 2rem !important;
          }
          .footer-services-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 2rem !important;
          }
        }

        /* Mobile & Tablet Portrait: Collapsible Accordion Services */
        @media (max-width: 768px) {
          .footer-top-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 2rem !important;
          }
          .footer-services-grid {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
          }
          .footer-service-column {
            background-color: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 10px;
            padding: 0 1rem;
            transition: all 0.25s ease;
          }
          .footer-service-column.is-expanded {
            background-color: rgba(255, 255, 255, 0.05);
            border-color: rgba(73, 164, 41, 0.35);
          }
          .footer-category-header {
            margin-bottom: 0 !important;
            padding: 1rem 0 !important;
            border-bottom: none !important;
            user-select: none;
          }
          .footer-service-column.is-expanded .footer-category-header {
            border-bottom: 1px dashed rgba(73, 164, 41, 0.3) !important;
          }
          .footer-cat-chevron-desktop {
            display: none !important;
          }
          .footer-cat-chevron-mobile {
            display: inline-flex !important;
            align-items: center;
          }
          
          /* Smooth CSS Grid Collapse / Expand for Mobile */
          .footer-service-groups-wrapper {
            display: grid !important;
            transition: grid-template-rows 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease !important;
          }
          .footer-service-groups-wrapper.is-collapsed {
            grid-template-rows: 0fr !important;
            opacity: 0 !important;
            pointer-events: none !important;
          }
          .footer-service-groups-wrapper.is-open {
            grid-template-rows: 1fr !important;
            opacity: 1 !important;
            padding: 1rem 0 1.25rem 0 !important;
          }
          .footer-service-groups-inner {
            overflow: hidden !important;
            min-height: 0 !important;
          }

          .footer-conversion-bar {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }

        @media (max-width: 500px) {
          .footer-top-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
};


