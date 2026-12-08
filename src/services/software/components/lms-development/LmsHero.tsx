import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SoftwareBreadcrumb } from '../SoftwareBreadcrumb';
import { LmsPlatformDashboardGraphic } from './LmsPlatformDashboardGraphic';

interface LmsHeroProps {
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
  onNavigate?: (route: string) => void;
}

export const LmsHero: React.FC<LmsHeroProps> = ({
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
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '5%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.18) 0%, rgba(0, 12, 34, 0) 70%)',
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
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, rgba(0, 12, 34, 0) 70%)',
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
        <SoftwareBreadcrumb currentPage="LMS development & multi-tenant portals" onNavigate={onNavigate} />

        <style>{`
          .hero-grid-responsive {
            display: grid;
            grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.25fr);
            gap: clamp(1.5rem, 3vw, 3rem);
            align-items: center;
          }
          @media (max-width: 1024px) {
            .hero-grid-responsive {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
          }
        `}</style>

        <div className="hero-grid-responsive">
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
              Learning platforms{' '}
              <span
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Built for every audience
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
              Develop learning management systems and branded portals for organizations, clients, partners, and learners - engineered for multi-tenancy, custom workflows, and deep analytics.
            </p>

            <div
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
                <span>Plan your LMS</span>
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
                <span>View LMS capabilities</span>
              </button>
            </div>
          </div>

          {/* Right Column: Next-Gen LMS Analytics & Learning Platform Intelligence Dashboard */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <LmsPlatformDashboardGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};
