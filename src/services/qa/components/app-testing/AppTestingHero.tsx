import React from 'react';
import { ArrowRight } from 'lucide-react';
import { QaBreadcrumb } from '../QaBreadcrumb';
import { AppTestingHeroGraphic } from '../AppTestingHeroGraphic';

interface AppTestingHeroProps {
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
  onNavigate?: (path: string) => void;
}

export const AppTestingHero: React.FC<AppTestingHeroProps> = ({
  onStartProject,
  onExploreCapabilities,
  onNavigate
}) => {
  return (
    <section
      className="qa-app-testing-hero-section"
      style={{
        backgroundColor: '#000c22',
        backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.12) 0%, transparent 60%)',
        color: '#ffffff',
        paddingTop: 'calc(var(--header-height, 4.5rem) + 3.5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      <style>{`
        .qa-app-hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          row-gap: 2.5rem;
          column-gap: 0;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
        }
        @media (min-width: 992px) {
          .qa-app-hero-grid {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
            column-gap: 3rem;
            row-gap: 0;
          }
        }
        .qa-app-hero-left {
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
        }
        .qa-app-hero-right {
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      `}</style>

      {/* Precision Background Grid Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          opacity: 0.7,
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
        <QaBreadcrumb currentPage="Mobile & web application testing" onNavigate={onNavigate} />

        <div className="qa-app-hero-grid">
          {/* Left Column: Core Narrative */}
          <div className="qa-app-hero-left">
            <h1
              style={{
                fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                margin: '0 0 1.25rem 0',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Device compatibility{' '}
              <span
                style={{
                  display: 'inline',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Application validation
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                fontWeight: 400,
                color: 'rgba(255, 255, 255, 0.82)',
                lineHeight: 1.65,
                margin: '0 0 2rem 0',
                maxWidth: '65ch',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Applications must work reliably across supported devices, browsers, operating systems, and screen sizes. HexaLearn tests web and mobile applications to identify functional defects, compatibility problems, and usability issues before they affect users.
            </p>

            <div
              style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                alignItems: 'center'
              }}
            >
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
                <span>Discuss application testing</span>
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
                <span>Explore QA services</span>
              </button>
            </div>
          </div>

          {/* Right Column: Hero Graphic */}
          <div className="qa-app-hero-right">
            <AppTestingHeroGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppTestingHero;
