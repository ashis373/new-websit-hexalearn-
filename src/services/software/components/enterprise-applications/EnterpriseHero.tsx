import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EnterpriseHeroIllustration } from './EnterpriseHeroIllustration';
import { SoftwareBreadcrumb } from '../SoftwareBreadcrumb';

interface EnterpriseHeroProps {
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
  onNavigate?: (route: string) => void;
}

export const EnterpriseHero: React.FC<EnterpriseHeroProps> = ({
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
      {/* Background glow effects */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '5%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.16) 0%, rgba(0, 12, 34, 0) 70%)',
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
          background: 'radial-gradient(circle, rgba(62, 143, 42, 0.14) 0%, rgba(0, 12, 34, 0) 70%)',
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
        <SoftwareBreadcrumb currentPage="Enterprise application development" onNavigate={onNavigate} />

        <style>{`
          .hero-grid-responsive {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
            gap: 2.5rem;
            align-items: center;
          }
          .enterprise-btn-primary {
            font-size: 15.2px;
            font-weight: 700;
            border-radius: 9999px;
            padding: 0.85rem 1.85rem;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
          }
          .enterprise-btn-secondary {
            font-size: 15.2px;
            font-weight: 700;
            border-radius: 50px;
            padding: 0.85rem 1.65rem;
            background-color: rgba(255, 255, 255, 0.06);
            border-color: rgba(255, 255, 255, 0.25);
            color: #ffffff;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.2s ease;
          }
          @media (max-width: 991px) {
            .hero-grid-responsive {
              grid-template-columns: 1fr !important;
              gap: 2.5rem !important;
            }
            .enterprise-hero-buttons {
              margin-bottom: 2rem !important;
            }
          }
        `}</style>
        <div className="hero-grid-responsive">
          {/* Left Column: Messaging */}
          <div>
            <h1
              style={{
                fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.035em',
                color: '#ffffff',
                marginBottom: '1.25rem',
                fontFamily: 'var(--font-heading)'
              }}
            >
              Enterprise application development
              <span
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginTop: '0.25rem'
                }}
              >
                For complex business needs
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.65,
                color: 'var(--text-inverse-muted, #94a3b8)',
                maxWidth: '65ch',
                marginBottom: '2.25rem',
                fontWeight: 400,
                fontFamily: 'var(--font-sans)'
              }}
            >
              HexaLearn delivers enterprise application development services tailored to your business processes, technology environment, integration requirements, and long-term objectives. From new enterprise platforms to legacy application modernization, we help transform complex operational requirements into maintainable software solutions.
            </p>

            <div
              className="enterprise-hero-buttons"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
                marginBottom: 0
              }}
            >
              <button
                onClick={onStartProject}
                className="btn btn-primary enterprise-btn-primary"
              >
                Discuss your project
                <ArrowRight size={16} strokeWidth={2.2} />
              </button>

              <button
                onClick={onExploreCapabilities}
                className="btn btn-secondary enterprise-btn-secondary"
              >
                <span>Explore our capabilities</span>
              </button>
            </div>
          </div>

          {/* Right Column: Enterprise Application Development Illustration */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              maxWidth: '680px',
              margin: '0 auto'
            }}
          >
            <EnterpriseHeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
};
