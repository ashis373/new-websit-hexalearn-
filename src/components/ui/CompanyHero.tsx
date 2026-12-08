import React from 'react';
import { ChevronRight } from 'lucide-react';

export type HeroVariant = 'authority' | 'light' | 'hybrid';
export type SvgMotifType = 'orbital' | 'flow' | 'shield' | 'global' | 'talent' | 'grid';

export interface CompanyHeroProps {
  variant?: HeroVariant;
  motif?: SvgMotifType;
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
  onNavigate?: (route: string) => void;
}

export const CompanyHero: React.FC<CompanyHeroProps> = ({
  variant = 'light',
  motif = 'flow',
  breadcrumbs,
  eyebrow,
  headline,
  description,
  primaryAction,
  secondaryAction,
  sideContent,
  onNavigate
}) => {
  const isAuthority = variant === 'authority';
  const isHybrid = variant === 'hybrid';
  const isLight = variant === 'light';

  // Render controlled SVG background signature motifs
  const renderSvgMotif = () => {
    switch (motif) {
      case 'shield':
        return (
          <svg 
            width="600" 
            height="600" 
            viewBox="0 0 600 600" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: 'absolute',
              top: '-15%',
              right: '-6%',
              opacity: isAuthority ? 0.22 : 0.12,
              pointerEvents: 'none',
              zIndex: 0
            }}
            aria-hidden="true"
          >
            {/* Hexa shield, lock gates, and cryptographic verification rings */}
            <circle cx="300" cy="300" r="260" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1" strokeDasharray="6 6" opacity="0.6" />
            <path d="M300 60L490 135V300C490 420 405 528 300 558C195 528 110 420 110 300V135L300 60Z" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2" strokeDasharray="5 5" />
            <path d="M300 100L450 160V290C450 385 382 475 300 502C218 475 150 385 150 290V160L300 100Z" stroke="var(--brand-blue-600, #004593)" strokeWidth="2.5" />
            <circle cx="300" cy="300" r="110" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" />
            <path d="M250 300L285 335L360 260" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="490" cy="135" r="5" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="110" cy="135" r="5" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="300" cy="558" r="5" fill="var(--brand-cyan-300, #00d2d4)" />
          </svg>
        );

      case 'global':
        return (
          <svg 
            width="620" 
            height="620" 
            viewBox="0 0 620 620" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: 'absolute',
              top: '-18%',
              right: '-6%',
              opacity: isAuthority ? 0.25 : 0.14,
              pointerEvents: 'none',
              zIndex: 0
            }}
            aria-hidden="true"
          >
            {/* Elegant multi-region latitude/longitude paths and delivery arcs */}
            <circle cx="310" cy="310" r="260" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" />
            <ellipse cx="310" cy="310" rx="260" ry="105" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.8" strokeDasharray="4 4" />
            <ellipse cx="310" cy="310" rx="105" ry="260" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" />
            <path d="M50 310H570" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.2" strokeDasharray="8 8" />
            <circle cx="310" cy="310" r="8" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="440" cy="240" r="5" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="180" cy="380" r="5" fill="var(--brand-blue-600, #004593)" />
            <path d="M310 310Q420 180 440 240" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M180 380Q240 360 310 310" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        );

      case 'talent':
        return (
          <svg 
            width="580" 
            height="580" 
            viewBox="0 0 580 580" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: 'absolute',
              top: '-15%',
              right: '-5%',
              opacity: isAuthority ? 0.22 : 0.12,
              pointerEvents: 'none',
              zIndex: 0
            }}
            aria-hidden="true"
          >
            {/* Human & squad talent constellation nodes and orbital rings */}
            <circle cx="290" cy="290" r="220" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="290" cy="290" r="120" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" />
            <circle cx="290" cy="170" r="18" stroke="var(--brand-blue-600, #004593)" strokeWidth="2.5" fill="rgba(0, 69, 147, 0.05)" />
            <circle cx="180" cy="360" r="18" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2.5" fill="rgba(0, 210, 212, 0.05)" />
            <circle cx="400" cy="360" r="18" stroke="var(--brand-blue-600, #004593)" strokeWidth="2.5" fill="rgba(0, 69, 147, 0.05)" />
            <line x1="290" y1="188" x2="194" y2="344" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="290" y1="188" x2="386" y2="344" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.5" strokeDasharray="4 4" />
            <line x1="198" y1="360" x2="382" y2="360" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.5" />
            <circle cx="290" cy="290" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
          </svg>
        );

      case 'flow':
      default:
        return (
          <svg 
            width="600" 
            height="500" 
            viewBox="0 0 600 500" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: 'absolute',
              top: '-10%',
              right: '-6%',
              opacity: isAuthority ? 0.25 : 0.12,
              pointerEvents: 'none',
              zIndex: 0
            }}
            aria-hidden="true"
          >
            {/* Dynamic agile pod flow waves */}
            <path d="M20 250C160 110 340 380 580 190" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="2.5" />
            <path d="M20 300C180 170 360 430 580 240" stroke="var(--brand-blue-600, #004593)" strokeWidth="1.8" strokeDasharray="5 5" />
            <circle cx="160" cy="180" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
            <circle cx="340" cy="350" r="6" fill="var(--brand-blue-600, #004593)" />
            <circle cx="510" cy="210" r="6" fill="var(--brand-cyan-300, #00d2d4)" />
          </svg>
        );
    }
  };

  // Section Background Styles
  const getSectionStyle = (): React.CSSProperties => {
    if (isAuthority) {
      return {
        background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
        color: '#ffffff',
        paddingTop: 'calc(118px + clamp(1.5rem, 3vw, 2.5rem))',
        paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(0, 210, 212, 0.2)'
      };
    }

    if (isHybrid) {
      return {
        background: 'linear-gradient(180deg, #f0f7ff 0%, #ffffff 100%)',
        color: 'var(--text-primary, #001738)',
        paddingTop: 'calc(118px + clamp(1.5rem, 3vw, 2.5rem))',
        paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid #d0e2ff'
      };
    }

    // Light default with subtle crystalline radial glow
    return {
      background: 'radial-gradient(circle at 85% 15%, rgba(0, 210, 212, 0.06) 0%, #ffffff 60%)',
      color: 'var(--text-primary, #001738)',
      paddingTop: 'calc(118px + clamp(1.5rem, 3vw, 2.5rem))',
      paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid var(--border-light, #e2e8f0)'
    };
  };

  // Normalize breadcrumbs to always guarantee Home as the root link
  const normalizedBreadcrumbs = React.useMemo(() => {
    if (!breadcrumbs || breadcrumbs.length === 0) {
      return [{ label: 'Home', route: '/' }];
    }
    const first = breadcrumbs[0];
    if (first.label.toLowerCase() === 'home' || first.route === '/') {
      return breadcrumbs;
    }
    return [{ label: 'Home', route: '/' }, ...breadcrumbs];
  }, [breadcrumbs]);

  return (
    <section style={getSectionStyle()} className={`company-hero company-hero-${variant}`}>
      {/* Background SVG Geometry */}
      {renderSvgMotif()}

      {/* Subtle Cyan Ambient Glow on Authority */}
      {isAuthority && (
        <div style={{
          position: 'absolute',
          top: 0,
          right: '8%',
          width: '420px',
          height: '420px',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.12) 0%, rgba(0, 12, 34, 0) 70%)',
          pointerEvents: 'none'
        }} />
      )}

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Level 1: Breadcrumbs - Standardized Enterprise Header matching Resources & Services */}
        <nav
          aria-label="Breadcrumb"
          style={{
            marginBottom: '1.6rem',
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
            {normalizedBreadcrumbs.map((b, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === normalizedBreadcrumbs.length - 1;
              const isHome = b.route === '/' || b.label.toLowerCase() === 'home';
              return (
                <React.Fragment key={idx}>
                  {idx > 0 && (
                    <ChevronRight
                      size={13}
                      style={{
                        color: isAuthority
                          ? 'rgba(255, 255, 255, 0.4)'
                          : 'rgba(0, 23, 56, 0.35)',
                        flexShrink: 0
                      }}
                    />
                  )}
                  <li>
                    {b.route && !isLast ? (
                      <a
                        href={b.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate?.(b.route!);
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          color: isAuthority
                            ? 'rgba(255,255,255,0.72)'
                            : 'var(--text-secondary, #475569)',
                          textDecoration: 'none',
                          fontWeight: 600,
                          letterSpacing: '0.02em',
                          transition: 'color 0.2s ease',
                          cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = '#67C84A';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = isAuthority
                            ? 'rgba(255,255,255,0.72)'
                            : 'var(--text-secondary, #475569)';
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
                    ) : (
                      <span
                        aria-current={isLast ? 'page' : undefined}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: isLast ? '0.5rem' : undefined,
                          color: isLast
                            ? (isAuthority ? '#ffffff' : 'var(--brand-navy-950, #000c22)')
                            : (isAuthority ? 'rgba(255,255,255,0.72)' : 'var(--text-secondary, #475569)'),
                          fontWeight: isLast ? 700 : 600,
                          letterSpacing: '0.02em',
                          textDecoration: 'none'
                        }}
                      >
                        {isLast && (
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
                        )}
                        <span>{b.label}</span>
                      </span>
                    )}
                  </li>
                </React.Fragment>
              );
            })}
          </ol>
        </nav>

        {/* 2-Column Hero Grid (Balanced Headline & Copy / Structured Side Graphic) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: sideContent ? '1.05fr 1fr' : '1fr',
          gap: 'clamp(2rem, 3.5vw, 3.5rem)',
          alignItems: 'center'
        }} className="company-hero-grid">
          
          {/* Left: Narrative, Headings & CTAs */}
          <div>
            {/* Level 1: Eyebrow */}
            {eyebrow && eyebrow.text && (
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                color: isAuthority ? 'var(--brand-cyan-300, #00d2d4)' : 'var(--brand-blue-600, #004593)',
                fontSize: '0.75rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem'
              }}>
                {eyebrow.icon}
                <span>{eyebrow.text}</span>
              </div>
            )}

            {/* Level 2: Headline */}
            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
              color: isAuthority ? '#ffffff' : 'var(--brand-navy-950, #000c22)',
              marginBottom: '1.25rem',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              fontWeight: 800
            }}>
              {headline}
            </h1>

            {/* Level 3: Description */}
            <div style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
              color: isAuthority ? 'var(--text-inverse-muted, #94a3b8)' : 'var(--text-secondary, #334155)',
              lineHeight: 1.65,
              marginBottom: primaryAction || secondaryAction ? '2rem' : '0',
              maxWidth: '680px'
            }}>
              {description}
            </div>

            {/* Level 4: Actions */}
            {(primaryAction || secondaryAction) && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
                {primaryAction && (
                  <button
                    onClick={primaryAction.onClick}
                    className="btn btn-primary"
                    style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
                  >
                    <span>{primaryAction.label}</span>
                    {primaryAction.icon}
                  </button>
                )}

                {secondaryAction && (
                  <button
                    onClick={secondaryAction.onClick}
                    className={isAuthority ? 'btn btn-outline-white' : 'btn btn-secondary'}
                    style={{ 
                      padding: '0.85rem 1.65rem', 
                      fontSize: '15.2px', 
                      fontWeight: 700,
                      backgroundColor: isAuthority ? 'transparent' : undefined,
                      color: isAuthority ? '#ffffff' : undefined,
                      border: isAuthority ? '1.5px solid rgba(255, 255, 255, 0.4)' : undefined
                    }}
                  >
                    <span>{secondaryAction.label}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right: Controlled Side Content/Evidence Matrix */}
          {sideContent && (
            <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '100%', minWidth: 0 }}>
              {sideContent}
            </div>
          )}

        </div>
      </div>

      <style>{`
        .company-hero-grid {
          min-width: 0;
        }
        @media (max-width: 1080px) {
          .company-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .company-hero-grid {
            gap: 2rem !important;
          }
          .company-hero .container-wide {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }
        }
      `}</style>
    </section>
  );
};
