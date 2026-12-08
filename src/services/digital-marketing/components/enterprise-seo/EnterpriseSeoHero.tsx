import React from 'react';
import { ArrowRight, Search, CheckCircle2 } from 'lucide-react';
import { MarketingBreadcrumb } from '../MarketingBreadcrumb';
import { EnterpriseSeoHeroGraphic } from './EnterpriseSeoHeroGraphic';

interface EnterpriseSeoHeroProps {
  onNavigate?: (route: string) => void;
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
}

export const EnterpriseSeoHero: React.FC<EnterpriseSeoHeroProps> = ({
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
      {/* Background Ambient Glows */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '5%',
          width: '540px',
          height: '540px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.22) 0%, rgba(0, 12, 34, 0) 70%)',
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
        <MarketingBreadcrumb currentPage="Enterprise technical SEO" onNavigate={onNavigate} />

        <style>{`
          .marketing-hero-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
            gap: clamp(2rem, 3.5vw, 3.5rem);
            align-items: center;
          }
          @media (max-width: 1024px) {
            .marketing-hero-grid {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
          }
        `}</style>

        <div className="marketing-hero-grid">
          {/* Left Column: Narrative & Action Points */}
          <div>
            {/* Eyebrow Badge */}


            <h1
              style={{
                fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                color: '#ffffff',
                marginBottom: '1.25rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Enterprise technical SEO<br />
              <span
                style={{
                  display: 'inline-block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  paddingRight: '0.15em',
                  paddingBottom: '0.25em',
                  marginBottom: '-0.25em',
                  lineHeight: 1.25,
                  overflow: 'visible',
                  marginTop: '0.25rem'
                }}
              >
                Scalable search architecture
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.65,
                color: 'rgba(255, 255, 255, 0.82)',
                marginBottom: '1rem',
                maxWidth: '640px',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Enterprise websites require more than basic SEO optimization. Complex site structures, large URL inventories, international targeting, and performance challenges can affect how search engines discover, crawl, and understand website content.
            </p>

            {/* <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.65,
                color: 'rgba(255, 255, 255, 0.82)',
                marginBottom: '2rem',
                maxWidth: '640px',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              HexaLearn delivers enterprise technical SEO solutions that address these challenges through comprehensive audits, structured optimization, and ongoing technical improvements.
            </p> */}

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
                <span>Discuss your SEO strategy</span>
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
                <span>Explore technical capabilities</span>
              </button>
            </div>

            {/* Micro Highlights */}

          </div>

          {/* Right Column: Visual Console Graphic */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minWidth: 0 }}>
            <EnterpriseSeoHeroGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};

