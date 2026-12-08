import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  ArrowRight, 
  Play, 
  Layers, 
  ShieldCheck, 
  Award,
  ChevronRight,
  Mail,
  Phone,
  CheckCircle2
} from 'lucide-react';
import { 
  ELEARNING_DEMOS_DATA, 
  ELEARNING_DEMO_CATEGORIES, 
  ElearningDemoItem,
  FEATURED_ELEARNING_DEMOS 
} from '../data/elearningDemos';
import { LearningDemoCard } from '../components/LearningDemoCard';
import { ElearningDemosHeroGraphic } from '../components/ElearningDemosHeroGraphic';

interface ElearningDemosPageProps {
  onOpenConsultation?: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

export const ElearningDemosPage: React.FC<ElearningDemosPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Experiences');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filtered Demos Calculation
  const filteredDemos = useMemo(() => {
    return ELEARNING_DEMOS_DATA.filter((demo) => {
      const matchesCategory = 
        selectedCategory === 'All Experiences' || demo.category === selectedCategory;
      const matchesSearch = 
        searchQuery.trim() === '' ||
        demo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        demo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        demo.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        demo.formatOrTech.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
      {/* ========================================================================= */}
      {/* 01. HERO SHOWCASE HEADER                                                  */}
      {/* ========================================================================= */}
      <section
        id="hero"
        style={{
          backgroundColor: 'var(--brand-navy-950, #001238)',
          backgroundImage: `
            radial-gradient(circle at 85% 15%, rgba(0, 69, 147, 0.45) 0%, transparent 60%),
            radial-gradient(circle at 15% 85%, rgba(73, 164, 41, 0.15) 0%, transparent 50%),
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 32px 32px, 32px 32px',
          color: '#ffffff',
          paddingTop: 'calc(100px + clamp(1.5rem, 3vw, 2.5rem))',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide">
          {/* Standard Authority Breadcrumb Navigation (Exact Pattern Matching IndustryHero) */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '2rem',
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
                gap: '0.5rem 0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1.45
              }}
            >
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
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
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

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Services</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <a
                  href="/services/elearning"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services/elearning');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>eLearning &amp; LXD</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none'
                ,
                  maxWidth: '100%'
                }}
              >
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
                <span>Interactive demos</span>
              </li>
            </ol>
          </nav>

          {/* Hero 2-Column Split Architecture (As per Design System Guide 4.2) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'center'
            }}
          >
            {/* Left Narrative Column */}
            <div>
              {/* Hero H1 (Strict clamp(1.75rem, 2.75vw, 2.65rem) -> 42.4px desktop standard) */}
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  fontWeight: 800,
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                  margin: '0 0 1.25rem'
                }}
              >
                Interactive learning experiences
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'block',
                    marginTop: '0.25rem'
                  }}
                >
                  Engineered for enterprise impact
                </span>
              </h1>

              {/* Hero Description (Strict clamp(0.95rem, 1.35vw, 1.2rem) -> 19.2px, max-width 65ch) */}
              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.85)',
                  lineHeight: 1.65,
                  maxWidth: '65ch',
                  margin: '0 0 2rem'
                }}
              >
                Explore production-grade learning experiences across scenarios, software simulations, tiered gamification, microlearning, and modernized enterprise courseware built by HexaLearn.
              </p>

              {/* Authority Metrics Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  flexWrap: 'wrap',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                  fontSize: '0.85rem',
                  color: 'rgba(255, 255, 255, 0.85)'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <ShieldCheck size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                  <span>SCORM 1.2/2004 &amp; xAPI telemetry</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Award size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                  <span>WCAG, ADA, and 508 compliance</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Layers size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                  <span>100% Full source asset ownership</span>
                </span>
              </div>
            </div>

            {/* Right Interactive Hero Graphic Preview */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <ElearningDemosHeroGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 02. CURATED FEATURED HERO STRIP (TOP 3 FLAGSHIP DEMOS)                    */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)', flexWrap: 'wrap', gap: '1.25rem' }}>
            <div>
              <div
                className="badge-pill"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontWeight: 800,
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full, 9999px)',
                  backgroundColor: 'rgba(0, 69, 147, 0.08)',
                  color: 'var(--brand-blue-600, #004593)',
                  border: '1px solid rgba(0, 69, 147, 0.18)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.85rem'
                }}
              >
                <Award size={13} color="var(--brand-primary, #3E8F2A)" />
                <span>EXECUTIVE HIGHLIGHTS</span>
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', lineHeight: 1.2, letterSpacing: '-0.025em', margin: 0 }}>
                Featured learning experiences
              </h2>
            </div>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, maxWidth: '800px', margin: 0 }}>
              Selected for exceptional visual fidelity, multi-branching depth, and telemetry rigor.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '1.75rem'
            }}
          >
            {FEATURED_ELEARNING_DEMOS.map((demo) => (
              <LearningDemoCard
                key={demo.id}
                demo={demo}
                variant="gallery"
                onOpenConsultation={onOpenConsultation}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. FULL 30+ DEMO GALLERY WITH INTUITIVE CATEGORY FILTER & SEARCH         */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)'
        }}
      >
        <div className="container-wide">
          {/* Controls Bar: Category Pills + Search Box */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)'
            }}
          >
            {/* Top Bar: Search Input + Result Counter */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1.25rem'
              }}
            >
              <div>
                <div
                  className="badge-pill"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontWeight: 800,
                    padding: '0.35rem 0.85rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(73, 164, 41, 0.10)',
                    color: 'var(--brand-primary, #3E8F2A)',
                    border: '1px solid rgba(73, 164, 41, 0.25)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '0.85rem'
                  }}
                >
                  <Layers size={13} color="var(--brand-primary, #3E8F2A)" />
                  <span>CATALOG DIRECTORY</span>
                </div>
                <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', lineHeight: 1.2, letterSpacing: '-0.025em', margin: 0 }}>
                  Complete experience library ({filteredDemos.length} available)
                </h2>
              </div>

              {/* Search Bar */}
              <div
                style={{
                  position: 'relative',
                  minWidth: '280px',
                  maxWidth: '380px',
                  width: '100%'
                }}
              >
                <Search
                  size={18}
                  color="var(--text-muted, #94a3b8)"
                  style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  placeholder="Filter by keyword, tech, or topic..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 1rem 0.65rem 2.65rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    border: '1.5px solid var(--border-light, #cbd5e1)',
                    backgroundColor: '#ffffff',
                    fontSize: '0.85rem',
                    color: 'var(--brand-navy-950, #001238)',
                    outline: 'none',
                    transition: 'border-color 0.2s ease'
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)'}
                  onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-light, #cbd5e1)'}
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                flexWrap: 'wrap'
              }}
            >
              {ELEARNING_DEMO_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '0.45rem 1rem',
                      borderRadius: 'var(--radius-full, 9999px)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      border: isSelected ? '1.5px solid var(--brand-blue-600, #004593)' : '1.5px solid var(--border-light, #e2e8f0)',
                      backgroundColor: isSelected ? 'var(--brand-blue-600, #004593)' : '#ffffff',
                      color: isSelected ? '#ffffff' : 'var(--text-secondary, #475569)',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demos Responsive Grid (All 30+ Items) */}
          {filteredDemos.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
                gap: '1.75rem'
              }}
            >
              {filteredDemos.map((demo) => (
                <LearningDemoCard
                  key={demo.id}
                  demo={demo}
                  variant="gallery"
                  onOpenConsultation={onOpenConsultation}
                />
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '16px',
                border: '1px solid var(--border-light, #e2e8f0)'
              }}
            >
              <Filter size={36} color="var(--brand-blue-600, #004593)" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.5rem' }}>
                No learning experiences found
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #475569)', margin: '0 0 1.5rem' }}>
                Try selecting another category or clear your search terms to see all available modules.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All Experiences');
                  setSearchQuery('');
                }}
                className="btn btn-secondary"
                style={{ fontSize: '15.2px', fontWeight: 700, borderRadius: 'var(--radius-full, 9999px)', padding: '0.65rem 1.45rem' }}
              >Reset all filters</button>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. ENTERPRISE SCOPING & CUSTOM PROTOTYPE CTA (LIKE /WHY-HEXALEARN)       */}
      {/* ========================================================================= */}
      <section
        id="contact"
        aria-label="Request Custom Demo Scope"
        style={{
          padding: 'clamp(4.5rem, 6.5vw, 6.5rem) 0',
          backgroundColor: '#000c22',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        {/* Ambient Atmospheric Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-5%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, var(--brand-accent, #49A429) 0%, transparent 65%)',
            opacity: 0.15,
            filter: 'blur(75px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              maxWidth: '820px',
              margin: '0 auto',
              textAlign: 'center'
            }}
          >
            {/* Practice Eyebrow Badge */}
            <div
              className="badge-pill dark"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(73, 164, 41, 0.14)',
                color: 'var(--brand-accent-vibrant, #67C84A)',
                border: '1px solid rgba(73, 164, 41, 0.35)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1.25rem'
              }}
            >
              <CheckCircle2 size={14} color="var(--brand-accent-vibrant, #67C84A)" />
              <span>BESPOKE PROTOTYPING SQUAD</span>
            </div>

            {/* Section H2 Heading */}
            <h2
              className="section-title"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 2.75rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.18,
                fontWeight: 800
              }}
            >
              Need a custom proof-of-concept module for your enterprise?
            </h2>

            {/* Section Description */}
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-inverse-muted, #94a3b8)',
                marginBottom: '2.5rem',
                lineHeight: 1.65,
                maxWidth: '720px',
                marginLeft: 'auto',
                marginRight: 'auto'
              }}
            >
              Our synchronized delivery pods can develop a fully functional interactive prototype using your source curriculum in 5 business days.
            </p>

            {/* Direct Conversion Actions */}
            <div
              className="demos-cta-btn-wrap"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.25rem'
              }}
            >
              {/* Primary Action Button (Strict 15.2px standard, radius-full, Sentence case) */}
              <button
                onClick={() => onOpenConsultation?.('eLearning Proof-of-Concept Prototype')}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2.25rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  cursor: 'pointer'
                }}
              >
                <span>Request custom demo scope</span>
                <ArrowRight size={16} />
              </button>

              {/* Secondary Communication Channels */}
              <div
                className="demos-cta-sub-actions"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <a
                  href="mailto:contact-us@hexalearn.com"
                  className="demos-cta-btn-secondary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Mail size={16} color="var(--brand-accent, #49A429)" />
                  <span>contact-us@hexalearn.com</span>
                </a>

                <a
                  href="tel:+919938339054"
                  className="demos-cta-btn-secondary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Phone size={16} color="var(--brand-accent, #49A429)" />
                  <span>+91-993-833-9054</span>
                </a>
              </div>
            </div>

            {/* Trust and Governance Guarantee */}
            <div
              style={{
                marginTop: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.5rem',
                flexWrap: 'wrap',
                fontSize: '0.82rem',
                color: 'rgba(255, 255, 255, 0.72)'
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={15} color="var(--brand-accent, #49A429)" />
                <span>Zero lock-in</span>
              </span>
              <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} color="var(--brand-accent, #49A429)" />
                <span>Full NDA protected</span>
              </span>
              <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={15} color="var(--brand-accent, #49A429)" />
                <span>100% Client IP</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Scoped CSS for hover transitions and mobile layouts */}
      <style>{`
        .demos-cta-btn-secondary {
          transition: all 0.25s ease !important;
        }
        .demos-cta-btn-secondary:hover {
          background-color: rgba(255, 255, 255, 0.16) !important;
          border-color: rgba(255, 255, 255, 0.45) !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }
        @media (max-width: 640px) {
          .demos-cta-sub-actions {
            flex-direction: column !important;
            width: 100% !important;
          }
          .demos-cta-btn-secondary {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>
    </div>
  );
};
