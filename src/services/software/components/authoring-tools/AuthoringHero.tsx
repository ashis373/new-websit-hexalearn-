import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SoftwareBreadcrumb } from '../SoftwareBreadcrumb';
import { CoCraftAuthoringGraphic } from './CoCraftAuthoringGraphic';

interface AuthoringHeroProps {
  onNavigate?: (route: string) => void;
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
}

export const AuthoringHero: React.FC<AuthoringHeroProps> = ({
  onNavigate,
  onStartProject,
  onExploreCapabilities
}) => {
  return (
    <section
      style={{
        position: 'relative',
        backgroundColor: '#000c22',
        color: '#ffffff',
        padding: 'calc(118px + clamp(1.25rem, 2.5vw, 2.5rem)) 0 clamp(3.5rem, 5vw, 4.5rem) 0',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '5%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(62, 143, 42, 0.16) 0%, rgba(0, 12, 34, 0) 70%)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '5%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(62, 143, 42, 0.15) 0%, rgba(0, 12, 34, 0) 70%)',
          pointerEvents: 'none'
        }}
      />

      <div className="container-wide" style={{
        maxWidth: 'var(--container-wide, 1440px)',
        margin: '0 auto',
        padding: '0 1.5rem',
        position: 'relative',
        zIndex: 2,
        boxSizing: 'border-box'
      }}
      >
        <SoftwareBreadcrumb currentPage="Course authoring tool development" onNavigate={onNavigate} />

        <style>{`
          .authoring-hero-grid {
            display: grid;
            grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.25fr);
            gap: clamp(2rem, 3.5vw, 3.5rem);
            align-items: center;
          }
          @media (max-width: 1024px) {
            .authoring-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
          }
          @media (max-width: 500px) {
            .hero-authoring-buttons {
              flex-direction: column !important;
              align-items: stretch !important;
              gap: 0.75rem !important;
            }
            .hero-authoring-buttons button {
              width: 100% !important;
              justify-content: center !important;
            }
          }
        `}</style>

        <div className="authoring-hero-grid">
          <div>

            <h1
              style={{
                fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                marginBottom: '1.25rem'
              }}
            >
              Create learning content{' '}
              <span
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                With greater control
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.65,
                color: '#cbd5e1',
                maxWidth: '65ch',
                marginBottom: '2.25rem'
              }}
            >
              Build course authoring experiences that help learning teams design, organize, and publish engaging digital content with automated SCORM/xAPI packaging and real-time collaboration.
            </p>

            <div
              className="hero-authoring-buttons"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
                marginBottom: '1rem'
              }}
            >
              <button
                onClick={onStartProject}
                className="btn btn-primary"
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  padding: '0.85rem 1.85rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                <span>Explore CoCraft authoring</span>
                <ArrowRight size={18} color="#ffffff" strokeWidth={2.2} />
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
                <span>View authoring capabilities</span>
              </button>
            </div>
          </div>

          {/* Right Column: HexaLearn CoCraft Authoring Ecosystem SVG Workbench */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <CoCraftAuthoringGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};
