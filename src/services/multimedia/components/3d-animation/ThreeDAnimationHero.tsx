import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MultimediaBreadcrumb } from '../MultimediaBreadcrumb';
import { ThreeDAnimationHeroGraphic } from './ThreeDAnimationHeroGraphic';

interface ThreeDAnimationHeroProps {
  onNavigate?: (route: string) => void;
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
}

export const ThreeDAnimationHero: React.FC<ThreeDAnimationHeroProps> = ({
  onNavigate,
  onStartProject,
  onExploreCapabilities
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const infographicImg = `${cleanBaseUrl}images/multimedia/Industrial%20Innovation%20Infographic.png`;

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
        <MultimediaBreadcrumb currentPage="3D product & industrial animation" onNavigate={onNavigate} />

        <style>{`
          .multimedia-hero-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
            gap: clamp(2rem, 3.5vw, 3.5rem);
            align-items: center;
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
              Visualize products and
              <span
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginTop: '0.25rem'
                }}
              >
                Industrial processes in 3D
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
              Reveal the details behind products, machinery, and complex processes through high-quality 3D visualization and animation. HexaLearn helps organizations communicate product design, component relationships, assembly sequences, and technical workflows through clear visual demonstrations.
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
                <span>Explore capabilities</span>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <ThreeDAnimationHeroGraphic imageSrc={infographicImg} />
          </div>
        </div>
      </div>
    </section>
  );
};
