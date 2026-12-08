import React, { useState } from 'react';
import { 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Sparkles, 
  Workflow,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { INTEGRATED_SOLUTIONS } from '../../../data/content';

interface IntegratedSolutionsProps {
  onOpenConsultation: (solutionName: string) => void;
}

export const IntegratedSolutions: React.FC<IntegratedSolutionsProps> = ({ onOpenConsultation }) => {
  const [selectedSolutionIndex, setSelectedSolutionIndex] = useState(0);
  const activeSolution = INTEGRATED_SOLUTIONS[selectedSolutionIndex];

  const handlePrev = () => {
    setSelectedSolutionIndex((prev) => (prev <= 0 ? INTEGRATED_SOLUTIONS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedSolutionIndex((prev) => (prev >= INTEGRATED_SOLUTIONS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="integrated-solutions" className="section" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Layers size={14} color="var(--brand-blue-600)" />
            <span>Multi-disciplinary synthesis</span>
          </div>
          <h2 className="section-title">
            How we combine capabilities to solve complex challenges
          </h2>
          <p className="section-description">
            Rather than selling isolated hours, HexaLearn synthesizes learning architecture, cloud engineering, rich creative media, and QA rigor into unified enterprise solutions.
          </p>
        </div>

        {/* Mobile Solution Stepper Header (< 992px) */}
        <div className="mobile-solution-stepper" style={{ display: 'none', marginBottom: '1.25rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--bg-secondary)',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            marginBottom: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-primary)', fontFamily: 'monospace' }}>
                0{selectedSolutionIndex + 1} / 0{INTEGRATED_SOLUTIONS.length}
              </span>
              <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>
                {activeSolution.title}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <button
                onClick={handlePrev}
                aria-label="Previous integrated architecture"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--brand-navy-900)',
                  cursor: 'pointer'
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next integrated architecture"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--brand-primary)',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Direct selection pills */}
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', scrollbarWidth: 'none' }}>
            {INTEGRATED_SOLUTIONS.map((sol, idx) => {
              const isSel = selectedSolutionIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedSolutionIndex(idx)}
                  style={{
                    padding: '0.55rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                    backgroundColor: isSel ? 'var(--brand-primary)' : 'var(--bg-secondary)',
                    color: isSel ? '#ffffff' : 'var(--text-secondary)',
                    border: isSel ? '1.5px solid var(--brand-primary)' : '1px solid var(--border-light)',
                    minHeight: '44px'
                  }}
                >
                  {sol.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Solution Matrix (Open Editorial Layout) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '0.95fr 1.35fr',
          gap: '2.5rem',
          alignItems: 'stretch',
          marginBottom: '2rem'
        }} className="solution-matrix-grid">
          {/* Desktop Solution Selector Tabs List (>= 992px) */}
          <div className="desktop-solution-tabs" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '0.35rem', letterSpacing: '0.08em' }}>Select integrated architecture</div>
            {INTEGRATED_SOLUTIONS.map((sol, idx) => {
              const isSelected = selectedSolutionIndex === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedSolutionIndex(idx)}
                  style={{
                    padding: '0.9rem 1.25rem',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: isSelected ? 'var(--brand-primary)' : 'var(--bg-secondary)',
                    border: isSelected ? '1.5px solid var(--brand-primary)' : '1px solid var(--border-light)',
                    boxShadow: isSelected ? '0 8px 20px rgba(62, 143, 42, 0.25)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                    minHeight: '48px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h4 style={{ fontSize: '0.98rem', color: isSelected ? '#ffffff' : 'var(--brand-navy-950)', margin: 0, fontWeight: 700 }}>
                      {sol.title}
                    </h4>
                    {isSelected && <Sparkles size={16} color="#ffffff" />}
                  </div>
                  <span style={{ fontSize: '0.82rem', color: isSelected ? 'rgba(255, 255, 255, 0.9)' : 'var(--text-secondary)' }}>
                    {sol.tagline}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Active Solution Detail Display */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(1.25rem, 2.5vw, 2.25rem)',
            border: '1.5px solid var(--border-light)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 12px 30px rgba(0, 45, 120, 0.06)'
          }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.25rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(0, 69, 147, 0.08)',
                color: 'var(--brand-blue-600)',
                fontSize: '0.75rem',
                fontWeight: 700,
                marginBottom: '1rem'
              }}>
                <Cpu size={14} />Integrated architecture
              </div>

              <h3 style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.65rem)', marginBottom: '0.35rem', color: 'var(--brand-navy-950)', lineHeight: 1.25 }}>
                {activeSolution.title}
              </h3>
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--brand-blue-600)', marginBottom: '0.95rem' }}>
                {activeSolution.tagline}
              </div>

              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                {activeSolution.description}
              </p>

              {/* Blended Departments Pill Wall */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Blended capabilities deployed</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {activeSolution.ecosystem.map((dept, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '0.35rem 0.8rem',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-light)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        color: 'var(--brand-navy-900)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}
                    >
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--brand-blue-600)' }}></span>
                      {dept}
                    </span>
                  ))}
                </div>
              </div>

              {/* Measurable Enterprise Outcomes */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.65rem' }}>Measurable enterprise outcomes</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.55rem' }}>
                  {activeSolution.benefits.map((benefit, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                      <CheckCircle2 size={17} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)' }}>
              <button
                onClick={() => onOpenConsultation(activeSolution.title)}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.85rem', minHeight: '48px' }}
              >
                <span>Inquire about {activeSolution.title}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .solution-matrix-grid { grid-template-columns: 1fr !important; }
          .desktop-solution-tabs { display: none !important; }
          .mobile-solution-stepper { display: block !important; }
        }
      `}</style>
    </section>
  );
};
