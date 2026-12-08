import React, { useState } from 'react';
import { 
  GraduationCap, 
  Code2, 
  Bot, 
  TrendingUp, 
  ChevronRight, 
  SlidersHorizontal,
  ChevronDown,
  Layers,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { EnterpriseProblemsGraphic } from '../../ui/EnterpriseProblemsGraphic';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';

interface EnterpriseProblemsProps {
  onOpenConsultation: (topic: string) => void;
  contentMode?: ContentMode;
}

export const EnterpriseProblems: React.FC<EnterpriseProblemsProps> = ({ 
  onOpenConsultation,
  contentMode = 'balanced'
}) => {
  const [selectedProblemIndex, setSelectedProblemIndex] = useState<number>(0);
  const problemsContent = HOMEPAGE_CONTENT_MODES[contentMode].problems;

  // Problem icons mapping
  const iconMap: Record<string, any> = {
    'learning-transformation': GraduationCap,
    'enterprise-platforms': Code2,
    'applied-ai': Bot,
    'digital-experience': TrendingUp,
    'digital-products-scalability': Layers
  };

  const accentColorMap: Record<string, string> = {
    'learning-transformation': 'var(--brand-primary)',
    'enterprise-platforms': 'var(--brand-primary)',
    'applied-ai': 'var(--brand-primary)',
    'digital-experience': 'var(--brand-primary)',
    'digital-products-scalability': 'var(--brand-primary)'
  };

  const problems = problemsContent.items.map(item => ({
    ...item,
    icon: iconMap[item.id] || Layers,
    accentColor: accentColorMap[item.id] || 'var(--brand-accent)'
  }));

  const activeProblem = problems[selectedProblemIndex];
  const ActiveIcon = activeProblem.icon;

  return (
    <section 
      id="problems-we-solve" 
      className="section" 
      style={{ 
        backgroundColor: 'var(--brand-navy-950)',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Ambient Glows */}
      <div 
        className="ambient-glow-1"
        style={{
          position: 'absolute',
          top: '-15%',
          right: '5%',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--brand-accent) 0%, rgba(73, 164, 41, 0.15) 45%, transparent 70%)',
          opacity: 0.2,
          filter: 'blur(90px)',
          pointerEvents: 'none'
        }} 
        aria-hidden="true"
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill dark">
            <SlidersHorizontal size={14} color="var(--brand-cyan-300)" />
            <span>{problemsContent.badge}</span>
          </div>
          <h2 className="section-title" style={{ color: '#ffffff' }}>
            {problemsContent.title}
          </h2>
          <p className="section-description" style={{ color: 'var(--text-inverse-muted)' }}>
            {problemsContent.description}
          </p>
        </div>

        {/* Signature Abstract Geometric Transformation Graphic */}
        <EnterpriseProblemsGraphic />

        {/* Dynamic 5-Pathway Interactive Grid */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 1.35fr',
            gap: 'clamp(1.5rem, 3vw, 2.5rem)',
            alignItems: 'stretch',
            marginBottom: '3rem',
            position: 'relative'
          }} 
          className="problems-pathway-layout"
        >
          {/* LEFT: 5 Problem Selector Tabs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
            
            {/* Subtle Vertical Flow Guide Line */}
            <div 
              className="vertical-flow-guide"
              style={{
                position: 'absolute',
                top: '24px',
                bottom: '24px',
                left: '27px',
                width: '2px',
                background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.05), var(--border-accent), rgba(255, 255, 255, 0.05))',
                zIndex: 0,
                pointerEvents: 'none'
              }} 
            />

            {problems.map((prob, idx) => {
              const isSelected = selectedProblemIndex === idx;

              return (
                <div
                  key={prob.id}
                  onClick={() => setSelectedProblemIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProblemIndex(idx);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    padding: '1.15rem 1.25rem',
                    backgroundColor: isSelected ? 'rgba(0, 23, 56, 0.85)' : 'rgba(255, 255, 255, 0.03)',
                    border: isSelected ? `1.5px solid ${prob.accentColor}` : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    backdropFilter: 'blur(8px)',
                    boxShadow: isSelected ? `0 10px 30px var(--shadow-glow)` : 'none',
                    width: '100%'
                  }}
                >
                  {/* Number Node Marker */}
                  <div 
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: isSelected ? prob.accentColor : 'rgba(255, 255, 255, 0.06)',
                      color: isSelected ? '#000c22' : 'rgba(255, 255, 255, 0.6)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      fontFamily: 'var(--font-heading)',
                      flexShrink: 0,
                      boxShadow: isSelected ? `0 0 14px ${prob.accentColor}` : 'none',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    {prob.number}
                  </div>

                  {/* Title & Tag */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ 
                      fontSize: '0.675rem', 
                      fontWeight: 700, 
                      color: isSelected ? prob.accentColor : 'var(--text-inverse-muted)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      marginBottom: '0.2rem'
                    }}>
                      {prob.tag}
                    </div>
                    <h3 style={{ 
                      fontSize: '1rem', 
                      color: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.85)', 
                      margin: 0,
                      fontWeight: isSelected ? 700 : 600,
                      lineHeight: 1.3
                    }}>
                      {prob.title}
                    </h3>
                  </div>

                  <ChevronRight 
                    size={16} 
                    color={isSelected ? prob.accentColor : 'rgba(255, 255, 255, 0.3)'} 
                    style={{ marginTop: '4px', flexShrink: 0, transition: 'transform 0.2s ease', transform: isSelected ? 'translateX(3px)' : 'none' }} 
                  />
                </div>
              );
            })}
          </div>

          {/* RIGHT: Active Transformation Pathway Showcase */}
          <div 
            style={{
              backgroundColor: '#001738',
              borderRadius: 'var(--radius-xl)',
              border: '1.5px solid var(--border-accent)',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 45px rgba(0, 0, 0, 0.5)'
            }}
          >
            {/* Top Accent Strip */}
            <div 
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                backgroundColor: activeProblem.accentColor
              }} 
            />

            <div>
              {/* Header Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: `${activeProblem.accentColor}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <ActiveIcon size={20} color={activeProblem.accentColor} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: activeProblem.accentColor, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Pathway {activeProblem.number}
                    </span>
                    <div style={{ fontSize: '0.825rem', color: '#94a3b8' }}>
                      {activeProblem.tag}
                    </div>
                  </div>
                </div>

                <span style={{
                  padding: '0.2rem 0.65rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: '#cbd5e1'
                }}>
                  Validated Enterprise Solution
                </span>
              </div>

              {/* Problem Title & Baseline Bottleneck */}
              <h3 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.85rem)', color: '#ffffff', marginBottom: '1rem', lineHeight: 1.25, fontWeight: 700 }}>
                {activeProblem.title}
              </h3>

              {/* The Operational Challenge Box */}
              <div style={{
                backgroundColor: 'rgba(0, 12, 34, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: 'var(--radius-md)',
                padding: '1.15rem',
                marginBottom: '1.25rem'
              }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                  The Enterprise Bottleneck:
                </div>
                <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.6, margin: 0 }}>
                  {activeProblem.challenge}
                </p>
              </div>

              {/* The HexaLearn Architectural Approach */}
              <div style={{
                backgroundColor: 'rgba(73, 164, 41, 0.08)',
                border: '1px solid rgba(73, 164, 41, 0.25)',
                borderRadius: 'var(--radius-md)',
                padding: '1.15rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent-vibrant)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                  HexaLearn Synthesized Solution:
                </div>
                <p style={{ fontSize: '0.95rem', color: '#ffffff', lineHeight: 1.6, margin: 0, fontWeight: 500 }}>
                  {activeProblem.approach}
                </p>
              </div>

              {/* Targeted Badges and Outcome */}
              <div style={{ marginBottom: '1.75rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                  {activeProblem.badges.map((badge, bIdx) => (
                    <span 
                      key={bIdx}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        color: '#cbd5e1'
                      }}
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', backgroundColor: 'rgba(0, 18, 56, 0.5)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <CheckCircle2 size={16} color="var(--brand-accent-vibrant)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.95)', lineHeight: 1.5, fontWeight: 600 }}>
                    {activeProblem.valueOutcome}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div style={{
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div style={{ fontSize: '0.825rem', color: '#94a3b8' }}>
                Delivered by integrated cross-functional squads.
              </div>
              <button
                onClick={() => onOpenConsultation(`${activeProblem.title} Audit`)}
                className="btn btn-primary"
                style={{
                  fontSize: '0.88rem',
                  padding: '0.65rem 1.45rem',
                  backgroundColor: activeProblem.accentColor,
                  border: 'none'
                }}
              >
                <span>Consult on this Solution</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Credibility Reinforcement Footer */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem 1.75rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
            <ShieldCheck size={20} color="var(--brand-cyan-300)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Over 120+ global organizations have partnered with HexaLearn to resolve these architectural, pedagogical, and digital bottlenecks.
            </span>
          </div>
          <button
            onClick={() => onOpenConsultation('Comprehensive Enterprise Audit')}
            style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'var(--brand-cyan-300)',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: 0
            }}
          >
            <span>Request Strategic Assessment</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .problems-pathway-layout {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .vertical-flow-guide {
            display: none !important;
          }
        }
        @media (max-width: 640px) {
          .problems-pathway-layout {
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};
