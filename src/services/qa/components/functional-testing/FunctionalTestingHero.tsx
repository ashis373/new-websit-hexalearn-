import React from 'react';
import { ArrowRight } from 'lucide-react';
import { QaBreadcrumb } from '../QaBreadcrumb';
import { FunctionalTestingHeroGraphic } from '../FunctionalTestingHeroGraphic';

interface FunctionalTestingHeroProps {
  onNavigate?: (route: string) => void;
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
}

export const FunctionalTestingHero: React.FC<FunctionalTestingHeroProps> = ({
  onNavigate,
  onStartProject,
  onExploreCapabilities
}) => {
  return (
    <section
      id="section-hero"
      style={{
        paddingTop: 'calc(var(--header-height, 4.5rem) + 3.5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        backgroundColor: '#000c22',
        backgroundImage:
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(0, 210, 212, 0.12), transparent 60%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>{`
        .service-hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          row-gap: 2.5rem;
          column-gap: 0;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
        }
        @media (min-width: 992px) {
          .service-hero-grid {
            grid-template-columns: 1fr 1fr !important;
            column-gap: 2.5rem !important;
            row-gap: 0 !important;
          }
        }
        .service-hero-left {
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
        }
        .service-hero-right {
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        @media (max-width: 640px) {
          .service-hero-grid {
            row-gap: 2rem !important;
          }
        }
      `}</style>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.85,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          position: 'relative',
          zIndex: 1,
          boxSizing: 'border-box'
        }}
      >
        <QaBreadcrumb currentPage="Functional & exploratory testing" onNavigate={onNavigate} />

        <div className="service-hero-grid">
          <div className="service-hero-left">
            <h1
              style={{
                fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                marginBottom: '1.25rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Functional testing{' '}
              <span
                style={{
                  display: 'inline',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Exploratory analysis
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                color: 'rgba(255, 255, 255, 0.82)',
                lineHeight: 1.65,
                marginBottom: '2rem',
                maxWidth: '64ch',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Ensure your software behaves as expected with structured functional testing and exploratory investigation. HexaLearn evaluates application features against business requirements while uncovering unexpected issues that scripted test cases may miss.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                onClick={onStartProject}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2.25rem',
                  gap: '0.65rem',
                  display: 'inline-flex',
                  alignItems: 'center'
                }}
              >
                <span>Discuss your testing requirements</span>
                <ArrowRight size={16} color="#ffffff" strokeWidth={2.2} />
              </button>

              <button
                onClick={onExploreCapabilities}
                className="btn btn-secondary"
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
                <span>Explore QA capabilities</span>
              </button>
            </div>
          </div>

          <div className="service-hero-right">
            <FunctionalTestingHeroGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};

