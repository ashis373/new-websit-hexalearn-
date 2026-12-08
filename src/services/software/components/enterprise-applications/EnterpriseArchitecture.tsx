import React, { useState } from 'react';
import { ArrowRight, Cpu } from 'lucide-react';
import { EnterpriseApproachGraphic } from './EnterpriseApproachGraphic';
import { useBusinessFact } from '../../../../services/businessFacts';

interface EnterpriseArchitectureProps {
  onPlanArchitecture?: () => void;
}

export const EnterpriseArchitecture: React.FC<EnterpriseArchitectureProps> = ({ onPlanArchitecture }) => {
  const [activeStage, setActiveStage] = useState<number>(0);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  const stages = [
    {
      step: '01',
      title: 'Discover & assess',
      subtitle: 'Understand the business before defining the technical solution',
      description: 'We evaluate business workflows, existing system dependencies, compliance obligations, and operational constraints to establish a realistic delivery blueprint.',
      deliverableBadge: 'Gate deliverable: Architecture blueprint and scoping matrix',
      governanceNote: `Security & data compliance mapped against ${iso27001Label} governance policies.`,
      activities: [
        'Stakeholder interviews and business process mapping',
        'Legacy systems, HR systems, ERP, and database audit',
        'Functional scoping, latency benchmarks, and availability targets'
      ]
    },
    {
      step: '02',
      title: 'Architect & integrate',
      subtitle: 'Establish a resilient, modular system foundation',
      description: 'We define the application architecture, boundary contracts, integration pipelines, schema models, and identity controls tailored to your infrastructure.',
      deliverableBadge: 'Gate deliverable: System architecture specification and schema models',
      governanceNote: 'API boundary security, encryption at rest/transit, and Role-Based Access Control (RBAC).',
      activities: [
        'Modular architecture and framework selection',
        'REST/GraphQL API contracts, webhooks, and event buses',
        'SSO/SAML identity federation and zero-trust permissions'
      ]
    },
    {
      step: '03',
      title: 'Build & validate',
      subtitle: 'Develop in testable increments and validate continuously',
      description: 'We implement core modules and integrations through continuous automated testing, automated regression runs, and rigorous security verification.',
      deliverableBadge: 'Gate deliverable: Incremental verified builds and automated test suites',
      governanceNote: 'Continuous CI/CD security scanning and WCAG, ADA, and 508 compliance audits.',
      activities: [
        'Frontend and backend engineering with clean, typed modular code',
        'Automated unit, integration, and end-to-end regression test suites',
        'WCAG, ADA, and 508 compliance validation and load testing'
      ]
    },
    {
      step: '04',
      title: 'Deploy & evolve',
      subtitle: 'Release safely and maintain long-term operational resilience',
      description: 'We manage production rollout, telemetry monitoring, disaster recovery playbooks, and comprehensive documentation to ensure seamless operational continuity.',
      deliverableBadge: 'Gate deliverable: Production release, telemetry monitoring, and handover docs',
      governanceNote: 'Production readiness sign-off, SLA governance, and post-launch maintenance.',
      activities: [
        'Zero-downtime blue/green deployment and automated rollbacks',
        '24/7 telemetry monitoring, latency tracing, and SLA guarantees',
        'Complete technical documentation, runbooks, and team handover'
      ]
    }
  ];

  const principles = [
    {
      title: 'Maintainable architecture',
      desc: 'Structure applications with decoupled, modular boundaries to support rapid future evolution without accumulating technical debt.'
    },
    {
      title: 'Integration by design',
      desc: 'Define clear system contracts, standardized REST/GraphQL APIs, and reliable data pipelines to eliminate integration friction.'
    },
    {
      title: 'Zero-trust security',
      desc: `Embed granular access control, Role-Based Access Control (RBAC), and ${iso27001Label} standards across every application layer.`
    },
    {
      title: 'Automated verification',
      desc: 'Validate functionality, security, and WCAG, ADA, and 508 compliance through automated CI/CD pipelines before any production release.'
    },
    {
      title: 'Business alignment',
      desc: 'Select proven frameworks and infrastructure patterns that match real operational needs rather than adopting unnecessary complexity.'
    }
  ];

  return (
    <section
      id="section-architecture"
      style={{
        backgroundColor: '#f8fafc',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      <style>{`
        .ea-showcase-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
          gap: 2.25rem;
          align-items: flex-start;
        }
        .ea-stages-column {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }
        .ea-graphic-column {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }
        @media (max-width: 1024px) {
          .ea-showcase-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .ea-stages-column,
          .ea-graphic-column {
            height: auto;
          }
          .ea-graphic-column {
            max-width: 680px;
            margin: 0 auto;
            width: 100%;
          }
        }
        /* Completely stable hover states without any translate/jerk */
        .ea-stage-selector-card {
          cursor: pointer;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
          background-color: #ffffff;
          border-radius: 14px;
          padding: 1.15rem 1.25rem;
          border: 1px solid #e2e8f0;
          box-shadow: 0 2px 6px rgba(0, 23, 56, 0.03);
          margin-bottom: 0.85rem;
        }
        .ea-stage-selector-card:hover {
          border-color: #3E8F2A;
          box-shadow: 0 6px 18px rgba(0, 23, 56, 0.08);
        }
        .ea-stage-selector-card.is-active {
          background-color: #ffffff;
          border: 2px solid #3E8F2A;
          box-shadow: 0 10px 24px rgba(62, 143, 42, 0.12);
        }
        @media (max-width: 640px) {
          .ea-stage-selector-card {
            padding: 1rem;
            margin-bottom: 0.75rem;
          }
        }
        .ea-principle-card {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .ea-principle-card:hover {
          border-color: rgba(62, 143, 42, 0.5);
          box-shadow: 0 10px 24px rgba(0, 23, 56, 0.25);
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
            <Cpu size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>ENGINEERING APPROACH</span>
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
            From business requirements to production-ready applications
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
            Successful enterprise application development requires more than writing code. It requires deep alignment with business operations, reliable system integrations, zero-trust security, and a disciplined engineering lifecycle.
          </p>
        </div>

        {/* Interactive Engineering Pipeline & SVG Showcase */}
        <div className="ea-showcase-grid" style={{ marginBottom: '3.5rem' }}>
          {/* Left Column: 4 Phased Delivery Stages */}
          <div className="ea-stages-column">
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
                  DELIVERY LIFECYCLE PHASES
                </div>
                <div style={{ fontSize: '0.82rem', color: '#3E8F2A', fontWeight: 700 }}>
                  Stage {activeStage + 1} of {stages.length}
                </div>
              </div>

            {/* Stage Cards List */}
            {stages.map((stg, idx) => {
              const isActive = activeStage === idx;
              return (
                <div
                  key={idx}
                  className={`ea-stage-selector-card ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveStage(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStage(idx);
                    }
                  }}
                  aria-pressed={isActive}
                >
                  {/* Card Header Row */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '6px',
                          backgroundColor: isActive ? '#3E8F2A' : '#f1f5f9',
                          color: isActive ? '#ffffff' : '#64748b',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        PHASE {stg.step}
                      </span>
                      <h3
                        style={{
                          fontSize: '1.05rem',
                          fontWeight: 700,
                          color: '#001738',
                          margin: 0,
                          fontFamily: 'var(--font-heading, "Inter", sans-serif)'
                        }}
                      >
                        {stg.title}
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

                  {/* Subtitle */}
                  <div
                    style={{
                      fontSize: '0.86rem',
                      color: isActive ? '#3E8F2A' : '#64748b',
                      fontWeight: 500,
                      lineHeight: 1.45,
                      marginBottom: isActive ? '0.85rem' : '0'
                    }}
                  >
                    {stg.subtitle}
                  </div>

                  {/* Expanded Active Stage Content */}
                  {isActive && (
                    <div
                      style={{
                        paddingTop: '0.75rem',
                        borderTop: '1px solid #f1f5f9',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.65rem'
                      }}
                    >
                      <p
                        style={{
                          fontSize: '0.88rem',
                          color: '#334155',
                          lineHeight: 1.55,
                          margin: 0
                        }}
                      >
                        {stg.description}
                      </p>

                      {/* Gate Deliverable Chip */}
                      <div
                        style={{
                          backgroundColor: 'rgba(62, 143, 42, 0.08)',
                          border: '1px solid rgba(62, 143, 42, 0.2)',
                          borderRadius: '8px',
                          padding: '0.55rem 0.8rem',
                          fontSize: '0.80rem',
                          fontWeight: 700,
                          color: '#2d6d1e',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.45rem'
                        }}
                      >
                        <span>★</span>
                        <span>{stg.deliverableBadge}</span>
                      </div>

                      {/* Activities Bullet Points */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.2rem' }}>
                        {stg.activities.map((act, aIdx) => (
                          <div
                            key={aIdx}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '0.5rem',
                              fontSize: '0.82rem',
                              color: '#475569',
                              lineHeight: 1.45
                            }}
                          >
                            <span style={{ color: '#3E8F2A', fontWeight: 800, flexShrink: 0 }}>✓</span>
                            <span>{act}</span>
                          </div>
                        ))}
                      </div>

                      {/* Governance Tag */}
                      <div
                        style={{
                          borderLeft: '2.5px solid #3E8F2A',
                          paddingLeft: '0.65rem',
                          fontSize: '0.76rem',
                          color: '#64748b',
                          fontStyle: 'italic',
                          marginTop: '0.25rem',
                          lineHeight: 1.45
                        }}
                      >
                        {stg.governanceNote}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            </div>
          </div>

          {/* Right Column: Visual Architecture SVG Schematic */}
          <div className="ea-graphic-column">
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
                SYSTEM ARCHITECTURE &amp; TELEMETRY
              </div>
              <div style={{ fontSize: '0.82rem', color: '#00D2D4', fontWeight: 700 }}>
                Live Architecture Preview
              </div>
            </div>

            <EnterpriseApproachGraphic
              activeStage={activeStage}
              onSelectStage={(idx) => setActiveStage(idx)}
            />
          </div>
        </div>

        {/* Foundational Engineering Principles Strip */}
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
              FOUNDATIONAL ARCHITECTURE STANDARDS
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
              Enterprise engineering principles
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#94a3b8', margin: 0, maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.55 }}>
              Core tenets guiding technical decisions, architectural reviews, and production delivery.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {principles.map((pr, pIdx) => (
              <div
                key={pIdx}
                className="ea-principle-card"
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
                <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#67C84A', fontFamily: 'var(--font-heading, "Inter", sans-serif)' }}>
                  0{pIdx + 1}. {pr.title}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                  {pr.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Action CTA */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={onPlanArchitecture}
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
              transition: 'background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease',
              fontFamily: 'var(--font-heading, "Inter", sans-serif)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#347823';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(62, 143, 42, 0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#3E8F2A';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(62, 143, 42, 0.35)';
            }}
          >
            Plan your enterprise architecture
            <ArrowRight size={16} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
};
