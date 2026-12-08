import React from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { SoftwareBreadcrumb } from '../SoftwareBreadcrumb';
import { WebsiteDesignHeroGraphic } from './WebsiteDesignHeroGraphic';

interface WebsiteDesignHeroProps {
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
  onNavigate?: (route: string) => void;
}

export const WebsiteDesignHero: React.FC<WebsiteDesignHeroProps> = ({
  onStartProject,
  onExploreCapabilities,
  onNavigate
}) => {
  return (
    <section
      id="website-design-hero"
      style={{
        position: 'relative',
        backgroundColor: '#001238',
        backgroundImage: `
          radial-gradient(ellipse 75% 65% at 75% 45%, rgba(103, 200, 74, 0.14), transparent 70%),
          radial-gradient(ellipse 55% 55% at 15% 20%, rgba(0, 210, 212, 0.10), transparent 70%)
        `,
        color: '#ffffff',
        paddingTop: 'calc(var(--header-height, 4.5rem) + 3.5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        overflow: 'hidden'
      }}
    >
      {/* Precision Background Grid Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          opacity: 0.55,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      <style>{`
        .wd-hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
        }
        @media (min-width: 1024px) {
          .wd-hero-grid {
            grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
            gap: 3rem;
          }
        }
        @media (max-width: 1024px) {
          #website-design-hero {
            padding-top: calc(var(--header-height, 4.5rem) + 2.75rem) !important;
          }
        }
        @media (max-width: 640px) {
          #website-design-hero {
            padding-top: calc(var(--header-height, 4.5rem) + 2rem) !important;
          }
        }
      `}</style>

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
        <SoftwareBreadcrumb currentPage="Website design & development" onNavigate={onNavigate} />

        <div className="wd-hero-grid">
          {/* Left Column: Core Narrative */}
          <div style={{ minWidth: 0 }}>
            

            <h1
              style={{
                fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.035em',
                color: '#ffffff',
                margin: '0 0 1.25rem 0',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Website design &amp; development
              <span
                style={{
                  display: 'block',
                  background:
                    'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginTop: '0.25rem'
                }}
              >
                Built for lasting scale
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                fontWeight: 400,
                lineHeight: 1.62,
                color: 'var(--text-inverse-muted, #94a3b8)',
                maxWidth: '64ch',
                margin: '0 0 2.25rem 0',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Build engaging, responsive, and scalable websites that combine exceptional design with
              powerful technology. From UI/UX concepts and prototypes to custom full-stack code,
              CMS platforms, eCommerce stores, and continuous optimization, HexaLearn engineers
              complete digital experiences.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                alignItems: 'center'
              }}
            >
              <button
                type="button"
                onClick={onStartProject}
                className="btn btn-primary"
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  padding: '0.85rem 1.85rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <span>Discuss your project</span>
                <ArrowRight size={16} strokeWidth={2.2} color="#ffffff" />
              </button>

              <button
                type="button"
                onClick={onExploreCapabilities}
                className="btn btn-secondary"
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  padding: '0.85rem 1.65rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  borderColor: 'rgba(255, 255, 255, 0.25)',
                  color: '#ffffff',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <span>Explore our capabilities</span>
              </button>
            </div>
          </div>

          {/* Right Column: Matching Animated SVG Hero Graphic */}
          <div style={{ minWidth: 0, width: '100%' }}>
            <WebsiteDesignHeroGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};
