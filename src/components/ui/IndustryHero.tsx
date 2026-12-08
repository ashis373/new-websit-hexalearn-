import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';

export type IndustryMotifType =
  | 'healthcare'
  | 'pharma'
  | 'finance'
  | 'manufacturing'
  | 'technology'
  | 'education'
  | 'retail'
  | 'logistics'
  | 'energy'
  | 'professional'
  | 'aviation'
  | 'realestate'
  | 'general';

export interface IndustryHeroProps {
  breadcrumbs: { label: string; route?: string }[];
  eyebrow?: {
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

const capitalizeFirstLetter = (str: string): string => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
};

const gradientSpanStyle: React.CSSProperties = {
  display: 'block',
  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'var(--brand-accent-vibrant, #67C84A)',
  marginTop: '0.2rem',
  paddingBottom: '0.25em',
  marginBottom: '-0.25em',
  lineHeight: 1.28
};

const renderFormattedHeadline = (node: React.ReactNode): React.ReactNode => {
  if (typeof node !== 'string') return node;
  const str = node.trim();

  // 1. Explicit delimiter support: double-pipe || or newline \n
  if (str.includes('||')) {
    const [p1, p2] = str.split('||').map(s => s.trim());
    return (
      <>
        <span>{p1}</span>
        <span
          className="expertise-hero-title-gradient"
          style={gradientSpanStyle}
        >
          {capitalizeFirstLetter(p2)}
        </span>
      </>
    );
  }

  if (str.includes('\n')) {
    const [p1, p2] = str.split('\n').map(s => s.trim());
    return (
      <>
        <span>{p1}</span>
        <span
          className="expertise-hero-title-gradient"
          style={gradientSpanStyle}
        >
          {capitalizeFirstLetter(p2)}
        </span>
      </>
    );
  }

  // 2. If there is ' for ' phrase (e.g. "... for banking & financial services")
  if (str.includes(' for ')) {
    const lastForIdx = str.lastIndexOf(' for ');
    const prefix = str.substring(0, lastForIdx).trim();
    const suffix = str.substring(lastForIdx + 1).trim(); // "for banking & financial services"
    return (
      <>
        <span>{prefix}</span>
        <span
          className="expertise-hero-title-gradient"
          style={gradientSpanStyle}
        >
          {capitalizeFirstLetter(suffix)}
        </span>
      </>
    );
  }

  // 3. If there is ', & ' or ' & ' in the 2nd half of the string
  const lastAmpIdx = str.lastIndexOf(' & ');
  if (lastAmpIdx > -1 && lastAmpIdx > str.length * 0.35) {
    let prefix = str.substring(0, lastAmpIdx).trim();
    if (prefix.endsWith(',')) {
      prefix = prefix.substring(0, prefix.length - 1).trim();
    }
    const suffix = str.substring(lastAmpIdx + 3).trim(); // without '&' or with '&'
    return (
      <>
        <span>{prefix}</span>
        <span
          className="expertise-hero-title-gradient"
          style={gradientSpanStyle}
        >
          {capitalizeFirstLetter(suffix)}
        </span>
      </>
    );
  }

  return str;
};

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
            <circle cx="290" cy="290" r="240" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="290" cy="290" r="140" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <path d="M120 290H210L240 220L270 360L310 240L340 320L370 290H460" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="240" cy="220" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="270" cy="360" r="6" fill="var(--brand-blue-600, #004593)" />
            <circle cx="310" cy="240" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
          </svg>
        );

      case 'pharma':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <polygon points="290,120 400,185 400,315 290,380 180,315 180,185" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.8" strokeDasharray="5 5" />
            <polygon points="290,170 370,215 370,305 290,350 210,305 210,215" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <circle cx="290" cy="120" r="6" fill="#00d2d4" />
            <circle cx="400" cy="185" r="6" fill="#67C84A" />
            <circle cx="400" cy="315" r="6" fill="#ffcd26" />
            <circle cx="290" cy="380" r="6" fill="#00d2d4" />
          </svg>
        );

      case 'finance':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <circle cx="290" cy="290" r="230" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="8 8" />
            <circle cx="290" cy="290" r="150" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <polygon points="290,140 420,215 420,365 290,440 160,365 160,215" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="290" cy="140" r="7" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="420" cy="215" r="7" fill="var(--brand-blue-600, #004593)" />
            <circle cx="420" cy="365" r="7" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="290" cy="440" r="7" fill="var(--brand-blue-600, #004593)" />
          </svg>
        );

      case 'manufacturing':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <circle cx="290" cy="290" r="220" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="290" cy="290" r="110" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <path d="M290 80V500 M80 290H500" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1" strokeDasharray="8 8" />
            <rect x="230" y="230" width="120" height="120" rx="16" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <circle cx="290" cy="80" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="500" cy="290" r="6" fill="var(--brand-blue-600, #004593)" />
          </svg>
        );

      case 'technology':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <circle cx="290" cy="290" r="230" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" />
            <path d="M150 200H430V380H150Z" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="5 5" />
            <path d="M200 150V430 M380 150V430" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.2" strokeDasharray="5 5" />
            <circle cx="200" cy="200" r="8" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="380" cy="200" r="8" fill="var(--brand-blue-600, #004593)" />
            <circle cx="290" cy="290" r="12" fill="var(--brand-cyan-300, #00d2d4)" />
          </svg>
        );

      case 'education':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <circle cx="290" cy="290" r="220" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="290" cy="180" r="45" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <circle cx="190" cy="340" r="45" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <circle cx="390" cy="340" r="45" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <line x1="290" y1="225" x2="190" y2="295" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <line x1="290" y1="225" x2="390" y2="295" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
          </svg>
        );

      case 'retail':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <circle cx="290" cy="290" r="230" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="290" cy="290" r="120" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <circle cx="290" cy="150" r="10" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="410" cy="230" r="10" fill="var(--brand-blue-600, #004593)" />
            <circle cx="370" cy="390" r="10" fill="var(--brand-cyan-300, #00d2d4)" />
            <line x1="290" y1="160" x2="290" y2="290" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        );

      case 'logistics':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <circle cx="290" cy="290" r="230" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="5 5" />
            <path d="M120 360 Q 290 120, 460 360" stroke="var(--brand-blue-600, #004593)" strokeWidth="2.5" />
            <circle cx="120" cy="360" r="7" fill="#00d2d4" />
            <circle cx="290" cy="240" r="8" fill="#67C84A" />
            <circle cx="460" cy="360" r="7" fill="#ffcd26" />
          </svg>
        );

      case 'energy':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <circle cx="290" cy="290" r="230" stroke="var(--brand-gold-400, #ffcd26)" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M150 290 L250 160 L270 330 L370 200 L440 290" stroke="#ffcd26" strokeWidth="2.5" />
            <circle cx="250" cy="160" r="7" fill="#ffcd26" />
            <circle cx="370" cy="200" r="7" fill="#00d2d4" />
          </svg>
        );

      case 'professional':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <rect x="150" y="150" width="280" height="280" rx="20" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" strokeDasharray="6 6" />
            <circle cx="290" cy="290" r="70" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" />
            <circle cx="290" cy="290" r="10" fill="#67C84A" />
          </svg>
        );

      case 'aviation':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <circle cx="290" cy="290" r="240" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" />
            <path d="M100 380 Q 290 80, 480 200" stroke="var(--brand-blue-600, #004593)" strokeWidth="3" />
            <circle cx="480" cy="200" r="8" fill="#00d2d4" />
          </svg>
        );

      case 'realestate':
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
            <polygon points="290,120 440,240 440,420 140,420 140,240" stroke="var(--brand-blue-600, #004593)" strokeWidth="2" />
            <line x1="290" y1="120" x2="290" y2="420" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="290" cy="120" r="7" fill="#67C84A" />
          </svg>
        );

      case 'general':
      default:
        return (
          <svg width="580" height="580" viewBox="0 0 580 580" fill="none" style={{ position: 'absolute', top: '-15%', right: '-5%', opacity: 0.15, pointerEvents: 'none', zIndex: 0 }} aria-hidden="true">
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
      paddingTop: 'calc(118px + clamp(1.25rem, 2.5vw, 2.5rem))',
      paddingBottom: 'clamp(3.5rem, 5vw, 4.5rem)',
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid rgba(0, 210, 212, 0.2)'
    }}>
      {renderMotif()}

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Premium Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          style={{
            marginBottom: '2.6rem',
            position: 'relative',
            zIndex: 5
          }}
        >
          <ol
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              listStyle: 'none',
              padding: 0,
              margin: 0,
              gap: '0.7rem',
              fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
              fontSize: '0.78rem',
              lineHeight: 1
            }}
          >
            {breadcrumbs.map((b, i) => {
              const isLast = i === breadcrumbs.length - 1;
              const isHome = i === 0 && (b.label.toLowerCase() === 'home' || b.route === '/');

              return (
                <React.Fragment key={i}>
                  {i > 0 && <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />}
                  {isLast ? (
                    <li
                      aria-current="page"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        color: '#ffffff',
                        fontWeight: 700,
                        letterSpacing: '0.02em',
                        textDecoration: 'none'
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: '5px',
                          height: '5px',
                          borderRadius: '50%',
                          background: '#67C84A',
                          display: 'inline-block',
                          boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                        }}
                      />
                      <span>{b.label}</span>
                    </li>
                  ) : (
                    <li>
                      <a
                        href={b.route || '#'}
                        onClick={(e) => {
                          e.preventDefault();
                          if (b.route) {
                            if (onNavigate) onNavigate(b.route);
                            else window.location.href = b.route;
                          }
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          color: 'rgba(255,255,255,0.72)',
                          textDecoration: 'none',
                          fontWeight: 600,
                          letterSpacing: '0.02em',
                          transition: 'color 0.2s ease',
                          cursor: b.route ? 'pointer' : 'default'
                        }}
                        onMouseEnter={(e) => {
                          if (b.route) e.currentTarget.style.color = '#67C84A';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
                        }}
                      >
                        {isHome && (
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                          >
                            <path
                              d="M3 10.5L12 3L21 10.5"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M5.5 9.5V20H18.5V9.5"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M9.5 20V14H14.5V20"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                        <span>{b.label}</span>
                      </a>
                    </li>
                  )}
                </React.Fragment>
              );
            })}
          </ol>
        </nav>

        {/* 2-Column Responsive Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: sideContent ? '1fr 1.18fr' : '1fr',
          gap: 'clamp(2rem, 3.5vw, 3.5rem)',
          alignItems: 'start'
        }} className="industry-hero-grid">

          {/* Main Narrative Column */}
          <div>
            {/* Eyebrow Pill */}
            {eyebrow?.text && (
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
            )}

            {/* Main Headline */}
            <h1 style={{
              fontSize: 'clamp(2.2rem, 3.8vw, 2.65rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              marginBottom: '1.5rem',
              color: '#ffffff'
            }}>
              {renderFormattedHeadline(headline)}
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
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'center' }}>
                {primaryAction && (
                  <button
                    onClick={primaryAction.onClick}
                    className="btn btn-primary"
                    style={{ padding: '0.85rem 1.65rem', fontSize: '0.95rem', fontWeight: 700, whiteSpace: 'nowrap' }}
                  >
                    <span>{primaryAction.label}</span>
                    {primaryAction.icon || <ArrowRight size={16} />}
                  </button>
                )}
                {secondaryAction && (
                  <button
                    onClick={secondaryAction.onClick}
                    className="btn btn-secondary"
                    style={{ padding: '0.85rem 1.65rem', fontSize: '0.95rem', fontWeight: 700, backgroundColor: 'rgba(255, 255, 255, 0.08)', color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.2)', whiteSpace: 'nowrap' }}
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
