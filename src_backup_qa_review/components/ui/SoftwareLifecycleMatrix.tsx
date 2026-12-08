import React, { useState } from 'react';
import {
  Search,
  Compass,
  Layout,
  Code2,
  Network,
  ShieldCheck,
  Rocket,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Database
} from 'lucide-react';

interface EngineeringStage {
  id: string;
  number: string;
  name: string;
  tagline: string;
  badge: string;
  description: string;
  icon: any;
  accentColor: string;
  deliverables: string[];
  keyDisciplines: string[];
  metricHighlight: { value: string; label: string };
}

export const SoftwareLifecycleMatrix: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('architect');

  const stages: EngineeringStage[] = [
    {
      id: 'discover',
      number: '01',
      name: 'Discover',
      tagline: 'Operational Workflow & Systems Constraint Mapping',
      badge: 'Requirements Rigor',
      description: 'We unpack business workflows, legacy dependencies, regulatory mandates, security boundaries, and edge cases with your architects and domain experts before writing code.',
      icon: Search,
      accentColor: '#00d2d4',
      deliverables: ['Workflow State Machine Blueprint', 'Non-Functional Requirements (NFR) SLA Matrix', 'Legacy System API Audit'],
      keyDisciplines: ['Business Systems Analysis', 'Security Scoping', 'Legacy Dependency Mapping'],
      metricHighlight: { value: '100%', label: 'Requirements Traceability' }
    },
    {
      id: 'architect',
      number: '02',
      name: 'Architect',
      tagline: 'Scalable System Topologies, Data Models & Boundaries',
      badge: 'Domain-Driven Design',
      description: 'Defining resilient domain boundaries, microservices vs. modular monolith topologies, relational data models, event queues, authentication, and auto-scaling cloud infrastructure.',
      icon: Compass,
      accentColor: '#004593',
      deliverables: ['Cloud Architecture Topology (AWS/GCP)', 'Entity Relationship & Schema Models', 'OpenAPI / Swagger Interface Contracts'],
      keyDisciplines: ['Distributed Systems Design', 'Database Normalization', 'Zero-Trust Security Models'],
      metricHighlight: { value: '99.99%', label: 'Target Availability SLA' }
    },
    {
      id: 'design',
      number: '03',
      name: 'Design',
      tagline: 'Enterprise UI/UX, Design Systems & High-Density Workflows',
      badge: 'Component Tokenized',
      description: 'Translating dense operational processes, tabular data, and complex permission hierarchies into intuitive, high-speed interfaces optimized for professional power users.',
      icon: Layout,
      accentColor: '#67C84A',
      deliverables: ['Figma Design System & Token Library', 'Interactive Workflow Click-Through Prototypes', 'WCAG 2.1 AA Color Contrast Audits'],
      keyDisciplines: ['Information Architecture', 'Design System Engineering', 'Accessibility Ergonomics'],
      metricHighlight: { value: '60%', label: 'Fewer Clicks per Task' }
    },
    {
      id: 'build',
      number: '04',
      name: 'Build',
      tagline: 'Type-Safe Modular Frontend & High-Throughput Backends',
      badge: 'Clean Code Standard',
      description: 'Writing clean, self-documenting React/TypeScript and Node/Python services in dedicated pods. Strong linting, automated unit test suites, and decoupled state management.',
      icon: Code2,
      accentColor: '#38bdf8',
      deliverables: ['Type-Safe Clean Source Codebase', 'Comprehensive Unit Test Harnesses (>85% Coverage)', 'Containerized Docker Images'],
      keyDisciplines: ['React/TypeScript Engineering', 'Backend API Services', 'Modular Component Architecture'],
      metricHighlight: { value: '100%', label: 'Client IP Code Ownership' }
    },
    {
      id: 'integrate',
      number: '05',
      name: 'Integrate',
      tagline: 'Secure REST/GraphQL APIs, SSO & Enterprise Connectors',
      badge: 'Zero Siloed Data',
      description: 'Connecting enterprise applications with CRM, ERP, HRIS, LMS platforms, payment gateways, and SAML 2.0 / OAuth2 identity providers with resilient retry queues.',
      icon: Network,
      accentColor: '#818cf8',
      deliverables: ['Bidirectional Data Sync Pipelines', 'SAML 2.0 / Okta / Azure AD SSO Bridges', 'Webhook & Event Listener Infrastructure'],
      keyDisciplines: ['API Gateway Orchestration', 'Event-Driven Sync (Kafka/RabbitMQ)', 'Identity Federation'],
      metricHighlight: { value: '< 250ms', label: 'API Gateway Latency' }
    },
    {
      id: 'validate',
      number: '06',
      name: 'Validate',
      tagline: 'Automated Regression, Security Audits & Load Testing',
      badge: 'Zero-Defect Standard',
      description: 'Continuous end-to-end testing with Playwright, vulnerability scans against OWASP Top 10, concurrency load testing, and certified Section 508 / WCAG 2.1 AA audits.',
      icon: ShieldCheck,
      accentColor: '#10b981',
      deliverables: ['Automated End-to-End Test Suites', 'OWASP Vulnerability Scan Reports', 'WCAG 2.1 Level AA VPAT Conformance'],
      keyDisciplines: ['Automated Regression QA', 'Penetration Hardening', 'Load & Chaos Testing'],
      metricHighlight: { value: 'Zero', label: 'P0/P1 Critical Launch Defects' }
    },
    {
      id: 'deploy',
      number: '07',
      name: 'Deploy',
      tagline: 'Zero-Downtime Blue/Green Pipelines & Cloud Governance',
      badge: 'Automated CI/CD',
      description: 'Deploying validated artifacts through automated GitLab/GitHub CI/CD pipelines into isolated staging and production VPCs with blue/green traffic switching and monitoring.',
      icon: Rocket,
      accentColor: '#f59e0b',
      deliverables: ['Automated Infrastructure as Code (Terraform)', 'Blue/Green Zero-Downtime Pipeline', 'Real-Time Telemetry & Alerting Dashboards'],
      keyDisciplines: ['DevOps / Cloud Architecture', 'Kubernetes Orchestration', 'Disaster Recovery Warm Standbys'],
      metricHighlight: { value: '0 sec', label: 'Deployment Downtime' }
    },
    {
      id: 'evolve',
      number: '08',
      name: 'Evolve',
      tagline: 'Continuous Enhancement, SLA Support & Tech Debt Control',
      badge: 'Long-Term Partnership',
      description: 'Engineering partnerships that extend past launch. Dedicated sprint allocations for feature extensions, performance tuning, dependency updates, and technical debt elimination.',
      icon: RefreshCw,
      accentColor: '#ec4899',
      deliverables: ['Guaranteed SLA Support Windows', 'Quarterly Architecture Refactoring Reviews', 'Performance & Database Index Optimization'],
      keyDisciplines: ['Continuous Feature Pods', 'Technical Debt Refactoring', 'Capacity & Scaling Projections'],
      metricHighlight: { value: '24/7', label: 'Production Monitoring SLA' }
    }
  ];

  const activeStage = stages.find((s) => s.id === activeStageId) || stages[1];

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '24px',
        border: '1.5px solid var(--border-light, #e2e8f0)',
        boxShadow: '0 20px 50px rgba(0, 18, 56, 0.08)',
        padding: 'clamp(1.5rem, 3vw, 2.75rem)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* 8-Stage Interactive Horizontal Stepper Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(8, 1fr)',
          gap: '0.65rem',
          marginBottom: '2rem',
          overflowX: 'auto',
          paddingBottom: '0.5rem'
        }}
        className="software-lifecycle-stepper-grid"
      >
        {stages.map((stg, i) => {
          const StageIcon = stg.icon;
          const isActive = stg.id === activeStageId;

          return (
            <button
              key={stg.id}
              onClick={() => setActiveStageId(stg.id)}
              style={{
                padding: '0.85rem 0.65rem',
                borderRadius: '12px',
                backgroundColor: isActive ? 'var(--brand-navy-950, #001238)' : 'var(--bg-secondary, #f8fafc)',
                border: '1.5px solid',
                borderColor: isActive ? stg.accentColor : 'var(--border-light, #e2e8f0)',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minWidth: '110px',
                transition: 'all 0.2s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 900,
                      color: isActive ? stg.accentColor : 'var(--text-muted, #64748b)',
                      letterSpacing: '0.04em'
                    }}
                  >
                    STAGE {stg.number}
                  </span>
                  <StageIcon size={14} color={isActive ? stg.accentColor : 'var(--text-muted, #64748b)'} />
                </div>
                <div
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    color: isActive ? '#ffffff' : 'var(--brand-navy-950, #001238)'
                  }}
                >
                  {stg.name}
                </div>
              </div>

              {/* Animated Current Beam Line at bottom of stage card */}
              <div
                style={{
                  marginTop: '0.65rem',
                  height: '2.5px',
                  width: '100%',
                  borderRadius: '2px',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.15)' : 'var(--border-light, #e2e8f0)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    width: isActive ? '100%' : '40%',
                    borderRadius: '2px',
                    background: isActive
                      ? `linear-gradient(90deg, transparent, ${stg.accentColor}, #ffffff)`
                      : `linear-gradient(90deg, transparent, ${stg.accentColor}88, transparent)`,
                    animation: isActive
                      ? 'stageElectricFlowActive 2s infinite'
                      : `stageElectricFlow 3s ease-in-out ${i * 0.3}s infinite`
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detailed Breakdown Panel */}
      <div
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          borderRadius: '16px',
          border: '1.5px solid var(--border-light, #e2e8f0)',
          padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '2.5rem',
          alignItems: 'center'
        }}
        className="software-lifecycle-detail-grid"
      >
        {/* Left: Detailed Discipline Narrative */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '0.2rem 0.6rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: `${activeStage.accentColor}18`,
                color: activeStage.accentColor,
                textTransform: 'uppercase',
                letterSpacing: '0.04em'
              }}
            >
              STAGE {activeStage.number} · {activeStage.badge}
            </span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary, #475569)' }}>
              Engineering Lifecycle
            </span>
          </div>

          <h3
            style={{
              fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)',
              fontWeight: 800,
              color: 'var(--brand-navy-950, #001238)',
              margin: '0 0 0.5rem',
              lineHeight: 1.25
            }}
          >
            {activeStage.name}: {activeStage.tagline}
          </h3>

          <p
            style={{
              fontSize: '0.95rem',
              color: 'var(--text-secondary, #475569)',
              lineHeight: 1.6,
              margin: '0 0 1.5rem'
            }}
          >
            {activeStage.description}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {activeStage.keyDisciplines.map((disc, idx) => (
              <span
                key={idx}
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  padding: '0.3rem 0.75rem',
                  borderRadius: '6px',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  color: 'var(--brand-navy-950, #001238)'
                }}
              >
                {disc}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Deliverables & Highlight Bento */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1.5px solid var(--border-light, #e2e8f0)',
            padding: '1.5rem',
            boxShadow: '0 4px 16px rgba(0, 18, 56, 0.04)'
          }}
        >
          {/* Top Metric Strip */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: '1rem',
              marginBottom: '1rem',
              borderBottom: '1px solid var(--border-light, #e2e8f0)'
            }}
          >
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: activeStage.accentColor, lineHeight: 1 }}>
                {activeStage.metricHighlight.value}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary, #64748b)', fontWeight: 600 }}>
                {activeStage.metricHighlight.label}
              </div>
            </div>

            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: `${activeStage.accentColor}18`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <CheckCircle2 size={18} color={activeStage.accentColor} />
            </div>
          </div>

          {/* Deliverables List */}
          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
              Verified Stage Deliverables:
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {activeStage.deliverables.map((deliv, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.825rem', color: 'var(--brand-navy-950, #001238)', lineHeight: 1.4 }}>
                  <CheckCircle2 size={14} color="var(--brand-primary, #49A429)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{deliv}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .software-lifecycle-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};
