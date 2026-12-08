import React, { useState } from 'react';
import {
  Layers,
  Server,
  Database,
  Cpu,
  ShieldCheck,
  Zap,
  Lock,
  Workflow,
  CheckCircle2,
  ArrowRight,
  Code2,
  Terminal,
  Activity,
  Globe2,
  Layout
} from 'lucide-react';

export const SoftwareArchitectureDiagram: React.FC = () => {
  const [activeTier, setActiveTier] = useState<number>(1);

  const tiers = [
    {
      id: 0,
      title: 'Experience & Presentation Layer',
      subtitle: 'React / Next.js / WCAG, ADA, and 508 compliance',
      icon: Layout,
      color: '#00d2d4',
      badge: 'Tier 1: Client Edge',
      desc: 'Type-safe component design systems with sub-second page transitions, optimistic UI updates, responsive breakpoints, and strict screen-reader accessibility.',
      tech: ['React 18 / TypeScript', 'Tailwind CSS Tokens', 'Next.js SSR / SSG', 'WCAG, ADA, and 508 compliance']
    },
    {
      id: 1,
      title: 'API Gateway & Integration Mesh',
      subtitle: 'OAuth2 / Rate-Limiting / Webhook Bus',
      icon: Server,
      color: '#38bdf8',
      badge: 'Tier 2: Orchestration',
      desc: 'High-throughput reverse proxy gateways, SAML 2.0 / Okta SSO identity federation, token-authenticated REST/GraphQL endpoints, and asynchronous event bus.',
      tech: ['OpenAPI / Swagger 3.0', 'SAML 2.0 / OAuth2 / JWT', 'Kong / AWS API Gateway', 'Event Bus Webhooks']
    },
    {
      id: 2,
      title: 'Domain Microservices & Logic Core',
      subtitle: 'Node.js / Python / Domain-Driven Architecture',
      icon: Cpu,
      color: '#67C84A',
      badge: 'Tier 3: Core Engine',
      desc: 'Decoupled, modular backend services executing business rules, automated approval flows, complex calculation algorithms, and asynchronous worker queues.',
      tech: ['Node.js / Express Pods', 'Python / Django Services', 'Kafka / RabbitMQ Workers', 'Docker Containerization']
    },
    {
      id: 3,
      title: 'Data Persistence & In-Memory ACID',
      subtitle: 'PostgreSQL / MySQL / Redis Caching',
      icon: Database,
      color: '#ffcd26',
      badge: 'Tier 4: Enterprise State',
      desc: 'Relational ACID schema design with normalized data models, automated point-in-time backups, read replicas, and sub-millisecond in-memory cache layers.',
      tech: ['PostgreSQL / MySQL', 'Redis In-Memory Cache', 'Zero Data Loss Replication', 'Automated Daily Backups']
    }
  ];

  return (
    <div
      style={{
        backgroundColor: '#001238',
        borderRadius: '24px',
        border: '1.5px solid rgba(0, 210, 212, 0.25)',
        padding: 'clamp(1.5rem, 3vw, 2.25rem)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.45)'
      }}
    >
      {/* Background Matrix Grid Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.8,
          pointerEvents: 'none'
        }}
      />

      {/* Top Header Strip */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          paddingBottom: '0.85rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          zIndex: 1
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Activity size={14} color="#00d2d4" />
          <span style={{ fontSize: '0.725rem', fontWeight: 800, color: '#00d2d4', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            LAYERED ENTERPRISE ARCHITECTURE
          </span>
        </div>
        <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.6)', fontWeight: 600 }}>Interactive system topology</span>
      </div>

      {/* 4 Stackable Architecture Tiers */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', position: 'relative', zIndex: 1 }}>
        {tiers.map((tier) => {
          const TierIcon = tier.icon;
          const isActive = activeTier === tier.id;

          return (
            <div
              key={tier.id}
              onClick={() => setActiveTier(tier.id)}
              style={{
                backgroundColor: isActive ? 'rgba(0, 45, 120, 0.45)' : 'rgba(255, 255, 255, 0.03)',
                borderRadius: '14px',
                border: '1.5px solid',
                borderColor: isActive ? tier.color : 'rgba(255, 255, 255, 0.08)',
                padding: '1rem 1.15rem',
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: isActive ? `0 8px 24px ${tier.color}22` : 'none'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                }
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '6px',
                      backgroundColor: isActive ? `${tier.color}25` : 'rgba(255, 255, 255, 0.05)',
                      border: `1px solid ${isActive ? tier.color : 'rgba(255, 255, 255, 0.1)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <TierIcon size={16} color={isActive ? tier.color : '#ffffff'} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#ffffff' }}>
                      {tier.title}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: isActive ? tier.color : 'rgba(255, 255, 255, 0.5)', fontWeight: 600 }}>
                      {tier.subtitle}
                    </div>
                  </div>
                </div>

                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '0.2rem 0.55rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: isActive ? `${tier.color}25` : 'rgba(255, 255, 255, 0.06)',
                    color: isActive ? tier.color : 'rgba(255, 255, 255, 0.6)',
                    border: `1px solid ${isActive ? tier.color : 'rgba(255, 255, 255, 0.1)'}`
                  }}
                >
                  {tier.badge}
                </span>
              </div>

              {/* Collapsible Details when active */}
              {isActive && (
                <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <p style={{ fontSize: '0.825rem', color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.5, margin: '0 0 0.65rem' }}>
                    {tier.desc}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {tier.tech.map((t, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          padding: '0.15rem 0.5rem',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(255, 255, 255, 0.08)',
                          color: '#ffffff',
                          border: '1px solid rgba(255, 255, 255, 0.15)'
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
