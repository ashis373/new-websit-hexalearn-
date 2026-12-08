import React from 'react';
import { ArrowRight, DollarSign, CheckCircle2 } from 'lucide-react';
import { MarketingBreadcrumb } from '../MarketingBreadcrumb';
import { PaidSearchHeroGraphic } from './PaidSearchHeroGraphic';

interface PaidSearchHeroProps {
  onNavigate?: (route: string) => void;
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
}

export const PaidSearchHero: React.FC<PaidSearchHeroProps> = ({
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
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(0, 12, 34, 0) 70%)',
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
          background: 'radial-gradient(circle, rgba(103, 200, 74, 0.18) 0%, rgba(0, 12, 34, 0) 70%)',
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
        <MarketingBreadcrumb currentPage="Paid search & B2B/B2C performance" onNavigate={onNavigate} />

        <style>{`
          .paid-hero-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
            gap: clamp(2rem, 3.5vw, 3.5rem);
            align-items: center;
          }
          @media (max-width: 1024px) {
            .paid-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
          }
        `}</style>

        <div className="paid-hero-grid">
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
              Paid search campaigns<br />
              <span
                style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginTop: '0.25rem'
                }}
              >
                Measurable performance & ROI
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.65,
                color: 'rgba(255, 255, 255, 0.82)',
                marginBottom: '2rem',
                maxWidth: '640px',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Reach the right audience with performance-driven paid campaigns designed to generate qualified traffic, leads, and conversions. HexaLearn helps organizations plan, launch, and optimize paid media across search and digital advertising channels with a focus on measurable business outcomes.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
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
                <span>Discuss your strategy</span>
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
                <span>Explore performance marketing</span>
              </button>
            </div>


          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minWidth: 0 }}>
            <PaidSearchHeroGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};

