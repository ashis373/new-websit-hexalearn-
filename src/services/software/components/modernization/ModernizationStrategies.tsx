import React from 'react';
import { Terminal, GitBranch, Layers, Cloud, CheckCircle2 } from 'lucide-react';

export const ModernizationStrategies: React.FC = () => {
  const strategies = [
    {
      title: 'Legacy application assessment',
      description: 'Audit codebase health, architectural debt, dependency obsolescence, database bottlenecks, and security vulnerabilities to build an evidence-based roadmap.',
      deliverables: [
        'Automated static code analysis & technical debt audits',
        'Database query performance & schema bottleneck reports',
        'Security compliance & third-party vulnerability scans',
        'Total Cost of Ownership (TCO) & ROI modernization model'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      accentBorder: 'rgba(2, 132, 199, 0.25)',
      icon: Terminal,
      stageLabel: 'STRATEGY 01'
    },
    {
      title: 'Refactoring and re-architecting',
      description: 'Deconstruct brittle monolithic applications into modular microservices using the strangler-fig pattern, preserving critical business logic while eliminating spaghetti code.',
      deliverables: [
        'Strangler-fig incremental decoupling execution',
        'Monolith to microservices domain-driven decomposition',
        'Legacy code cleanup & TypeScript/modern framework ports',
        'Automated regression test suite coverage (>85%)'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#3E8F2A',
      accentBorder: 'rgba(62, 143, 42, 0.25)',
      icon: GitBranch,
      stageLabel: 'STRATEGY 02'
    },
    {
      title: 'API enablement and system integration',
      description: 'Unlock trapped institutional data by wrapping legacy backend services in secure, modern REST and GraphQL APIs with automated rate limiting and OAuth2 authentication.',
      deliverables: [
        'Anti-corruption API gateways & legacy wrappers',
        'REST/GraphQL modernization of stored procedures',
        'Enterprise SSO & RBAC identity integration',
        'Interactive OpenAPI 3.1 developer documentation'
      ],
      iconBg: '#f0fdfa',
      iconColor: '#0d9488',
      accentBorder: 'rgba(13, 148, 136, 0.25)',
      icon: Layers,
      stageLabel: 'STRATEGY 03'
    },
    {
      title: 'Cloud migration and platform upgrades',
      description: 'Replatform on-premises servers to AWS, Azure, or containerized Kubernetes infrastructure with automated autoscaling, zero-downtime cutover, and high availability.',
      deliverables: [
        'On-premises to AWS/Azure cloud migration pipelines',
        'Database migration with AWS DMS & zero data loss',
        'Docker containerization & Kubernetes deployment',
        'Multi-AZ automated failover & backup configuration'
      ],
      iconBg: '#fff7ed',
      iconColor: '#ea580c',
      accentBorder: 'rgba(234, 88, 12, 0.25)',
      icon: Cloud,
      stageLabel: 'STRATEGY 04'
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
      <style>{`
        .modern-strat-card {
          transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
          border: 1px solid #e2e8f0;
        }
        .modern-strat-card:hover {
          transform: translateY(-4px);
          border-color: #cbd5e1;
          box-shadow: 0 16px 36px rgba(0, 23, 56, 0.08);
        }
      `}</style>

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>MODERNIZATION STRATEGIES</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              color: '#001738',
              letterSpacing: '-0.025em',
              marginBottom: '1rem'
            }}
          >
            Choose the right path forward
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '800px',
              margin: '0 auto'
            }}
          >
            HexaLearn helps enterprises modernize legacy applications through proven incremental strategies that avoid the high risk and catastrophic failures of &quot;big-bang&quot; rewrites.
          </p>
        </div>

        {/* 4-Card Responsive Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '1.75rem'
          }}
        >
          {strategies.map((strat, idx) => {
            const IconComponent = strat.icon;
            return (
              <div
                key={idx}
                className="modern-strat-card"
                style={{
                  borderRadius: '16px',
                  backgroundColor: '#ffffff',
                  padding: '2rem',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  {/* Top Bar with Icon & Stage Pill */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.25rem'
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        backgroundColor: strat.iconBg,
                        color: strat.iconColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: `1px solid ${strat.accentBorder}`
                      }}
                    >
                      <IconComponent size={24} strokeWidth={2.2} />
                    </div>

                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        color: strat.iconColor,
                        backgroundColor: strat.iconBg,
                        padding: '0.25rem 0.65rem',
                        borderRadius: '9999px',
                        border: `1px solid ${strat.accentBorder}`
                      }}
                    >
                      {strat.stageLabel}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.25rem, 2vw, 1.45rem)',
                      fontWeight: 700,
                      color: '#001738',
                      marginBottom: '0.75rem',
                      lineHeight: 1.3,
                      minHeight: '3.4rem',
                      letterSpacing: '-0.01em'
                    }}
                  >
                    {strat.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: '#475569',
                      lineHeight: 1.65,
                      marginBottom: '1.75rem'
                    }}
                  >
                    {strat.description}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '0.69rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#64748b',
                      marginBottom: '0.85rem'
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
                      gap: '0.6rem'
                    }}
                  >
                    {strat.deliverables.map((deliv, dIdx) => (
                      <li
                        key={dIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.55rem',
                          fontSize: '0.825rem',
                          fontWeight: 600,
                          color: '#334155',
                          lineHeight: 1.4
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          color="#3E8F2A"
                          style={{ flexShrink: 0, marginTop: '2px' }}
                        />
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
