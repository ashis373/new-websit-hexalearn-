import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import { SaasCapabilitiesGraphic } from './SaasCapabilitiesGraphic';
import { useBusinessFact } from '../../../../services/businessFacts';

interface SaasFoundationsProps {
  onStartProject?: () => void;
}

export const SaasFoundations: React.FC<SaasFoundationsProps> = ({ onStartProject }) => {
  const [activeCapability, setActiveCapability] = useState<number>(0);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const capabilities = [
    {
      step: '01',
      title: 'Multi-tenant data isolation',
      description: 'Enforce strict logical or physical data boundaries between client organizations with row-level security and automated tenant provisioning.'
    },
    {
      step: '02',
      title: 'Subscription & billing engines',
      description: 'Support diverse commercial pricing models with automated recurring billing, tiered feature entitlements, proration, and Stripe/Chargebee integration.'
    },
    {
      step: '03',
      title: 'Organization workspaces & enterprise SSO',
      description: 'Equip customers with self-service organization hierarchies, Role-Based Access Control (RBAC), and enterprise SAML 2.0/OIDC single sign-on.'
    },
    {
      step: '04',
      title: 'API mesh & integration webhooks',
      description: 'Deliver developer-friendly REST/GraphQL APIs and high-throughput bi-directional webhook engines to connect external systems and partner ecosystems.'
    },
    {
      step: '05',
      title: 'Elastic cloud & zero-downtime operations',
      description: 'Scale compute dynamically across unpredictable workload spikes while maintaining high availability, distributed caching, and blue/green releases.'
    }
  ];

  const complianceHighlights = [
    {
      badge: 'INFORMATION SECURITY',
      title: `${iso27001Fact.display || 'ISO/IEC 27001:2022'} certified`,
      desc: 'Multi-tenant data governance, encrypted credentials, and enterprise tenant separation.'
    },
    {
      badge: 'ACCESSIBILITY STANDARD',
      title: 'WCAG, ADA, and 508 compliance',
      desc: 'Accessible web and mobile interfaces audited for keyboard navigation, contrast, and screen readers.'
    },
    {
      badge: 'RELIABILITY SLA',
      title: '99.99% Uptime availability',
      desc: 'Automated failover, blue/green canary deployments, and 24/7 telemetry health monitoring.'
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      <style>{`
        .saas-cap-showcase-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
          gap: 2.25rem;
          align-items: center;
        }
        .saas-cap-list-column {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .saas-cap-graphic-column {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        @media (max-width: 1024px) {
          .saas-cap-showcase-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .saas-cap-list-column,
          .saas-cap-graphic-column {
            height: auto;
          }
          .saas-cap-graphic-column {
            max-width: 680px;
            margin: 0 auto;
            width: 100%;
          }
        }
        /* Completely stable jerk-free hover styles */
        .saas-cap-card {
          cursor: pointer;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
          background-color: #f8fafc;
          border-radius: 14px;
          padding: 1.1rem 1.25rem;
          border: 1px solid #e2e8f0;
          box-shadow: 0 2px 6px rgba(0, 23, 56, 0.03);
          margin-bottom: 0.75rem;
        }
        .saas-cap-card:hover {
          border-color: #3E8F2A;
          box-shadow: 0 6px 18px rgba(0, 23, 56, 0.08);
          background-color: #ffffff;
        }
        .saas-cap-card.is-active {
          background-color: #ffffff;
          border: 2px solid #3E8F2A;
          box-shadow: 0 10px 24px rgba(62, 143, 42, 0.12);
        }
        @media (max-width: 640px) {
          .saas-cap-card {
            padding: 1rem;
            margin-bottom: 0.65rem;
          }
        }
        .saas-compliance-card {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .saas-compliance-card:hover {
          border-color: rgba(62, 143, 42, 0.5);
          box-shadow: 0 10px 24px rgba(0, 23, 56, 0.12);
        }
      `}</style>

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 clamp(1rem, 3vw, 1.5rem)',
          boxSizing: 'border-box'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>SAAS CAPABILITIES</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#001738',
              letterSpacing: '-0.025em',
              fontFamily: 'var(--font-heading, "Inter", sans-serif)',
              margin: '0 0 1rem 0'
            }}
          >
            Architectural foundations engineered for SaaS scale
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '820px',
              margin: '0 auto'
            }}
          >
            High-impact technical capabilities required to onboard tenants, monetize subscriptions, enforce zero-trust security, and scale reliably.
          </p>
        </div>

        {/* Interactive Capability Command Center & SVG Graphic */}
        <div className="saas-cap-showcase-grid" style={{ marginBottom: '3.5rem' }}>
          {/* Left Column: 5 High-Impact Capabilities */}
          <div className="saas-cap-list-column">
            <div>
              <div style={{ marginBottom: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#64748b'
                  }}
                >
                  CORE ARCHITECTURAL PILLARS
                </div>
                <div style={{ fontSize: '0.82rem', color: '#3E8F2A', fontWeight: 700 }}>
                  Pillar {activeCapability + 1} of {capabilities.length}
                </div>
              </div>

              {/* 5 Capability Cards */}
              {capabilities.map((cap, idx) => {
                const isActive = activeCapability === idx;
                return (
                  <div
                    key={idx}
                    className={`saas-cap-card ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveCapability(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveCapability(idx);
                      }
                    }}
                    aria-pressed={isActive}
                  >
                    {/* Header Row */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <CheckCircle2
                          size={18}
                          color={isActive ? '#3E8F2A' : '#94a3b8'}
                          style={{ flexShrink: 0, transition: 'color 0.2s ease' }}
                        />
                        <h3
                          style={{
                            fontSize: '1.05rem',
                            fontWeight: 700,
                            color: '#001738',
                            margin: 0,
                            fontFamily: 'var(--font-heading, "Inter", sans-serif)'
                          }}
                        >
                          {cap.title}
                        </h3>
                      </div>

                      {isActive && (
                        <span
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                        flexShrink: 0,
                            backgroundColor: '#3E8F2A',
                            boxShadow: '0 0 10px rgba(62, 143, 42, 0.6)'
                          }}
                        />
                      )}
                    </div>

                    {/* Concise Value Description */}
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: '#475569',
                        lineHeight: 1.55,
                        margin: 0
                      }}
                    >
                      {cap.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Centered Indicator Dots */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                padding: '0.5rem 0.25rem 0'
              }}
            >
              {capabilities.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => setActiveCapability(dotIdx)}
                  style={{
                    width: activeCapability === dotIdx ? '22px' : '7px',
                    height: '7px',
                    borderRadius: '9999px',
                    backgroundColor: activeCapability === dotIdx ? '#3E8F2A' : '#cbd5e1',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'all 0.2s ease'
                  }}
                  aria-label={`Jump to capability ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: SaaS Capabilities Vector Schematic */}
          <div className="saas-cap-graphic-column">

            <SaasCapabilitiesGraphic
              activeCapability={activeCapability}
              onSelectCapability={(idx) => setActiveCapability(idx)}
            />
          </div>
        </div>

        {/* Foundational Governance & Verification Strip */}
        <div
          style={{
            backgroundColor: '#001738',
            borderRadius: '20px',
            padding: 'clamp(2rem, 3.5vw, 2.75rem) clamp(1.5rem, 3vw, 2.5rem)',
            color: '#ffffff',
            boxShadow: '0 16px 36px rgba(0, 23, 56, 0.22)',
            marginBottom: '3rem'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div
              style={{
                display: 'inline-block',
                fontSize: '0.74rem',
                fontWeight: 800,
                color: '#67C84A',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.4rem'
              }}
            >
              PRODUCTION READINESS &bull; GOVERNANCE
            </div>
            <h3
              style={{
                fontSize: 'clamp(1.35rem, 2vw, 1.75rem)',
                fontWeight: 800,
                color: '#ffffff',
                margin: '0 0 0.5rem 0',
                fontFamily: 'var(--font-heading, "Inter", sans-serif)'
              }}
            >
              Enterprise SaaS compliance &amp; governance standards
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#94a3b8', margin: 0, maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.55 }}>
              HexaLearn implements rigorous security benchmarks and accessibility standards across every SaaS engagement.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {complianceHighlights.map((comp, cIdx) => (
              <div
                key={cIdx}
                className="saas-compliance-card"
                style={{
                  padding: '1.25rem',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem'
                }}
              >
                <div style={{ fontSize: '0.70rem', fontWeight: 800, color: '#38BDF8', letterSpacing: '0.06em' }}>
                  {comp.badge}
                </div>
                <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#ffffff', fontFamily: 'var(--font-heading, "Inter", sans-serif)' }}>
                  {comp.title}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                  {comp.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Action CTA */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={onStartProject}
            style={{
              fontSize: '15.2px',
              fontWeight: 700,
              borderRadius: '9999px',
              padding: '0.9rem 2.25rem',
              backgroundColor: '#3E8F2A',
              color: '#ffffff',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              boxShadow: '0 4px 16px rgba(62, 143, 42, 0.35)',
              transition: 'background-color 0.2s ease, box-shadow 0.2s ease',
              fontFamily: 'var(--font-heading, "Inter", sans-serif)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#347823';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(62, 143, 42, 0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#3E8F2A';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(62, 143, 42, 0.35)';
            }}
          >
            <span>Discuss your SaaS requirements</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};
