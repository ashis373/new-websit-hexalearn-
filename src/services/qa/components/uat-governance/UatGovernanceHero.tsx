import React from 'react';
import { ArrowRight } from 'lucide-react';
import { QaBreadcrumb } from '../QaBreadcrumb';
import { UatGovernanceHeroGraphic } from '../UatGovernanceHeroGraphic';
import { useBusinessFact } from '../../../../services/businessFacts';

interface UatGovernanceHeroProps {
  onStartProject?: () => void;
  onExploreCapabilities?: () => void;
  onNavigate?: (route: string) => void;
}

export const UatGovernanceHero: React.FC<UatGovernanceHeroProps> = ({
  onStartProject,
  onExploreCapabilities,
  onNavigate
}) => {
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  return (
    <section
      className="qa-uat-governance-hero-section"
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
        .qa-uat-hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          row-gap: 2.5rem;
          column-gap: 0;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
        }
        @media (min-width: 992px) {
          .qa-uat-hero-grid {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
            column-gap: 3rem;
            row-gap: 0;
          }
        }
        @media (min-width: 1200px) {
          .qa-uat-hero-grid {
            grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.2fr);
            column-gap: 3.5rem;
          }
        }
        .qa-uat-hero-left {
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
        }
        .qa-uat-hero-right {
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        @media (min-width: 992px) {
          .qa-uat-hero-right {
            justify-content: flex-end;
          }
        }
      `}</style>

      {/* Subtle Precision Grid Lines */}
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
        <QaBreadcrumb currentPage="UAT & ISO release governance" onNavigate={onNavigate} />

        <div className="qa-uat-hero-grid">
          {/* Left Column: Core Narrative */}
          <div className="qa-uat-hero-left">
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
              Govern releases with clear acceptance{' '}
              <span
                style={{
                  display: 'inline',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Criteria and evidence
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
              Successful software delivery requires more than passing test cases. HexaLearn supports User Acceptance Testing (UAT), release readiness reviews, and documented quality governance under {iso9001Fact.display || 'ISO 9001:2015'} &amp; {iso27001Fact.display || 'ISO/IEC 27001:2022'} standards so stakeholders can evaluate whether a release meets agreed business and quality requirements.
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
                <span>Discuss governance</span>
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
          <div className="qa-uat-hero-right">
            <UatGovernanceHeroGraphic />
          </div>
        </div>
      </div>
    </section>
  );
};
