import React from 'react';
import { 
  Workflow, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Search, 
  Compass, 
  Users, 
  Award, 
  Sparkles,
  Layers
} from 'lucide-react';

interface HowWeWorkProps {
  onOpenConsultation: (topic: string) => void;
  contentMode?: string;
}

export const HowWeWork: React.FC<HowWeWorkProps> = ({ 
  onOpenConsultation 
}) => {
  const lifecycleSteps = [
    {
      num: '01',
      phase: 'Discover',
      title: 'Scoping & Alignment',
      desc: 'Audit requirements, define outcomes, map dependencies, and establish delivery expectations.',
      color: 'var(--brand-blue-600, #004593)',
      icon: Search
    },
    {
      num: '02',
      phase: 'Architect',
      title: 'Solution & Delivery Design',
      desc: 'Translate requirements into practical delivery plans, technical architecture, experience design, and governance checkpoints.',
      color: 'var(--brand-cyan-500, #00b4b8)',
      icon: Compass
    },
    {
      num: '03',
      phase: 'Build',
      title: 'Synchronized Execution',
      desc: 'Dedicated cross-functional teams execute against agreed milestones, sprint cadences, and stakeholder review cycles.',
      color: 'var(--brand-gold-500, #e5b315)',
      icon: Users
    },
    {
      num: '04',
      phase: 'Validate',
      title: 'Quality & Acceptance',
      desc: 'Apply structured QA, accessibility, compliance, stakeholder review, and acceptance gates before release.',
      color: 'var(--brand-green-500, #49A429)',
      icon: Award
    },
    {
      num: '05',
      phase: 'Transfer',
      title: 'Launch & Ownership',
      desc: 'Complete delivery handover with documentation, source assets, knowledge transfer, and optional ongoing support.',
      color: 'var(--brand-primary, #3E8F2A)',
      icon: CheckCircle2
    }
  ];

  return (
    <section 
      id="how-we-work" 
      className="section" 
      style={{ 
        backgroundColor: '#ffffff', 
        position: 'relative',
        borderTop: '1px solid var(--border-light, #e2e8f0)',
        borderBottom: '1px solid var(--border-light, #e2e8f0)'
      }}
    >
      <div className="container-wide">
        
        {/* ========================================================================= */}
        {/* 1. SECTION HEADER                                                         */}
        {/* ========================================================================= */}
        <div className="section-header" style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 3.5rem auto' }}>
          <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
            <Workflow size={14} color="var(--brand-primary)" />
            <span>Enterprise Engagement & Delivery</span>
          </div>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.95rem, 3.5vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 1rem 0', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            A delivery model engineered for enterprise clarity and scale
          </h2>
          <p className="section-description" style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.7, margin: 0 }}>
            Whether modernizing a single global curriculum or deploying a dedicated follow-the-sun technology squad, HexaLearn aligns to your governance, milestones, and commercial requirements.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 2. LEVEL 1 — THE GOVERNED EXECUTION LIFECYCLE                             */}
        {/* ========================================================================= */}
        <div style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          borderRadius: 'var(--radius-xl, 24px)',
          border: '1.5px solid var(--border-light, #e2e8f0)',
          padding: 'clamp(1.5rem, 3vw, 2.5rem)',
          marginBottom: '3rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          {/* Subheader */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            borderBottom: '1px solid var(--border-light, #e2e8f0)',
            paddingBottom: '1.25rem',
            marginBottom: '2rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-primary, #3E8F2A)' }} />
              <span style={{ 
                fontSize: '0.8rem', 
                fontWeight: 800, 
                color: 'var(--brand-navy-950, #000c22)', 
                letterSpacing: '0.08em', 
                textTransform: 'uppercase',
                fontFamily: 'var(--font-heading)'
              }}>
                THE GOVERNED EXECUTION LIFECYCLE
              </span>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
              Standardized across enterprise engagements
            </span>
          </div>

          {/* 5-Step Process Track */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, 1fr)',
            gap: 'clamp(1rem, 2vw, 1.75rem)',
            position: 'relative'
          }} className="how-we-work-lifecycle-track">
            {lifecycleSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div 
                  key={idx} 
                  className="lifecycle-step-item"
                  style={{ 
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start'
                  }}
                >
                  {/* Step Top Indicator */}
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.15rem' }}>
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      backgroundColor: '#ffffff',
                      border: `2px solid ${step.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: step.color,
                      fontWeight: 900,
                      fontSize: '0.88rem',
                      boxShadow: 'var(--shadow-sm)',
                      flexShrink: 0,
                      zIndex: 2
                    }}>
                      {step.num}
                    </div>
                    {idx < lifecycleSteps.length - 1 && (
                      <div 
                        className="lifecycle-step-connector"
                        style={{
                          flexGrow: 1,
                          height: '2px',
                          background: `linear-gradient(90deg, ${step.color} 0%, ${lifecycleSteps[idx + 1].color} 100%)`,
                          marginLeft: '8px',
                          opacity: 0.6
                        }} 
                      />
                    )}
                  </div>

                  {/* Step Content */}
                  <div style={{ 
                    fontSize: '0.72rem', 
                    fontWeight: 800, 
                    color: step.color, 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.06em',
                    marginBottom: '0.25rem'
                  }}>
                    {step.phase}
                  </div>
                  <h3 style={{ 
                    fontSize: '1.02rem', 
                    fontWeight: 800, 
                    color: 'var(--brand-navy-950, #000c22)', 
                    margin: '0 0 0.5rem 0',
                    lineHeight: 1.3
                  }}>
                    {step.title}
                  </h3>
                  <p style={{ 
                    fontSize: '0.85rem', 
                    color: 'var(--text-secondary, #334155)', 
                    lineHeight: 1.6, 
                    margin: 0 
                  }}>
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. LEVEL 2 — FLEXIBLE ENTERPRISE ENGAGEMENT                               */}
        {/* ========================================================================= */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{
            fontSize: '0.78rem',
            fontWeight: 800,
            color: 'var(--brand-blue-600, #004593)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            FLEXIBLE ENTERPRISE ENGAGEMENT
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.75rem',
            alignItems: 'stretch'
          }} className="how-we-work-engagement-grid">
            
            {/* Model 01: Fixed-Price Project */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              borderRadius: 'var(--radius-xl, 24px)',
              padding: 'clamp(1.75rem, 2.5vw, 2.25rem)',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.25s ease'
            }} className="engagement-card">
              <div>
                <div style={{ 
                  fontSize: '0.72rem', 
                  fontWeight: 800, 
                  color: 'var(--brand-blue-600, #004593)', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.06em', 
                  marginBottom: '0.5rem' 
                }}>
                  DEFINED SCOPE & BUDGET
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.75rem 0', lineHeight: 1.25 }}>
                  Fixed-Price Project
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  For initiatives with clearly defined deliverables, milestones and acceptance criteria.
                </p>

                <div style={{ borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '1.25rem', marginBottom: '1.75rem' }}>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #001738)' }}>
                      <CheckCircle2 size={16} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Agreed scope and deliverables</span>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #001738)' }}>
                      <CheckCircle2 size={16} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Milestone-based payments</span>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #001738)' }}>
                      <CheckCircle2 size={16} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Defined timeline and budget</span>
                    </li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation('Fixed-Price Project Inquiry')}
                className="btn btn-outline"
                style={{
                  width: '100%',
                  padding: '0.85rem 1.25rem',
                  borderRadius: 'var(--radius-md, 10px)',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  backgroundColor: '#ffffff',
                  color: 'var(--brand-navy-950, #000c22)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue-600)';
                  e.currentTarget.style.color = 'var(--brand-blue-600)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                  e.currentTarget.style.color = 'var(--brand-navy-950, #000c22)';
                  e.currentTarget.style.backgroundColor = '#ffffff';
                }}
              >
                <span>Discuss Your Project</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Model 02: Dedicated Delivery Team (FEATURED) */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '2px solid var(--brand-primary, #3E8F2A)',
              borderRadius: 'var(--radius-xl, 24px)',
              padding: 'clamp(1.75rem, 2.5vw, 2.25rem)',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              transition: 'all 0.25s ease'
            }} className="engagement-card featured-engagement-card">
              {/* Featured Badge */}
              <div style={{
                position: 'absolute',
                top: '-12px',
                right: '24px',
                backgroundColor: 'var(--brand-primary, #3E8F2A)',
                color: '#ffffff',
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '3px 12px',
                borderRadius: 'var(--radius-full)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                boxShadow: '0 2px 8px rgba(62, 143, 42, 0.35)'
              }}>
                Most Common
              </div>

              <div>
                <div style={{ 
                  fontSize: '0.72rem', 
                  fontWeight: 800, 
                  color: 'var(--brand-primary, #3E8F2A)', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.06em', 
                  marginBottom: '0.5rem' 
                }}>
                  FLEXIBLE TEAM CAPACITY
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.75rem 0', lineHeight: 1.25 }}>
                  Dedicated Delivery Team
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  For organizations that need a dedicated group of specialists aligned to an ongoing roadmap.
                </p>

                <div style={{ borderTop: '1px solid rgba(62, 143, 42, 0.2)', paddingTop: '1.25rem', marginBottom: '1.75rem' }}>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #001738)' }}>
                      <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <strong style={{ color: 'var(--brand-navy-950)' }}>Dedicated specialists aligned to your needs</strong>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #001738)' }}>
                      <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Flexible capacity as priorities change</span>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #001738)' }}>
                      <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Direct collaboration with your team</span>
                    </li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation('Dedicated Delivery Team Inquiry')}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '0.85rem 1.25rem',
                  borderRadius: 'var(--radius-md, 10px)',
                  backgroundColor: 'var(--brand-primary, #3E8F2A)',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 14px rgba(62, 143, 42, 0.3)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 18px rgba(62, 143, 42, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(62, 143, 42, 0.3)';
                }}
              >
                <span>Build Your Team</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Model 03: Ongoing Support & Retainer */}
            <div style={{
              backgroundColor: '#ffffff',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              borderRadius: 'var(--radius-xl, 24px)',
              padding: 'clamp(1.75rem, 2.5vw, 2.25rem)',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.25s ease'
            }} className="engagement-card">
              <div>
                <div style={{ 
                  fontSize: '0.72rem', 
                  fontWeight: 800, 
                  color: 'var(--brand-gold-500, #e5b315)', 
                  textTransform: 'uppercase', 
                  letterSpacing: '0.06em', 
                  marginBottom: '0.5rem' 
                }}>
                  LONG-TERM PARTNERSHIP
                </div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.75rem 0', lineHeight: 1.25 }}>
                  Ongoing Support & Retainer
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  For organizations requiring continuous enhancement, maintenance, optimization or specialist support.
                </p>

                <div style={{ borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '1.25rem', marginBottom: '1.75rem' }}>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #001738)' }}>
                      <CheckCircle2 size={16} color="var(--brand-gold-500, #e5b315)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Predictable ongoing support</span>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #001738)' }}>
                      <CheckCircle2 size={16} color="var(--brand-gold-500, #e5b315)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Priority issue resolution</span>
                    </li>
                    <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--text-primary, #001738)' }}>
                      <CheckCircle2 size={16} color="var(--brand-gold-500, #e5b315)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>Continuous improvement and maintenance</span>
                    </li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation('Ongoing Support & Retainer Inquiry')}
                className="btn btn-outline"
                style={{
                  width: '100%',
                  padding: '0.85rem 1.25rem',
                  borderRadius: 'var(--radius-md, 10px)',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  backgroundColor: '#ffffff',
                  color: 'var(--brand-navy-950, #000c22)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-gold-500)';
                  e.currentTarget.style.color = 'var(--brand-gold-500)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                  e.currentTarget.style.color = 'var(--brand-navy-950, #000c22)';
                  e.currentTarget.style.backgroundColor = '#ffffff';
                }}
              >
                <span>Discuss Ongoing Support</span>
                <ArrowRight size={16} />
              </button>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. COMMERCIAL TRUST STRIP                                                 */}
        {/* ========================================================================= */}
        <div style={{
          backgroundColor: 'var(--brand-navy-950, #000c22)',
          borderRadius: 'var(--radius-lg, 16px)',
          padding: '1.25rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.25rem',
          color: '#ffffff',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.01em' }}>
              Commercial Peace of Mind
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>
              Clear milestones · Transparent engagement · No proprietary vendor lock-in · 100% Client IP ownership
            </span>
          </div>

          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            fontSize: '0.82rem', 
            fontWeight: 700, 
            color: 'var(--brand-cyan-300, #00d2d4)',
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            padding: '6px 14px',
            borderRadius: 'var(--radius-full)'
          }}>
            <ShieldCheck size={16} color="var(--brand-cyan-300)" />
            <span>Enterprise governance and quality processes</span>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .how-we-work-lifecycle-track {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 2rem !important;
          }
          .lifecycle-step-connector {
            display: none !important;
          }
          .how-we-work-engagement-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .how-we-work-lifecycle-track {
            grid-template-columns: 1fr !important;
            gap: 1.75rem !important;
          }
          .lifecycle-step-item {
            padding-left: 1rem;
            border-left: 2px solid var(--border-light, #e2e8f0);
            margin-left: 19px;
          }
          .lifecycle-step-item > div:first-child {
            margin-left: calc(-1rem - 20px);
          }
        }
      `}</style>
    </section>
  );
};
