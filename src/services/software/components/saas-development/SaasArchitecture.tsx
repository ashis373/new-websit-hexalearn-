import React from 'react';
import { Cpu } from 'lucide-react';

interface SaasArchitectureProps {
  onPlanArchitecture?: () => void;
}

export const SaasArchitecture: React.FC<SaasArchitectureProps> = ({ onPlanArchitecture }) => {
  const lifecycleStages = [
    {
      step: '01',
      title: 'Product & tenant strategy',
      subtitle: 'Define how the platform will serve its customers',
      description: 'We examine your product model, customer segments, expected usage, data sensitivity, and organizational requirements.',
      note: 'Balancing product agility with tenant isolation boundaries prevents costly re-architecture as enterprise adoption scales.',
      considerations: [
        'Tenant boundaries and ownership',
        'Customer onboarding and provisioning',
        'User roles and organization structures',
        'Product configuration requirements',
        'Functional and non-functional priorities'
      ]
    },
    {
      step: '02',
      title: 'Architecture & data isolation',
      subtitle: 'Choose an architecture suited to your product and risk profile',
      description: 'We assess application structure, database design, integration requirements, and tenant isolation strategies.',
      note: 'Tenancy models directly dictate data isolation boundaries, compliance posture, operating margins, and scale limits.',
      considerations: [
        'Shared database, schema-per-tenant, or database-per-tenant models',
        'Tenant-aware authorization and data access',
        'API contracts and integration boundaries',
        'Authentication and access-control architecture',
        'Maintainability and future product evolution'
      ]
    },
    {
      step: '03',
      title: 'Platform development & integration',
      subtitle: 'Build the capabilities that support the SaaS business model',
      description: 'We develop the application and platform services needed to support customers, administrators, subscriptions, and integrations.',
      note: 'Automated CI/CD validation with contract-driven API testing ensures tenant customizations never break platform core.',
      considerations: [
        'Core product features and user experience',
        'Subscription and payment integrations',
        'Organization and permission management',
        'API development and third-party services',
        'Automated testing and controlled releases'
      ]
    },
    {
      step: '04',
      title: 'Deployment & continuous improvement',
      subtitle: 'Prepare the platform for operation and ongoing development',
      description: "We establish deployment and operational practices aligned with the platform's expected workloads and service requirements.",
      note: 'Real-time telemetry and 24/7 SLI/SLA monitoring guarantees noisy-neighbor protection under peak enterprise workloads.',
      considerations: [
        'Cloud deployment and environment configuration',
        'Monitoring, logging, and alerting',
        'Performance and load testing',
        'Backup and recovery planning',
        'Release management and maintenance'
      ]
    }
  ];

  const principles = [
    {
      title: 'Security by design',
      desc: 'Integrate tenant isolation, authentication, authorization, and data protection into the architecture.'
    },
    {
      title: 'Scale without unnecessary complexity',
      desc: 'Choose modular application patterns and infrastructure appropriate to the current product and expected growth.'
    },
    {
      title: 'Commercial flexibility',
      desc: 'Design subscription, licensing, and feature-access workflows around the intended business model.'
    },
    {
      title: 'Operational visibility',
      desc: 'Plan for monitoring, error tracking, performance measurement, and incident investigation.'
    },
    {
      title: 'Maintainable product foundations',
      desc: 'Support ongoing feature development through clear architecture, documentation, testing, and defined integration boundaries.'
    }
  ];

  return (
    <section
      style={{
        backgroundColor: '#f8fafc',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        borderTop: '1px solid #e2e8f0',
        borderBottom: '1px solid #e2e8f0'
      }}
    >
      <div className="container-wide" style={{ maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <Cpu size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>ARCHITECTURE &amp; ENGINEERING APPROACH</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#001738',
              letterSpacing: '-0.02em',
              marginBottom: '1rem'
            }}
          >
            From product vision to a scalable SaaS foundation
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
            SaaS architecture decisions affect product flexibility, operating costs, security, and the ability to introduce new features. We evaluate these considerations before choosing an implementation approach.
          </p>
        </div>

        {/* 4-Stage Lifecycle Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '1.75rem',
            marginBottom: '3.5rem'
          }}
        >
          {lifecycleStages.map((stage, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                padding: '2rem 1.75rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)'
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '1.25rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.80rem',
                      fontWeight: 800,
                      color: '#3E8F2A',
                      backgroundColor: 'rgba(62, 143, 42, 0.1)',
                      padding: '0.25rem 0.65rem',
                      borderRadius: '6px',
                      border: '1px solid rgba(62, 143, 42, 0.25)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em'
                    }}
                  >
                    STAGE {stage.step}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.15rem, 1.6vw, 1.3rem)',
                    fontWeight: 700,
                    color: '#001738',
                    marginBottom: '0.5rem',
                    lineHeight: 1.3
                  }}
                >
                  {stage.title}
                </h3>
                <div
                  style={{
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    color: '#3E8F2A',
                    marginBottom: '0.75rem'
                  }}
                >
                  {stage.subtitle}
                </div>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: '#64748b',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem'
                  }}
                >
                  {stage.description}
                </p>

                {stage.note && (
                  <div
                    style={{
                      backgroundColor: '#f1f5f9',
                      borderLeft: '3px solid #3E8F2A',
                      padding: '0.65rem 0.85rem',
                      borderRadius: '0 6px 6px 0',
                      fontSize: '0.8rem',
                      color: '#475569',
                      lineHeight: 1.5,
                      marginBottom: '1.5rem',
                      fontStyle: 'italic'
                    }}
                  >
                    {stage.note}
                  </div>
                )}
              </div>

              <div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: '#94a3b8',
                    marginBottom: '0.75rem'
                  }}
                >
                  KEY CONSIDERATIONS:
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {stage.considerations.map((item, cIdx) => (
                    <li
                      key={cIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.5rem',
                        fontSize: '0.85rem',
                        color: '#334155',
                        lineHeight: 1.45
                      }}
                    >
                      <span style={{ color: '#3E8F2A', fontWeight: 700, flexShrink: 0 }}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Principles Strip */}
        <div
          style={{
            backgroundColor: '#001738',
            borderRadius: '20px',
            padding: '2.5rem',
            color: '#ffffff',
            boxShadow: '0 12px 30px rgba(0, 23, 56, 0.25)',
            marginBottom: '3rem'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div
              style={{
                display: 'inline-block',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#67C84A',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}
            >
              FOUNDATIONAL STANDARDS
            </div>
            <h3
              style={{
                fontSize: 'clamp(1.35rem, 2vw, 1.75rem)',
                fontWeight: 800,
                color: '#ffffff',
                margin: 0
              }}
            >
              Engineering principles
            </h3>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: '1.5rem'
            }}
          >
            {principles.map((pr, pIdx) => (
              <div
                key={pIdx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}
              >
                <div style={{ color: '#67C84A', fontSize: '0.9rem', fontWeight: 800 }}>
                  0{pIdx + 1}. {pr.title}
                </div>
                <div style={{ color: '#cbd5e1', fontSize: '0.86rem', lineHeight: 1.55 }}>
                  {pr.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section CTA */}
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
              boxShadow: '0 4px 16px rgba(62, 143, 42, 0.35)'
            }}
          >
            Plan your SaaS architecture
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};
