import React, { useState, useEffect } from 'react';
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
import { useBusinessFact } from '../../../services/businessFacts';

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
  const [statIndex, setStatIndex] = useState<number>(0);

  // Centralized Business Fact Accessors
  const yearsFact = useBusinessFact('company.experience_years');
  const clientsFact = useBusinessFact('company.enterprise_clients');
  const yearsDisplay = `${yearsFact.display || '15+'} Years of Experience`;
  const clientsDisplay = `${clientsFact.display || '120+'} Enterprise Clients`;

  // Rotate right-side short value tags every 2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setStatIndex((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const handlePrimaryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onOpenConsultation) {
      onOpenConsultation();
    } else if (onNavigate) {
      onNavigate('/contact');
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
        paddingTop: 'calc(118px + clamp(1rem, 2vw, 1.75rem))',
        paddingBottom: 'clamp(1rem, 2vw, 1.75rem)',
        background: 'radial-gradient(circle at 80% 20%, rgba(73, 164, 41, 0.08) 0%, rgba(0, 69, 147, 0.03) 40%, #ffffff 70%)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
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
            {/* 1. Eyebrow/Trust Statement Pill */}
            <div className="badge-pill badge-luminous-pulse hero-badge" style={{ marginBottom: '1.25rem', fontSize: '0.85rem' }}>
              <ShieldCheck size={16} color="var(--brand-accent, #49A429)" style={{ flexShrink: 0 }} />
              {/* Desktop view: All items with vertical separators */}
              <div className="hero-badge-desktop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <span>{yearsDisplay}</span>
                <span
                  style={{
                    display: 'inline-block',
                    width: '1px',
                    height: '14px',
                    background: 'linear-gradient(to bottom, transparent, var(--border-medium, #cbd5e1) 20%, var(--border-medium, #cbd5e1) 80%, transparent)',
                    verticalAlign: 'middle',
                    flexShrink: 0
                  }}
                  aria-hidden="true"
                />
                <span>{clientsDisplay}</span>
                <span
                  style={{
                    display: 'inline-block',
                    width: '1px',
                    height: '14px',
                    background: 'linear-gradient(to bottom, transparent, var(--border-medium, #cbd5e1) 20%, var(--border-medium, #cbd5e1) 80%, transparent)',
                    verticalAlign: 'middle',
                    flexShrink: 0
                  }}
                  aria-hidden="true"
                />
                <span>Global Delivery</span>
              </div>
              {/* Mobile view: One by one rotating stat with no separators */}
              <div className="hero-badge-mobile">
                <span key={statIndex % 3} className="hero-rotating-badge-text">
                  {statIndex % 3 === 0 && yearsDisplay}
                  {statIndex % 3 === 1 && clientsDisplay}
                  {statIndex % 3 === 2 && 'Global Delivery'}
                </span>
              </div>
            </div>

            {/* 2. Main Unique H1 Headline */}
            <h1 className="hero-title" style={{
              marginBottom: '1.25rem',
              color: 'var(--brand-navy-950, #000c22)',
              letterSpacing: '-0.035em',
              lineHeight: 1.15,
              fontWeight: 800
            }}>
              <span className="hero-title-line1">{heroContent.titleLine1} </span>
              <span className="hero-title-gradient" style={{
                background: 'linear-gradient(135deg, var(--brand-primary, #3E8F2A) 0%, var(--brand-accent, #49A429) 50%, var(--brand-accent-vibrant, #67C84A) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline'
              }}>
                {heroContent.titleGradient}
              </span>
            </h1>

            {/* 3. Supporting Strategic Narrative Connecting 5 Capabilities */}
            <p className="hero-description text-pretty" style={{
              lineHeight: 1.6,
              color: 'var(--text-secondary, #334155)',
              marginBottom: '1.75rem',
              maxWidth: '65ch'
            }}>
              {heroContent.description}
            </p>

            {/* 4. Primary & Secondary Enterprise Conversion CTAs */}
            <div className="hero-buttons-wrap">
              <a
                href="https://hexalearn.com/email-campaign/"
                onClick={handlePrimaryClick}
                className="btn btn-primary"
                style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                aria-label="Start a conversation with HexaLearn"
              >
                <span>{heroContent.primaryCta}</span>
                <ArrowRight size={17} />
              </a>

              <a
                href="/our-expertise"
                onClick={handleSecondaryClick}
                className="btn btn-secondary"
                style={{ padding: '0.85rem 1.65rem', fontSize: '15.2px', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
                aria-label="Explore HexaLearn multidisciplinary expertise"
              >
                <span>{heroContent.secondaryCta}</span>
              </a>
            </div>

            {/* 5. Supporting Proof & Governance Anchors (Desktop only) */}
            <div className="hero-anchors-wrap hero-anchors-desktop">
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
                marginBottom: '1.25rem',
                paddingBottom: '0.95rem',
                borderBottom: '1px solid var(--border-light, #e2e8f0)',
                flexWrap: 'wrap',
                gap: '0.6rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(62, 143, 42, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Cpu size={22} color="var(--brand-primary, #3E8F2A)" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--brand-primary, #3E8F2A)' }}>
                      {heroContent.engineBadge}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950, #000c22)', margin: '0.1rem 0 0 0', lineHeight: 1.25, fontWeight: 800, whiteSpace: 'pre-line' }}>
                      {heroContent.engineSubtitle}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Connected 5 Disciplines Layer Architecture */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', position: 'relative' }}>
                {heroContent.pillars.map((pillar, idx) => {
                  const getLayerIcon = (index: number) => {
                    switch (index) {
                      case 0: return <GraduationCap size={18} color="var(--brand-primary, #3E8F2A)" />;
                      case 1: return <Code2 size={18} color="var(--brand-primary, #3E8F2A)" />;
                      case 2: return <Palette size={18} color="var(--brand-accent, #49A429)" />;
                      case 3: return <TrendingUp size={18} color="var(--brand-primary, #3E8F2A)" />;
                      case 4: return <ShieldCheck size={18} color="var(--brand-primary, #3E8F2A)" />;
                      default: return <Cpu size={18} color="var(--brand-primary, #3E8F2A)" />;
                    }
                  };

                  const getLayerAccent = (index: number) => {
                    switch (index) {
                      case 0: return 'var(--brand-primary, #3E8F2A)';
                      case 1: return 'var(--brand-primary, #3E8F2A)';
                      case 2: return 'var(--brand-accent, #49A429)';
                      case 3: return 'var(--brand-primary, #3E8F2A)';
                      case 4: return 'var(--brand-primary, #3E8F2A)';
                      default: return 'var(--brand-primary, #3E8F2A)';
                    }
                  };

                  const accent = getLayerAccent(idx);

                  const statList = pillar.stats && pillar.stats.length > 0 ? pillar.stats : (pillar.stat ? [pillar.stat] : []);
                  const currentStat = statList.length > 0 ? statList[statIndex % statList.length] : '';

                  return (
                    <div
                      key={pillar.code || idx}
                      className="hero-layer-row"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.75rem 0.95rem',
                        backgroundColor: '#ffffff',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-light, #e2e8f0)',
                        borderLeft: `4px solid ${accent}`,
                        boxShadow: '0 2px 6px rgba(0, 20, 60, 0.04)',
                        transition: 'all 0.2s ease',
                        position: 'relative',
                        gap: '0.65rem',
                        width: '100%',
                        boxSizing: 'border-box'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0, flex: 1 }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: `${accent}15`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          {getLayerIcon(idx)}
                        </div>
                        <div style={{ minWidth: 0, flex: 1, overflow: 'hidden' }}>
                          <div style={{ fontSize: '0.92rem', fontWeight: 750, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.25 }}>
                            {pillar.name}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.35, marginTop: '0.2rem' }}>
                            {pillar.desc}
                          </div>
                        </div>
                      </div>
                      {currentStat && (
                        <div className="hero-rotating-stat-container">
                          <span
                            key={`${idx}-${statIndex % (statList.length || 1)}`}
                            className="hero-rotating-stat"
                            style={{
                              fontSize: '0.74rem',
                              fontWeight: 700,
                              color: accent,
                              backgroundColor: `${accent}12`,
                              padding: '0.25rem 0.65rem',
                              borderRadius: 'var(--radius-full)',
                              whiteSpace: 'nowrap',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              letterSpacing: '0.01em',
                              animation: 'heroStatFadeIn 0.4s ease forwards'
                            }}
                          >
                            {currentStat}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Global Reach Footer Ribbon (Desktop/Tablet only) */}
              <div className="hero-ribbon-desktop" style={{
                marginTop: '1.15rem',
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--border-light, #e2e8f0)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.82rem',
                color: 'var(--text-muted, #64748b)',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600, color: 'var(--brand-navy-900, #001738)' }}>
                  <Globe2 size={15} color="var(--brand-primary, #3E8F2A)" />
                  <span>Global client collaboration</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span style={{ fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>100% flexible & transparent</span>
                </div>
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
          font-size: clamp(1.75rem, 2.75vw, 2.65rem);
          line-height: 1.2;
          text-wrap: balance;
          overflow-wrap: normal;
          word-break: normal;
        }

        .hero-title-line1 {
          display: block;
          white-space: normal;
          margin-bottom: 0.2rem;
        }

        .hero-title-gradient {
          display: block;
          white-space: normal;
        }

        .hero-description {
          font-size: clamp(0.95rem, 1.35vw, 1.12rem);
          text-wrap: pretty;
          overflow-wrap: normal;
          word-break: normal;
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

        .hero-badge-desktop {
          display: inline-flex !important;
        }

        .hero-badge-mobile {
          display: none !important;
        }

        .hero-visual {
          position: relative;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justifyContent: center;
          align-self: center;
        }

        .hero-layer-row {
          min-height: 54px;
        }

        .hero-rotating-stat-container {
          display: flex;
          align-items: center;
          justifyContent: flex-end;
          min-width: 110px;
          flex-shrink: 0;
        }

        @media (max-width: 992px) {
          .hero-grid { 
            grid-template-columns: 1fr !important; 
            gap: 2.25rem !important; 
          }
        }

        @media (max-width: 640px) {
          #hero {
            padding-top: calc(var(--header-height, 80px) + 1rem) !important;
            padding-bottom: 1.75rem !important;
          }
          .hero-badge-desktop {
            display: none !important;
          }
          .hero-badge-mobile {
            display: inline-block !important;
            min-width: 160px;
          }
          .hero-rotating-badge-text {
            display: inline-block;
            animation: heroStatFadeIn 0.35s ease forwards;
            font-weight: 700;
          }
          .hero-title {
            font-size: clamp(1.35rem, 5.2vw, 1.75rem) !important;
            line-height: 1.22 !important;
            margin-bottom: 0.9rem !important;
            text-wrap: balance !important;
            word-break: normal !important;
          }
          .hero-title-line1 {
            display: inline !important;
            margin-bottom: 0 !important;
          }
          .hero-title-gradient {
            display: inline !important;
          }
          .hero-description {
            font-size: 0.88rem !important;
            line-height: 1.5 !important;
            margin-bottom: 1.25rem !important;
          }
          .hero-buttons-wrap {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            width: 100% !important;
            gap: 0.5rem !important;
            margin-bottom: 1.25rem !important;
            justify-content: flex-start !important;
            align-items: center !important;
          }
          .hero-buttons-wrap .btn {
            flex: 1 1 auto !important;
            width: auto !important;
            max-width: none !important;
            padding: 0.55rem 0.75rem !important;
            font-size: clamp(0.74rem, 3vw, 0.825rem) !important;
            min-height: 38px !important;
            border-radius: var(--radius-full) !important;
            white-space: nowrap !important;
            gap: 0.35rem !important;
            text-align: center !important;
          }
          .hero-buttons-wrap .btn svg {
            width: 14px !important;
            height: 14px !important;
            flex-shrink: 0 !important;
          }
          .hero-anchors-desktop {
            display: none !important;
          }
          .hero-ribbon-desktop {
            display: none !important;
          }
          .hero-visual-card {
            padding: 1rem 0.85rem !important;
            border-radius: var(--radius-lg) !important;
          }
          .hero-layer-row {
            padding: 0.55rem 0.65rem !important;
            min-height: 46px !important;
            gap: 0.4rem !important;
          }
          .hero-rotating-stat-container {
            justify-content: space-around !important;
            min-width: 90px !important;
          }
          .hero-rotating-stat {
            font-size: 0.64rem !important;
            padding: 0.15rem 0.45rem !important;
          }

          /* Match clean desktop background on mobile: tone down green orbs to prevent greenish tint */
          #hero {
            background: radial-gradient(circle at 70% 15%, rgba(0, 69, 147, 0.04) 0%, rgba(73, 164, 41, 0.03) 40%, #ffffff 80%) !important;
          }
          .ambient-glow-1 {
            width: 280px !important;
            height: 280px !important;
            opacity: 0.3 !important;
            top: -5% !important;
            right: -10% !important;
            filter: blur(80px) !important;
          }
          .ambient-glow-2 {
            width: 260px !important;
            height: 260px !important;
            opacity: 0.2 !important;
            bottom: 0% !important;
            left: -10% !important;
            filter: blur(80px) !important;
          }
        }

        @media (max-width: 420px) {
          .hero-buttons-wrap {
            gap: 0.35rem !important;
          }
          .hero-buttons-wrap .btn {
            padding: 0.5rem 0.55rem !important;
            font-size: 0.735rem !important;
          }
          .hero-layer-row {
            flex-direction: column !important;
            align-items: flex-start !important;
            min-height: auto !important;
            gap: 0.35rem !important;
          }
          .hero-rotating-stat-container {
            width: 100% !important;
            justify-content: space-around !important;
            min-width: 0 !important;
            padding-left: 0 !important;
          }
        }

        @keyframes heroStatFadeIn {
          from {
            opacity: 0;
            transform: scale(0.92);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .hero-rotating-stat {
          transition: background-color 0.2s ease, color 0.2s ease;
        }

        @media (max-width: 380px) {
          .hero-title {
            font-size: 1.25rem !important;
          }
          .hero-badge {
            font-size: 0.75rem !important;
            padding: 0.3rem 0.65rem !important;
          }
          .hero-visual-card {
            padding: 0.85rem 0.65rem !important;
          }
          .hero-buttons-wrap .btn {
            padding: 0.45rem 0.45rem !important;
            font-size: 0.7rem !important;
            gap: 0.25rem !important;
          }
        }
      `}</style>
    </section>
  );
};
