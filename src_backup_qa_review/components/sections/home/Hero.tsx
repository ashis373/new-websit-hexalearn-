import React from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Cpu, 
  GraduationCap, 
  Code2, 
  Palette, 
  TrendingUp, 
  Globe2, 
  CheckCircle2
} from 'lucide-react';
import { ContentMode, HOMEPAGE_CONTENT_MODES } from '../../../data/homepageContent';

interface HeroProps {
  onOpenConsultation?: () => void;
  onExploreSolutions?: () => void;
  onExploreCapabilities?: () => void;
  onNavigate?: (route: string) => void;
  contentMode?: ContentMode;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onExploreSolutions,
  onExploreCapabilities,
  onNavigate,
  contentMode = 'balanced'
}) => {
  const heroContent = HOMEPAGE_CONTENT_MODES[contentMode].hero;

  const handlePrimaryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('/contact');
    } else if (onOpenConsultation) {
      onOpenConsultation();
    } else {
      window.location.href = '/contact';
    }
  };

  const handleSecondaryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('/our-expertise');
    } else if (onExploreCapabilities) {
      onExploreCapabilities();
    } else if (onExploreSolutions) {
      onExploreSolutions();
    } else {
      window.location.href = '/our-expertise';
    }
  };

  return (
    <section 
      id="hero" 
      style={{
        position: 'relative',
        paddingTop: 'calc(var(--header-height, 80px) + 3.25rem)',
        paddingBottom: 'clamp(2.5rem, 5vw, 4.5rem)',
        background: 'radial-gradient(circle at 80% 20%, rgba(73, 164, 41, 0.08) 0%, rgba(0, 69, 147, 0.03) 40%, #ffffff 70%)',
        overflow: 'hidden'
      }}
    >
      {/* Subtle Ambient Atmospheric Depth Orbs */}
      <div 
        className="ambient-glow-1"
        style={{
          position: 'absolute',
          top: '-8%',
          right: '8%',
          width: '580px',
          height: '580px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--brand-accent, #49A429) 0%, rgba(103, 200, 74, 0.22) 40%, rgba(73, 164, 41, 0.08) 60%, transparent 75%)',
          filter: 'blur(65px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
        aria-hidden="true"
      />
      <div 
        className="ambient-glow-2"
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--brand-primary, #3E8F2A) 0%, rgba(62, 143, 42, 0.18) 45%, rgba(0, 69, 147, 0.06) 65%, transparent 80%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
        aria-hidden="true"
      />

      {/* Decorative Grid Backdrop */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, rgba(0, 69, 147, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 69, 147, 0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          pointerEvents: 'none'
        }} 
        aria-hidden="true"
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-grid">
          {/* Hero Left: Problem-Led Enterprise Positioning & Outcome */}
          <div className="hero-content-col">
            {/* 1. Eyebrow / Trust Statement Pill */}
            <div className="badge-pill badge-luminous-pulse hero-badge" style={{ marginBottom: '1.25rem', fontSize: '0.85rem' }}>
              <ShieldCheck size={16} color="var(--brand-accent, #49A429)" style={{ flexShrink: 0 }} />
              <span>{heroContent.badge}</span>
            </div>

            {/* 2. Main Unique H1 Headline */}
            <h1 className="hero-title" style={{ 
              marginBottom: '1.25rem', 
              color: 'var(--brand-navy-950, #000c22)', 
              letterSpacing: '-0.035em', 
              lineHeight: 1.15,
              fontWeight: 800
            }}>
              <span className="hero-title-line1">{heroContent.titleLine1}</span><br />
              <span style={{ 
                background: 'linear-gradient(135deg, var(--brand-primary, #3E8F2A) 0%, var(--brand-accent, #49A429) 50%, var(--brand-accent-vibrant, #67C84A) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>
                {heroContent.titleGradient}
              </span>
            </h1>

            {/* 3. Supporting Strategic Narrative Connecting 5 Capabilities */}
            <p className="hero-description" style={{ 
              lineHeight: 1.6, 
              color: 'var(--text-secondary, #334155)', 
              marginBottom: '1.75rem', 
              maxWidth: '620px' 
            }}>
              {heroContent.description}
            </p>

            {/* 4. Primary & Secondary Enterprise Conversion CTAs */}
            <div className="hero-buttons-wrap">
              <a 
                href="/contact"
                onClick={handlePrimaryClick}
                className="btn btn-primary"
                style={{ padding: '0.85rem 1.85rem', fontSize: '0.95rem', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                aria-label="Start a conversation with HexaLearn"
              >
                <span>{heroContent.primaryCta}</span>
                <ArrowRight size={17} />
              </a>

              <a 
                href="/our-expertise"
                onClick={handleSecondaryClick}
                className="btn btn-secondary"
                style={{ padding: '0.85rem 1.65rem', fontSize: '0.95rem', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
                aria-label="Explore HexaLearn multidisciplinary expertise"
              >
                <span>{heroContent.secondaryCta}</span>
              </a>
            </div>

            {/* 5. Supporting Proof & Governance Anchors */}
            <div className="hero-anchors-wrap">
              {heroContent.anchors.map((anchorText, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
                  <span style={{ fontWeight: 600, color: 'var(--brand-navy-900, #001738)' }}>{anchorText}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Right: Unified Multidisciplinary Capability Ecosystem */}
          <div className="hero-visual">
            <div className="hero-visual-card" style={{
              background: 'linear-gradient(145deg, #ffffff 0%, #f7faf7 100%)',
              border: '1.5px solid rgba(73, 164, 41, 0.2)',
              borderRadius: 'var(--radius-xl)',
              padding: 'clamp(1.15rem, 2.5vw, 1.65rem)',
              boxShadow: '0 20px 50px rgba(0, 30, 70, 0.08)',
              position: 'relative',
              width: '100%',
              boxSizing: 'border-box'
            }}>
              {/* Engine Header Bar */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between', 
                marginBottom: '1.15rem', 
                paddingBottom: '0.85rem', 
                borderBottom: '1px solid var(--border-light, #e2e8f0)', 
                flexWrap: 'wrap', 
                gap: '0.5rem' 
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(62, 143, 42, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Cpu size={20} color="var(--brand-primary, #3E8F2A)" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.725rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--brand-primary, #3E8F2A)' }}>
                      {heroContent.engineBadge}
                    </span>
                    <h3 style={{ fontSize: '0.98rem', color: 'var(--brand-navy-950, #000c22)', margin: 0, lineHeight: 1.2, fontWeight: 800 }}>
                      {heroContent.engineSubtitle}
                    </h3>
                  </div>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.35rem', 
                  backgroundColor: 'rgba(73, 164, 41, 0.12)', 
                  padding: '0.25rem 0.65rem', 
                  borderRadius: 'var(--radius-full)', 
                  border: '1px solid rgba(73, 164, 41, 0.3)', 
                  flexShrink: 0 
                }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'var(--brand-accent, #49A429)', boxShadow: '0 0 6px var(--brand-accent, #49A429)' }} />
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)' }}>SYNCHRONIZED</span>
                </div>
              </div>

              {/* Connected 5 Disciplines Layer Architecture */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', position: 'relative' }}>
                {heroContent.pillars.map((pillar, idx) => {
                  const getLayerIcon = (index: number) => {
                    switch (index) {
                      case 0: return <GraduationCap size={16} color="var(--brand-primary, #3E8F2A)" />;
                      case 1: return <Code2 size={16} color="var(--brand-primary, #3E8F2A)" />;
                      case 2: return <Palette size={16} color="var(--brand-accent, #49A429)" />;
                      case 3: return <TrendingUp size={16} color="var(--brand-primary, #3E8F2A)" />;
                      case 4: return <ShieldCheck size={16} color="#10b981" />;
                      default: return <Cpu size={16} color="var(--brand-primary, #3E8F2A)" />;
                    }
                  };

                  const getLayerAccent = (index: number) => {
                    switch (index) {
                      case 0: return 'var(--brand-primary, #3E8F2A)';
                      case 1: return 'var(--brand-primary, #3E8F2A)';
                      case 2: return 'var(--brand-accent, #49A429)';
                      case 3: return 'var(--brand-primary, #3E8F2A)';
                      case 4: return '#10b981';
                      default: return 'var(--brand-primary, #3E8F2A)';
                    }
                  };

                  const accent = getLayerAccent(idx);

                  return (
                    <div
                      key={pillar.code || idx}
                      className="hero-layer-row"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.65rem 0.85rem',
                        backgroundColor: '#ffffff',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light, #e2e8f0)',
                        borderLeft: `3.5px solid ${accent}`,
                        boxShadow: '0 2px 6px rgba(0, 20, 60, 0.04)',
                        transition: 'all 0.2s ease',
                        position: 'relative',
                        gap: '0.5rem',
                        width: '100%',
                        boxSizing: 'border-box'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', minWidth: 0, flex: 1 }}>
                        <div style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '6px',
                          backgroundColor: `${accent}15`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          {getLayerIcon(idx)}
                        </div>
                        <div style={{ minWidth: 0, flex: 1, overflow: 'hidden' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: accent, fontFamily: 'var(--font-heading)', flexShrink: 0 }}>
                              {pillar.code || `0${idx + 1}`}
                            </span>
                            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.25 }}>
                              {pillar.name}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.3, marginTop: '0.2rem', paddingLeft: '1.45rem' }}>
                            {pillar.desc}
                          </div>
                        </div>
                      </div>
                      {pillar.stat && (
                        <span style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          color: accent,
                          backgroundColor: `${accent}12`,
                          padding: '0.15rem 0.45rem',
                          borderRadius: 'var(--radius-full)',
                          whiteSpace: 'nowrap',
                          flexShrink: 0
                        }}>
                          {pillar.stat}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Global Reach Footer Ribbon */}
              <div style={{
                marginTop: '1rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--border-light, #e2e8f0)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                color: 'var(--text-muted, #64748b)',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: 'var(--brand-navy-900, #001738)' }}>
                  <Globe2 size={14} color="var(--brand-accent, #49A429)" style={{ flexShrink: 0 }} />
                  <span>Synchronized Global Delivery</span>
                </div>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)' }}>India | USA | UAE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(2rem, 4vw, 3.5rem);
          align-items: center;
          width: 100%;
          box-sizing: border-box;
        }

        .hero-title {
          font-size: clamp(1.85rem, 3.35vw, 3.15rem);
          word-break: keep-all;
        }

        .hero-title-line1 {
          display: inline;
          white-space: normal;
        }

        .hero-description {
          font-size: clamp(0.95rem, 1.35vw, 1.12rem);
        }

        .hero-buttons-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          align-items: center;
          margin-bottom: 2rem;
        }

        .hero-anchors-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-light);
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .hero-visual {
          position: relative;
          width: 100%;
          box-sizing: border-box;
        }

        @media (max-width: 992px) {
          .hero-grid { 
            grid-template-columns: 1fr !important; 
            gap: 2.25rem !important; 
          }
        }

        @media (max-width: 640px) {
          #hero {
            padding-top: calc(var(--header-height, 80px) + 1.25rem) !important;
            padding-bottom: 2.25rem !important;
          }
          .hero-title {
            font-size: clamp(1.45rem, 5.8vw, 1.85rem) !important;
            line-height: 1.2 !important;
          }
          .hero-description {
            font-size: 0.95rem !important;
            margin-bottom: 1.5rem !important;
          }
          .hero-buttons-wrap {
            flex-direction: column !important;
            width: 100% !important;
            gap: 0.75rem !important;
            margin-bottom: 1.5rem !important;
          }
          .hero-buttons-wrap .btn {
            width: 100% !important;
            justify-content: center !important;
          }
          .hero-anchors-wrap {
            flex-direction: column !important;
            gap: 0.65rem !important;
            padding-top: 1rem !important;
          }
          .hero-visual-card {
            padding: 1.15rem 1rem !important;
          }
          .hero-layer-row {
            padding: 0.55rem 0.65rem !important;
          }
        }

        @media (max-width: 380px) {
          .hero-title {
            font-size: 1.35rem !important;
          }
          .hero-badge {
            font-size: 0.75rem !important;
            padding: 0.3rem 0.65rem !important;
          }
          .hero-visual-card {
            padding: 1rem 0.75rem !important;
          }
        }
      `}</style>
    </section>
  );
};

