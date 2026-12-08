import React from 'react';
import {
  Building2,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Layers,
  Award,
  MapPin,
  Compass,
  Cpu,
  ShieldCheck,
  Zap,
  Globe2
} from 'lucide-react';
import { CASE_STUDIES_EXTENDED_DATA } from '../../data/caseStudies';
import { EnterpriseProofIndex } from '../../components/ui/EnterpriseProofIndex';
import { FeaturedTransformationFlowLight } from '../../components/ui/FeaturedTransformationFlowLight';
import { ConnectedDeliveryArchitecture } from '../../components/ui/ConnectedDeliveryArchitecture';
import { OutcomeSignal } from '../../components/ui/OutcomeSignal';
import { EvidenceNetworkBackground } from '../../components/ui/EvidenceNetworkBackground';

interface CaseStudiesListingProps {
  onSelectCaseStudy: (slug: string) => void;
  onOpenConsultation: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

export const CaseStudiesListing: React.FC<CaseStudiesListingProps> = ({
  onSelectCaseStudy,
  onOpenConsultation,
  onNavigate
}) => {
  // Marquee Featured Case Study (Amazon ATROPS)
  const featuredStudy = CASE_STUDIES_EXTENDED_DATA[0];

  return (
    <div className="case-studies-listing-wrapper" style={{ width: '100%', maxWidth: '100vw', overflowX: 'hidden' }}>
      {/* ========================================================================= */}
      {/* SECTION 01 — ENTERPRISE PROOF HERO (DARK THEME WITH PROOF SIGNAL SVG)     */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: 'calc(var(--header-height) + 4.5rem)',
          paddingBottom: '5rem',
          backgroundColor: '#001238',
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(73, 164, 41, 0.15), transparent 60%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Circuit Grid Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.85,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Premium Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '.75rem',
              position: 'relative',
              zIndex: 5
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                gap: '0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1.45
              }}
            >
              {/* Home */}
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255,255,255,0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
                  }}
                >
                  {/* Home Icon */}
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5L12 3L21 10.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.5 9.5V20H18.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 20V14H14.5V20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span>Home</span>
                </a>
              </li>

              {/* Bold Separator */}
              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              {/* Resources Parent */}
              <li>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'rgba(255, 255, 255, 0.72)',
                    fontWeight: 600,
                    letterSpacing: '0.02em'
                  }}
                >
                  Resources
                </span>
              </li>

              {/* Bold Separator */}
              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              {/* Current Page */}
              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none',
                  maxWidth: '100%'
                }}
              >
                {/* Green Indicator */}
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    flexShrink: 0,
                    marginTop: '0.45em',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                  }}
                />

                <span>Enterprise case studies</span>
              </li>
            </ol>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.25fr 1.5fr',
              gap: '4rem',
              alignItems: 'center'
            }}
            className="case-studies-hero-grid"
          >
            {/* Left Column: Dark Editorial Typography */}
            <div>


              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  color: '#ffffff',
                  marginBottom: '2rem',
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  fontWeight: 800
                }}
              >
                Enterprise challenges
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'block',
                    marginTop: '0.25rem'
                  }}
                >
                  Proven solutions
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  color: 'rgba(255, 255, 255, 0.85)',
                  lineHeight: 1.65,
                  marginBottom: '2.5rem',
                  maxWidth: '65ch'
                }}
              >
                Explore how HexaLearn helps organizations solve complex learning, technology, experience,
                and quality challenges through connected delivery and measurable outcomes.
              </p>

              {/* CTAs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <a
                  href="#case-study-library"
                  className="btn btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('case-study-library')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore case studies</span>
                  <ArrowRight size={16} />
                </a>

                <button
                  onClick={() => onOpenConsultation('Case Studies Leadership Consultation')}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff'
                  }}
                >
                  <span>Talk to leadership</span>
                </button>
              </div>
            </div>

            {/* Right Column: Enterprise Proof Index Evidence Wall */}
            <div>
              <EnterpriseProofIndex />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 02 — FEATURED TRANSFORMATION (LIGHT EDITORIAL SHOWCASE SECTION)   */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#f8fafc',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div
            className="section-header text-center"
            style={{
              marginBottom: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              maxWidth: '820px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            <div className="badge-pill" style={{ marginBottom: '0.85rem', textAlign: 'left' }}>
              <Award size={14} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 'inherit', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Featured Transformation · Enterprise Excellence
              </span>
            </div>
            <h2
              className="section-title"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontFamily: 'var(--font-heading)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: '0 0 1rem 0'
              }}
            >
              Transforming enterprise learning & systems at scale
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                margin: 0,
                maxWidth: '800px'
              }}
            >
              A deep-dive look into how HexaLearn delivers high-impact digital learning ecosystems, complex systems modernization, and measurable business outcomes.
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-xl, 16px)',
              padding: 'clamp(1.5rem, 3.5vw, 3rem)',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              boxShadow: '0 20px 45px rgba(0, 18, 56, 0.06)',
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: 'clamp(2rem, 3.5vw, 3.5rem)',
              alignItems: 'center'
            }}
            className="featured-bento-grid"
          >
            {/* Left/Dominant Area: Light Editorial Typography */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(73, 164, 41, 0.08)',
                  color: 'var(--brand-primary, #3E8F2A)',
                  border: '1px solid rgba(73, 164, 41, 0.2)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  lineHeight: 1.35,
                  textAlign: 'left',
                  maxWidth: '100%',
                  boxSizing: 'border-box',
                  marginBottom: '1rem',
                  textTransform: 'uppercase'
                }}
              >
                <span>{featuredStudy.eyebrow}</span>
              </div>

              <h3
                style={{
                  fontSize: 'clamp(1.5rem, 2.5vw, 2.15rem)',
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--brand-navy-950, #001238)',
                  marginBottom: '1rem',
                  lineHeight: 1.25,
                  fontWeight: 800,
                  letterSpacing: '-0.02em'
                }}
              >
                {featuredStudy.title}
              </h3>

              <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, marginBottom: '2rem' }}>
                {featuredStudy.heroSummary}
              </p>

              {/* Verified Metrics Counter Chips */}
              <div className="featured-bento-metrics">
                {featuredStudy.outcomes.metricHighlights.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '1rem',
                      border: '1.5px solid var(--border-light, #e2e8f0)'
                    }}
                  >
                    <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--brand-primary, #3E8F2A)', lineHeight: 1 }}>
                      {m.value}
                    </div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-navy-950, #001238)', marginTop: '0.35rem' }}>
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onSelectCaseStudy(featuredStudy.slug)}
                className="btn btn-primary"
                style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
              >
                <span>Explore transformation details</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Right/Supporting Area: Light Architectural Signal Panel */}
            <div>
              <FeaturedTransformationFlowLight />
            </div>
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* SECTION 04 — VERIFIED CASE STUDY LIBRARY & DISCOVERY UX (LIGHT SURFACE)   */}
      {/* ========================================================================= */}
      <section
        id="case-study-library"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          position: 'relative'
        }}
      >
        {/* Subtle Architectural Flow Network Background */}
        <EvidenceNetworkBackground />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div
            className="section-header text-center"
            style={{
              marginBottom: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              maxWidth: '820px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            <div className="badge-pill" style={{ marginBottom: '0.85rem', textAlign: 'left' }}>
              <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 'inherit', fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Verified Enterprise Programs
              </span>
            </div>
            <h2
              className="section-title"
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontFamily: 'var(--font-heading)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: '0 0 1rem 0'
              }}
            >
              Evidence across industries, technologies, and delivery models
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                margin: 0,
                maxWidth: '800px'
              }}
            >
              Explore real-world outcomes, architecture blueprints, and delivery benchmarks across global client engagements.
            </p>
          </div>

          {/* Asymmetric Editorial Case Study Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: '2rem'
            }}
            className="case-studies-editorial-grid"
          >
            {CASE_STUDIES_EXTENDED_DATA.slice(1).map((study) => (
              <div
                key={study.id}
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  borderRadius: 'var(--radius-xl, 16px)',
                  padding: 'clamp(1.25rem, 3vw, 2.25rem)',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.2s ease'
                }}
                className="editorial-case-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-primary, #3E8F2A)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 18, 56, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div>
                  {/* Top: Sector & Location */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.85rem'
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: 'var(--brand-primary, #3E8F2A)',
                        textTransform: 'uppercase'
                      }}
                    >
                      {study.sector}
                    </span>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted, #64748b)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}
                    >
                      <MapPin size={12} /> {study.location}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      color: 'var(--brand-navy-950, #001238)',
                      marginBottom: '0.75rem',
                      lineHeight: 1.3,
                      fontWeight: 800
                    }}
                  >
                    {study.title}
                  </h3>

                  {/* Summary */}
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.55, marginBottom: '1.5rem' }}>
                    {study.heroSummary}
                  </p>
                </div>

                <div>
                  {/* Key Metric Chips - Stacked in 2 consistent lines */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginBottom: '1.25rem' }}>
                    {study.outcomes.metricHighlights.slice(0, 2).map((m, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          padding: '0.28rem 0.65rem',
                          borderRadius: 'var(--radius-md, 6px)',
                          backgroundColor: '#ffffff',
                          border: '1px solid var(--border-light, #e2e8f0)',
                          color: 'var(--brand-navy-950, #001238)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          width: 'fit-content',
                          maxWidth: '100%',
                          lineHeight: 1.4
                        }}
                      >
                        <strong>{m.value}</strong>&nbsp;·&nbsp;{m.label}
                      </span>
                    ))}
                  </div>

                  {/* Participating Practices */}
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginBottom: '1.25rem' }}>
                    Practices: {study.deliveryModel.participatingPractices.join(' + ')}
                  </div>

                  {/* Action Link */}
                  <button
                    onClick={() => onSelectCaseStudy(study.slug)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-full, 9999px)',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      color: 'var(--brand-navy-950, #001238)',
                      fontWeight: 700,
                      fontSize: '15.2px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--brand-primary, #3E8F2A)';
                      e.currentTarget.style.color = '#ffffff';
                      e.currentTarget.style.borderColor = 'var(--brand-primary, #3E8F2A)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                      e.currentTarget.style.color = 'var(--brand-navy-950, #001238)';
                      e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    }}
                  >
                    <span>Inspect case study</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 05 — OUTCOME SIGNAL (LIGHT/NEUTRAL METRIC ARCHITECTURE)           */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#f8fafc',
          paddingTop: '3rem',
          paddingBottom: '3rem',
          borderTop: '1px solid var(--border-light, #e2e8f0)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <OutcomeSignal />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 06 — FINAL ENTERPRISE CTA (DEEP NAVY THEME)                       */}
      {/* ========================================================================= */}
      <section
        className="section section-dark"
        style={{
          backgroundColor: '#001238',
          backgroundImage: 'radial-gradient(ellipse 60% 50% at 50% 120%, rgba(73, 164, 41, 0.15), transparent 70%)',
          color: '#ffffff',
          textAlign: 'center',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          position: 'relative'
        }}
      >
        <div className="container" style={{ maxWidth: '780px' }}>
          <div
            className="badge-pill dark"
            style={{
              margin: '0 auto 1.5rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              textAlign: 'left'
            }}
          >
            <Compass size={14} color="var(--brand-cyan-300)" style={{ flexShrink: 0 }} />
            <span style={{ color: '#ffffff', fontSize: 'inherit', fontWeight: 700, letterSpacing: '0.06em' }}>
              SCALE WITH CONFIDENCE
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: '#ffffff',
              marginBottom: '1.25rem',
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
              fontWeight: 800
            }}
          >
            Have a mission-critical initiative
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-inverse-muted, #94a3b8)',
              lineHeight: 1.65,
              marginBottom: '2.5rem',
              maxWidth: '800px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            Connect directly with HexaLearn practice leaders to review your roadmap across eLearning, software engineering, multimedia, UI/UX, QA, accessibility, cloud, and digital transformation with a response within 24 hours.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <button
              onClick={() => onOpenConsultation('Case Studies Strategic Consultation')}
              className="btn btn-primary"
              style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
            >
              <span>Talk to leadership</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/our-expertise');
                } else {
                  window.location.href = '/our-expertise';
                }
              }}
              className="btn btn-secondary"
              style={{
                padding: '0.85rem 1.65rem',
                fontSize: '15.2px',
                fontWeight: 700,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff'
              }}
            >
              <span>Explore our expertise</span>
            </button>
          </div>
        </div>
      </section>

      {/* Scoped Responsive Styles */}
      <style>{`
        @keyframes pulseRing {
          0% {
            r: 34;
            opacity: 0.8;
          }
          100% {
            r: 58;
            opacity: 0;
          }
        }
        .insights-pulse-ring {
          animation: pulseRing 2.4s cubic-bezier(0.2, 0.8, 0.4, 1) infinite;
        }

        .case-studies-hero-grid > div,
        .featured-bento-grid > div {
          min-width: 0;
          width: 100%;
        }

        .featured-bento-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-bottom: 2.25rem;
        }

        @media (max-width: 1024px) {
          .case-studies-hero-grid,
          .featured-bento-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
          }
        }

        @media (max-width: 640px) {
          .featured-bento-grid {
            padding: 1.35rem 1.15rem !important;
          }
          .featured-bento-metrics {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
          }
          .featured-flow-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.35rem !important;
          }
          .featured-flow-header span {
            font-size: 0.65rem !important;
          }
          .featured-flow-footer {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 0.35rem !important;
          }
        }
      `}</style>
    </div>
  );
};
