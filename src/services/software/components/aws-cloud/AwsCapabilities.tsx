import React from 'react';
import { Layers, GitBranch, Terminal, Activity, CheckCircle2 } from 'lucide-react';

export const AwsCapabilities: React.FC = () => {
  const capabilities = [
    {
      title: 'AWS architecture and infrastructure setup',
      description: 'Design Well-Architected AWS environments utilizing ECS Fargate, EKS Kubernetes, Lambda serverless, and Multi-AZ Aurora databases built for enterprise elasticity.',
      deliverables: [
        'AWS Well-Architected Framework compliance audits',
        'Multi-VPC network topologies and transit gateways',
        'ECS and EKS container orchestration clusters',
        'Serverless Lambda microservice pipelines'
      ],
      iconBg: '#fffbeb',
      iconColor: '#d97706',
      icon: Layers,
      accentBorder: 'rgba(217, 119, 6, 0.2)'
    },
    {
      title: 'CI/CD pipelines and release automation',
      description: 'Accelerate engineering throughput with automated GitHub Actions, GitLab CI, or AWS CodePipeline workflows enabling zero-downtime blue/green and canary deployments.',
      deliverables: [
        'Automated build, test, and container packaging',
        'Zero-downtime blue/green and canary rollout gates',
        'Automated rollbacks on error rate thresholds',
        'Static code analysis and security vulnerability scanning'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      icon: GitBranch,
      accentBorder: 'rgba(2, 132, 199, 0.2)'
    },
    {
      title: 'Infrastructure as code',
      description: 'Replace manual cloud console configurations with declarative, version-controlled Terraform, OpenTofu, or AWS CDK scripts guaranteeing reproducible environments.',
      deliverables: [
        'Terraform and AWS CDK modular blueprints',
        'Ephemeral staging environments for pull requests',
        'Immutable infrastructure state management',
        'Automated drift detection and policy enforcement'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#16a34a',
      icon: Terminal,
      accentBorder: 'rgba(22, 163, 74, 0.2)'
    },
    {
      title: 'Monitoring, backups, and cost visibility',
      description: 'Establish end-to-end telemetry through Datadog, Prometheus, Grafana, and AWS CloudWatch paired with FinOps cost governance to slash wasted cloud spend by up to 40%.',
      deliverables: [
        'Prometheus and Grafana unified telemetry dashboards',
        'Automated snapshot schedules and cross-region DR',
        'FinOps right-sizing and Savings Plans optimization',
        'P99 latency and synthetic uptime monitoring alerts'
      ],
      iconBg: '#f0fdfa',
      iconColor: '#0d9488',
      icon: Activity,
      accentBorder: 'rgba(13, 148, 136, 0.2)'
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
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CLOUD &amp; DEVOPS CAPABILITIES</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#001738',
              letterSpacing: '-0.02em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", "Inter", sans-serif)'
            }}
          >
            From infrastructure to delivery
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
            HexaLearn empowers engineering teams with automated deployment pipelines, robust cloud resilience, zero-trust infrastructure, and proactive FinOps cost management.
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
            const IconComponent = cap.icon;
            return (
              <div
                key={idx}
                style={{
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  padding: '2.25rem 2rem',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                  cursor: 'default'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(0, 23, 56, 0.08)';
                  e.currentTarget.style.borderColor = cap.accentBorder;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.04)';
                  e.currentTarget.style.borderColor = '#e2e8f0';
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
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        backgroundColor: cap.iconBg,
                        color: cap.iconColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <IconComponent size={22} strokeWidth={2.2} />
                    </div>
                    <span
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        backgroundColor: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.95rem',
                        fontWeight: 800,
                        color: '#64748b',
                        fontFamily: 'monospace'
                      }}
                    >
                      0{idx + 1}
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
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", "Inter", sans-serif)'
                    }}
                  >
                    {cap.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.94rem',
                      color: '#64748b',
                      lineHeight: 1.6,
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
                      letterSpacing: '0.06em',
                      color: '#94a3b8',
                      marginBottom: '0.85rem'
                    }}
                  >
                    CORE DELIVERABLES:
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {cap.deliverables.map((deliv, dIdx) => (
                      <li
                        key={dIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.55rem',
                          fontSize: '0.88rem',
                          color: '#334155',
                          lineHeight: 1.5,
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                        }}
                      >
                        <CheckCircle2 size={16} color="#3E8F2A" strokeWidth={2.5} style={{ flexShrink: 0, marginTop: '2px' }} />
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
