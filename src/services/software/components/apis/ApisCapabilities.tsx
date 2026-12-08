import React from 'react';
import { Code2, Users, Database, ArrowLeftRight, Network } from 'lucide-react';

export const ApisCapabilities: React.FC = () => {
  const capabilities = [
    {
      title: 'Custom REST and GraphQL API development',
      description: 'Engineer high-throughput, low-latency REST and GraphQL APIs adhering to OpenAPI 3.1 standards with automated interactive documentation and robust rate limiting.',
      deliverables: [
        'OpenAPI 3.1 & Swagger interactive specifications',
        'OAuth 2.0/JWT token authentication & scoping',
        'Kong/AWS API Gateway rate limiters & caching',
        'Automated Postman collection & SDK generation'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: Code2
    },
    {
      title: 'HR systems and payroll integrations',
      description: 'Synchronize employee rosters, organizational hierarchies, job titles, and compensation records seamlessly across enterprise HR systems and payroll engines.',
      deliverables: [
        'Connectors for Workday, BambooHR, ADP, and UKG',
        'Automated onboarding & offboarding webhook sync',
        'Bi-directional time-tracking & payroll ledger mapping',
        'Role & department change event dispatchers'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#3E8F2A',
      iconBorder: '#bbf7d0',
      icon: Users
    },
    {
      title: 'ERP, CRM, and cloud ecosystem platforms',
      description: 'Unify operational records between ERP platforms (SAP, NetSuite, and Microsoft Dynamics), CRM systems (Salesforce and HubSpot), and payment gateways without manual data entry.',
      deliverables: [
        'Enterprise ERP transaction & inventory sync',
        'Salesforce/HubSpot bi-directional CRM pipelines',
        'Stripe & banking ACH automated settlement sync',
        'Custom webhook ingress & egress receivers'
      ],
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      iconBorder: '#fde68a',
      icon: Database
    },
    {
      title: 'Data mapping and synchronization',
      description: 'Bridge mismatched data schemas and legacy database encodings with automated transformation rules, schema validation, and real-time conflict-resolution engines.',
      deliverables: [
        'Visual JSON/XML schema mapping & translation',
        'Automated duplicate detection & entity merging',
        'Idempotent transactional processing safeguards',
        'Comprehensive audit ledgers for every data payload'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: ArrowLeftRight
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative'
      }}
    >
      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Network size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>INTEGRATION CAPABILITIES</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              color: '#001738',
              letterSpacing: '-0.02em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Connect your business ecosystem
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '800px',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            HexaLearn builds reliable API pipelines and deep HR system connectors that keep corporate platforms synchronized in real time with guaranteed zero data loss.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '1.75rem'
          }}
        >
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div
                key={idx}
                style={{
                  borderRadius: '20px',
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  padding: '2.25rem 2rem',
                  boxShadow: '0 4px 20px rgba(0, 23, 56, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.5rem'
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        backgroundColor: cap.iconBg,
                        color: cap.iconColor,
                        border: `1px solid ${cap.iconBorder}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Icon size={24} strokeWidth={2.2} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                        letterSpacing: '0.05em'
                      }}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                      fontWeight: 700,
                      color: '#001738',
                      marginBottom: '0.85rem',
                      lineHeight: 1.3,
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {cap.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: '#475569',
                      lineHeight: 1.65,
                      marginBottom: '1.75rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {cap.description}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#94a3b8',
                      marginBottom: '0.85rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    CORE DELIVERABLES:
                  </div>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem'
                    }}
                  >
                    {cap.deliverables.map((deliv, dIdx) => (
                      <li
                        key={dIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.65rem',
                          fontSize: '0.9rem',
                          color: '#334155',
                          lineHeight: 1.5,
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                        }}
                      >
                        <span style={{ color: '#3E8F2A', fontWeight: 800, flexShrink: 0 }}>✓</span>
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
