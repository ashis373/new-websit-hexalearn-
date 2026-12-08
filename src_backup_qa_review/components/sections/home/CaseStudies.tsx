import React, { useState } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Building2, 
  ShieldCheck, 
  Globe2,
  ChevronLeft, 
  ChevronRight as ChevronRightIcon
} from 'lucide-react';
import { CASE_STUDIES } from '../../../data/content';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';
import { CompanyLogo } from '../../ui/CompanyLogo';
import { APPROVED_CLIENT_ORGANIZATIONS, TOTAL_APPROVED_CLIENT_COUNT } from '../../../data/clientOrganizations';

interface CaseStudiesProps {
  onOpenConsultation: (studyTitle: string) => void;
  onNavigate?: (route: string) => void;
  contentMode?: ContentMode;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ 
  onOpenConsultation,
  onNavigate,
  contentMode = 'balanced'
}) => {
  const caseContent = HOMEPAGE_CONTENT_MODES[contentMode].caseStudies;
  
  // Controlled 8-card rotation window (4 cols x 2 rows) for approved clients
  const [clientPageIndex, setClientPageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(APPROVED_CLIENT_ORGANIZATIONS.length / itemsPerPage);

  React.useEffect(() => {
    // Check user prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches || isPaused) return;

    const timer = setInterval(() => {
      setClientPageIndex((prev) => (prev + 1) % totalPages);
    }, 6000);

    return () => clearInterval(timer);
  }, [totalPages, isPaused]);

  const currentVisibleClients = APPROVED_CLIENT_ORGANIZATIONS.slice(
    clientPageIndex * itemsPerPage,
    (clientPageIndex + 1) * itemsPerPage
  );

  return (
    <section id="case-studies" className="section section-subtle" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Subtle Ambient Glow */}
      <div 
        className="ambient-glow-2"
        style={{
          position: 'absolute',
          top: '20%',
          right: '-5%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--brand-blue-500) 0%, transparent 65%)',
          opacity: 0.1,
          filter: 'blur(85px)',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <ShieldCheck size={14} color="var(--brand-primary)" />
            <span>{caseContent.badge}</span>
          </div>
          <h2 className="section-title">
            {caseContent.title}
          </h2>
          <p className="section-description">
            {caseContent.description}
          </p>
        </div>

        {/* 3 Featured Enterprise Case Study Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem',
          marginBottom: '3.5rem'
        }} className="case-studies-grid">
          {CASE_STUDIES.slice(0, 3).map((study) => (
            <div 
              key={study.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2rem 1.75rem',
                backgroundColor: '#ffffff',
                border: '1.5px solid var(--border-light)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: '0 4px 20px rgba(0, 45, 120, 0.05)',
                position: 'relative'
              }}
            >
              <div>
                {/* Sector & Location Metadata */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    color: 'var(--brand-blue-600)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em'
                  }}>
                    {study.sector}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <MapPin size={13} color="var(--brand-blue-600)" />
                    <span>{study.location}</span>
                  </div>
                </div>

                {/* Client Name */}
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-blue-600)', marginBottom: '0.4rem' }}>
                  {study.client}
                </div>

                {/* Title */}
                <h3 style={{ fontSize: '1.3rem', color: 'var(--brand-navy-950)', marginBottom: '1rem', lineHeight: 1.3, fontWeight: 700 }}>
                  {study.title}
                </h3>

                {/* Challenge Summary */}
                <div style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.85rem 1rem',
                  marginBottom: '1.25rem',
                  border: '1px solid var(--border-light)'
                }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Enterprise Challenge:
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                    {study.challenge}
                  </p>
                </div>

                {/* Solution Summary */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-navy-900)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                    HexaLearn Synthesized Delivery:
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                    {study.solution}
                  </p>
                </div>

                {/* Key Capability Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                  {study.capabilities.map((cap, tIdx) => (
                    <span 
                      key={tIdx}
                      style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--bg-secondary)',
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        border: '1px solid var(--border-light)'
                      }}
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Metric & Outcome Box */}
              <div>
                <div style={{
                  padding: '1rem 1.15rem',
                  borderRadius: 'var(--radius-lg)',
                  background: 'linear-gradient(135deg, rgba(73, 164, 41, 0.08) 0%, rgba(0, 69, 147, 0.05) 100%)',
                  border: '1px solid rgba(73, 164, 41, 0.25)',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}>
                  <CheckCircle2 size={20} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-primary)', textTransform: 'uppercase' }}>
                      Audited Result
                    </div>
                    <div style={{ fontSize: '0.925rem', fontWeight: 700, color: 'var(--brand-navy-950)', lineHeight: 1.3 }}>
                      {study.outcome}
                    </div>
                  </div>
                </div>

                {/* Action Link */}
                <button
                  onClick={() => {
                    const slugMap: Record<string, string> = {
                      'amazon-atrops': '/case-studies/amazon-systems-training-atrops',
                      'ikea-300-course-conversion': '/case-studies/ikea-300-course-conversion',
                      'navala-travel-health': '/case-studies/navala-travel-health',
                      'usc-responsive-learning': '/case-studies/usc-responsive-learning-dominknow',
                      'automotive-dms-ui': '/case-studies/automotive-dealer-management-software'
                    };
                    const targetRoute = slugMap[study.id] || `/case-studies/${study.id}`;
                    if (onNavigate) {
                      onNavigate(targetRoute);
                    } else {
                      onOpenConsultation(`Case Study: ${study.title}`);
                    }
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '0.65rem 0',
                    borderTop: '1px solid var(--border-light)',
                    color: 'var(--brand-blue-600)',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    backgroundColor: 'transparent',
                    border: 'none',
                    borderTopWidth: '1px',
                    borderTopStyle: 'solid',
                    borderTopColor: 'var(--border-light)',
                    cursor: 'pointer'
                  }}
                >
                  <span>View Case Study →</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Global Impact Summary Bar */}
        <div style={{
          backgroundColor: '#ffffff',
          border: '1.5px solid var(--border-light)',
          borderRadius: 'var(--radius-xl)',
          padding: '1.75rem 2.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem',
          marginBottom: '4rem',
          boxShadow: 'var(--shadow-md)'
        }} className="case-impact-bar">
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
              15+
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-navy-950)', marginTop: '0.35rem' }}>
              Years Enterprise Delivery
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Continuous organizational heritage
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
              120+
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-navy-950)', marginTop: '0.35rem' }}>
              Enterprise Clients
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Across 12 global industries
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
              99.2%
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-navy-950)', marginTop: '0.35rem' }}>
              On-Time Acceptance Rate
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Verified milestone gating
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
              100%
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-navy-950)', marginTop: '0.35rem' }}>
              Client IP Ownership
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Zero vendor lock-in guarantee
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* FINALIZED CLIENT TRUSTED ORGANIZATIONS SHOWCASE                           */}
        {/* ========================================================================= */}
        <div style={{
          marginTop: '4rem',
          paddingTop: '3.5rem',
          borderTop: '1px solid var(--border-light)',
          position: 'relative'
        }}>
          {/* Headline Header */}
          <div style={{
            textAlign: 'center',
            maxWidth: '850px',
            margin: '0 auto 2.25rem',
            position: 'relative',
            zIndex: 1
          }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.8rem',
              fontWeight: 800,
              color: 'var(--brand-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginBottom: '0.6rem'
            }}>
              <Building2 size={14} color="var(--brand-primary)" />
              <span>Trusted by organizations worldwide</span>
            </div>

            <h3 style={{
              fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
              fontWeight: 800,
              color: 'var(--brand-navy-950)',
              letterSpacing: '-0.02em',
              margin: '0 0 0.6rem',
              lineHeight: 1.2
            }}>
              Organizations served across global industries and markets
            </h3>

            <p style={{
              fontSize: '0.95rem',
              color: 'var(--text-secondary)',
              margin: '0 0 1.25rem',
              lineHeight: 1.55
            }}>
              Enterprise learning, technology and digital delivery for organizations around the world.
            </p>
          </div>

          {/* Curated Enterprise Organizations 4x2 Showcase */}
          <div 
            style={{
              position: 'relative',
              maxWidth: '1160px',
              margin: '0 auto 1.75rem',
              zIndex: 1
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1.25rem',
                alignItems: 'stretch'
              }}
              className="trust-clients-grid"
            >
              {currentVisibleClients.map((client) => {
                const accentColor = client.accent || 'var(--brand-primary)';

                return (
                  <div
                    key={client.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '1.75rem 1.25rem 1.25rem',
                      backgroundColor: '#ffffff',
                      borderRadius: '16px',
                      border: '1.5px solid rgba(0, 69, 147, 0.11)',
                      boxShadow: '0 4px 20px rgba(0, 45, 120, 0.04)',
                      position: 'relative',
                      transition: 'all 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
                      minHeight: '168px',
                      overflow: 'hidden'
                    }}
                    className="trust-client-item"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.borderColor = accentColor;
                      e.currentTarget.style.boxShadow = `0 16px 36px rgba(0, 45, 120, 0.1), 0 0 28px ${accentColor}28`;
                      const flare = e.currentTarget.querySelector('.corner-aurora-flare') as HTMLElement;
                      if (flare) {
                        flare.style.opacity = '0.95';
                        flare.style.transform = 'scale(1.2)';
                      }
                      const lightBar = e.currentTarget.querySelector('.corner-light-bar') as HTMLElement;
                      if (lightBar) {
                        lightBar.style.opacity = '1';
                        lightBar.style.transform = 'scaleX(1)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.11)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 45, 120, 0.04)';
                      const flare = e.currentTarget.querySelector('.corner-aurora-flare') as HTMLElement;
                      if (flare) {
                        flare.style.opacity = '0.45';
                        flare.style.transform = 'scale(1)';
                      }
                      const lightBar = e.currentTarget.querySelector('.corner-light-bar') as HTMLElement;
                      if (lightBar) {
                        lightBar.style.opacity = '0.35';
                        lightBar.style.transform = 'scaleX(0.7)';
                      }
                    }}
                  >
                    {/* Atmospheric Top-Right Aurora Spread Glow */}
                    <div 
                      className="corner-aurora-flare"
                      style={{
                        position: 'absolute',
                        top: '-25px',
                        right: '-25px',
                        width: '110px',
                        height: '110px',
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${accentColor} 0%, ${accentColor}33 45%, transparent 70%)`,
                        filter: 'blur(16px)',
                        opacity: 0.45,
                        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                        pointerEvents: 'none',
                        zIndex: 0
                      }}
                    />

                    {/* Sophisticated Diagonal Prismatic Light Blade */}
                    <div 
                      className="corner-light-bar"
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: '42px',
                        height: '3px',
                        background: `linear-gradient(to left, ${accentColor}, transparent)`,
                        borderRadius: '0 14px 0 0',
                        opacity: 0.35,
                        transform: 'scaleX(0.7)',
                        transformOrigin: 'right',
                        transition: 'all 0.3s ease',
                        pointerEvents: 'none',
                        zIndex: 1
                      }}
                    />

                    {/* Subtle Engineering Matrix Background */}
                    <div 
                      style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundImage: `
                          linear-gradient(to right, rgba(0, 69, 147, 0.035) 1px, transparent 1px),
                          linear-gradient(to bottom, rgba(0, 69, 147, 0.035) 1px, transparent 1px)
                        `,
                        backgroundSize: '16px 16px',
                        pointerEvents: 'none',
                        zIndex: 0
                      }}
                    />

                    {/* Full Vibrant Color Logo */}
                    <div style={{
                      height: '76px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '100%',
                      position: 'relative',
                      zIndex: 1
                    }}>
                      <CompanyLogo name={client.name} logoFile={client.logoFile} isDark={false} />
                    </div>

                    {/* Clean Category Label with Micro Verified Dot */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px',
                      fontSize: '0.74rem',
                      color: 'var(--text-muted)',
                      fontWeight: 600,
                      letterSpacing: '0.02em',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: '100%',
                      marginTop: '0.75rem',
                      paddingTop: '0.5rem',
                      borderTop: '1px solid rgba(0, 18, 56, 0.06)',
                      width: '100%',
                      textAlign: 'center',
                      position: 'relative',
                      zIndex: 1
                    }}>
                      <span style={{
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        backgroundColor: accentColor,
                        flexShrink: 0
                      }} />
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {client.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Carousel Manual Pagination Controls */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              marginTop: '1.75rem'
            }}>
              <button
                onClick={() => setClientPageIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1))}
                aria-label="Previous client partners set"
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.2s ease',
                  color: 'var(--brand-navy-950)'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--brand-blue-600)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-light)'; }}
              >
                <ChevronLeft size={16} />
              </button>

              <div style={{ display: 'flex', gap: '6px' }}>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setClientPageIndex(i)}
                    aria-label={`Go to client partner page ${i + 1}`}
                    style={{
                      width: clientPageIndex === i ? '24px' : '8px',
                      height: '8px',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: clientPageIndex === i ? 'var(--brand-blue-600)' : 'var(--border-light)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      padding: 0
                    }}
                  />
                ))}
              </div>

              <button
                onClick={() => setClientPageIndex((prev) => (prev + 1) % totalPages)}
                aria-label="Next client partners set"
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.2s ease',
                  color: 'var(--brand-navy-950)'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--brand-blue-600)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-light)'; }}
              >
                <ChevronRightIcon size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Global Delivery Credibility Footer */}
        <div style={{
          backgroundColor: '#ffffff',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem 1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginTop: '2.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
            <Globe2 size={20} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--brand-navy-950)' }}>
              All client engagements are protected by strict bilateral NDAs, secure Git repositories, and ISO 27001-certified data governance.
            </span>
          </div>
          <button
            onClick={() => onNavigate ? onNavigate('/case-studies') : onOpenConsultation('View All Case Studies')}
            style={{
              fontSize: '0.875rem',
              fontWeight: 700,
              color: 'var(--brand-blue-600)',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: 0
            }}
          >
            <span>Explore Full Case Study Archive</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .case-studies-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .case-impact-bar {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
            padding: 1.5rem !important;
          }
          .trust-clients-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1rem !important;
          }
        }
        @media (max-width: 640px) {
          .case-impact-bar {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .trust-clients-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
