import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Building2,
  ShieldCheck,
  Globe2,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  ChevronDown
} from 'lucide-react';
import { CASE_STUDIES } from '../../../data/content';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';
import { CompanyLogo } from '../../ui/CompanyLogo';
import { APPROVED_CLIENT_ORGANIZATIONS } from '../../../data/clientOrganizations';
import { useBusinessFact } from '../../../services/businessFacts';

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
  const yearsFact = useBusinessFact('company.experience_years');
  const clientsFact = useBusinessFact('company.enterprise_clients');
  const ipFact = useBusinessFact('legal.client_ip_ownership');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  // Responsive rotation window: 8 cards on desktop (4x2), 4 cards on mobile (2x2)
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth <= 640;
    }
    return false;
  });

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const [clientPageIndex, setClientPageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const itemsPerPage = isMobile ? 4 : 8;
  const totalPages = Math.ceil(APPROVED_CLIENT_ORGANIZATIONS.length / itemsPerPage);

  // Reset page index if out of bounds on resize
  React.useEffect(() => {
    if (clientPageIndex >= totalPages) {
      setClientPageIndex(0);
    }
  }, [totalPages, clientPageIndex]);

  // Mobile accordion state for featured case studies (first one open by default)
  const [expandedCases, setExpandedCases] = useState<Record<string, boolean>>({
    [CASE_STUDIES[0].id]: true
  });

  const toggleCase = (id: string) => {
    setExpandedCases(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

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
          {CASE_STUDIES.slice(0, 3).map((study, idx) => {
            const isExpanded = !!expandedCases[study.id];

            return (
              <div
                key={study.id}
                className={`case-study-card ${isExpanded ? 'is-expanded' : 'is-collapsed'}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '2rem 1.75rem',
                  backgroundColor: '#ffffff',
                  border: isExpanded ? '1.5px solid rgba(0, 69, 147, 0.28)' : '1.5px solid var(--border-light)',
                  borderRadius: 'var(--radius-xl)',
                  boxShadow: isExpanded ? '0 8px 24px rgba(0, 45, 120, 0.08)' : '0 4px 20px rgba(0, 45, 120, 0.05)',
                  position: 'relative',
                  transition: 'border-color 0.25s ease, box-shadow 0.25s ease'
                }}
              >
                {/* Mobile clickable header banner / desktop static header */}
                <div
                  className="case-study-header"
                  onClick={() => toggleCase(study.id)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleCase(study.id);
                    }
                  }}
                >
                  {/* Top Bar: Sector Tag (Line 1) and Right-Aligned Toggle Arrow */}
                  <div className="case-meta-top-row">
                    <span className="case-study-sector-tag" style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'rgba(0, 69, 147, 0.08)',
                      color: 'var(--brand-blue-600)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      display: 'inline-block'
                    }}>
                      {study.sector}
                    </span>

                    <div className="case-meta-right-action">
                      <div className="case-study-location-desktop" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)'
                      }}>
                        <MapPin size={13} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
                        <span>{study.location}</span>
                      </div>

                      {/* Clean Right-Aligned Chevron for Mobile */}
                      <div className="case-toggle-arrow" aria-hidden="true">
                        <ChevronDown
                          size={18}
                          style={{
                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                            color: isExpanded ? 'var(--brand-primary)' : 'var(--brand-navy-900)'
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Line 2 on Mobile: Location tag */}
                  <div className="case-study-location-mobile">
                    <MapPin size={12} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
                    <span>{study.location}</span>
                  </div>

                  {/* Title */}
                  <h3 className="case-study-title" style={{
                    fontSize: '1.25rem',
                    color: 'var(--brand-navy-950)',
                    marginBottom: '0.75rem',
                    lineHeight: 1.35,
                    fontWeight: 700
                  }}>
                    {study.title}
                  </h3>
                </div>

                {/* Collapsible Content Area */}
                <div className={`case-study-collapsible ${isExpanded ? 'is-open' : 'is-collapsed'}`}>
                  <div className="case-study-collapsible-inner">
                    {/* Challenge Summary */}
                    <div style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.85rem 1rem',
                      marginBottom: '1.25rem',
                      border: '1px solid var(--border-light)'
                    }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Enterprise challenge:</div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                        {study.challenge}
                      </p>
                    </div>

                    {/* Solution Summary */}
                    <div style={{ marginBottom: '1.25rem' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-navy-900)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>HexaLearn synthesized delivery:</div>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.55 }}>
                        {study.solution}
                      </p>
                    </div>

                    {/* Key Capability Tags */}
                    <div className="case-study-tags-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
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

                    {/* Bottom Metric & Outcome Box */}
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
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-primary)', textTransform: 'uppercase' }}>Audited result</div>
                        <div style={{ fontSize: '0.925rem', fontWeight: 700, color: 'var(--brand-navy-950)', lineHeight: 1.3 }}>
                          {study.outcome}
                        </div>
                      </div>
                    </div>

                    {/* Action Link */}
                    <div className="case-study-action-row">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          const slugMap: Record<string, string> = {
                            'amazon-atrops': '/case-studies/systems-training-employee-onboarding',
                            'ikea-300-course-conversion': '/case-studies/300-course-conversion-retail',
                            'navala-travel-health': '/case-studies/travel-healthcare-coordination-platform',
                            'usc-responsive-learning': '/case-studies/responsive-courses-dominknow-one',
                            'automotive-dms-ui': '/case-studies/automotive-dealer-management-software',
                            'vaasa-exed-lms-customization': '/case-studies/executive-education-lms-customization',
                            'upliftk12-math-gamified-learning': '/case-studies/elementary-math-gamified-learning',
                            'greatminds-edulastic-transformation': '/case-studies/k12-assessment-question-transformation',
                            'committee-for-children-contentful-migration': '/case-studies/out-of-school-activities-contentful-migration',
                            'hcl-training-modernization-elearning': '/case-studies/unstructured-training-modernization-elearning'
                          };
                          const targetRoute = slugMap[study.id] || `/case-studies/${study.id}`;
                          if (onNavigate) {
                            onNavigate(targetRoute);
                          } else {
                            onOpenConsultation(`Case Study: ${study.title}`);
                          }
                        }}
                        className="case-study-btn"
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
                        <span>View case study</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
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
          boxShadow: 'var(--shadow-md)',
          position: 'relative',
          overflow: 'hidden'
        }} className="case-impact-bar">
          {/* Subtle Engineering Matrix Background for Mobile */}
          <div
            className="case-impact-matrix-bg"
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `
                linear-gradient(to right, rgba(0, 69, 147, 0.04) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0, 69, 147, 0.04) 1px, transparent 1px)
              `,
              backgroundSize: '18px 18px',
              pointerEvents: 'none',
              zIndex: 0
            }}
          />

          {/* Plus Cross Disappearing Separator Lines (Horizontal & Vertical Center Dividers) */}
          <div className="case-impact-plus-divider-h" aria-hidden="true" />
          <div className="case-impact-plus-divider-v" aria-hidden="true" />

          <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }} className="case-impact-stat-item">
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
              {yearsFact.display || '15+'}
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-navy-950)', marginTop: '0.35rem' }}>
              Years of enterprise delivery
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Continuous organizational heritage
            </div>
          </div>

          <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }} className="case-impact-stat-item">
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
              {clientsFact.display || '120+'}
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-navy-950)', marginTop: '0.35rem' }}>
              Enterprise clients
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Across 12 global industries
            </div>
          </div>

          <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }} className="case-impact-stat-item">
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
              99.2%
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-navy-950)', marginTop: '0.35rem' }}>
              On-time acceptance rate
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Verified milestone gating
            </div>
          </div>

          <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }} className="case-impact-stat-item">
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--brand-primary)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
              {ipFact.value ? `${ipFact.value}%` : '100%'}
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-navy-950)', marginTop: '0.35rem' }}>
              Intellectual property ownership
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Zero partner lock-in guarantee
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
          {/* Headline Header - Standardized across all sections */}
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div className="badge-pill">
              <Building2 size={14} color="var(--brand-primary)" />
              <span>Trusted by organizations worldwide</span>
            </div>

            <h3 className="section-title" style={{ color: 'var(--brand-navy-950)' }}>
              Organizations served across global industries and markets
            </h3>

            <p className="section-description">
              Enterprise learning, technology, and digital delivery for organizations around the world.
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
                    <div className="trust-client-logo-wrap" style={{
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
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      gap: '6px',
                      fontSize: '0.74rem',
                      color: 'var(--text-muted)',
                      fontWeight: 600,
                      letterSpacing: '0.015em',
                      width: '100%',
                      marginTop: '0.75rem',
                      paddingTop: '0.5rem',
                      borderTop: '1px solid rgba(0, 18, 56, 0.06)',
                      textAlign: 'center',
                      position: 'relative',
                      zIndex: 1,
                      minHeight: '34px',
                      lineHeight: 1.35
                    }}>
                      <span style={{
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        backgroundColor: accentColor,
                        flexShrink: 0,
                        marginTop: '5.5px'
                      }} />
                      <span style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textAlign: 'center',
                        lineHeight: 1.35
                      }}>
                        {client.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* DESKTOP PAGINATION: [ < Prev ] [ All Dots in middle ] [ Next > ] */}
            <div className="trust-pagination-desktop">
              <button
                onClick={() => setClientPageIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1))}
                aria-label="Previous client partners set"
                className="trust-desktop-arrow"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="trust-desktop-dots">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setClientPageIndex(i)}
                    aria-label={`Go to client partner page ${i + 1}`}
                    className={`trust-desktop-dot ${clientPageIndex === i ? 'active' : ''}`}
                    style={{
                      width: clientPageIndex === i ? '24px' : '8px',
                      height: '8px',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: clientPageIndex === i ? 'var(--brand-primary)' : 'rgba(0, 69, 147, 0.2)',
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
                className="trust-desktop-arrow"
              >
                <ChevronRightIcon size={16} />
              </button>
            </div>

            {/* MOBILE ONLY PAGINATION: [ Prev ] [ Next ] buttons centered ABOVE all circles */}
            <div className="trust-pagination-mobile">
              <div className="trust-mobile-arrows">
                <button
                  onClick={() => setClientPageIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1))}
                  aria-label="Previous client partners set"
                  className="trust-mobile-btn"
                >
                  <ArrowLeft size={15} />
                  <span>Prev</span>
                </button>

                <button
                  onClick={() => setClientPageIndex((prev) => (prev + 1) % totalPages)}
                  aria-label="Next client partners set"
                  className="trust-mobile-btn"
                >
                  <span>Next</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="trust-mobile-dots">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setClientPageIndex(i)}
                    aria-label={`Go to client partner page ${i + 1}`}
                    className={`trust-mobile-dot ${clientPageIndex === i ? 'active' : ''}`}
                  />
                ))}
              </div>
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
            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--brand-navy-950)' }}>All client engagements are protected by strict mutual NDAs, secure Git repositories, and {iso27001Fact.display || 'ISO/IEC 27001:2022'} data governance.</span>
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
            <span>Explore full case study archive</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <style>{`
        /* Desktop & Tablet standard styling */
        .case-study-card {
          transform: translateZ(0);
          will-change: border-color, box-shadow;
        }
        .case-study-card:hover {
          border-color: rgba(0, 69, 147, 0.35) !important;
          box-shadow: 0 12px 32px rgba(0, 45, 120, 0.08) !important;
        }

        .case-meta-top-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }
        .case-study-sector-tag {
          white-space: nowrap;
        }
        .case-study-location-desktop {
          white-space: nowrap;
          flex-shrink: 0;
        }
        @media (min-width: 1025px) {
          .case-studies-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
            grid-template-rows: auto auto auto auto auto auto !important;
            column-gap: 2rem !important;
            row-gap: 0 !important;
            align-items: stretch !important;
          }
          .case-studies-grid .case-study-card {
            display: grid !important;
            grid-row: 1 / 7 !important;
            grid-template-rows: subgrid !important;
            row-gap: 0 !important;
          }
          .case-studies-grid .case-study-collapsible,
          .case-studies-grid .case-study-collapsible-inner {
            display: contents !important;
          }
          .case-studies-grid .case-study-header {
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-start !important;
          }
          .case-studies-grid .case-study-tags-row {
            align-self: start !important;
          }
          .case-studies-grid .case-study-action-row {
            align-self: end !important;
          }
        }
        .case-meta-right-action {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .case-study-location-desktop {
          display: inline-flex !important;
        }
        .case-study-location-mobile {
          display: none;
        }
        .case-study-client-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.4rem;
        }
        .case-toggle-arrow {
          display: none;
        }
        .case-study-collapsible {
          display: block;
        }

        /* Desktop & Tablet Pagination: [ < Prev Arrow ] [ Dots in Middle ] [ Next Arrow > ] */
        .trust-pagination-desktop {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          margin-top: 2rem;
        }
        .trust-desktop-arrow {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: #ffffff;
          border: 1.5px solid var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--brand-navy-950);
          transition: all 0.2s ease;
          box-shadow: var(--shadow-sm);
        }
        .trust-desktop-arrow:hover {
          border-color: var(--brand-blue-600);
          color: var(--brand-blue-600);
          transform: scale(1.05);
        }
        .trust-desktop-dots {
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .trust-desktop-dot {
          height: 8px;
          border-radius: var(--radius-full);
          border: none;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          padding: 0;
        }

        /* Hide mobile pagination on desktop/tablet */
        .trust-pagination-mobile {
          display: none;
        }

        .case-impact-plus-divider-h,
        .case-impact-plus-divider-v {
          display: none;
        }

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

        /* Mobile specific innovation and hierarchy */
        @media (max-width: 640px) {
          .case-studies-grid {
            gap: 0.85rem !important;
            margin-bottom: 2.25rem !important;
          }
          .case-studies-grid .case-study-card {
            padding: 1.15rem 1rem !important;
            cursor: pointer;
            border-radius: var(--radius-lg) !important;
            background-color: #ffffff !important;
            transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1) !important;
          }
          .case-studies-grid .case-study-card.is-expanded {
            background: linear-gradient(180deg, #ffffff 0%, rgba(248, 250, 252, 0.7) 100%) !important;
            border-color: rgba(0, 69, 147, 0.3) !important;
            box-shadow: 0 8px 24px rgba(0, 45, 120, 0.08) !important;
          }
          .case-studies-grid .case-study-card.is-collapsed {
            border-color: var(--border-light) !important;
            box-shadow: 0 2px 8px rgba(0, 45, 120, 0.03) !important;
          }
          
          .case-study-header {
            outline: none;
            user-select: none;
          }
          
          /* Top row: Sector badge on left, Chevron arrow on right */
          .case-meta-top-row {
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            gap: 0.75rem !important;
            margin-bottom: 0.45rem !important;
          }
          
          .case-study-sector-tag {
            font-size: 0.68rem !important;
            padding: 0.22rem 0.65rem !important;
            max-width: calc(100% - 44px) !important;
            white-space: normal !important;
            line-height: 1.35 !important;
            letter-spacing: 0.03em !important;
          }

          .badge-pill {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 0.45rem !important;
            vertical-align: middle !important;
            white-space: nowrap !important;
            font-size: clamp(0.68rem, 2.8vw, 0.78rem) !important;
            padding: 0.3rem 0.75rem !important;
          }
          .badge-pill svg {
            flex-shrink: 0 !important;
            margin: 0 !important;
            display: inline-block !important;
            vertical-align: middle !important;
          }
          .badge-pill span {
            line-height: 1 !important;
            display: inline-block !important;
            vertical-align: middle !important;
            white-space: nowrap !important;
          }

          /* Hide desktop inline location, show dedicated line 2 location */
          .case-study-location-desktop {
            display: none !important;
          }
          .case-study-location-mobile {
            display: inline-flex !important;
            align-items: center !important;
            gap: 0.35rem !important;
            font-size: 0.78rem !important;
            color: var(--text-muted) !important;
            margin-bottom: 0.65rem !important;
            font-weight: 500 !important;
            line-height: 1 !important;
          }
          .case-study-location-mobile svg {
            flex-shrink: 0 !important;
            display: inline-block !important;
            vertical-align: middle !important;
          }

          /* Clean, simple right-aligned toggle arrow */
          .case-toggle-arrow {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            width: 32px !important;
            height: 32px !important;
            border-radius: 50% !important;
            background-color: var(--bg-secondary) !important;
            border: 1px solid var(--border-light) !important;
            flex-shrink: 0 !important;
            transition: all 0.25s ease !important;
          }
          .case-study-card.is-expanded .case-toggle-arrow {
            background-color: rgba(73, 164, 41, 0.12) !important;
            border-color: rgba(73, 164, 41, 0.3) !important;
          }

          .case-study-client-row {
            display: flex !important;
            align-items: center !important;
            gap: 0.45rem !important;
            margin-bottom: 0.35rem !important;
          }

          .case-study-title {
            font-size: 1.05rem !important;
            margin-bottom: 0.15rem !important;
            line-height: 1.35 !important;
            font-weight: 700 !important;
          }

          /* Smooth CSS Grid Accordion Collapse / Expand */
          .case-study-collapsible {
            display: grid !important;
            transition: grid-template-rows 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease !important;
          }
          .case-study-collapsible.is-collapsed {
            grid-template-rows: 0fr !important;
            opacity: 0 !important;
            pointer-events: none !important;
          }
          .case-study-collapsible.is-open {
            grid-template-rows: 1fr !important;
            opacity: 1 !important;
            margin-top: 0.85rem !important;
            padding-top: 0.85rem !important;
            border-top: 1px dashed var(--border-light) !important;
          }
          .case-study-collapsible-inner {
            overflow: hidden !important;
            min-height: 0 !important;
          }

          /* Action row and button refinement */
          .case-study-action-row {
            display: flex !important;
            justify-content: center !important;
            width: 100% !important;
            padding-top: 0.75rem !important;
            margin-top: 0.5rem !important;
          }
          .case-study-btn {
            width: auto !important;
            max-width: fit-content !important;
            padding: 0.5rem 1.25rem !important;
            font-size: 0.82rem !important;
            border-radius: var(--radius-full) !important;
            min-height: 38px !important;
            background-color: var(--brand-blue-600) !important;
            color: #ffffff !important;
            border: none !important;
            gap: 0.5rem !important;
            justify-content: center !important;
            box-shadow: 0 4px 12px rgba(0, 69, 147, 0.2) !important;
          }

          .case-impact-bar {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem 1rem !important;
            padding: 1.5rem 1.25rem !important;
            border-radius: var(--radius-lg) !important;
            background: linear-gradient(135deg, #ffffff 0%, rgba(248, 250, 252, 0.95) 100%) !important;
            border: 1.5px solid rgba(0, 69, 147, 0.12) !important;
            position: relative !important;
          }
          .case-impact-matrix-bg {
            opacity: 1 !important;
            background-image: 
              linear-gradient(to right, rgba(0, 69, 147, 0.045) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 69, 147, 0.045) 1px, transparent 1px) !important;
            background-size: 16px 16px !important;
          }

          /* Thin Disappearing Plus Cross Separator for 2x2 Grid */
          .case-impact-plus-divider-h {
            display: block !important;
            position: absolute !important;
            top: 50% !important;
            left: 8% !important;
            right: 8% !important;
            height: 1px !important;
            background: linear-gradient(90deg, transparent 0%, rgba(0, 69, 147, 0.18) 35%, rgba(0, 69, 147, 0.28) 50%, rgba(0, 69, 147, 0.18) 65%, transparent 100%) !important;
            pointer-events: none !important;
            z-index: 1 !important;
          }
          .case-impact-plus-divider-v {
            display: block !important;
            position: absolute !important;
            top: 8% !important;
            bottom: 8% !important;
            left: 50% !important;
            width: 1px !important;
            background: linear-gradient(180deg, transparent 0%, rgba(0, 69, 147, 0.18) 35%, rgba(0, 69, 147, 0.28) 50%, rgba(0, 69, 147, 0.18) 65%, transparent 100%) !important;
            pointer-events: none !important;
            z-index: 1 !important;
          }

          .case-impact-stat-item {
            padding: 0.5rem 0.25rem !important;
          }
          .case-impact-stat-item > div:first-child {
            font-size: 1.85rem !important;
            color: var(--brand-primary) !important;
          }
          .case-impact-stat-item > div:nth-child(2) {
            font-size: 0.8rem !important;
            font-weight: 700 !important;
            color: var(--brand-navy-950) !important;
            margin-top: 0.25rem !important;
          }
          .case-impact-stat-item > div:last-child {
            font-size: 0.72rem !important;
            color: var(--text-muted) !important;
            line-height: 1.3 !important;
          }
          .trust-clients-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.65rem !important;
          }
          .trust-client-item {
            padding: 0.85rem 0.65rem 0.65rem !important;
            min-height: 112px !important;
            border-radius: 12px !important;
            overflow: hidden !important;
            justify-content: space-between !important;
          }
          .trust-client-logo-wrap {
            height: 48px !important;
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 6px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            overflow: hidden !important;
          }
          .trust-client-logo-wrap img,
          .trust-client-logo-wrap svg {
            max-width: 86% !important;
            max-height: 36px !important;
            width: auto !important;
            height: auto !important;
            object-fit: contain !important;
          }
          .trust-client-item > div:last-child {
            margin-top: 0.35rem !important;
            padding-top: 0.35rem !important;
            font-size: 0.66rem !important;
            width: 100% !important;
            line-height: 1.25 !important;
            white-space: normal !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 4px !important;
          }
          .trust-client-item > div:last-child span:last-child {
            white-space: nowrap !important;
            overflow: hidden !important;
            text-overflow: ellipsis !important;
            max-width: 110px !important;
          }
          .corner-aurora-flare {
            width: 60px !important;
            height: 60px !important;
          }
          .corner-light-bar {
            width: 24px !important;
          }

          /* Hide Desktop pagination on mobile */
          .trust-pagination-desktop {
            display: none !important;
          }

          /* Show Mobile Only pagination */
          .trust-pagination-mobile {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            width: 100% !important;
            margin-top: 1.25rem !important;
            gap: 0.75rem !important;
          }
          .trust-mobile-arrows {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 0.75rem !important;
          }
          .trust-mobile-btn {
            width: auto !important;
            height: 32px !important;
            padding: 0 0.85rem !important;
            border-radius: var(--radius-full) !important;
            background-color: rgba(73, 164, 41, 0.08) !important;
            border: 1.5px solid rgba(73, 164, 41, 0.35) !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 0.35rem !important;
            cursor: pointer !important;
            box-shadow: 0 2px 6px rgba(73, 164, 41, 0.1) !important;
            color: var(--brand-primary) !important;
            font-size: 0.78rem !important;
            font-weight: 700 !important;
            transition: all 0.2s ease !important;
          }
          .trust-mobile-btn:active {
            background-color: var(--brand-primary) !important;
            color: #ffffff !important;
            transform: scale(0.97) !important;
          }

          /* Small circles, all visible in 1-2 lines */
          .trust-mobile-dots {
            display: flex !important;
            flex-wrap: wrap !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 6px 7px !important;
            max-width: 260px !important;
            margin: 0 auto !important;
            padding: 0 4px !important;
          }
          .trust-mobile-dot {
            width: 7px !important;
            height: 7px !important;
            border-radius: 50% !important;
            background-color: rgba(0, 69, 147, 0.22) !important;
            border: none !important;
            cursor: pointer !important;
            padding: 0 !important;
            flex-shrink: 0 !important;
            transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
          }
          .trust-mobile-dot.active {
            width: 16px !important;
            border-radius: 8px !important;
            background-color: var(--brand-primary) !important;
            box-shadow: 0 2px 6px rgba(73, 164, 41, 0.35) !important;
          }

          #case-studies .container-wide > div:last-child {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            padding: 1.25rem 1rem !important;
            gap: 0.85rem !important;
          }
          #case-studies .container-wide > div:last-child > div:first-child {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
        }
      `}</style>
    </section>
  );
};
