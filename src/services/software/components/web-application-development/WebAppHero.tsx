import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SoftwareBreadcrumb } from '../SoftwareBreadcrumb';
import { WebAppDashboardGraphic } from './WebAppDashboardGraphic';
import { useBusinessFact } from '../../../../services/businessFacts';

interface WebAppHeroProps {
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
  onNavigate?: (route: string) => void;
}

export const WebAppHero: React.FC<WebAppHeroProps> = ({
  onStartProject,
  onExploreCapabilities,
  onNavigate
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const yearsFact = useBusinessFact('company.experience_years');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso27001Parts = (iso27001Fact.display || 'ISO/IEC 27001:2022').split(' ');
  const isoPrefix = iso27001Parts[0] || 'ISO/IEC';
  const isoSuffix = iso27001Parts.slice(1).join(' ') || '27001:2022';

  const handleScrollToCapabilities = () => {
    if (onExploreCapabilities) {
      onExploreCapabilities();
    } else {
      const el = document.getElementById('architecture-journey');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="web-app-hero"
      style={{
        backgroundColor: '#001238',
        backgroundImage: `
          radial-gradient(ellipse 75% 65% at 75% 45%, rgba(103, 200, 74, 0.16), transparent 70%),
          radial-gradient(ellipse 55% 55% at 15% 20%, rgba(0, 210, 212, 0.08), transparent 70%),
          radial-gradient(ellipse 40% 40% at 50% 90%, rgba(5, 40, 85, 0.7), transparent 85%)
        `,
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 'calc(118px + clamp(1.25rem, 2.5vw, 2.5rem))',
        paddingBottom: '4.5rem',
        color: '#ffffff',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}
    >
      {/* Precision Background Grid Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          opacity: 0.5,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      <div
        className="container-wide web-hero-inner-container"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
          boxSizing: 'border-box',
          width: '100%'
        }}
      >
        <SoftwareBreadcrumb currentPage="Web application development" onNavigate={onNavigate} />

        <div className="web-hero-main-grid">
          {/* LEFT COLUMN: Hero Copy & Actions */}
          <div className="web-hero-left-col">
            <style>{`
              .web-hero-main-grid {
                display: grid;
                grid-template-columns: 1fr;
                row-gap: 2.5rem;
                column-gap: 0;
                align-items: center;
                width: 100%;
                box-sizing: border-box;
              }
              .web-hero-left-col {
                grid-column: 1 / -1;
                display: flex;
                flex-direction: column;
                justify-content: center;
                min-width: 0;
                width: 100%;
                box-sizing: border-box;
              }
              .web-hero-right-col {
                grid-column: 1 / -1;
                position: relative;
                display: flex;
                justifyContent: center;
                align-items: center;
                min-width: 0;
                width: 100%;
                box-sizing: border-box;
              }
              .web-hero-inner-container {
                padding: 0 1.5rem;
              }

              @media (min-width: 1100px) {
                .web-hero-main-grid {
                  grid-template-columns: repeat(12, 1fr) !important;
                  column-gap: 2.5rem !important;
                  row-gap: 0 !important;
                }
                .web-hero-left-col {
                  grid-column: span 5 !important;
                }
                .web-hero-right-col {
                  grid-column: span 7 !important;
                  justify-content: flex-end !important;
                }
              }

              .pulse-green-glow {
                animation: webGreenPulse 4s infinite ease-in-out;
              }
              @keyframes webGreenPulse {
                0%, 100% { opacity: 0.55; transform: scale(1); }
                50% { opacity: 0.9; transform: scale(1.03); }
              }
              .float-iso-item {
                animation: floatIsoNode 6s infinite ease-in-out;
              }
              .float-iso-item-delayed {
                animation: floatIsoNode 6s infinite ease-in-out 3s;
              }
              @keyframes floatIsoNode {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-6px); }
              }
              .dash-flow-line {
                stroke-dasharray: 8 12;
                animation: webDashFlow 16s linear infinite;
              }
              @keyframes webDashFlow {
                to { stroke-dashoffset: -320; }
              }

              .web-iso-container {
                position: relative;
                width: 100%;
                max-width: 620px;
                aspect-ratio: 1.15 / 1;
                margin: 0 auto;
                box-sizing: border-box;
              }
              .web-callout-badge {
                position: absolute;
                background-color: rgba(0, 18, 56, 0.92);
                backdrop-filter: blur(12px);
                border-radius: 6px;
                padding: 0.35rem 0.75rem;
                box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55);
                z-index: 10;
                box-sizing: border-box;
                font-size: 0.75rem;
                font-weight: 700;
                color: #ffffff;
                display: flex;
                align-items: center;
                gap: 6px;
                white-space: nowrap;
                pointer-events: none;
              }
              .web-badge-frontend {
                top: 8%;
                left: 14%;
                border: 1px solid rgba(0, 210, 212, 0.65);
                box-shadow: 0 8px 24px rgba(0,0,0,0.5), 0 0 12px rgba(0, 210, 212, 0.25);
              }
              .web-badge-cloud {
                top: 5%;
                right: 12%;
                border: 1px solid rgba(56, 189, 248, 0.65);
                box-shadow: 0 8px 24px rgba(0,0,0,0.5), 0 0 12px rgba(56, 189, 248, 0.25);
              }
              .web-badge-microservices {
                top: 42%;
                right: 0%;
                border: 1px solid rgba(56, 189, 248, 0.65);
                box-shadow: 0 8px 24px rgba(0,0,0,0.5), 0 0 12px rgba(56, 189, 248, 0.25);
              }
              .web-badge-gateway {
                bottom: 24%;
                right: 22%;
                border: 1px solid rgba(0, 210, 212, 0.65);
                box-shadow: 0 8px 24px rgba(0,0,0,0.5), 0 0 12px rgba(0, 210, 212, 0.25);
              }
              .web-badge-data {
                bottom: 6%;
                right: 5%;
                border: 1px solid rgba(103, 200, 74, 0.65);
                box-shadow: 0 8px 24px rgba(0,0,0,0.5), 0 0 12px rgba(103, 200, 74, 0.25);
              }

              @media (max-width: 640px) {
                .web-hero-inner-container {
                  padding: 0 1rem !important;
                }
                .web-hero-desktop-br {
                  display: none !important;
                }
                .web-hero-headline {
                  font-size: clamp(1.65rem, 6.2vw, 2.25rem) !important;
                  line-height: 1.22 !important;
                }
                .web-hero-subtitle {
                  font-size: 0.95rem !important;
                  line-height: 1.55 !important;
                  margin-bottom: 1.75rem !important;
                }
                .web-hero-right-col {
                  padding: 0 !important;
                  width: 100% !important;
                }
                .web-callout-badge {
                  padding: 0.25rem 0.5rem !important;
                  font-size: 0.62rem !important;
                  border-radius: 6px !important;
                }
                .web-hero-metrics-bar {
                  gap: 0.5rem !important;
                  padding-top: 1.25rem !important;
                }
                .web-metric-item {
                  padding-right: 0.35rem !important;
                }
                .web-metric-value {
                  font-size: 1.4rem !important;
                }
                .web-metric-label {
                  font-size: 0.72rem !important;
                  line-height: 1.25 !important;
                }
              }

              @media (max-width: 480px) {
                .web-hero-buttons-wrap {
                  flex-direction: column !important;
                  align-items: stretch !important;
                  gap: 0.75rem !important;
                  margin-bottom: 2rem !important;
                }
                .web-btn-primary, .web-btn-secondary {
                  width: 100% !important;
                  justify-content: center !important;
                  text-align: center !important;
                  padding: 0.85rem 1.5rem !important;
                }
              }

              @media (max-width: 500px) {
                .web-hero-metrics-bar {
                  grid-template-columns: repeat(2, 1fr) !important;
                  gap: 1rem !important;
                }
                .web-metric-item:nth-child(2) {
                  border-right: none !important;
                }
                .web-metric-item:nth-child(3) {
                  grid-column: span 2 !important;
                  border-top: 1px solid rgba(255, 255, 255, 0.08) !important;
                  padding-top: 0.85rem !important;
                }
              }

              @media (max-width: 380px) {
                .web-hero-metrics-bar {
                  gap: 0.75rem !important;
                }
                .web-metric-item {
                  padding-right: 0.25rem !important;
                }
                .web-metric-value {
                  font-size: 1.35rem !important;
                }
                .web-metric-label {
                  font-size: 0.75rem !important;
                }
              }
            `}</style>

            {/* Headline */}

            {/* Headline */}
            <h1
              className="web-hero-headline"
              style={{
                fontSize: 'var(--heading-hero-size, clamp(1.75rem, 2.75vw, 2.65rem))',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.035em',
                marginBottom: '1.25rem',
                color: '#ffffff',
                fontFamily: 'var(--font-heading)'
              }}
            >
              Web applications engineered for
              <span
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginTop: '0.25rem'
                }}
              >
                What&apos;s next
              </span>
            </h1>

            {/* Subtitle Paragraph */}
            <p
              className="web-hero-subtitle"
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.62,
                color: 'var(--text-inverse-muted, #94a3b8)',
                marginBottom: '2.25rem',
                maxWidth: '62ch',
                fontFamily: 'var(--font-sans)'
              }}
            >
              We build high-performance web applications that scale with your business - secure, modern, and engineered for real-world enterprise impact.
            </p>

            {/* Buttons */}
            <div
              className="web-hero-buttons-wrap"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                alignItems: 'center',
                marginBottom: '3rem'
              }}
            >
              <button
                className="btn btn-primary web-btn-primary"
                onClick={onStartProject}
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  padding: '0.85rem 1.85rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <span>Start a project</span>
                <ArrowRight size={16} strokeWidth={2.2} color="#ffffff" />
              </button>

              <button
                className="btn btn-secondary web-btn-secondary"
                onClick={handleScrollToCapabilities}
                style={{
                  padding: '0.85rem 1.65rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  borderColor: 'rgba(255, 255, 255, 0.25)',
                  color: '#ffffff',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <span>Explore capabilities</span>
              </button>
            </div>

            {/* Metrics Bar */}
            <div
              className="web-hero-metrics-bar"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '1.5rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                paddingTop: '1.5rem',
                maxWidth: '520px',
                boxSizing: 'border-box',
                width: '100%'
              }}
            >
              <div className="web-metric-item" style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1rem' }}>
                <div className="web-metric-value" style={{ fontSize: '1.65rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                  {yearsFact.display || '15+'} years
                </div>
                <div className="web-metric-label" style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                  Enterprise experience
                </div>
              </div>

              <div className="web-metric-item" style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1rem' }}>
                <div className="web-metric-value" style={{ fontSize: '1.65rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                  99.9%
                </div>
                <div className="web-metric-label" style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                  Uptime SLA target
                </div>
              </div>

              <div className="web-metric-item">
                <div className="web-metric-value" style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                  {isoPrefix}
                </div>
                <div className="web-metric-label" style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                  {isoSuffix} certified security
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Layered Enterprise SaaS Dashboard & Architecture Graphic */}
          <div className="web-hero-right-col">
            <WebAppDashboardGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};

