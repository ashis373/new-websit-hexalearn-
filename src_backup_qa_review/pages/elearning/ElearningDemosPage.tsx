import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Search, 
  Filter, 
  ArrowRight, 
  Play, 
  GraduationCap, 
  Layers, 
  ShieldCheck, 
  Award,
  ChevronRight
} from 'lucide-react';
import { 
  ELEARNING_DEMOS_DATA, 
  ELEARNING_DEMO_CATEGORIES, 
  ElearningDemoItem,
  FEATURED_ELEARNING_DEMOS 
} from '../../data/elearningDemos';
import { LearningDemoCard } from '../../components/ui/LearningDemoCard';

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
          paddingTop: 'clamp(4.5rem, 8vw, 6.5rem)',
          paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide">
          {/* Breadcrumb Hierarchy */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.8rem',
              color: 'rgba(255, 255, 255, 0.7)',
              marginBottom: '1.5rem'
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/');
              }}
              style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}
            >
              Home
            </a>
            <ChevronRight size={14} />
            <a
              href="/services/elearning"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/services/elearning');
              }}
              style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}
            >
              eLearning & LXD
            </a>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--brand-accent-vibrant, #67C84A)', fontWeight: 700 }}>
              Interactive Demos
            </span>
          </div>

          <div style={{ maxWidth: '880px' }}>
            {/* Practice Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.75rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(73, 164, 41, 0.18)',
                color: 'var(--brand-accent-vibrant, #67C84A)',
                border: '1px solid rgba(73, 164, 41, 0.35)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1.25rem'
              }}
            >
              <Sparkles size={14} />
              <span>30+ PRODUCTION LEARNING SAMPLES</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.35rem, 4.5vw, 3.75rem)',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                marginBottom: '1.25rem'
              }}
            >
              Interactive learning experiences by HexaLearn.
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
                color: 'rgba(255, 255, 255, 0.85)',
                lineHeight: 1.6,
                margin: '0 0 2rem'
              }}
            >
              Explore selected learning experiences across scenarios, simulations, gamification, microlearning, interactive content and modernized learning experiences.
            </p>

            {/* Quick Metrics Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                flexWrap: 'wrap',
                paddingTop: '1.25rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                fontSize: '0.85rem',
                color: 'rgba(255, 255, 255, 0.75)'
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>SCORM 1.2 / 2004 & xAPI Compliant</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>WCAG 2.1 Level AA Certified</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Layers size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>100% Client IP & Source Handover</span>
              </span>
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
          paddingTop: '3.5rem',
          paddingBottom: '3.5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.25rem' }}>
                EXECUTIVE HIGHLIGHTS
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', margin: 0 }}>
                Featured learning experiences
              </h2>
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #475569)' }}>
              Selected for exceptional visual fidelity, multi-branching depth, and telemetry rigor.
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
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
          paddingTop: '4.5rem',
          paddingBottom: '5.5rem'
        }}
      >
        <div className="container-wide">
          {/* Controls Bar: Category Pills + Search Box */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              marginBottom: '3rem'
            }}
          >
            {/* Top Bar: Search Input + Result Counter */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', margin: 0 }}>
                  Complete Experience Library ({filteredDemos.length} Available)
                </h3>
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
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '2rem'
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
                style={{ fontSize: '0.85rem', fontWeight: 700 }}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. ENTERPRISE SCOPING & CUSTOM PROTOTYPE CTA                             */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--brand-navy-950, #001238)',
          color: '#ffffff',
          paddingTop: '4.5rem',
          paddingBottom: '4.5rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              backgroundColor: '#001a4d',
              borderRadius: '24px',
              padding: 'clamp(2.5rem, 5vw, 3.5rem)',
              border: '1.5px solid rgba(0, 69, 147, 0.4)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '2.5rem',
              backgroundImage: 'radial-gradient(circle at 100% 0%, rgba(73, 164, 41, 0.2) 0%, transparent 60%)'
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                BESPOKE PROTOTYPING SQUAD
              </span>
              <h3 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', fontWeight: 800, margin: '0.5rem 0 1rem', lineHeight: 1.25 }}>
                Need a custom proof-of-concept module for your enterprise?
              </h3>
              <p style={{ fontSize: '1rem', color: 'rgba(255, 255, 255, 0.8)', margin: 0, lineHeight: 1.55 }}>
                Our synchronized delivery pods can develop a fully functional interactive prototype using your source curriculum in 5 business days.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <button
                onClick={() => onOpenConsultation?.('eLearning Proof-of-Concept Prototype')}
                className="btn btn-primary"
                style={{ padding: '0.85rem 2rem', fontSize: '0.95rem', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <span>Request Custom Demo Scope</span>
                <ArrowRight size={16} />
              </button>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.6)', textAlign: 'center' }}>
                Zero lock-in · Full NDA protected · 100% Client IP
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
