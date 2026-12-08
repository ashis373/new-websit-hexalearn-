import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SoftwareBreadcrumb } from '../SoftwareBreadcrumb';
import { CustomSoftwareHeroGraphic } from './CustomSoftwareHeroGraphic';

interface CustomSoftwareHeroProps {
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
  onNavigate?: (route: string) => void;
}

export const CustomSoftwareHero: React.FC<CustomSoftwareHeroProps> = ({
  onStartProject,
  onExploreCapabilities,
  onNavigate
}) => {
  const handleScrollToCapabilities = () => {
    if (onExploreCapabilities) {
      onExploreCapabilities();
    } else {
      const el = document.getElementById('section-capabilities');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="custom-software-hero"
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
        className="container-wide hero-inner-container"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
          boxSizing: 'border-box',
          width: '100%'
        }}
      >
        <SoftwareBreadcrumb currentPage="Custom software development" onNavigate={onNavigate} />

        <div className="hero-main-grid">
          {/* LEFT COLUMN: Hero Copy & Actions */}
          <div className="hero-left-col">
            <style>{`
              .hero-main-grid {
                display: grid;
                grid-template-columns: 1fr;
                row-gap: 2.5rem;
                column-gap: 0;
                align-items: center;
                width: 100%;
                box-sizing: border-box;
              }
              .hero-left-col {
                grid-column: 1 / -1;
                display: flex;
                flex-direction: column;
                justify-content: center;
                min-width: 0;
                width: 100%;
                box-sizing: border-box;
              }
              .hero-right-col {
                grid-column: 1 / -1;
                position: relative;
                display: flex;
                justify-content: center;
                align-items: center;
                min-width: 0;
                width: 100%;
                box-sizing: border-box;
              }
              .hero-inner-container {
                padding: 0 1.5rem;
              }

              @media (min-width: 1080px) {
                .hero-main-grid {
                  grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr) !important;
                  column-gap: 2.5rem !important;
                  row-gap: 0 !important;
                }
                .hero-left-col {
                  grid-column: auto !important;
                }
                .hero-right-col {
                  grid-column: auto !important;
                  width: 100% !important;
                }
              }

              @media (max-width: 640px) {
                .hero-inner-container {
                  padding: 0 1rem !important;
                }
                .hero-desktop-br {
                  display: none !important;
                }
                .hero-headline {
                  font-size: clamp(1.65rem, 6.2vw, 2.25rem) !important;
                  line-height: 1.22 !important;
                }
                .hero-subtitle {
                  font-size: 0.95rem !important;
                  line-height: 1.55 !important;
                  margin-bottom: 1.75rem !important;
                }
                .hero-right-col {
                  padding: 0 !important;
                  width: 100% !important;
                }
              }
              @media (max-width: 480px) {
                .hero-buttons-wrap {
                  flex-direction: column !important;
                  align-items: stretch !important;
                  gap: 0.75rem !important;
                  margin-bottom: 2rem !important;
                }
                .hero-btn-primary, .hero-btn-secondary {
                  width: 100% !important;
                  justify-content: center !important;
                  text-align: center !important;
                  padding: 0.85rem 1.5rem !important;
                }
              }
              @media (max-width: 1079px) {
                .hero-buttons-wrap {
                  margin-bottom: 2.5rem !important;
                }
              }
            `}</style>


            {/* Headline */}
            <h1
              className="hero-headline"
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
              Software built around your business
              <span
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginTop: '0.25rem'
                }}
              >
                Not the other way around
              </span>
            </h1>

            {/* Subtitle Paragraph */}
            <p
              className="hero-subtitle"
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.62,
                color: 'var(--text-inverse-muted, #94a3b8)',
                marginBottom: '2.25rem',
                maxWidth: '62ch',
                fontFamily: 'var(--font-sans)'
              }}
            >
              HexaLearn designs and develops robust, scalable, and secure custom software systems from microservices architectures and high-concurrency portals to bespoke SaaS platforms on modern cloud infrastructure.
            </p>

            {/* Buttons */}
            <div
              className="hero-buttons-wrap"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                alignItems: 'center',
                marginBottom: 0
              }}
            >
              <button
                className="btn btn-primary hero-btn-primary"
                onClick={onStartProject}
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  padding: '0.85rem 1.85rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem'
                }}
              >
                <span>Start a project</span>
                <ArrowRight size={16} strokeWidth={2.2} />
              </button>

              <button
                className="btn btn-secondary hero-btn-secondary"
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
          </div>

          {/* RIGHT COLUMN: Bespoke Full-Stack Architecture Engine Graphic */}
          <div className="hero-right-col">
            <CustomSoftwareHeroGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};
