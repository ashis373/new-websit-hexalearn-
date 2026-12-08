import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';

export type IndustryMotifType = 
  | 'healthcare' 
  | 'finance' 
  | 'manufacturing' 
  | 'technology' 
  | 'education' 
  | 'retail' 
  | 'logistics' 
  | 'energy' 
  | 'general';

export interface IndustryHeroProps {
  breadcrumbs: { label: string; route?: string }[];
  eyebrow: {
    text: string;
    icon?: React.ReactNode;
  };
  headline: React.ReactNode;
  description: React.ReactNode;
  primaryAction?: {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  sideContent?: React.ReactNode;
  motif?: IndustryMotifType;
  onNavigate?: (route: string) => void;
}

export const IndustryHero: React.FC<IndustryHeroProps> = ({
  breadcrumbs,
  eyebrow,
  headline,
  description,
  primaryAction,
  secondaryAction,
  sideContent,
  motif = 'general',
  onNavigate
}) => {
  // Render bespoke abstract industry geometry
  const renderMotif = () => {
    switch (motif) {
      case 'healthcare':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            {/* Care pathways & clinical pulse geometry */}
            <circle cx="290" cy="290" r="240" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="290" cy="290" r="140" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <path d="M120 290H210L240 220L270 360L310 240L340 320L370 290H460" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="240" cy="220" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="270" cy="360" r="6" fill="var(--brand-blue-600, #004593)" />
            <circle cx="310" cy="240" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
          </svg>
        );

      case 'finance':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            {/* Trust, compliance rings, and secure ledger nodes */}
            <circle cx="290" cy="290" r="230" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="8 8" />
            <circle cx="290" cy="290" r="150" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <polygon points="290,140 420,215 420,365 290,440 160,365 160,215" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="290" cy="140" r="7" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="420" cy="215" r="7" fill="var(--brand-blue-600, #004593)" />
            <circle cx="420" cy="365" r="7" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="290" cy="440" r="7" fill="var(--brand-blue-600, #004593)" />
            <circle cx="160" cy="365" r="7" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="160" cy="215" r="7" fill="var(--brand-blue-600, #004593)" />
          </svg>
        );

      case 'manufacturing':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            {/* Connected production, gear contour & precision telemetry */}
            <circle cx="290" cy="290" r="220" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="290" cy="290" r="110" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <path d="M290 80V500 M80 290H500" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1" strokeDasharray="8 8" />
            <rect x="230" y="230" width="120" height="120" rx="16" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <circle cx="290" cy="80" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="500" cy="290" r="6" fill="var(--brand-blue-600, #004593)" />
            <circle cx="290" cy="500" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="80" cy="290" r="6" fill="var(--brand-blue-600, #004593)" />
          </svg>
        );

