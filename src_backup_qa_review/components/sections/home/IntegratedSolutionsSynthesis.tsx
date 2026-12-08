import React, { useState } from 'react';
import { 
  Layers, 
  Workflow,
  GraduationCap,
  Code2,
  Palette,
  ShieldCheck,
  Bot,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { INTEGRATED_SOLUTIONS } from '../../../data/content';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';

interface IntegratedSolutionsSynthesisProps {
  onOpenConsultation: (solutionName: string) => void;
  contentMode?: ContentMode;
}

export const IntegratedSolutionsSynthesis: React.FC<IntegratedSolutionsSynthesisProps> = ({ 
  onOpenConsultation,
  contentMode = 'balanced'
}) => {
  const [hoveredPractice, setHoveredPractice] = useState<string | null>(null);
  const [activeTerritoryIdx, setActiveTerritoryIdx] = useState<number | null>(null);
  const synthContent = HOMEPAGE_CONTENT_MODES[contentMode].synthesis;

  // The 5 HexaLearn Foundation Practices feeding the synthesis
  const practices = [
    { id: 'elearning', name: 'eLearning & Design', icon: GraduationCap, color: 'var(--dep-elearning)', feeds: [0, 1, 2] },
    { id: 'software', name: 'Software & Technology', icon: Code2, color: 'var(--dep-software)', feeds: [0, 1, 2, 3] },
    { id: 'multimedia', name: 'Multimedia & Visuals', icon: Palette, color: 'var(--brand-primary)', feeds: [0, 2, 3] },
    { id: 'qa', name: 'QA & Compliance', icon: ShieldCheck, color: 'var(--dep-qa)', feeds: [0, 1, 2, 3] },
    { id: 'ai', name: 'Governed AI', icon: Bot, color: 'var(--brand-primary)', feeds: [2] }
  ];

  // Exactly the 3 Primary Enterprise Solution Territories (Row 1)
  const primarySolutions = INTEGRATED_SOLUTIONS.slice(0, 3);
  const digitalAcceleration = INTEGRATED_SOLUTIONS[3];

  return (
    <section 
      id="integrated-solutions" 
      className="section" 
      style={{ 
        backgroundColor: '#ffffff', 
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Layers size={14} color="var(--brand-blue-600)" />
            <span>{synthContent.badge}</span>
          </div>
          <h2 className="section-title">
            {synthContent.title}
          </h2>
          <p className="section-description">
            {synthContent.description}
          </p>
        </div>

        {/* ========================================================================= */}
        {/* REFINED MULTI-DISCIPLINARY SYNTHESIS CANVAS (BALANCED 3 + FULL-WIDTH ROW)  */}
        {/* ========================================================================= */}
        <div 
          style={{
            maxWidth: '1240px',
            margin: '0 auto 2.5rem',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            border: '1.5px solid var(--border-light)',
            boxShadow: '0 20px 45px rgba(0, 45, 120, 0.06)',
            position: 'relative',
            overflow: 'hidden'
          }}
          className="synthesis-monolithic-canvas"
        >
          {/* LEVEL 1: TOP ARCHITECTURAL FEEDER SPINE (5 Synchronized Specialist Practices) */}
          <div 
            style={{
              backgroundColor: 'var(--brand-navy-950)',
              padding: '1.35rem 2rem',
              borderBottom: '1px solid var(--border-accent)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.25rem',
              position: 'relative'
            }}
            className="synthesis-top-feeder"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: 'var(--border-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Workflow size={16} color="var(--brand-cyan-300)" />
              </div>
              <div>
                <span style={{ 
                  fontSize: '0.75rem', 
                  fontWeight: 800, 
                  color: '#ffffff', 
                  letterSpacing: '0.1em', 
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-heading)',
                  display: 'block'
                }}>
                  PRACTICE FEEDERS · SYNCHRONIZED ACROSS 5 DISCIPLINES
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-inverse-muted)' }}>
                  Continuous multidisciplinary orchestration feeding every solution delivery
                </span>
              </div>
            </div>

            {/* 5 Synchronized Practice Badges */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {practices.map((p, idx) => {
                const Icon = p.icon;
                const isHovered = hoveredPractice === p.name;
                return (
                  <div
                    key={idx}
                    onMouseEnter={() => setHoveredPractice(p.name)}
                    onMouseLeave={() => setHoveredPractice(null)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.35rem 0.8rem',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: isHovered ? 'var(--border-accent)' : 'rgba(255, 255, 255, 0.08)',
                      border: `1px solid ${isHovered ? 'var(--brand-cyan-300)' : 'rgba(255, 255, 255, 0.12)'}`,
                      fontSize: '0.725rem',
                      fontWeight: 700,
                      color: isHovered ? 'var(--brand-cyan-300)' : '#ffffff',
                      transition: 'all 0.2s ease',
                      cursor: 'default'
                    }}
                  >
                    <Icon size={12} color={p.color} />
                    <span>{p.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ROW 1: EXACTLY 3 PRIMARY INTEGRATED SOLUTION TERRITORIES (EQUAL-WEIGHT 3-COLUMN GRID) */}
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              position: 'relative',
              borderBottom: '1px solid var(--border-light)'
            }}
            className="synthesis-territories-surface"
          >
            {primarySolutions.map((sol, idx) => {
              const isHovered = activeTerritoryIdx === idx;
              const isTerritoryFed = hoveredPractice 
                ? practices.find(p => p.name === hoveredPractice)?.feeds.includes(idx)
                : false;

              const accentColor = idx === 0 
                ? 'var(--brand-cyan-300)' 
                : idx === 1 
                  ? 'var(--brand-blue-600)' 
                  : 'var(--brand-gold-400)';

              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveTerritoryIdx(idx)}
                  onMouseLeave={() => setActiveTerritoryIdx(null)}
                  style={{
                    backgroundColor: isHovered 
                      ? 'rgba(0, 69, 147, 0.02)' 
                      : isTerritoryFed 
                        ? 'var(--bg-card-subtle)' 
                        : '#ffffff',
                    padding: 'clamp(1.75rem, 2.5vw, 2.5rem)',
                    borderRight: idx < 2 ? '1px solid var(--border-light)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    position: 'relative'
                  }}
                  className="synthesis-territory-segment"
                >
                  {/* Integrated Continuous Header Notch */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    backgroundColor: accentColor,
                    opacity: isHovered ? 1 : 0.85
                  }} />

                  <div>
                    {/* Synthesis Model Indicator */}
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      marginBottom: '1.25rem',
                      paddingTop: '0.25rem'
                    }}>
                      <span style={{
                        fontSize: '0.725rem',
                        fontWeight: 800,
                        color: 'var(--brand-navy-950)',
                        fontFamily: 'var(--font-heading)',
                        letterSpacing: '0.08em'
                      }}>
                        SYNTHESIS MODEL 0{idx + 1}
                      </span>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'rgba(0, 69, 147, 0.06)',
                        color: 'var(--brand-blue-600)'
                      }}>
                        {sol.ecosystem.length} Practices Blended
                      </span>
                    </div>

                    {/* Solution Title */}
                    <h3 style={{
                      fontSize: 'clamp(1.25rem, 1.8vw, 1.45rem)',
                      color: 'var(--brand-navy-950)',
                      marginBottom: '0.55rem',
                      lineHeight: 1.3
                    }}>
                      {sol.title}
                    </h3>

                    {/* Tagline */}
                    <div style={{
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: 'var(--brand-blue-600)',
                      marginBottom: '1.25rem',
                      lineHeight: 1.45
                    }}>
                      {sol.tagline}
                    </div>

                    {/* Description */}
                    <p style={{
                      fontSize: '0.875rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                      marginBottom: '1.5rem'
                    }}>
                      {sol.description}
                    </p>

                    {/* Synthesized Disciplines Tag Cloud */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.55rem' }}>
                        Synthesized Practices:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {sol.ecosystem.map((dept, i) => (
                          <span
                            key={i}
                            style={{
                              fontSize: '0.725rem',
                              fontWeight: 700,
                              padding: '0.25rem 0.65rem',
                              borderRadius: 'var(--radius-full)',
                              backgroundColor: 'var(--bg-secondary)',
                              border: '1px solid var(--border-light)',
                              color: 'var(--brand-navy-900)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem'
                            }}
                          >
                            <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: accentColor }}></span>
                            {dept}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Measurable Enterprise Outcomes */}
                    <div style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(0, 69, 147, 0.03)',
                      border: '1px solid rgba(0, 69, 147, 0.08)',
                      marginBottom: '1.5rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem'
                    }}>
                      {sol.benefits.map((benefit, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--brand-navy-950)', fontWeight: 600 }}>
                          <CheckCircle2 size={14} color="var(--brand-blue-600)" style={{ flexShrink: 0 }} />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Territory Action Button */}
                  <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)' }}>
                    <button
                      onClick={() => onOpenConsultation(sol.title)}
                      className="btn btn-primary"
                      style={{ 
                        width: '100%', 
                        padding: '0.75rem', 
                        fontSize: '0.85rem',
                        justifyContent: 'center',
                        backgroundColor: 'var(--brand-primary)',
                        borderColor: 'var(--brand-primary)',
                        color: '#ffffff'
                      }}
                    >
                      <span>Explore Synthesis</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ROW 2: BALANCED SUPPORTING SYNTHESIS TIER (PRODUCT ACCELERATION & GLOBAL REACH) */}
          {digitalAcceleration && (
            <div 
              style={{
                backgroundColor: 'rgba(0, 23, 56, 0.02)',
                padding: '1.5rem 2rem',
                borderBottom: '1px solid var(--border-light)',
                display: 'grid',
                gridTemplateColumns: '1.2fr 0.8fr',
                gap: '2rem',
                alignItems: 'center'
              }}
              className="synthesis-supporting-tier"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                  <span style={{
                    fontSize: '0.675rem',
                    fontWeight: 800,
                    padding: '0.15rem 0.5rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    color: 'var(--brand-blue-600)',
                    letterSpacing: '0.08em'
                  }}>
                    SUPPORTING SYNTHESIS CAPABILITY
                  </span>
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--brand-navy-950)', margin: 0, fontWeight: 700 }}>
                    {digitalAcceleration.title}
                  </h4>
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
                  {digitalAcceleration.description}
                </p>
              </div>

              {/* Supporting Highlights & Action */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {digitalAcceleration.benefits.map((b, i) => (
                    <span 
                      key={i}
                      style={{
                        fontSize: '0.725rem',
                        fontWeight: 600,
                        padding: '0.25rem 0.6rem',
                        borderRadius: '4px',
                        backgroundColor: '#ffffff',
                        border: '1px solid var(--border-light)',
                        color: 'var(--brand-navy-900)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}
                    >
                      <CheckCircle2 size={12} color="var(--brand-blue-600)" />
                      {b}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => onOpenConsultation(digitalAcceleration.title)}
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--brand-blue-600)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: 0
                    }}
                  >
                    <span>Inquire About Product Acceleration</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ROW 3: CROSS-DISCIPLINE DELIVERY GUARANTEE CLOSURE BAR */}
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            padding: '1.25rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Sparkles size={18} color="var(--brand-blue-600)" />
              <span style={{ fontSize: '0.85rem', color: 'var(--brand-navy-950)', fontWeight: 600 }}>
                Every solution is delivered by a dedicated cross-functional pod combining pedagogy, engineering, creative media, and QA.
              </span>
            </div>
            <button
              onClick={() => onOpenConsultation('Multi-Disciplinary Synthesis Consultation')}
              style={{
                fontSize: '0.825rem',
                fontWeight: 700,
                color: 'var(--brand-blue-600)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: 0
              }}
            >
              <span>Request Custom Synthesis Architecture</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .synthesis-territories-surface {
            grid-template-columns: 1fr !important;
          }
          .synthesis-territory-segment {
            border-right: none !important;
            border-bottom: 1px solid var(--border-light) !important;
          }
          .synthesis-supporting-tier {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
        }
        @media (max-width: 640px) {
          .synthesis-top-feeder {
            padding: 1.15rem 1.25rem !important;
          }
          .synthesis-territory-segment {
            padding: 1.35rem 1.25rem !important;
          }
          .synthesis-supporting-tier {
            padding: 1.25rem !important;
          }
        }
      `}</style>
    </section>
  );
};
