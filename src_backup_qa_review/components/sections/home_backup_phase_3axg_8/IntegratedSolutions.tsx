import React, { useState } from 'react';
import { 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Sparkles, 
  Workflow
} from 'lucide-react';
import { INTEGRATED_SOLUTIONS } from '../../../data/content';

interface IntegratedSolutionsProps {
  onOpenConsultation: (solutionName: string) => void;
}

export const IntegratedSolutions: React.FC<IntegratedSolutionsProps> = ({ onOpenConsultation }) => {
  const [selectedSolutionIndex, setSelectedSolutionIndex] = useState(0);
  const activeSolution = INTEGRATED_SOLUTIONS[selectedSolutionIndex];

  return (
    <section id="integrated-solutions" className="section" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Layers size={14} color="var(--brand-blue-600)" />
            <span>Multi-Disciplinary Synthesis</span>
          </div>
          <h2 className="section-title">
            How we combine capabilities to solve complex challenges
          </h2>
          <p className="section-description">
            Rather than selling isolated hours, HexaLearn synthesizes learning architecture, cloud engineering, rich creative media, and QA rigor into unified enterprise solutions.
          </p>
        </div>

        {/* Interactive Solution Matrix (Open Editorial Layout) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '0.95fr 1.35fr',
          gap: '2.5rem',
          alignItems: 'stretch',
          marginBottom: '2rem'
        }} className="solution-matrix-grid">
          {/* Solution Selector Tabs List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '0.35rem', letterSpacing: '0.08em' }}>
              Select Integrated Architecture
            </div>
            {INTEGRATED_SOLUTIONS.map((sol, idx) => {
              const isSelected = selectedSolutionIndex === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedSolutionIndex(idx)}
                  style={{
                    padding: '1.25rem 1.35rem',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: isSelected ? '#ffffff' : 'var(--bg-secondary)',
                    border: isSelected ? '1.5px solid var(--brand-blue-600)' : '1px solid var(--border-light)',
                    borderLeft: isSelected ? '4px solid var(--brand-blue-600)' : '1px solid var(--border-light)',
                    boxShadow: isSelected ? '0 10px 25px rgba(0, 45, 120, 0.08)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h4 style={{ fontSize: '1.05rem', color: isSelected ? 'var(--brand-blue-600)' : 'var(--brand-navy-950)', margin: 0, fontWeight: isSelected ? 700 : 600 }}>
                      {sol.title}
                    </h4>
                    {isSelected && <Sparkles size={16} color="var(--brand-blue-600)" />}
                  </div>
                  <span style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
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
            padding: 'clamp(2rem, 3.5vw, 3rem)',
            border: '1.5px solid var(--border-light)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 15px 35px rgba(0, 45, 120, 0.07)'
          }}>
            <div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(0, 69, 147, 0.08)',
                color: 'var(--brand-blue-600)',
                fontSize: '0.775rem',
                fontWeight: 700,
                marginBottom: '1.25rem'
              }}>
                <Cpu size={14} /> Integrated Architecture
              </div>

              <h3 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 1.85rem)', marginBottom: '0.5rem', color: 'var(--brand-navy-950)', lineHeight: 1.25 }}>
                {activeSolution.title}
              </h3>
              <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--brand-blue-600)', marginBottom: '1.25rem' }}>
                {activeSolution.tagline}
              </div>

              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
                {activeSolution.description}
              </p>

              {/* Blended Departments Pill Wall */}
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  Blended Capabilities Deployed
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  {activeSolution.ecosystem.map((dept, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '0.4rem 0.9rem',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-light)',
                        fontSize: '0.85rem',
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
              <div style={{ marginBottom: '2rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  Measurable Enterprise Outcomes
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.6rem' }}>
                  {activeSolution.benefits.map((benefit, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.925rem', color: 'var(--text-primary)' }}>
                      <CheckCircle2 size={18} color="var(--brand-blue-600)" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
              <button
                onClick={() => onOpenConsultation(activeSolution.title)}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.9rem' }}
              >
                <span>Inquire About {activeSolution.title}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .solution-matrix-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
