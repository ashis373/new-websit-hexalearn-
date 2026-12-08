import React from 'react';
import { SoftwareBreadcrumb } from '../SoftwareBreadcrumb';
import { ArrowRight } from 'lucide-react';
import { RagArchitectureGraphic } from './RagArchitectureGraphic';

interface AiHeroProps {
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
  onNavigate?: (route: string) => void;
}

export const AiHero: React.FC<AiHeroProps> = ({
  onStartProject,
  onExploreCapabilities,
  onNavigate
}) => {
  return (
    <section
      style={{
        position: 'relative',
        backgroundColor: '#000c22',
        color: '#ffffff',
        paddingTop: 'calc(118px + clamp(1.25rem, 2.5vw, 2.5rem))',
        paddingBottom: 'clamp(3.5rem, 5vw, 4.5rem)',
        overflow: 'hidden'
      }}
    >
      {/* Background Ambient Glows (HexaLearn Brand Palette) */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '5%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(0, 12, 34, 0) 70%)',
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
          background: 'radial-gradient(circle, rgba(62, 143, 42, 0.16) 0%, rgba(0, 12, 34, 0) 70%)',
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
        <SoftwareBreadcrumb currentPage="AI application & RAG development" onNavigate={onNavigate} />

        <style>{`
          .ai-hero-grid {
            display: grid;
            grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.25fr);
            gap: clamp(2rem, 3.5vw, 3.5rem);
            align-items: center;
          }
          @media (max-width: 1024px) {
            .ai-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
          }
          @media (max-width: 500px) {
            .hero-ai-buttons {
              flex-direction: column !important;
              align-items: stretch !important;
              gap: 0.75rem !important;
            }
            .hero-ai-buttons button {
              width: 100% !important;
              justify-content: center !important;
            }
          }
        `}</style>

        <div className="ai-hero-grid">
          {/* Left Column: Narrative & Action Points */}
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
              Turn enterprise{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Knowledge into action
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.65,
                color: '#cbd5e1',
                maxWidth: '65ch',
                marginBottom: '2.25rem',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Build practical AI applications that connect business data, intelligent retrieval, and controlled automation with strict data privacy, source attribution, and zero hallucination risks.
            </p>

            <div
              className="hero-ai-buttons"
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
                  gap: '0.6rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                <span>Discuss your AI use case</span>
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
                <span>Explore applied AI capabilities</span>
              </button>
            </div>
          </div>

          {/* Right Column: HexaLearn RAG Architecture Graphic */}
          <div>
            <RagArchitectureGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};
