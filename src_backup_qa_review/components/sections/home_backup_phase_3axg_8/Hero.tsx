import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  GraduationCap, 
  Code2, 
  Palette, 
  Globe2, 
  CheckCircle2,
  Lock
} from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onExploreSolutions?: () => void;
  onExploreCapabilities?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onExploreSolutions,
  onExploreCapabilities
}) => {
  const handleSecondaryAction = onExploreSolutions || onExploreCapabilities || (() => {});

  return (
    <section 
      id="hero" 
      style={{
        position: 'relative',
        paddingTop: 'calc(var(--header-height) + 4.5rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7rem)',
        background: 'radial-gradient(circle at 80% 20%, var(--border-accent) 0%, rgba(0, 69, 147, 0.03) 40%, #ffffff 70%)',
        overflow: 'hidden'
      }}
    >
      {/* Decorative Grid Backdrop */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, rgba(0, 69, 147, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 69, 147, 0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          pointerEvents: 'none'
        }} 
      />

      {/* Enterprise Signal: Signature Cyan Trajectory Wave */}
      <div 
        style={{
          position: 'absolute',
          top: '15%',
          right: '2%',
          width: '55%',
          height: '70%',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.75
        }}
        aria-hidden="true"
        className="hero-signal-tray"
      >
        <svg viewBox="0 0 700 450" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="heroSignalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.1" />
              <stop offset="35%" stopColor="var(--brand-accent)" stopOpacity="0.5" />
              <stop offset="70%" stopColor="var(--brand-accent-vibrant)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0.05" />
            </linearGradient>
            <filter id="heroSignalGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Flowing Trajectory Bézier Line */}
          <path 
            d="M 20 380 C 140 280, 220 410, 360 220 C 480 60, 560 260, 680 90" 
            stroke="url(#heroSignalGrad)" 
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none" 
          />
          <path 
            d="M 20 380 C 140 280, 220 410, 360 220 C 480 60, 560 260, 680 90" 
            stroke="url(#heroSignalGrad)" 
            strokeWidth="1"
            fill="none" 
            filter="url(#heroSignalGlow)"
          />

          {/* Strategic Journey Nodes */}
          <circle cx="140" cy="280" r="3.5" fill="var(--brand-accent)" opacity="0.85" />
          <circle cx="140" cy="280" r="8" stroke="var(--brand-accent)" strokeWidth="0.8" opacity="0.3" />

          <circle cx="360" cy="220" r="4.5" fill="var(--brand-accent)" filter="url(#heroSignalGlow)" />
          <circle cx="360" cy="220" r="10" stroke="var(--brand-accent)" strokeWidth="0.8" opacity="0.4" />

          <circle cx="560" cy="260" r="3.5" fill="var(--brand-accent-vibrant)" opacity="0.8" />
          <circle cx="560" cy="260" r="7" stroke="var(--brand-accent-vibrant)" strokeWidth="0.8" opacity="0.25" />

          <circle cx="680" cy="90" r="4" fill="var(--brand-primary)" opacity="0.85" />
          <circle cx="680" cy="90" r="9" stroke="var(--brand-primary)" strokeWidth="0.8" opacity="0.3" />

          {/* Subtle Traveling Energy Particle */}
          <circle r="2.5" fill="#ffffff" filter="url(#heroSignalGlow)">
            <animateMotion 
              path="M 20 380 C 140 280, 220 410, 360 220 C 480 60, 560 260, 680 90" 
              dur="12s" 
              repeatCount="indefinite" 
            />
          </circle>
        </svg>
      </div>

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '3.5rem', alignItems: 'center' }} className="hero-grid">
          {/* Hero Left: Problem-Led Enterprise Positioning */}
          <div>
            {/* Trust Statement Pill */}
            <div className="badge-pill" style={{ marginBottom: '1.75rem', fontSize: '0.85rem' }}>
              <ShieldCheck size={16} color="var(--brand-cyan-400)" />
              <span>15+ Years Global Experience • 120+ Enterprise Clients • ISO 9001 & 27001</span>
            </div>

            {/* Main Headline */}
            <h1 style={{ 
              fontSize: 'clamp(2.6rem, 4.4vw, 3.85rem)', 
              marginBottom: '1.5rem', 
              color: 'var(--brand-navy-950)', 
              letterSpacing: '-0.035em', 
              lineHeight: 1.12,
              fontWeight: 800
            }}>
              Enterprise learning technology.<br />
              <span style={{ 
                background: 'linear-gradient(135deg, var(--brand-blue-600) 0%, var(--brand-cyan-400) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Engineered for global scale.
              </span>
            </h1>

            {/* Supporting Strategic Narrative */}
            <p style={{ 
              fontSize: 'clamp(1.125rem, 1.8vw, 1.25rem)', 
              lineHeight: 1.65, 
              color: 'var(--text-secondary)', 
              marginBottom: '2.5rem', 
              maxWidth: '620px' 
            }}>
              HexaLearn brings eLearning and learning experience design, custom software development, rich multimedia, and certified QA together into one synchronized delivery partner, helping global organizations modernize learning ecosystems without multi-vendor risk.
            </p>

            {/* Clear Primary & Secondary Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.15rem', alignItems: 'center', marginBottom: '2.75rem' }}>
              <button 
                onClick={onOpenConsultation}
                className="btn btn-primary"
                style={{ padding: '1rem 2.25rem', fontSize: '1.05rem', fontWeight: 700 }}
              >
                <span>Talk to an Expert</span>
                <ArrowRight size={18} />
              </button>

              <button 
                onClick={handleSecondaryAction}
                className="btn btn-secondary"
                style={{ padding: '1rem 2rem', fontSize: '1.05rem', fontWeight: 700 }}
              >
                <span>Explore Enterprise Solutions</span>
              </button>
            </div>

            {/* Key Value Anchors */}
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: '2rem', 
              paddingTop: '1.75rem', 
              borderTop: '1px solid var(--border-light)',
              fontSize: '0.9rem',
              color: 'var(--text-muted)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={17} color="var(--brand-blue-600)" />
                <span style={{ fontWeight: 600, color: 'var(--brand-navy-900)' }}>Zero Vendor Fragmentation</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={17} color="var(--brand-blue-600)" />
                <span style={{ fontWeight: 600, color: 'var(--brand-navy-900)' }}>Flexible IP & Ownership Models</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={17} color="var(--brand-blue-600)" />
                <span style={{ fontWeight: 600, color: 'var(--brand-navy-900)' }}>ISO Certified Security & QA</span>
              </div>
            </div>
          </div>

          {/* Hero Right: Unified Capability Engine Visualizer */}
          <div style={{ position: 'relative' }} className="hero-visual">
            <div style={{
              background: 'linear-gradient(145deg, #ffffff 0%, #f0f7ff 100%)',
              border: '1.5px solid rgba(0, 69, 147, 0.15)',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
              boxShadow: '0 20px 50px rgba(0, 40, 100, 0.1)',
              position: 'relative'
            }}>
              {/* Header Badge */}
              <div style={{
                backgroundColor: 'var(--brand-navy-950)',
                color: '#ffffff',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.5rem',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ 
                    width: '36px', 
                    height: '36px', 
                    borderRadius: '8px', 
                    backgroundColor: 'rgba(255, 255, 255, 0.1)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    <Cpu size={20} color="var(--brand-cyan-300)" />
                  </div>
                  <div>
                    <h4 style={{ color: '#ffffff', fontSize: '1rem', margin: 0 }}>Unified Delivery Engine</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--brand-cyan-300)' }}>5 Synchronized Capabilities • Single Accountability</span>
                  </div>
                </div>
                <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--border-accent)', color: '#ffffff', fontWeight: 700 }}>
                  ACTIVE
                </span>
              </div>

              {/* Connected Capability Pillars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1.15rem',
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <GraduationCap size={18} color="var(--dep-elearning)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>eLearning & Learning Experience Design</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>SCORM 1.2/2004 • xAPI • Microlearning • WCAG 2.1 AA</div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--dep-elearning)', whiteSpace: 'nowrap' }}>14,306+ Learning Modules</span>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1.15rem',
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: 'rgba(0, 69, 147, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Code2 size={18} color="var(--dep-software)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>Software & Platform Engineering</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Moodle LMS • Hexa Studio • AWS Cloud • Custom SaaS</div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--dep-software)' }}>Enterprise Tier</span>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1.15rem',
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Palette size={18} color="var(--dep-multimedia)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>Multimedia & Visual Engineering</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2D/3D Industrial Animation • Prototyping • UI/UX Systems</div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--dep-multimedia)' }}>8,590+ Visuals</span>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1.15rem',
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: 'rgba(0, 69, 147, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ShieldCheck size={18} color="var(--dep-qa)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>Quality & Compliance Assurance</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ISO 9001:2015 • ISO 27001:2022 • Automated Testing</div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--dep-qa)' }}>Certified Delivery</span>
                </div>
              </div>

              {/* Global Reach Pill */}
              <div style={{
                position: 'absolute',
                bottom: '-1.25rem',
                right: '1.5rem',
                backgroundColor: 'var(--brand-blue-600)',
                color: '#ffffff',
                padding: '0.6rem 1.2rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.8rem',
                fontWeight: 700,
                boxShadow: '0 8px 20px rgba(0, 69, 147, 0.35)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Globe2 size={16} color="var(--brand-cyan-300)" />
                <span>Global Delivery Network (US, UAE, India)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .hero-signal-tray { display: none !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-signal-tray animateMotion {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};
