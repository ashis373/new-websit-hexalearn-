import React, { useState, useMemo } from 'react';
import {
  Building2,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Layers,
  Sparkles,
  MapPin,
  TrendingUp,
  Filter,
  Search,
  X,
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
  const [selectedSector, setSelectedSector] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const sectors = [
    'ALL',
    'Global Technology & Retail',
    'Multinational Retail',
    'Healthcare & Life Sciences',
    'Higher Education & Research',
    'Logistics & Supply Chain',
    'Automotive & DMS',
    'Education & EdTech'
  ];

  // Marquee Featured Case Study (Amazon ATROPS)
  const featuredStudy = CASE_STUDIES_EXTENDED_DATA[0];

  // Filtered and Searched Case Studies computation
  const filteredStudies = useMemo(() => {
    return CASE_STUDIES_EXTENDED_DATA.filter((cs) => {
      // 1. Sector match
      const matchesSector =
        selectedSector === 'ALL' || cs.sector === selectedSector;

      // 2. Search match across client, title, sector, heroSummary, technologies, practices
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        cs.clientType.toLowerCase().includes(q) ||
        cs.title.toLowerCase().includes(q) ||
        cs.sector.toLowerCase().includes(q) ||
        cs.heroSummary.toLowerCase().includes(q) ||
        cs.techAndStandards.technologies.some((t) => t.toLowerCase().includes(q)) ||
        cs.deliveryModel.participatingPractices.some((p) => p.toLowerCase().includes(q));

      return matchesSector && matchesSearch;
    });
  }, [selectedSector, searchQuery]);

  const clearFilters = () => {
    setSelectedSector('ALL');
    setSearchQuery('');
  };

  return (
    <div className="case-studies-listing-wrapper">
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
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.825rem',
              color: 'rgba(255, 255, 255, 0.6)'
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/');
              }}
              style={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none', transition: 'color 0.15s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)')}
            >
              Home
            </a>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Resources</span>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: '#ffffff', fontWeight: 700 }}>Enterprise Case Studies</span>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '4rem',
              alignItems: 'center'
            }}
            className="case-studies-hero-grid"
          >
            {/* Left Column: Dark Editorial Typography */}
            <div>
              <div
                className="badge-pill dark"
                style={{
                  marginBottom: '1.35rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.35rem 0.9rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(73, 164, 41, 0.12)',
                  border: '1px solid rgba(73, 164, 41, 0.35)',
                  color: 'var(--brand-accent-vibrant, #67C84A)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                <ShieldCheck size={14} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>ENTERPRISE TRANSFORMATION PROOF</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.4rem, 4.2vw, 3.75rem)',
                  color: '#ffffff',
                  marginBottom: '1.4rem',
                  lineHeight: 1.15,
                  letterSpacing: '-0.025em',
                  fontWeight: 800
                }}
              >
                Enterprise challenges.{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #ffffff 0%, var(--brand-accent-vibrant, #67C84A) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Proven solutions.
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
                  color: 'rgba(255, 255, 255, 0.82)',
                  lineHeight: 1.65,
                  marginBottom: '2.25rem',
                  maxWidth: '660px'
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
                  style={{ padding: '0.9rem 2rem', fontSize: '1rem' }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('case-study-library')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore Case Studies</span>
                  <ArrowRight size={16} />
                </a>

                <button
                  onClick={() => onOpenConsultation('Case Studies Leadership Consultation')}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.9rem 1.85rem',
                    fontSize: '1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff'
                  }}
                >
                  <span>Talk to HexaLearn Leadership</span>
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
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--brand-blue-600, #004593)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <Sparkles size={14} color="var(--brand-blue-600, #004593)" />
            <span>FEATURED TRANSFORMATION · MARQUEE ENGAGEMENT</span>
          </div>

          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-xl, 16px)',
              padding: '3rem',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              boxShadow: '0 20px 45px rgba(0, 18, 56, 0.06)',
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '3.5rem',
              alignItems: 'center'
            }}
            className="featured-bento-grid"
          >
            {/* Left / Dominant Area: Light Editorial Typography */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.3rem 0.8rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(0, 69, 147, 0.08)',
                  color: 'var(--brand-blue-600, #004593)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  marginBottom: '1rem',
                  textTransform: 'uppercase'
                }}
              >
                <span>{featuredStudy.eyebrow}</span>
              </div>

              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.4rem' }}>
                Amazon · {featuredStudy.clientType}
              </div>

              <h2
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)',
                  color: 'var(--brand-navy-950, #001238)',
                  marginBottom: '1rem',
                  lineHeight: 1.2,
                  fontWeight: 800,
                  letterSpacing: '-0.02em'
                }}
              >
                {featuredStudy.title}
              </h2>

              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, marginBottom: '2rem' }}>
                {featuredStudy.heroSummary}
              </p>

              {/* Verified Metrics Counter Chips */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2.25rem' }}>
                {featuredStudy.outcomes.metricHighlights.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '1rem',
                      border: '1px solid var(--border-light, #e2e8f0)'
                    }}
                  >
                    <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--brand-blue-600, #004593)', lineHeight: 1 }}>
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
                style={{ padding: '0.9rem 2rem', fontSize: '1rem' }}
              >
                <span>Read Amazon Case Study</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Right / Supporting Area: Light Architectural Signal Panel */}
            <div>
              <FeaturedTransformationFlowLight />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 03 — THE CONNECTED DELIVERY MODEL (DEEP NAVY NARRATIVE SECTION)  */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#001238',
          color: '#ffffff',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div
              className="badge-pill dark"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginBottom: '1rem'
              }}
            >
              <Layers size={14} color="var(--brand-cyan-300)" />
              <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em' }}>
                CONNECTED DELIVERY MODEL
              </span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.2,
                fontWeight: 800
              }}
            >
              Complex outcomes require connected expertise.
            </h2>
            <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6, margin: 0 }}>
              Enterprise initiatives rarely fit inside a single discipline. HexaLearn brings specialist
              practices together around the same business objective, delivery cadence, and quality framework.
            </p>
          </div>

          {/* Full Synchronized Delivery Architecture Graphic */}
          <ConnectedDeliveryArchitecture />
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
          <div style={{ marginBottom: '2.5rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--brand-blue-600, #004593)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}
            >
              VERIFIED ENTERPRISE PROGRAMS
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.2vw, 2.75rem)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                margin: 0
              }}
            >
              Evidence across industries, technologies, and delivery models.
            </h2>
          </div>

          {/* Search & Filter Bar Controls */}
          <div
            style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: 'var(--radius-xl, 16px)',
              padding: '1.75rem 2rem',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              marginBottom: '3rem'
            }}
          >
            {/* Search Input Field */}
            <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
              <Search
                size={18}
                color="var(--brand-blue-600, #004593)"
                style={{
                  position: 'absolute',
                  left: '1.15rem',
                  top: '50%',
                  transform: 'translateY(-50%)'
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by client, technology, practice, or challenge (e.g. Amazon, Storyline, LMS, Healthcare)..."
                style={{
                  width: '100%',
                  padding: '0.9rem 3rem 0.9rem 3rem',
                  fontSize: '0.95rem',
                  borderRadius: 'var(--radius-lg, 12px)',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  backgroundColor: '#ffffff',
                  color: 'var(--brand-navy-950, #001238)',
                  outline: 'none'
                }}
                aria-label="Search enterprise case studies"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)'
                  }}
                  aria-label="Clear search query"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Industry Filter Pills */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                alignItems: 'center'
              }}
            >
              <span
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: 'var(--brand-navy-950, #001238)',
                  marginRight: '0.5rem',
                  textTransform: 'uppercase'
                }}
              >
                Sector:
              </span>
              {sectors.map((sec) => (
                <button
                  key={sec}
                  onClick={() => setSelectedSector(sec)}
                  style={{
                    padding: '0.4rem 0.9rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    border: '1px solid',
                    borderColor:
                      selectedSector === sec ? 'var(--brand-blue-600, #004593)' : 'var(--border-light, #e2e8f0)',
                    backgroundColor:
                      selectedSector === sec ? 'var(--brand-blue-600, #004593)' : '#ffffff',
                    color: selectedSector === sec ? '#ffffff' : 'var(--brand-navy-950, #001238)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {sec === 'ALL' ? 'All Sectors' : sec}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count & Reset Filter Status */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem',
              paddingBottom: '0.75rem',
              borderBottom: '1px solid var(--border-light, #e2e8f0)'
            }}
          >
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #475569)' }}>
              Showing <strong>{filteredStudies.length}</strong> of{' '}
              <strong>{CASE_STUDIES_EXTENDED_DATA.length}</strong> verified enterprise engagements
              {selectedSector !== 'ALL' && <span> in <strong>{selectedSector}</strong></span>}
            </div>

            {(selectedSector !== 'ALL' || searchQuery) && (
              <button
                onClick={clearFilters}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--brand-blue-600, #004593)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <span>Reset Filters</span>
                <X size={14} />
              </button>
            )}
          </div>

          {/* Asymmetric Editorial Case Study Grid */}
          {filteredStudies.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                gap: '2rem'
              }}
              className="case-studies-editorial-grid"
            >
              {filteredStudies.map((study) => (
                <div
                  key={study.id}
                  style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: 'var(--radius-xl, 16px)',
                    padding: '2.25rem',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease'
                  }}
                  className="editorial-case-card"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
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
                          color: 'var(--brand-blue-600, #004593)',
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

                    {/* Client Identifier */}
                    <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-navy-900, #0f172a)', marginBottom: '0.25rem' }}>
                      {study.clientType}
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
                    {/* Key Metric Chips */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                      {study.outcomes.metricHighlights.slice(0, 2).map((m, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            padding: '0.25rem 0.6rem',
                            borderRadius: 'var(--radius-md, 6px)',
                            backgroundColor: '#ffffff',
                            border: '1px solid var(--border-light, #e2e8f0)',
                            color: 'var(--brand-navy-950, #001238)'
                          }}
                        >
                          <strong>{m.value}</strong> · {m.label}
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
                        borderRadius: 'var(--radius-md, 8px)',
                        backgroundColor: '#ffffff',
                        border: '1px solid var(--border-light, #e2e8f0)',
                        color: 'var(--brand-navy-950, #001238)',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.4rem',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--brand-blue-600, #004593)';
                        e.currentTarget.style.color = '#ffffff';
                        e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#ffffff';
                        e.currentTarget.style.color = 'var(--brand-navy-950, #001238)';
                        e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                      }}
                    >
                      <span>Inspect Case Study</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: 'var(--radius-xl, 16px)',
                padding: '4rem 2rem',
                textAlign: 'center',
                border: '1px dashed var(--border-light, #e2e8f0)'
              }}
            >
              <TrendingUp size={36} color="var(--brand-blue-600, #004593)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.35rem', color: 'var(--brand-navy-950, #001238)', marginBottom: '0.5rem' }}>
                No case studies matched your search
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #475569)', maxWidth: '460px', margin: '0 auto 1.5rem' }}>
                No enterprise programs match "{searchQuery}". Try searching for technology platforms
                like Storyline, Moodle, React, or specific industries.
              </p>
              <button onClick={clearFilters} className="btn btn-secondary" style={{ padding: '0.65rem 1.35rem' }}>
                <span>Clear Filters & Reset</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 05 — OUTCOME SIGNAL (LIGHT/NEUTRAL METRIC ARCHITECTURE)           */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#f8fafc',
          paddingTop: '4.5rem',
          paddingBottom: '4.5rem',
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
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            <Compass size={14} color="var(--brand-cyan-300)" />
            <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em' }}>
              SCALE WITH CONFIDENCE
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.85rem)',
              color: '#ffffff',
              marginBottom: '1.25rem',
              lineHeight: 1.2,
              fontWeight: 800
            }}
          >
            Have a mission-critical initiative?
          </h2>

          <p
            style={{
              fontSize: '1.15rem',
              color: 'var(--text-inverse-muted)',
              lineHeight: 1.6,
              marginBottom: '2.5rem'
            }}
          >
            Invite our practice leadership to review your learning architecture, software engineering,
            accessibility, or quality assurance roadmap with guaranteed 24-hour turnaround.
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
              style={{ padding: '0.95rem 2.25rem', fontSize: '1rem' }}
            >
              <span>Talk to HexaLearn Leadership</span>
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
                padding: '0.95rem 2rem',
                fontSize: '1rem',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff'
              }}
            >
              <span>Explore Our Expertise</span>
            </button>
          </div>
        </div>
      </section>

      {/* Scoped Responsive Styles */}
      <style>{`
        @media (max-width: 960px) {
          .case-studies-hero-grid,
          .featured-bento-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};
