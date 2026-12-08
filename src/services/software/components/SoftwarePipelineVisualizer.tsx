import React, { useState } from 'react';
import {
  GitBranch,
  GitCommit,
  GitPullRequest,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Server,
  Zap,
  Lock,
  ArrowRight,
  Terminal,
  Activity,
  Layers,
  Code2
} from 'lucide-react';
import { useBusinessFact } from '../../../services/businessFacts';

interface PipelineStep {
  id: string;
  stepNum: string;
  name: string;
  badge: string;
  status: 'passed' | 'active' | 'gated';
  branch: string;
  commitHash: string;
  accent: string;
  title: string;
  description: string;
  artifacts: string[];
  qualityGate: {
    metric: string;
    requirement: string;
    statusText: string;
  };
}

export const SoftwarePipelineVisualizer: React.FC = () => {
  const [activeStepId, setActiveStepId] = useState<string>('build');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  const pipelineSteps: PipelineStep[] = [
    {
      id: 'spec',
      stepNum: '01',
      name: 'Domain Spec & RFC',
      badge: 'Sprint 00',
      status: 'passed',
      branch: 'feature/domain-models',
      commitHash: 'a19f82d',
      accent: '#00d2d4',
      title: 'Architectural Blueprint & RFC Governance',
      description:
        'Decomposing requirements into OpenAPI contracts, entity-relationship diagrams, state machine schemas, and non-functional requirement (NFR) benchmark SLAs before coding starts.',
      artifacts: ['OpenAPI 3.0 Contract YAML', 'Database ERD & Schema Migration Plan', `Security Perimeter Scope (${iso27001Label})`],
      qualityGate: {
        metric: '100% SLA Coverage',
        requirement: 'Peer RFC Architecture Sign-Off',
        statusText: 'RFC Approved'
      }
    },
    {
      id: 'build',
      stepNum: '02',
      name: 'Type-Safe Pod Build',
      badge: 'Strict TypeScript',
      status: 'active',
      branch: 'feature/core-service-pod',
      commitHash: '4e82b71',
      accent: '#38bdf8',
      title: 'Decoupled Clean Architecture Execution',
      description:
        'Engineers build modular React/Node microservices in synchronized agile pods. Every pull request requires strict TypeScript compilation, zero compiler warnings, and decoupled business logic.',
      artifacts: ['Modular React/Node.js Source Code', 'Automated Mock Data Fixtures', 'Local Docker Compose Stacks'],
      qualityGate: {
        metric: '> 85% Unit Test Coverage',
        requirement: 'SonarQube Zero Critical Tech Debt',
        statusText: 'Pass (91.4% Coverage)'
      }
    },
    {
      id: 'qa-gate',
      stepNum: '03',
      name: 'CI/CD & Security Gate',
      badge: 'OWASP & ISO/IEC Gate',
      status: 'passed',
      branch: 'release/v2.4.0-staging',
      commitHash: '9c40da2',
      accent: '#67C84A',
      title: 'Automated Regression & Penetration Verification',
      description:
        'Continuous automated end-to-end execution with Playwright, container vulnerability scanning with Trivy, WCAG, ADA, and 508 compliance checks, and concurrency rush load testing.',
      artifacts: ['Playwright E2E Test Suite Runs', 'OWASP Top 10 Security Audit PDF', 'WCAG, ADA, and 508 compliance VPAT'],
      qualityGate: {
        metric: 'Zero P0/P1 Defects',
        requirement: `OWASP & ${iso27001Label} Staging Passed`,
        statusText: 'Zero Vulnerabilities'
      }
    },
    {
      id: 'deploy',
      stepNum: '04',
      name: 'Blue/Green Production',
      badge: 'Zero Downtime',
      status: 'passed',
      branch: 'main (production)',
      commitHash: 'b308e99',
      accent: '#f59e0b',
      title: 'Automated Terraform & Blue/Green Traffic Switch',
      description:
        'Immutable container artifacts pushed to AWS ECS/EKS clusters. Blue/Green router shifts 10% -> 50% -> 100% of live traffic with instant automated rollback telemetry monitors.',
      artifacts: ['Terraform Cloud State Files', 'Blue/Green Route53 Traffic Mesh', 'Prometheus/Grafana Alert Dashboards'],
      qualityGate: {
        metric: '0.00 sec Downtime',
        requirement: 'Automated Rollback Latency < 100ms',
        statusText: '100% Healthy Shift'
      }
    }
  ];

  const activeStep = pipelineSteps.find((s) => s.id === activeStepId) || pipelineSteps[1];

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '24px',
        border: '1.5px solid var(--border-light, #e2e8f0)',
        boxShadow: '0 20px 50px rgba(0, 18, 56, 0.08)',
        padding: 'clamp(1.5rem, 3vw, 2.75rem)',
        position: 'relative'
      }}
    >
      {/* Top Header Label */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
            <GitBranch size={14} color="var(--brand-blue-600, #004593)" />
            <span>Code-to-cloud DELIVERY PIPELINE</span>
          </div>
          <h3 style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)', color: 'var(--brand-navy-950, #001238)', fontWeight: 800, margin: 0 }}>Automated CI/CD gates with zero-defect governance</h3>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.35rem 0.85rem',
            borderRadius: 'var(--radius-full)',
            backgroundColor: '#f1f5f9',
            border: '1px solid #cbd5e1',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: '#334155'
          }}
        >
          <GitCommit size={14} color="#0284c7" />
          <span>Automated pipeline: Verified github / gitlab</span>
        </div>
      </div>

      {/* 4-Step Branching Stepper Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1rem',
          marginBottom: '2rem',
          position: 'relative'
        }}
        className="pipeline-stepper-grid"
      >
        {pipelineSteps.map((step, idx) => {
          const isActive = step.id === activeStepId;

          return (
            <div
              key={step.id}
              onClick={() => setActiveStepId(step.id)}
              style={{
                backgroundColor: isActive ? 'var(--brand-navy-950, #001238)' : 'var(--bg-secondary, #f8fafc)',
                borderRadius: '16px',
                border: '1.5px solid',
                borderColor: isActive ? step.accent : 'var(--border-light, #e2e8f0)',
                padding: '1.25rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative',
                boxShadow: isActive ? '0 12px 30px rgba(0, 18, 56, 0.15)' : 'none'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 900,
                    color: isActive ? step.accent : 'var(--brand-blue-600, #004593)',
                    fontFamily: 'monospace'
                  }}
                >
                  GATE {step.stepNum}
                </span>
                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '0.15rem 0.5rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: isActive ? `${step.accent}25` : '#ffffff',
                    color: isActive ? step.accent : 'var(--brand-navy-950, #001238)',
                    border: '1px solid',
                    borderColor: isActive ? step.accent : '#e2e8f0'
                  }}
                >
                  {step.badge}
                </span>
              </div>

              <div
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 800,
                  color: isActive ? '#ffffff' : 'var(--brand-navy-950, #001238)',
                  marginBottom: '0.35rem'
                }}
              >
                {step.name}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.72rem',
                  color: isActive ? 'rgba(255, 255, 255, 0.6)' : 'var(--text-secondary, #64748b)',
                  fontFamily: 'monospace'
                }}
              >
                <GitBranch size={11} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{step.branch}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Step Detail Bento Card */}
      <div
        style={{
          backgroundColor: '#f8fafc',
          borderRadius: '16px',
          border: '1.5px solid var(--border-light, #e2e8f0)',
          padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
          display: 'grid',
          gridTemplateColumns: '1.25fr 0.75fr',
          gap: '2.5rem',
          alignItems: 'center'
        }}
        className="pipeline-detail-grid"
      >
        {/* Left Column: Narrative & Scope */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '0.2rem 0.6rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: `${activeStep.accent}18`,
                color: activeStep.accent === '#67C84A' ? '#166534' : activeStep.accent,
                letterSpacing: '0.04em',
                fontFamily: 'monospace'
              }}
            >
              COMMIT: {activeStep.commitHash} · GATE {activeStep.stepNum}
            </span>
          </div>

          <h4 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', margin: '0 0 0.65rem' }}>
            {activeStep.title}
          </h4>

          <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: '0 0 1.5rem' }}>
            {activeStep.description}
          </p>

          <div>
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>Generated verified artifacts:</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {activeStep.artifacts.map((art, aIdx) => (
                <div key={aIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.825rem', color: 'var(--brand-navy-950, #001238)', fontWeight: 600 }}>
                  <CheckCircle2 size={14} color="var(--brand-primary, #49A429)" />
                  <span>{art}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Automated Quality Threshold Gating */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            border: '1.5px solid var(--border-light, #e2e8f0)',
            padding: '1.5rem',
            boxShadow: '0 4px 16px rgba(0, 18, 56, 0.04)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '1rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
            <ShieldCheck size={18} color="var(--brand-primary, #49A429)" />
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Automated gate enforcement</span>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', fontWeight: 600, marginBottom: '0.2rem' }}>Key metric threshold</div>
            <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--brand-navy-950, #001238)', fontFamily: 'monospace' }}>
              {activeStep.qualityGate.metric}
            </div>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', fontWeight: 600, marginBottom: '0.2rem' }}>Gating requirement</div>
            <div style={{ fontSize: '0.825rem', fontWeight: 700, color: 'var(--text-secondary, #475569)' }}>
              {activeStep.qualityGate.requirement}
            </div>
          </div>

          <div
            style={{
              padding: '0.65rem 0.85rem',
              borderRadius: '8px',
              backgroundColor: 'rgba(73, 164, 41, 0.1)',
              border: '1px solid rgba(73, 164, 41, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-primary, #49A429)' }}>
              STATUS: {activeStep.qualityGate.statusText}
            </span>
            <CheckCircle2 size={15} color="var(--brand-primary, #49A429)" />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .pipeline-stepper-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .pipeline-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 540px) {
          .pipeline-stepper-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
