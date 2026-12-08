import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MultimediaBreadcrumb } from '../MultimediaBreadcrumb';
import { BrandIdentityHeroGraphic } from './BrandIdentityHeroGraphic';

interface BrandIdentityHeroProps {
  onNavigate?: (route: string) => void;
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
}

export const BrandIdentityHero: React.FC<BrandIdentityHeroProps> = ({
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
          width: '540px',
          height: '540px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(103, 200, 74, 0.18) 0%, rgba(0, 12, 34, 0) 70%)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '5%',
          width: '460px',
          height: '460px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(4, 209, 214, 0.12) 0%, rgba(0, 12, 34, 0) 70%)',
          pointerEvents: 'none'
        }}
      />

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          position: 'relative',
          zIndex: 2,
          boxSizing: 'border-box'
        }}
      >
        <MultimediaBreadcrumb currentPage="Brand creative & digital assets" onNavigate={onNavigate} />

        <style>{`
          .multimedia-hero-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
            gap: clamp(2rem, 3.5vw, 3.5rem);
            align-items: center;
          }
          .bi-hero-btn-secondary {
            transition: all 0.25s ease !important;
          }
          .bi-hero-btn-secondary:hover {
            background-color: rgba(255, 255, 255, 0.16) !important;
            border-color: rgba(255, 255, 255, 0.5) !important;
            color: #ffffff !important;
            transform: translateY(-2px) !important;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25) !important;
          }
          @media (max-width: 1024px) {
            .multimedia-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
          }
        `}</style>

        <div className="multimedia-hero-grid">
          <div>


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
              Build your brand &
              <span
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginTop: '0.25rem'
                }}
              >
                Create a memorable brand identity
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                color: '#cbd5e1',
                lineHeight: 1.65,
                marginBottom: '2rem',
                maxWidth: '62ch',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Create a distinctive and consistent brand presence across every customer touchpoint. HexaLearn develops brand identities and digital creative assets that help organizations communicate their values, establish recognition, and present a cohesive visual experience.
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
                <span>Discuss your project</span>
                <ArrowRight size={16} color="#ffffff" />
              </button>

              <button
                onClick={() => {
                  if (onExploreCapabilities) {
                    onExploreCapabilities();
                  } else {
                    const el = document.getElementById('section-capabilities');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="btn btn-secondary bi-hero-btn-secondary"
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

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <BrandIdentityHeroGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};
