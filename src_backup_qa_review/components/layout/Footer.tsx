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

interface FooterProps {
  onOpenConsultation?: (topic?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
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
      aria-label="HexaLearn Enterprise Mega Footer"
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
          zIndex: 0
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
              Global learning technology, cloud software engineering, 3D simulation, and certified quality solutions partner. 15+ years of high-consequence enterprise delivery.
            </p>

            {/* Official Certification Badges */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              <img
                src="https://hexalearn.com/wp-content/uploads/2024/05/ISO-logo-9001-2015-1.png"
                alt="ISO 9001:2015 Certified"
                style={{ width: '38px', height: '38px', objectFit: 'contain' }}
                loading="lazy"
              />
              <img
                src="https://hexalearn.com/wp-content/uploads/2024/05/iso_27001_2022.png"
                alt="ISO 27001:2022 Certified"
                style={{ width: '38px', height: '38px', objectFit: 'contain' }}
                loading="lazy"
              />
              <div 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '4px 10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.15)'
                }}
                title="Comodo SSL Secured"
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
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.65 1.65 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.66 1.66 1.66 0 0 0 1.66-1.66c0-.92-.74-1.66-1.66-1.66Z"/></svg>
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
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z"/></svg>
              </a>
              <a 
                href="https://x.com/hexalearn" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', transition: 'all 0.2s ease', border: '1px solid rgba(255, 255, 255, 0.1)' }} 
                aria-label="X Twitter"
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#000000'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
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
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Company & Governance */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.9rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 800 }}>
              Company
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
              <li><a href="/" style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none' }}>Enterprise Home</a></li>
              <li><a href="/why-hexalearn" style={{ color: 'var(--brand-accent, #49A429)', fontWeight: 700, textDecoration: 'none' }}>Why HexaLearn</a></li>
              <li><a href="/our-expertise" style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none' }}>Our Expertise</a></li>
              {NAV_COMPANY_ARCHITECTURE.map((item) => (
                <li key={item.slug}>
                  <a href={item.slug} style={{ color: item.slug === '/contact' ? 'var(--brand-cyan-300, #00d2d4)' : 'var(--text-inverse-muted, #94a3b8)', fontWeight: item.slug === '/contact' ? 700 : 500, textDecoration: 'none' }}>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Industries */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.9rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 800 }}>
              Industries
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
              <li><a href="/industries" style={{ color: '#ffffff', fontWeight: 700, textDecoration: 'none' }}>All Industries Overview</a></li>
              {NAV_INDUSTRIES_ARCHITECTURE.map((ind) => (
                <li key={ind.id}>
                  <a href={ind.slug} style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none' }}>
                    {ind.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Proprietary Accelerators */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.9rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 800 }}>
              Accelerators
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
              {NAV_SOLUTIONS_ARCHITECTURE.map((sol, idx) => (
                <li key={idx}>
                  <a href={sol.slug} style={{ color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700, textDecoration: 'none' }}>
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
            <h4 style={{ color: '#ffffff', fontSize: '0.9rem', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 800 }}>
              Resources & Reach
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.25rem 0', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
              {NAV_RESOURCES_ARCHITECTURE.map((res, idx) => (
                <li key={idx}>
                  <a
                    href={res.slug}
                    target={res.isExternal ? '_blank' : undefined}
                    rel={res.isExternal ? 'noopener noreferrer' : undefined}
                    style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none' }}
                  >
                    {res.title} {res.isExternal && <span style={{ fontSize: '0.75rem' }}>↗</span>}
                  </a>
                </li>
              ))}
            </ul>

            <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '0.85rem' }}>
              <strong style={{ color: '#ffffff' }}>Headquarters & Centers:</strong><br />
              Bhubaneswar & Noida, India<br />
              <a href="mailto:contact-us@hexalearn.com" style={{ color: 'var(--brand-accent, #49A429)', textDecoration: 'none' }}>contact-us@hexalearn.com</a>
            </div>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* ROW 2: COMPLETE SERVICES DETAIL DIRECTORY (FULL NESTED SERVICES TREE)     */}
        {/* ========================================================================= */}
        <div style={{
          paddingTop: '3.5rem',
          paddingBottom: '3.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                COMPLETE ENTERPRISE PRACTICE DIRECTORY
              </div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', margin: '0.25rem 0 0 0' }}>
                All Services & Specialized Engineering Practices
              </h3>
            </div>
            <a 
              href="/services" 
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
              <span>Explore All Services Overview</span>
              <ArrowRight size={14} />
            </a>
          </div>

          {/* 5-Column Practice & Child Service Matrix */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '2rem'
          }} className="footer-services-grid">
            {NAV_SERVICES_ARCHITECTURE.map((category) => (
              <div key={category.id} style={{ display: 'flex', flexDirection: 'column' }}>
                {/* Department Parent Heading */}
                <a 
                  href={category.slug}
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
                    justifyContent: 'space-between'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-accent, #49A429)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}
                >
                  <span>{category.name}</span>
                  <ChevronRight size={14} color="var(--brand-accent, #49A429)" />
                </a>

                {/* Nested Service Groups & All Child Services */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {category.groups.map((group, gIdx) => (
                    <div key={gIdx}>
                      <div style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        color: 'rgba(255, 255, 255, 0.45)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '0.45rem'
                      }}>
                        {group.groupName}
                      </div>

                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        {group.items.map((service) => (
                          <li key={service.id}>
                            <a
                              href={service.slug}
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
                              {service.badge && (
                                <span style={{
                                  fontSize: '0.6rem',
                                  fontWeight: 700,
                                  padding: '0.05rem 0.35rem',
                                  borderRadius: '3px',
                                  backgroundColor: 'rgba(73, 164, 41, 0.15)',
                                  color: 'var(--brand-accent, #49A429)',
                                  letterSpacing: '0.02em'
                                }}>
                                  {service.badge}
                                </span>
                              )}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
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
              Let's assemble the right multidisciplinary pod around your objectives.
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
              href="/contact"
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
              <span>Direct Contact</span>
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
            © 2011–2026 HexaLearn Solutions Private Limited. All Rights Reserved.
          </div>
          
          <nav aria-label="Legal and utility links" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {NAV_LEGAL_LINKS.map((legal, idx) => (
              <a 
                key={idx}
                href={legal.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ color: 'var(--text-inverse-muted, #94a3b8)', textDecoration: 'none', transition: 'color 0.2s ease' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-inverse-muted, #94a3b8)'}
              >
                {legal.title}
              </a>
            ))}
          </nav>
        </div>

      </div>

      <style>{`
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
        @media (max-width: 768px) {
          .footer-top-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 2rem !important;
          }
          .footer-services-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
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


