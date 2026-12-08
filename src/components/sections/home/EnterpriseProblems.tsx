import React, { useState } from 'react';
import {
  GraduationCap,
  Code2,
  Bot,
  Palette,
  ChevronRight,
  SlidersHorizontal,
  Layers,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { EnterpriseProblemsPuzzleGraphic } from '../../ui/EnterpriseProblemsPuzzleGraphic';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';
import { useBusinessFact } from '../../../services/businessFacts';

interface EnterpriseProblemsProps {
  onOpenConsultation: (topic: string) => void;
  contentMode?: ContentMode;
}

export const EnterpriseProblems: React.FC<EnterpriseProblemsProps> = ({
  onOpenConsultation,
  contentMode = 'balanced'
}) => {
  const [selectedProblemIndex, setSelectedProblemIndex] = useState<number>(0);
  // Independent open tabs state for mobile view: Learning transformation (0) open by default
  const [mobileOpenTabs, setMobileOpenTabs] = useState<Set<number>>(new Set([0]));
  const problemsContent = HOMEPAGE_CONTENT_MODES[contentMode].problems;
  const clientsFact = useBusinessFact('company.enterprise_clients');

  const toggleMobileTab = (index: number) => {
    setMobileOpenTabs((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  // Problem icons mapping
  const iconMap: Record<string, any> = {
    'learning-transformation': GraduationCap,
    'enterprise-platforms': Code2,
    'applied-ai': Bot,
    'digital-experience': Palette,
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

        {/* Option 2 Puzzle Collaboration Graphic */}
        <EnterpriseProblemsPuzzleGraphic />

        {/* Dynamic 5-Pathway Layout: Desktop Side-by-Side Grid & Mobile Smooth Inline Accordion */}
        
        {/* DESKTOP VIEW (>= 768px) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 1.35fr',
            gap: 'clamp(1.5rem, 3vw, 2.5rem)',
            alignItems: 'stretch',
            marginBottom: '3rem',
            position: 'relative'
          }}
          className="problems-desktop-layout"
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
                      fontWeight: 600,
                      lineHeight: 1.35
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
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
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: '#cbd5e1'
                }}>
                  Validated enterprise solution
                </span>
              </div>

              {/* Problem Title & Baseline Bottleneck */}
              <h3 style={{ fontSize: 'clamp(1.35rem, 2.3vw, 1.75rem)', color: '#ffffff', marginBottom: '1.15rem', lineHeight: 1.3, fontWeight: 700 }}>
                {activeProblem.title}
              </h3>

              {/* The Operational Challenge Box */}
              <div style={{
                backgroundColor: 'rgba(0, 12, 34, 0.7)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: 'var(--radius-md)',
                padding: '1.15rem 1.25rem',
                marginBottom: '1rem'
              }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                  The enterprise bottleneck:
                </div>
                <p style={{ fontSize: '0.92rem', color: '#e2e8f0', lineHeight: 1.6, margin: 0 }}>
                  {activeProblem.challenge}
                </p>
              </div>

              {/* The HexaLearn Architectural Approach (Refined Contrast) */}
              <div style={{
                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(73, 164, 41, 0.3)',
                borderRadius: 'var(--radius-md)',
                padding: '1.15rem 1.25rem',
                marginBottom: '1.35rem'
              }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                  HexaLearn synthesized solution:
                </div>
                <p style={{ fontSize: '0.94rem', color: '#ffffff', lineHeight: 1.6, margin: 0, fontWeight: 400 }}>
                  {activeProblem.approach}
                </p>
              </div>

              {/* Targeted Badges and Outcome */}
              <div style={{ marginBottom: '1.75rem' }}>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '0.65rem',
                  marginBottom: '1rem'
                }}>
                  {activeProblem.badges.map((badge, bIdx) => (
                    <React.Fragment key={bIdx}>
                      {bIdx > 0 && (
                        <span
                          style={{
                            display: 'inline-block',
                            width: '1px',
                            height: '14px',
                            background: 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.25) 20%, rgba(255, 255, 255, 0.25) 80%, transparent)',
                            verticalAlign: 'middle',
                            flexShrink: 0
                          }}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          padding: '3px 10px',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: 'rgba(255, 255, 255, 0.06)',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          color: '#cbd5e1',
                          display: 'inline-flex',
                          alignItems: 'center'
                        }}
                      >
                        {badge}
                      </span>
                    </React.Fragment>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', backgroundColor: 'rgba(0, 18, 56, 0.65)', padding: '0.9rem 1.15rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  <CheckCircle2 size={16} color="var(--brand-accent, #49A429)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.88rem', color: '#f8fafc', lineHeight: 1.5, fontWeight: 500 }}>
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
                Delivered by an integrated, cross-functional team.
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
                <span>Consult on this solution</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE VIEW (< 768px): Smooth Accordion with 'Learning transformation' Open by Default */}
        <div className="problems-mobile-accordion" style={{ marginBottom: '2.5rem' }}>
          {problems.map((prob, idx) => {
            const isExpanded = mobileOpenTabs.has(idx);
            const ProbIcon = prob.icon;

            return (
              <div
                key={prob.id}
                className={`problem-accordion-card ${isExpanded ? 'active' : ''}`}
                style={{
                  marginBottom: '0.75rem',
                  backgroundColor: isExpanded ? 'rgba(0, 23, 56, 0.95)' : 'rgba(255, 255, 255, 0.03)',
                  border: isExpanded ? `1.5px solid ${prob.accentColor}` : '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  transition: 'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                  boxShadow: isExpanded ? '0 12px 30px rgba(0, 0, 0, 0.45)' : 'none'
                }}
              >
                {/* Accordion Tab Header */}
                <button
                  onClick={() => toggleMobileTab(idx)}
                  className="problem-accordion-header"
                  aria-expanded={isExpanded}
                  style={{
                    width: '100%',
                    padding: '1rem 1.15rem',
                    background: 'transparent',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: isExpanded ? prob.accentColor : 'rgba(255, 255, 255, 0.06)',
                        color: isExpanded ? '#000c22' : 'rgba(255, 255, 255, 0.7)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-heading)',
                        flexShrink: 0,
                        transition: 'all 0.25s ease'
                      }}
                    >
                      {prob.number}
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        color: isExpanded ? prob.accentColor : 'var(--text-inverse-muted)',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        marginBottom: '0.15rem'
                      }}>
                        {prob.tag}
                      </div>
                      <div style={{
                        fontSize: '0.92rem',
                        fontWeight: 650,
                        color: isExpanded ? '#ffffff' : 'rgba(255, 255, 255, 0.85)',
                        lineHeight: 1.3
                      }}>
                        {prob.title}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: isExpanded ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)'
                    }}
                  >
                    <ChevronRight size={16} color={isExpanded ? prob.accentColor : 'rgba(255, 255, 255, 0.4)'} />
                  </div>
                </button>

                {/* Accordion Smooth Collapsible Body */}
                <div
                  className="problem-accordion-collapse"
                  style={{
                    display: 'grid',
                    gridTemplateRows: isExpanded ? '1fr' : '0fr',
                    transition: 'grid-template-rows 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
                    opacity: isExpanded ? 1 : 0
                  }}
                >
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '0 1.15rem 1.25rem 1.15rem', borderTop: isExpanded ? '1px solid rgba(255, 255, 255, 0.08)' : 'none', paddingTop: '1rem' }}>
                      {/* Operational Challenge */}
                      <div style={{
                        backgroundColor: 'rgba(0, 12, 34, 0.75)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: 'var(--radius-md)',
                        padding: '0.85rem 1rem',
                        marginBottom: '0.75rem'
                      }}>
                        <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>
                          The enterprise bottleneck:
                        </div>
                        <p style={{ fontSize: '0.86rem', color: '#e2e8f0', lineHeight: 1.5, margin: 0 }}>
                          {prob.challenge}
                        </p>
                      </div>

                      {/* HexaLearn Synthesized Solution */}
                      <div style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.08)',
                        border: '1px solid rgba(73, 164, 41, 0.3)',
                        borderRadius: 'var(--radius-md)',
                        padding: '0.85rem 1rem',
                        marginBottom: '0.85rem'
                      }}>
                        <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>
                          HexaLearn synthesized solution:
                        </div>
                        <p style={{ fontSize: '0.88rem', color: '#ffffff', lineHeight: 1.5, margin: 0 }}>
                          {prob.approach}
                        </p>
                      </div>

                      {/* Badges */}
                      <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '0.45rem',
                        marginBottom: '0.85rem'
                      }}>
                        {prob.badges.map((badge, bIdx) => (
                          <React.Fragment key={bIdx}>
                            {bIdx > 0 && (
                              <span
                                style={{
                                  display: 'inline-block',
                                  width: '1px',
                                  height: '12px',
                                  background: 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.25) 20%, rgba(255, 255, 255, 0.25) 80%, transparent)',
                                  verticalAlign: 'middle',
                                  flexShrink: 0
                                }}
                                aria-hidden="true"
                              />
                            )}
                            <span
                              style={{
                                fontSize: '0.7rem',
                                fontWeight: 600,
                                padding: '2px 8px',
                                borderRadius: 'var(--radius-full)',
                                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                color: '#cbd5e1',
                                display: 'inline-flex',
                                alignItems: 'center'
                              }}
                            >
                              {badge}
                            </span>
                          </React.Fragment>
                        ))}
                      </div>

                      {/* Value Outcome */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        backgroundColor: 'rgba(0, 18, 56, 0.65)',
                        padding: '0.75rem 0.95rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        marginBottom: '1rem'
                      }}>
                        <CheckCircle2 size={15} color="var(--brand-accent, #49A429)" style={{ marginTop: '2px', flexShrink: 0 }} />
                        <span style={{ fontSize: '0.82rem', color: '#f8fafc', lineHeight: 1.45 }}>
                          {prob.valueOutcome}
                        </span>
                      </div>

                      {/* Action Button */}
                      <div className="problem-accordion-action-wrap" style={{ marginTop: '0.5rem' }}>
                        <button
                          onClick={() => onOpenConsultation(`${prob.title} Audit`)}
                          className="btn btn-primary problem-accordion-btn"
                          style={{
                            fontSize: '0.8rem',
                            padding: '0.5rem 1rem',
                            backgroundColor: prob.accentColor,
                            border: 'none',
                            width: 'auto',
                            maxWidth: 'fit-content',
                            minHeight: '36px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.35rem',
                            borderRadius: 'var(--radius-full)'
                          }}
                        >
                          <span>Consult on this solution</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Credibility Reinforcement Footer */}
        <div
          className="problems-reinforcement-footer"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem 1.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div className="problems-reinforcement-text" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
            <ShieldCheck size={20} color="var(--brand-cyan-300)" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              {clientsFact.display || '120+'} global organizations trusted HexaLearn to resolve their architectural, pedagogical, and digital bottlenecks.
            </span>
          </div>
          <div className="problems-reinforcement-link-wrap">
            <button
              onClick={() => onOpenConsultation('Comprehensive Enterprise Audit')}
              className="problems-reinforcement-link"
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
              <span>Request strategic assessment</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .problems-desktop-layout {
          display: grid;
        }
        .problems-mobile-accordion {
          display: none;
        }

        @media (max-width: 768px) {
          .problems-desktop-layout {
            display: none !important;
          }
          .problems-mobile-accordion {
            display: block !important;
          }
          .problem-accordion-action-wrap {
            display: flex !important;
            justify-content: flex-start !important;
          }
          .problems-reinforcement-footer {
            flex-direction: column !important;
            text-align: center !important;
            padding: 1.15rem 1rem !important;
            gap: 0.85rem !important;
          }
          .problems-reinforcement-text {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            min-width: 0 !important;
            gap: 0.5rem !important;
          }
          .problems-reinforcement-text span {
            font-size: 0.84rem !important;
            line-height: 1.5 !important;
          }
          .problems-reinforcement-link-wrap {
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
          }
        }
      `}</style>
    </section>
  );
};
