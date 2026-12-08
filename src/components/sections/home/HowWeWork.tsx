import React, { useState, useEffect } from 'react';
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
  Layers,
  ChevronDown
} from 'lucide-react';

interface HowWeWorkProps {
  onOpenConsultation: (topic: string) => void;
  contentMode?: string;
}

export const HowWeWork: React.FC<HowWeWorkProps> = ({
  onOpenConsultation
}) => {
  const [activeLifecycleIdx, setActiveLifecycleIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  // Track open/collapsed state for engagement models on mobile devices (Model 02 open by default)
  const [expandedModels, setExpandedModels] = useState<Record<string, boolean>>({
    'model-01': false,
    'model-02': true,
    'model-03': false,
    'model-04': false
  });

  const toggleModel = (modelId: string) => {
    setExpandedModels(prev => ({
      ...prev,
      [modelId]: !prev[modelId]
    }));
  };

  // Subtle auto-progression that pauses on user hover or interaction
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveLifecycleIdx(prev => (prev + 1) % 5);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const lifecycleSteps = [
    {
      num: '01',
      phase: 'Discover',
      title: 'Scoping & alignment',
      desc: 'Audit requirements, define outcomes, map dependencies, and establish delivery expectations.',
      color: 'var(--brand-blue-600, #004593)',
      icon: Search
    },
    {
      num: '02',
      phase: 'Architect',
      title: 'Solution & delivery design',
      desc: 'Translate requirements into practical delivery plans, technical architecture, experience design, and governance checkpoints.',
      color: 'var(--brand-cyan-500, #00b4b8)',
      icon: Compass
    },
    {
      num: '03',
      phase: 'Build',
      title: 'Planning & execution',
      desc: 'Dedicated cross-functional teams execute against agreed milestones, sprint cadences, and stakeholder review cycles.',
      color: 'var(--brand-primary, #3E8F2A)',
      icon: Users
    },
    {
      num: '04',
      phase: 'Validate',
      title: 'Quality & acceptance',
      desc: 'Apply structured QA, accessibility, compliance, stakeholder review, and acceptance gates before release.',
      color: 'var(--brand-accent, #49A429)',
      icon: Award
    },
    {
      num: '05',
      phase: 'Deliver',
      title: 'Launch & ownership',
      desc: 'Complete delivery handover with documentation, source assets, knowledge transfer, and optional ongoing support.',
      color: 'var(--brand-blue-600, #004593)',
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
        <div className="section-header">
          <div className="badge-pill">
            <Workflow size={14} color="var(--brand-primary)" />
            <span>Enterprise engagement & delivery</span>
          </div>
          <h2 className="section-title" style={{ color: 'var(--brand-navy-950, #000c22)' }}>
            A delivery model engineered for enterprise clarity and scale
          </h2>
          <p className="section-description">
            Whether modernizing a global curriculum or delivering a complex technology initiative, HexaLearn aligns with your governance, milestones, priorities, and commercial requirements, with the flexibility to extend delivery support when workload, timelines, or client needs require it.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 2. LEVEL 1: THE GOVERNED EXECUTION LIFECYCLE                              */}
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
              <div style={{ width: '8px', height: '8px', flexShrink: 0, borderRadius: '50%', backgroundColor: 'var(--brand-primary, #3E8F2A)' }} />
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
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: 'clamp(1rem, 2vw, 1.75rem)',
              position: 'relative'
            }}
            className="how-we-work-lifecycle-track"
          >
            {lifecycleSteps.map((step, idx) => {
              const Icon = step.icon;
              const isCurrent = activeLifecycleIdx === idx;
              return (
                <div
                  key={idx}
                  className="lifecycle-step-item"
                  role="tab"
                  tabIndex={0}
                  aria-selected={isCurrent}
                  aria-label={`Step ${step.num}: ${step.phase} - ${step.title}`}
                  onClick={() => setActiveLifecycleIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveLifecycleIdx(idx);
                    }
                  }}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    cursor: 'pointer',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: isCurrent ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
                    border: isCurrent ? `1.5px solid ${step.color}` : '1.5px solid transparent',
                    boxShadow: isCurrent ? '0 8px 24px rgba(0, 45, 120, 0.08)' : 'none',
                    transform: isCurrent ? 'translateY(-2px)' : 'none',
                    transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {/* Step Top Indicator */}
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.15rem' }}>
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      backgroundColor: isCurrent ? step.color : '#ffffff',
                      border: `2px solid ${step.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isCurrent ? '#ffffff' : step.color,
                      fontWeight: 900,
                      fontSize: '0.88rem',
                      boxShadow: isCurrent ? `0 4px 12px ${step.color}40` : 'var(--shadow-sm)',
                      flexShrink: 0,
                      zIndex: 2,
                      transition: 'all 0.3s ease'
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
                          opacity: isCurrent ? 1 : 0.4,
                          transition: 'opacity 0.3s ease'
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
        {/* ========================================================================= */}
        {/* 3. LEVEL 2: ENGAGEMENT MODELS                                             */}
        {/* ========================================================================= */}
        <div id="engagement-models" style={{ marginBottom: '3.5rem' }}>
          {/* Section Introduction */}
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.5rem' }}>
            <div className="badge-pill" style={{ marginBottom: '0.75rem' }}>
              <Layers size={14} color="var(--brand-primary)" />
              <span>Engagement models</span>
            </div>

            <h3 className="section-title" style={{
              fontSize: 'clamp(1.5rem, 2.75vw, 2.15rem)',
              color: 'var(--brand-navy-950, #000c22)',
              marginBottom: '0.85rem'
            }}>
              Flexible ways to work with us
            </h3>

            <p className="section-description" style={{
              maxWidth: '65ch',
              margin: '0 auto',
              fontSize: '0.96rem',
              lineHeight: 1.65
            }}>
              HexaLearn operates as a global partner delivering tailored learning, technology, and business solutions to diverse clients worldwide. To accommodate varying project scopes, risk tolerances, and budgets, we offer flexible engagement models designed to align seamlessly with each client's operational goals.
            </p>
          </div>

          {/* 4-Model Enterprise Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.25rem',
              alignItems: 'stretch'
            }}
            className="how-we-work-engagement-grid"
          >
            {/* Model 01 — Fixed-Price Model */}
            <div
              className={`engagement-card ${expandedModels['model-01'] ? 'expanded' : 'collapsed'}`}
              style={{
                backgroundColor: '#ffffff',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderRadius: 'var(--radius-xl, 20px)',
                padding: '1.5rem 1.35rem',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative'
              }}
            >
              <div>
                {/* Header / Clickable Toggle on Mobile */}
                <div
                  className="engagement-card-header"
                  onClick={() => toggleModel('model-01')}
                  role="button"
                  tabIndex={0}
                  aria-expanded={expandedModels['model-01']}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleModel('model-01');
                    }
                  }}
                >
                  <div>
                    <div style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: 'var(--brand-blue-600, #004593)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      marginBottom: '0.35rem'
                    }}>
                      Model 01
                    </div>

                    <h4 style={{
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #000c22)',
                      margin: '0 0 0.85rem 0',
                      lineHeight: 1.25
                    }}>
                      Fixed-price model
                    </h4>
                  </div>

                  <div className="engagement-mobile-toggle">
                    <ChevronDown size={18} className={`toggle-icon ${expandedModels['model-01'] ? 'open' : ''}`} />
                  </div>
                </div>

                {/* Collapsible Content Area */}
                <div className={`engagement-card-body ${expandedModels['model-01'] ? 'open' : 'closed'}`}>
                  <div className="engagement-card-body-inner">
                    {/* Primary Narrative: How it works */}
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                        How it works
                      </div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                        A predefined scope, cost, and timeline are agreed upon before project initiation. Execution follows a structured plan with minimal deviation.
                      </p>
                    </div>

                    {/* Supporting Spec 1: Best for */}
                    <div style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '0.75rem 0.85rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      marginBottom: '0.85rem'
                    }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-navy-900, #001738)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                        Best for
                      </div>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45, margin: 0 }}>
                        Clearly defined, self-contained projects with stable requirements, and minimal expected changes.
                      </p>
                    </div>

                    {/* Supporting Spec 2: Client advantages & delivery */}
                    <div style={{ borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '0.85rem', marginBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.15rem' }}>
                          Client advantages
                        </div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45, margin: 0 }}>
                          High budget predictability, clear timelines, and reduced management overhead.
                        </p>
                      </div>

                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.15rem' }}>
                          Delivery approach
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.4, margin: 0 }}>
                          A structured workflow is followed with defined roles across planning, execution, and quality assurance to ensure timely delivery.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`engagement-card-action ${expandedModels['model-01'] ? 'open' : 'closed'}`}>
                <button
                  onClick={() => onOpenConsultation('Fixed-Price Model Inquiry')}
                  className="btn btn-secondary"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md, 8px)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <span>Discuss fixed-price</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            {/* Model 02 — Time and Materials (T&M) Model */}
            <div
              className={`engagement-card ${expandedModels['model-02'] ? 'expanded' : 'collapsed'}`}
              style={{
                backgroundColor: '#ffffff',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderRadius: 'var(--radius-xl, 20px)',
                padding: '1.5rem 1.35rem',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative'
              }}
            >
              <div>
                {/* Header / Clickable Toggle on Mobile */}
                <div
                  className="engagement-card-header"
                  onClick={() => toggleModel('model-02')}
                  role="button"
                  tabIndex={0}
                  aria-expanded={expandedModels['model-02']}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleModel('model-02');
                    }
                  }}
                >
                  <div>
                    <div style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: 'var(--brand-blue-600, #004593)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      marginBottom: '0.35rem'
                    }}>
                      Model 02
                    </div>

                    <h4 style={{
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #000c22)',
                      margin: '0 0 0.85rem 0',
                      lineHeight: 1.25
                    }}>
                      Time & materials (T&M) model
                    </h4>
                  </div>

                  <div className="engagement-mobile-toggle">
                    <ChevronDown size={18} className={`toggle-icon ${expandedModels['model-02'] ? 'open' : ''}`} />
                  </div>
                </div>

                {/* Collapsible Content Area */}
                <div className={`engagement-card-body ${expandedModels['model-02'] ? 'open' : 'closed'}`}>
                  <div className="engagement-card-body-inner">
                    {/* Primary Narrative: How it works */}
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                        How it works
                      </div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                        Billing is based on the actual time and resources utilized. Work progresses iteratively, allowing flexibility in scope and priorities.
                      </p>
                    </div>

                    {/* Supporting Spec 1: Best for */}
                    <div style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '0.75rem 0.85rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      marginBottom: '0.85rem'
                    }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-navy-900, #001738)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                        Best for
                      </div>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45, margin: 0 }}>
                        Projects with evolving requirements, complex problem-solving needs, or undefined scope at the outset.
                      </p>
                    </div>

                    {/* Supporting Spec 2: Client advantages & delivery */}
                    <div style={{ borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '0.85rem', marginBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.15rem' }}>
                          Client advantages
                        </div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45, margin: 0 }}>
                          Maximum flexibility to adapt scope, priorities, and resource allocation as needs change.
                        </p>
                      </div>

                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.15rem' }}>
                          Delivery approach
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.4, margin: 0 }}>
                          Resources are dynamically allocated based on project needs, enabling continuous alignment with business priorities.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`engagement-card-action ${expandedModels['model-02'] ? 'open' : 'closed'}`}>
                <button
                  onClick={() => onOpenConsultation('Time and Materials Model Inquiry')}
                  className="btn btn-secondary"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md, 8px)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <span>Discuss T&M scope</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            {/* Model 03 — Dedicated Team Model */}
            <div
              className={`engagement-card ${expandedModels['model-03'] ? 'expanded' : 'collapsed'}`}
              style={{
                backgroundColor: '#ffffff',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderRadius: 'var(--radius-xl, 20px)',
                padding: '1.5rem 1.35rem',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative'
              }}
            >
              <div>
                {/* Header / Clickable Toggle on Mobile */}
                <div
                  className="engagement-card-header"
                  onClick={() => toggleModel('model-03')}
                  role="button"
                  tabIndex={0}
                  aria-expanded={expandedModels['model-03']}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleModel('model-03');
                    }
                  }}
                >
                  <div>
                    <div style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: 'var(--brand-primary, #3E8F2A)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      marginBottom: '0.35rem'
                    }}>
                      Model 03
                    </div>

                    <h4 style={{
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #000c22)',
                      margin: '0 0 0.85rem 0',
                      lineHeight: 1.25
                    }}>
                      Dedicated team model
                    </h4>
                  </div>

                  <div className="engagement-mobile-toggle">
                    <ChevronDown size={18} className={`toggle-icon ${expandedModels['model-03'] ? 'open' : ''}`} />
                  </div>
                </div>

                {/* Collapsible Content Area */}
                <div className={`engagement-card-body ${expandedModels['model-03'] ? 'open' : 'closed'}`}>
                  <div className="engagement-card-body-inner">
                    {/* Primary Narrative: How it works */}
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                        How it works
                      </div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                        A dedicated team is assigned to the client on a long-term basis, operating as an extension of the client’s internal team.
                      </p>
                    </div>

                    {/* Supporting Spec 1: Best for */}
                    <div style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '0.75rem 0.85rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      marginBottom: '0.85rem'
                    }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-navy-900, #001738)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                        Best for
                      </div>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45, margin: 0 }}>
                        Organizations with a continuous and predictable workload requiring consistent delivery and domain alignment.
                      </p>
                    </div>

                    {/* Supporting Spec 2: Client advantages & delivery */}
                    <div style={{ borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '0.85rem', marginBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.15rem' }}>
                          Client advantages
                        </div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45, margin: 0 }}>
                          Strong alignment with business goals, better process control, and deep understanding of internal standards.
                        </p>
                      </div>

                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.15rem' }}>
                          Delivery approach
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.4, margin: 0 }}>
                          A fully aligned team structure with dedicated management ensures seamless coordination and consistent output.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`engagement-card-action ${expandedModels['model-03'] ? 'open' : 'closed'}`}>
                <button
                  onClick={() => onOpenConsultation('Dedicated Team Model Inquiry')}
                  className="btn btn-secondary"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md, 8px)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <span>Build dedicated team</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            {/* Model 04 — Blended Model */}
            <div
              className={`engagement-card ${expandedModels['model-04'] ? 'expanded' : 'collapsed'}`}
              style={{
                backgroundColor: '#ffffff',
                border: '1.5px solid var(--border-light, #e2e8f0)',
                borderRadius: 'var(--radius-xl, 20px)',
                padding: '1.5rem 1.35rem',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative'
              }}
            >
              <div>
                {/* Header / Clickable Toggle on Mobile */}
                <div
                  className="engagement-card-header"
                  onClick={() => toggleModel('model-04')}
                  role="button"
                  tabIndex={0}
                  aria-expanded={expandedModels['model-04']}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleModel('model-04');
                    }
                  }}
                >
                  <div>
                    <div style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: 'var(--brand-primary, #3E8F2A)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      marginBottom: '0.35rem'
                    }}>
                      Model 04
                    </div>

                    <h4 style={{
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #000c22)',
                      margin: '0 0 0.85rem 0',
                      lineHeight: 1.25
                    }}>
                      Blended model
                    </h4>
                  </div>

                  <div className="engagement-mobile-toggle">
                    <ChevronDown size={18} className={`toggle-icon ${expandedModels['model-04'] ? 'open' : ''}`} />
                  </div>
                </div>

                {/* Collapsible Content Area */}
                <div className={`engagement-card-body ${expandedModels['model-04'] ? 'open' : 'closed'}`}>
                  <div className="engagement-card-body-inner">
                    {/* Primary Narrative: How it works */}
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                        How it works
                      </div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                        A hybrid approach combining a core dedicated team with flexible resources that can scale up or down as needed.
                      </p>
                    </div>

                    {/* Supporting Spec 1: Best for */}
                    <div style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '0.75rem 0.85rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      marginBottom: '0.85rem'
                    }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-navy-900, #001738)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>
                        Best for
                      </div>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45, margin: 0 }}>
                        Organizations with variable workloads, seasonal demands, or a mix of predictable and ad hoc requirements.
                      </p>
                    </div>

                    {/* Supporting Spec 2: Client advantages & delivery */}
                    <div style={{ borderTop: '1px solid var(--border-light, #e2e8f0)', paddingTop: '0.85rem', marginBottom: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.15rem' }}>
                          Client advantages
                        </div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45, margin: 0 }}>
                          Cost optimization through flexible scaling while maintaining continuity with a core team.
                        </p>
                      </div>

                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.15rem' }}>
                          Delivery approach
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.4, margin: 0 }}>
                          A stable core team is supplemented with on-demand resources to balance efficiency, scalability, and responsiveness.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`engagement-card-action ${expandedModels['model-04'] ? 'open' : 'closed'}`}>
                <button
                  onClick={() => onOpenConsultation('Blended Model Inquiry')}
                  className="btn btn-secondary"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md, 8px)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <span>Discuss blended scope</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. COMMERCIAL TRUST STRIP                                                 */}
        {/* ========================================================================= */}
        <div
          className="how-we-work-commercial-strip"
          style={{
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
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.01em' }}>Commercial guarantee </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>
              Clear milestones · Transparent engagement · No proprietary partner lock-in · 100% Client intellectual property ownership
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
        /* Desktop/Tablet behavior: always expanded and full grid */
        .engagement-mobile-toggle {
          display: none;
        }
        .engagement-card-header {
          display: block;
        }
        .engagement-card-body {
          display: block;
        }
        .engagement-card-action {
          display: block;
        }

        @media (max-width: 1200px) {
          .how-we-work-engagement-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.25rem !important;
          }
        }
        @media (max-width: 1024px) {
          .how-we-work-lifecycle-track {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 1.5rem !important;
          }
          .lifecycle-step-connector {
            display: none !important;
          }
        }
        @media (max-width: 640px) {
          #how-we-work {
            padding-top: 2rem !important;
            padding-bottom: 2rem !important;
          }
          #how-we-work .section-header {
            margin-bottom: 1.5rem !important;
          }
          #how-we-work .section-title {
            font-size: 1.45rem !important;
            line-height: 1.25 !important;
            margin-bottom: 0.5rem !important;
          }
          #how-we-work .section-description {
            font-size: 0.88rem !important;
            line-height: 1.5 !important;
            margin-bottom: 0 !important;
          }
          /* Compact Level 1: Governed Execution Lifecycle */
          #how-we-work .container-wide > div:nth-child(2) {
            padding: 1.15rem 0.95rem !important;
            margin-bottom: 1.75rem !important;
            border-radius: var(--radius-lg, 16px) !important;
          }
          #how-we-work .container-wide > div:nth-child(2) > div:first-child {
            padding-bottom: 0.75rem !important;
            margin-bottom: 1rem !important;
          }
          .how-we-work-lifecycle-track {
            grid-template-columns: 1fr !important;
            gap: 0.65rem !important;
          }
          .lifecycle-step-item {
            padding: 0.75rem 0.85rem !important;
            background-color: #ffffff !important;
            border: 1.5px solid var(--border-light, #e2e8f0) !important;
            border-radius: var(--radius-md, 10px) !important;
            margin-left: 0 !important;
            box-shadow: none !important;
            position: relative !important;
            overflow: hidden !important;
          }
          .lifecycle-step-item[aria-selected="true"] {
            background-color: #ffffff !important;
            background-image: radial-gradient(circle at 92% 88%, rgba(73, 164, 41, 0.16) 0%, rgba(73, 164, 41, 0.04) 45%, transparent 70%) !important;
            border-color: var(--brand-accent, #49A429) !important;
            box-shadow: 0 4px 16px rgba(73, 164, 41, 0.1) !important;
          }
          .lifecycle-step-item > div:first-child {
            margin-bottom: 0.5rem !important;
          }
          .lifecycle-step-item > div:first-child > div:first-child {
            width: 30px !important;
            height: 30px !important;
            font-size: 0.78rem !important;
            border-radius: 8px !important;
          }
          .lifecycle-step-item h3 {
            font-size: 0.92rem !important;
            margin-bottom: 0.25rem !important;
          }
          .lifecycle-step-item p {
            font-size: 0.8rem !important;
            line-height: 1.4 !important;
          }

          /* Compact Level 2: Engagement Models with Accordion on Mobile */
          #engagement-models {
            margin-bottom: 1.75rem !important;
          }
          #engagement-models > div:first-child {
            margin-bottom: 1.25rem !important;
          }
          #engagement-models .section-title {
            font-size: 1.35rem !important;
            margin-bottom: 0.4rem !important;
          }
          #engagement-models .section-description {
            font-size: 0.86rem !important;
            line-height: 1.45 !important;
          }
          .how-we-work-engagement-grid {
            grid-template-columns: 1fr !important;
            gap: 0.75rem !important;
          }
          .engagement-card {
            padding: 0.9rem 1rem !important;
            border-radius: var(--radius-lg, 14px) !important;
            box-shadow: var(--shadow-sm) !important;
            transition: all 0.25s ease !important;
          }
          .engagement-card.expanded {
            background-image: radial-gradient(circle at 92% 88%, rgba(73, 164, 41, 0.12) 0%, transparent 60%) !important;
          }
          .engagement-card-header {
            display: flex !important;
            align-items: center !important;
            justifyContent: space-between !important;
            cursor: pointer !important;
            user-select: none !important;
            width: 100% !important;
          }
          .engagement-card-header > div:first-child {
            flex: 1 !important;
            min-width: 0 !important;
          }
          .engagement-card-header h4 {
            font-size: 1.02rem !important;
            margin: 0 !important;
          }
          .engagement-mobile-toggle {
            display: flex !important;
            align-items: center !important;
            justifyContent: center !important;
            width: 24px !important;
            height: 24px !important;
            background: transparent !important;
            border: none !important;
            color: var(--text-muted, #64748b) !important;
            flex-shrink: 0 !important;
            margin-left: 0.75rem !important;
          }
          .toggle-icon {
            transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease !important;
          }
          .toggle-icon.open {
            transform: rotate(180deg) !important;
            color: var(--brand-accent, #49A429) !important;
          }

          /* Smooth CSS Grid Collapse / Open */
          .engagement-card-body {
            display: grid !important;
            transition: grid-template-rows 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease !important;
          }
          .engagement-card-body.closed {
            grid-template-rows: 0fr !important;
            opacity: 0 !important;
            margin-top: 0 !important;
          }
          .engagement-card-body.open {
            grid-template-rows: 1fr !important;
            opacity: 1 !important;
            margin-top: 0.85rem !important;
          }
          .engagement-card-body-inner {
            overflow: hidden !important;
            min-height: 0 !important;
          }

          .engagement-card-action.closed {
            display: none !important;
          }
          .engagement-card-action.open {
            display: flex !important;
            justifyContent: center !important;
            margin-top: 0.75rem !important;
          }

          .engagement-card > div > div:nth-child(3) {
            margin-bottom: 0.6rem !important;
          }
          .engagement-card > div > div:nth-child(3) p {
            font-size: 0.82rem !important;
            line-height: 1.4 !important;
          }
          .engagement-card > div > div:nth-child(4) {
            padding: 0.55rem 0.7rem !important;
            margin-bottom: 0.6rem !important;
          }
          .engagement-card > div > div:nth-child(4) p {
            font-size: 0.78rem !important;
            line-height: 1.35 !important;
          }
          .engagement-card > div > div:nth-child(5) {
            padding-top: 0.6rem !important;
            margin-bottom: 0.75rem !important;
            gap: 0.45rem !important;
          }
          .engagement-card > div > div:nth-child(5) p {
            font-size: 0.78rem !important;
            line-height: 1.35 !important;
          }
          .engagement-card .btn {
            width: auto !important;
            max-width: fit-content !important;
            align-self: center !important;
            padding: 0.45rem 1rem !important;
            font-size: 0.8rem !important;
            border-radius: var(--radius-full) !important;
            min-height: 36px !important;
            margin: 0.25rem auto 0 auto !important;
          }

          /* Compact Commercial Trust Strip */
          .how-we-work-commercial-strip {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            padding: 1rem 0.95rem !important;
            gap: 0.75rem !important;
            border-radius: var(--radius-md, 12px) !important;
          }
          .how-we-work-commercial-strip > div:first-child {
            align-items: center !important;
            text-align: center !important;
          }
          .how-we-work-commercial-strip span:last-child {
            font-size: 0.78rem !important;
            line-height: 1.4 !important;
          }
        }
      `}</style>
    </section>
  );
};
