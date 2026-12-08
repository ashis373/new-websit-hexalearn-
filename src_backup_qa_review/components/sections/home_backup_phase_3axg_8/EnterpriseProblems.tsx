import React, { useState } from 'react';
import { 
  GraduationCap, 
  Code2, 
  Bot, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Layers,
  Sparkles,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { EnterpriseProblemsGraphic } from '../../ui/EnterpriseProblemsGraphic';

interface EnterpriseProblemsProps {
  onOpenConsultation: (topic: string) => void;
}

export const EnterpriseProblems: React.FC<EnterpriseProblemsProps> = ({ onOpenConsultation }) => {
  const [selectedProblemIndex, setSelectedProblemIndex] = useState(0);

  const problems = [
    {
      id: 'learning-transformation',
      number: '01',
      tag: 'LEARNING TRANSFORMATION',
      title: 'Legacy Workforce Training at Scale',
      challenge: 'Outdated Flash/SCORM content and static training lead to low employee engagement, sluggish onboarding, and regulatory compliance audit vulnerabilities.',
      approach: 'We modernize legacy catalogs into mobile-first, microlearning, and branching scenarios engineered for SCORM 1.2/2004, xAPI, and WCAG 2.1 AA accessibility.',
      icon: GraduationCap,
      accentColor: 'var(--brand-accent)',
      badges: ['Custom LXD', 'SCORM & xAPI Telemetry', 'WCAG 2.1 AA', 'Microlearning Paths'],
      valueOutcome: '60% faster onboarding & guaranteed audit compliance.'
    },
    {
      id: 'enterprise-platforms',
      number: '02',
      tag: 'ENTERPRISE PLATFORMS',
      title: 'Rigid Learning Management Systems',
      challenge: 'Off-the-shelf LMS platforms can constrain enterprise workflows, limit integration options, create escalating licensing costs, and make it difficult to adapt learning ecosystems to evolving business requirements.',
      approach: 'We modernize and extend enterprise learning ecosystems through custom learning technology, SCORM and xAPI integrations, tailored workflows, API development, and connections with HRIS, SSO, CRM and existing business systems.',
      icon: Code2,
      accentColor: 'var(--brand-primary)',
      badges: ['Custom Learning Technology', 'SCORM / xAPI Integration', 'API & System Integration', 'HRIS / SSO Integration'],
      valueOutcome: 'Tailored enterprise learning workflows & seamless business systems integration.'
    },
    {
      id: 'applied-ai',
      number: '03',
      tag: 'APPLIED AI GOVERNANCE',
      title: 'Ungoverned AI Adoption & Hallucination Risk',
      challenge: 'Generic generative AI introduces brand risk, inaccurate training answers, and data privacy leaks in regulated enterprise environments.',
      approach: 'We integrate practical, Human-in-the-Loop AI workflows—including internal RAG knowledge assistants, automated curriculum drafting, and ISO-governed QA checks.',
      icon: Bot,
      accentColor: 'var(--brand-accent-vibrant)',
      badges: ['Internal Knowledge RAG', 'AI-Assisted Authoring', 'Global Localization', 'Human-in-the-Loop QA'],
      valueOutcome: '3x content production velocity with zero editorial compromise.'
    },
    {
      id: 'digital-experience',
      number: '04',
      tag: 'DIGITAL EXPERIENCE',
      title: 'Complex Technical Storytelling & Engagement',
      challenge: 'Intricate technical products, plant machinery, and complex business processes are difficult to convey to buyers, technicians, and stakeholders.',
      approach: 'We produce high-precision 2D/3D industrial animations, interactive HTML5 simulations, and cohesive enterprise UI/UX design systems.',
      icon: TrendingUp,
      accentColor: '#ffcd26',
      badges: ['3D Industrial Animation', 'Interactive HTML5 Widgets', 'Enterprise UI/UX', 'Technical SEO'],
      valueOutcome: 'Clarity on complex systems & higher stakeholder conversion.'
    },
    {
      id: 'digital-products-scalability',
      number: '05',
      tag: 'SOFTWARE & DIGITAL PRODUCTS',
      title: "Digital products that don't scale",
      challenge: "Growing organizations often outgrow fragmented applications and disconnected technology stacks, making it harder to launch new digital products, support mobile users, and scale business operations efficiently.",
      approach: 'We architect custom, cloud-native web and mobile applications (Android/iOS), enterprise SaaS platforms, and robust API integrations built for long-term scalability and business operational growth.',
      icon: Layers,
      accentColor: 'var(--brand-accent)',
      badges: ['Web & Mobile Applications', 'Custom SaaS Architecture', 'API & Systems Integration', 'Cloud-Native Engineering'],
      valueOutcome: 'Scalable digital foundation & seamless multi-platform operation.'
    }
  ];

  const activeProblem = problems[selectedProblemIndex];
  const ActiveIcon = activeProblem.icon;

  return (
    <section 
      id="problems-we-solve" 
      className="section" 
      style={{ 
        backgroundColor: '#000c22', // Authentic dark enterprise stage for high strategic gravity
        color: '#ffffff',
        position: 'relative', 
        overflow: 'hidden',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      {/* Ambient Radial Lighting Glow */}
      <div 
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '650px',
          height: '650px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--border-accent) 0%, rgba(0, 69, 147, 0.05) 50%, transparent 75%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} 
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill dark" style={{ marginBottom: '1.25rem' }}>
            <Layers size={14} color="var(--brand-cyan-300)" />
            <span>Strategic Enterprise Challenges</span>
          </div>
          <h2 className="section-title" style={{ color: '#ffffff' }}>
            Enterprise problems we solve
          </h2>
          <p className="section-description" style={{ color: 'var(--text-inverse-muted)' }}>
            Complex learning and technology challenges rarely exist in isolation. When workforce transformation demands synchronized learning pedagogy, resilient software engineering, and certified quality, enterprises partner with HexaLearn.
          </p>
        </div>

        {/* Section Signature Graphic: Abstract Geometric Transformation (Fragmentation -> Synchronization) */}
        <EnterpriseProblemsGraphic />

        {/* ========================================================================= */}
        {/* STRATEGIC TRANSFORMATION PATHWAY: Editorial 2-Column Problem-to-Outcome    */}
        {/* ========================================================================= */}
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: '0.9fr 1.1fr',
            gap: '3rem',
            alignItems: 'stretch',
            marginBottom: '3rem'
          }}
          className="problems-pathway-layout"
        >
          {/* LEFT: 4 Sequential Enterprise Problem Stepper Nodes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
            {/* Subtle Vertical Connector Guide Line */}
            <div 
              style={{
                position: 'absolute',
                left: '26px',
                top: '35px',
                bottom: '35px',
                width: '1.2px',
                background: 'linear-gradient(180deg, var(--border-accent) 0%, rgba(0, 69, 147, 0.2) 100%)',
                zIndex: 0
              }}
              className="vertical-flow-guide"
            />

            {problems.map((prob, idx) => {
              const isSelected = selectedProblemIndex === idx;
              const Icon = prob.icon;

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
                    padding: '1.25rem 1.35rem',
                    backgroundColor: isSelected ? 'rgba(0, 23, 56, 0.85)' : 'rgba(255, 255, 255, 0.03)',
                    border: isSelected ? `1.5px solid ${prob.accentColor}` : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 'var(--radius-lg)',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    backdropFilter: 'blur(8px)',
                    boxShadow: isSelected ? `0 10px 30px var(--shadow-glow)` : 'none'
                  }}
                >
                  {/* Number Node Marker with Glowing Ring */}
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
                  <div style={{ flex: 1 }}>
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
                      fontSize: '1.05rem', 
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
              padding: 'clamp(2rem, 3vw, 2.75rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 45px rgba(0, 0, 0, 0.5)'
            }}
          >
            {/* Top Accent Line */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              background: `linear-gradient(90deg, ${activeProblem.accentColor}, var(--brand-blue-600))`
            }} />

            <div>
              {/* Header Badge */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--border-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <ActiveIcon size={22} color={activeProblem.accentColor} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: activeProblem.accentColor, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Transformation Case {activeProblem.number}
                    </span>
                    <h4 style={{ fontSize: '1.35rem', color: '#ffffff', margin: 0, lineHeight: 1.25 }}>
                      {activeProblem.title}
                    </h4>
                  </div>
                </div>
              </div>

              {/* The Challenge Breakdown */}
              <div style={{
                padding: '1.15rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(239, 68, 68, 0.08)',
                borderLeft: '3px solid #ef4444',
                marginBottom: '1rem'
              }}>
                <div style={{ fontSize: '0.725rem', fontWeight: 700, color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                  The Enterprise Challenge
                </div>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.85)', margin: 0, lineHeight: 1.55 }}>
                  {activeProblem.challenge}
                </p>
              </div>

              {/* HexaLearn Strategic Intervention */}
              <div style={{
                padding: '1.15rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(0, 69, 147, 0.25)',
                borderLeft: `3px solid ${activeProblem.accentColor}`,
                marginBottom: '1.5rem'
              }}>
                <div style={{ fontSize: '0.725rem', fontWeight: 700, color: activeProblem.accentColor, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                  HexaLearn Strategic Intervention
                </div>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.95)', margin: 0, lineHeight: 1.55 }}>
                  {activeProblem.approach}
                </p>
              </div>

              {/* Intersecting Capability Badges */}
              <div style={{ marginBottom: '1.75rem' }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-inverse-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.6rem' }}>
                  Applied Capabilities Deployed
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {activeProblem.badges.map((badge, i) => (
                    <span 
                      key={i}
                      style={{
                        fontSize: '0.775rem',
                        fontWeight: 600,
                        padding: '0.3rem 0.75rem',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        color: '#ffffff'
                      }}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Outcome & Consultation Trigger */}
            <div style={{
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={18} color="var(--brand-cyan-300)" />
                <span style={{ fontSize: '0.925rem', fontWeight: 700, color: '#ffffff' }}>
                  {activeProblem.valueOutcome}
                </span>
              </div>

              <button
                onClick={() => onOpenConsultation(activeProblem.title)}
                className="btn btn-cyan"
                style={{ padding: '0.65rem 1.35rem', fontSize: '0.875rem' }}
              >
                <span>Solve This Challenge</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Strategic Summary Banner */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShieldCheck size={20} color="var(--brand-cyan-300)" />
            <span style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.9)' }}>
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
      `}</style>
    </section>
  );
};