      case 'technology':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            {/* Cloud architecture, circuit lattice & microservices */}
            <circle cx="290" cy="290" r="230" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" />
            <path d="M150 200H430V380H150Z" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="5 5" />
            <path d="M200 150V430 M380 150V430" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.2" strokeDasharray="5 5" />
            <circle cx="200" cy="200" r="8" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="380" cy="200" r="8" fill="var(--brand-blue-600, #004593)" />
            <circle cx="200" cy="380" r="8" fill="var(--brand-blue-600, #004593)" />
            <circle cx="380" cy="380" r="8" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="290" cy="290" r="12" fill="var(--brand-cyan-300, #00d2d4)" />
          </svg>
        );

      case 'education':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            {/* Learning pathways, cognitive nodes & skill progression */}
            <circle cx="290" cy="290" r="220" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="290" cy="180" r="45" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <circle cx="190" cy="340" r="45" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <circle cx="390" cy="340" r="45" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <line x1="290" y1="225" x2="190" y2="295" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <line x1="290" y1="225" x2="390" y2="295" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <line x1="235" y1="340" x2="345" y2="340" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" strokeDasharray="3 3" />
          </svg>
        );

      case 'retail':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            {/* Omnichannel customer experience & distributed storefronts */}
            <circle cx="290" cy="290" r="230" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="290" cy="290" r="120" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <circle cx="290" cy="150" r="10" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="410" cy="230" r="10" fill="var(--brand-blue-600, #004593)" />
            <circle cx="370" cy="390" r="10" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="210" cy="390" r="10" fill="var(--brand-blue-600, #004593)" />
            <circle cx="170" cy="230" r="10" fill="var(--brand-cyan-300, #00d2d4)" />
            <line x1="290" y1="160" x2="290" y2="290" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="400" y1="235" x2="290" y2="290" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="365" y1="380" x2="290" y2="290" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="215" y1="380" x2="290" y2="290" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="180" y1="235" x2="290" y2="290" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        );

      case 'general':
      default:
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            {/* Global cross-sector matrix */}
            <circle cx="290" cy="290" r="240" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" />
            <circle cx="290" cy="290" r="160" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="6 6" />
            <path d="M50 290H530 M290 50V530" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.2" strokeDasharray="8 8" />
            <circle cx="290" cy="290" r="8" fill="var(--brand-cyan-300, #00d2d4)" />
          </svg>
        );
    }
  };

  return (
    <section style={{
      background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
      color: '#ffffff',
      paddingTop: 'calc(var(--header-height, 88px) + 3.75rem)',
      paddingBottom: '4.75rem',
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid rgba(0, 210, 212, 0.2)'
    }}>
      {renderMotif()}

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginBottom: '1.5rem' }}>
          {breadcrumbs.map((b, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight size={12} color="rgba(255,255,255,0.4)" />}
              {b.route ? (
                <button
                  onClick={() => onNavigate ? onNavigate(b.route!) : (window.location.href = b.route!)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'var(--text-inverse-muted, #94a3b8)',
                    cursor: 'pointer',
                    fontSize: 'inherit'
                  }}
                >
                  {b.label}
                </button>
              ) : (
                <span style={{ color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>
                  {b.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* 2-Column Responsive Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: sideContent ? '1.25fr 0.85fr' : '1fr',
          gap: '3.5rem',
          alignItems: 'center'
        }} className="industry-hero-grid">
          
          {/* Main Narrative Column */}
          <div>
            {/* Eyebrow Pill */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
              backgroundColor: 'rgba(0, 210, 212, 0.12)',
              color: 'var(--brand-cyan-300, #00d2d4)',
              border: '1px solid rgba(0, 210, 212, 0.3)'
            }}>
              {eyebrow.icon}
              <span>{eyebrow.text}</span>
            </div>

            {/* Main Headline */}
            <h1 style={{
              fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              marginBottom: '1.25rem',
              color: '#ffffff'
            }}>
              {headline}
            </h1>

            {/* Supporting Strategic Narrative */}
            <div style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.2rem)',
              lineHeight: 1.65,
              color: 'var(--text-inverse-muted, #94a3b8)',
              marginBottom: '2.25rem',
              maxWidth: '680px'
            }}>
              {description}
            </div>

            {/* Action Buttons */}
            {(primaryAction || secondaryAction) && (
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                {primaryAction && (
                  <button
                    onClick={primaryAction.onClick}
                    className="btn btn-primary"
                    style={{ padding: '0.9rem 2rem', fontSize: '0.98rem', fontWeight: 700 }}
                  >
                    <span>{primaryAction.label}</span>
                    {primaryAction.icon || <ArrowRight size={16} />}
                  </button>
                )}
                {secondaryAction && (
                  <button
                    onClick={secondaryAction.onClick}
                    className="btn btn-secondary"
                    style={{ padding: '0.9rem 1.85rem', fontSize: '0.98rem', fontWeight: 700, backgroundColor: 'rgba(255, 255, 255, 0.08)', color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.2)' }}
                  >
                    <span>{secondaryAction.label}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Side Content Matrix */}
          {sideContent && (
            <div>
              {sideContent}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .industry-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};
