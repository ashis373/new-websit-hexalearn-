
import React from 'react';
import { getAppUrl } from '../../../urlHelper';
import { useBusinessFact } from '../../../../services/businessFacts';
import {
  FileText,
  ListChecks,
  AlertTriangle,
  FolderCheck,
  CheckCircle2,
  Award,
  ShieldCheck,
  ShieldAlert,
  Sliders,
  ClipboardCheck,
  SearchCheck,
  FileSearch,
  LockKeyhole,
  Flag,
  ClipboardList,
  ArrowUpRight
} from 'lucide-react';

interface UatGovernanceCapabilitiesProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const UatGovernanceCapabilities: React.FC<UatGovernanceCapabilitiesProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';
  const capabilities = [
    {
      title: 'UAT planning & scoping',
      description:
        'Define business user acceptance scenarios, stakeholder roles, acceptance criteria, and operational responsibilities.',
      assurance: 'Formal UAT charter sign-off',
      icon: FileText,
      chip: 'UAT Strategy'
    },
    {
      title: 'Business scenario preparation',
      description:
        'Translate complex enterprise workflows and user stories into practical, repeatable acceptance scenarios.',
      assurance: '100% critical user story coverage',
      icon: ListChecks,
      chip: 'Scenario Design'
    },
    {
      title: 'Defect triage & governance',
      description:
        'Record defects, assess operational business impact, assign engineering ownership, and track resolution velocity.',
      assurance: 'Prioritized SLA triage boards',
      icon: AlertTriangle,
      chip: 'Defect Triage'
    },
    {
      title: 'Acceptance evidence & auditing',
      description:
        'Maintain test execution runs, stakeholder sign-offs, defect logs, and audit-ready release documentation.',
      assurance: 'Immutable audit trail records',
      icon: FolderCheck,
      chip: 'Audit Evidence'
    },
    {
      title: 'Go/no-go release readiness reviews',
      description:
        'Assess outstanding defect burn-down, test coverage thresholds, dependencies, and agreed release criteria.',
      assurance: 'Strict release gate scorecard',
      icon: CheckCircle2,
      chip: 'Release Gates'
    },
    {
      title: 'ISO quality process alignment',
      description:
        `Organize QA documentation and evidence in strict support of ${iso9001Label} & ${iso27001Label} quality processes.`,
      assurance: `${iso9001Label} & ${iso27001Label}`,
      icon: Award,
      chip: 'Compliance'
    },
    {
      title: 'Compliance & regulatory sign-off',
      description:
        'Ensure validation meets formal regulatory standards including WCAG, ADA, and 508 compliance.',
      assurance: 'WCAG, ADA, and 508 compliance',
      icon: ShieldCheck,
      chip: 'Regulatory Gating'
    },
    {
      title: 'Post-launch monitoring & warranty',
      description:
        'Monitor initial user traffic, telemetry error rates, and immediate feedback during early production release.',
      assurance: 'Hypercare warranty support',
      icon: ShieldAlert,
      chip: 'Warranty Phase'
    }
  ];

  const lifecycle = [
    {
      number: '01',
      title: 'Plan',
      description: 'Scope and acceptance criteria',
      icon: ClipboardList
    },
    {
      number: '02',
      title: 'Validate',
      description: 'Business scenarios and execution',
      icon: SearchCheck
    },
    {
      number: '03',
      title: 'Govern',
      description: 'Defects and audit evidence',
      icon: LockKeyhole
    },
    {
      number: '04',
      title: 'Release',
      description: 'Readiness and sign-off',
      icon: Flag
    }
  ];

  return (
    <section id="section-capabilities" className="uat-section">
      <style>{`
        .uat-section {
          --uat-navy: #000c22;
          --uat-navy-light: #001738;
          --uat-green: #49A429;
          --uat-green-dark: #397d25;
          --uat-green-light: #8ed16f;
          --uat-green-bg: #f1f8ed;
          --uat-green-border: #d9ebd0;
          --uat-text: #526174;
          --uat-border: #e5eaf0;

          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          background: #ffffff;
          border-bottom: 1px solid var(--uat-border);
          font-family: var(--font-sans, 'Inter', sans-serif);
          overflow: hidden;
        }

        .uat-container {
          width: 100%;
          max-width: var(--container-wide, 1440px);
          padding: 0 1.5rem;
          margin: 0 auto;
          box-sizing: border-box;
        }

        /* Header */

        .uat-header {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(min(100%, 260px), 0.65fr);
          align-items: end;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .uat-header-main {
          max-width: 760px;
        }

        .uat-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--uat-green-dark);
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.075em;
          margin-bottom: 1.1rem;
        }

        .uat-eyebrow::before {
          content: '';
          width: 25px;
          height: 2px;
          background: var(--uat-green);
        }

        .uat-header h2 {
          color: var(--uat-navy);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          line-height: 1.2;
          letter-spacing: -0.03em;
          font-weight: 800;
          margin: 0;
        }

        .uat-header-aside {
          padding: 0 0 0.35rem 1.25rem;
          border-left: 2px solid var(--uat-green);
        }

        .uat-header-aside p {
          color: var(--uat-text);
          font-size: 0.95rem;
          line-height: 1.75;
          margin: 0;
        }

        /* Horizontal lifecycle framework */

        .uat-lifecycle {
          position: relative;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          background: var(--uat-navy);
          border-radius: 17px;
          padding: 1.8rem 1.5rem;
          margin-bottom: 4rem;
          overflow: hidden;
        }

        .uat-lifecycle::before {
          content: '';
          position: absolute;
          left: 8%;
          right: 8%;
          top: 43px;
          height: 1px;
          background: rgba(142, 209, 111, 0.3);
        }

        .uat-stage {
          position: relative;
          display: grid;
          grid-template-columns: 42px minmax(0, 1fr);
          align-items: start;
          gap: 0.9rem;
          padding: 0 1rem;
          min-width: 0;
        }

        .uat-stage:not(:last-child) {
          border-right: 1px solid rgba(255, 255, 255, 0.12);
        }

        .uat-stage-icon {
          position: relative;
          z-index: 1;
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--uat-green-light);
          background: var(--uat-navy);
          border: 1px solid rgba(142, 209, 111, 0.45);
          border-radius: 12px;
          box-sizing: border-box;
        }

        .uat-stage-content {
          min-width: 0;
          padding-top: 0.15rem;
        }

        .uat-stage-number {
          display: block;
          color: var(--uat-green-light);
          font-family: 'Outfit', sans-serif;
          font-size: 0.66rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          margin-bottom: 0.25rem;
        }

        .uat-stage-content h3 {
          color: #ffffff;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1.05rem;
          font-weight: 800;
          line-height: 1.35;
          margin: 0 0 0.35rem;
        }

        .uat-stage-content p {
          color: #b5c2d2;
          font-size: 0.76rem;
          line-height: 1.55;
          margin: 0;
        }

        /* Capability section heading */

        .uat-capabilities-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 1.5rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--uat-border);
          margin-bottom: 0;
        }

        .uat-section-label {
          color: var(--uat-green-dark);
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.09em;
          margin-bottom: 0.45rem;
        }

        .uat-capabilities-heading h3 {
          color: var(--uat-navy);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.35rem, 2vw, 1.65rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          margin: 0;
        }

        .uat-capability-total {
          color: #718096;
          font-family: 'Outfit', sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .uat-capability-total strong {
          color: var(--uat-green-dark);
          font-size: 1.35rem;
          margin-right: 0.25rem;
        }

        /* Open editorial capability grid */

        .uat-capability-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border-left: 1px solid var(--uat-border);
          border-top: 0;
        }

        .uat-capability {
          position: relative;
          min-width: 0;
          min-height: 260px;
          padding: 1.65rem 1.35rem 1.5rem;
          border-right: 1px solid var(--uat-border);
          border-bottom: 1px solid var(--uat-border);
          box-sizing: border-box;
          background: #ffffff;
        }

        .uat-capability::before {
          content: '';
          position: absolute;
          top: 0;
          left: 1.35rem;
          width: 32px;
          height: 3px;
          background: var(--uat-green);
        }

        .uat-capability-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.2rem;
        }

        .uat-capability-number {
          color: #a2adbb;
          font-family: 'Outfit', sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.04em;
        }

        .uat-capability-icon {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--uat-green-dark);
          background: var(--uat-green-bg);
          border-radius: 12px;
          flex-shrink: 0;
        }

        .uat-chip {
          display: inline-block;
          color: var(--uat-green-dark);
          background: var(--uat-green-bg);
          border: 1px solid var(--uat-green-border);
          border-radius: 4px;
          padding: 0.25rem 0.45rem;
          font-size: 0.62rem;
          line-height: 1.3;
          font-weight: 800;
          margin-bottom: 0.65rem;
        }

        .uat-capability h4 {
          color: var(--uat-navy-light);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1rem;
          font-weight: 800;
          line-height: 1.4;
          letter-spacing: -0.015em;
          margin: 0 0 0.6rem;
        }

        .uat-capability-description {
          color: #5b6879;
          font-size: 0.81rem;
          line-height: 1.7;
          margin: 0 0 1.15rem;
        }

        .uat-assurance {
          display: flex;
          align-items: flex-start;
          gap: 0.4rem;
          padding-top: 0.8rem;
          border-top: 1px solid #edf1f5;
          color: var(--uat-green-dark);
          font-size: 0.72rem;
          line-height: 1.5;
          font-weight: 700;
        }

        .uat-assurance svg {
          flex-shrink: 0;
          margin-top: 1px;
        }

        /* Closing governance statement */

        .uat-closing {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
          margin-top: 2.5rem;
          padding: 1.5rem 0 0;
          border-top: 2px solid var(--uat-navy);
        }

        .uat-closing-copy {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .uat-closing-icon {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--uat-green-dark);
          background: var(--uat-green-bg);
          border-radius: 50%;
          flex-shrink: 0;
        }

        .uat-closing-copy strong {
          display: block;
          color: var(--uat-navy);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 0.98rem;
          font-weight: 800;
          margin-bottom: 0.2rem;
        }

        .uat-closing-copy span {
          display: block;
          color: #718096;
          font-size: 0.78rem;
          line-height: 1.5;
        }

        .uat-closing-mark {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          color: var(--uat-green-dark);
          font-size: 0.76rem;
          font-weight: 800;
          white-space: nowrap;
        }

        /* Tablet */

        @media (max-width: 1050px) {
          .uat-header {
            grid-template-columns: 1fr 0.7fr;
            gap: 2rem;
          }

          .uat-lifecycle {
            padding: 1.5rem 0.75rem;
          }

          .uat-stage {
            grid-template-columns: 38px minmax(0, 1fr);
            gap: 0.65rem;
            padding: 0 0.75rem;
          }

          .uat-stage-icon {
            width: 38px;
            height: 38px;
          }

          .uat-lifecycle::before {
            top: 42px;
          }

          .uat-capability-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .uat-capability {
            min-height: 245px;
          }
        }

        /* Mobile */

        @media (max-width: 700px) {
          .uat-container {
            padding: 0 1.1rem;
          }

          .uat-header {
            grid-template-columns: 1fr;
            gap: 1.1rem;
            margin-bottom: 2.2rem;
          }

          .uat-header-aside {
            max-width: 560px;
          }

          .uat-lifecycle {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.5rem 0;
            margin-bottom: 2.8rem;
          }

          .uat-lifecycle::before {
            display: none;
          }

          .uat-stage {
            padding: 0 0.8rem;
          }

          .uat-stage:nth-child(2) {
            border-right: 0;
          }

          .uat-stage:nth-child(3),
          .uat-stage:nth-child(4) {
            padding-top: 1.1rem;
            border-top: 1px solid rgba(255, 255, 255, 0.12);
          }

          .uat-capability {
            padding: 1.4rem 1.1rem;
          }

          .uat-capability::before {
            left: 1.1rem;
          }

          .uat-closing {
            align-items: flex-start;
            flex-direction: column;
            gap: 1rem;
          }
        }

        @media (max-width: 460px) {
          .uat-capability-grid {
            grid-template-columns: 1fr;
          }

          .uat-capability {
            min-height: auto;
            padding: 1.5rem 1.1rem;
          }

          .uat-capabilities-heading {
            align-items: flex-start;
            flex-direction: column;
            gap: 0.6rem;
          }

          .uat-lifecycle {
            padding: 1.3rem 0.5rem;
          }

          .uat-stage {
            grid-template-columns: 34px minmax(0, 1fr);
            gap: 0.55rem;
            padding: 0 0.55rem;
          }

          .uat-stage-icon {
            width: 34px;
            height: 34px;
            border-radius: 9px;
          }

          .uat-stage-content h3 {
            font-size: 0.93rem;
          }

          .uat-stage-content p {
            font-size: 0.7rem;
          }

          .uat-closing-copy {
            align-items: flex-start;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .uat-section * {
            scroll-behavior: auto !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="uat-container">

        {/* Section header */}
        <div className="uat-header">
          <div className="uat-header-main">
            <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
              <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>CORE QUALITY ENGINEERING CAPABILITIES</span>
            </div>

            <h2>
              Establish a clear path to release readiness
            </h2>
          </div>

          <div className="uat-header-aside">
            <p>
              Structured governance checkpoints, defect triage cadences,
              and <span style={{ whiteSpace: 'nowrap' }}>{iso9001Label} &amp; {iso27001Label}</span> release documentation.
            </p>
          </div>
        </div>

        {/* Horizontal UAT lifecycle */}
        <div className="uat-lifecycle">
          {lifecycle.map((step) => {
            const Icon = step.icon;

            return (
              <div className="uat-stage" key={step.number}>
                <div className="uat-stage-icon">
                  <Icon size={19} strokeWidth={1.8} />
                </div>

                <div className="uat-stage-content">
                  <span className="uat-stage-number">
                    PHASE {step.number}
                  </span>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Capability heading */}
        <div className="uat-capabilities-heading" style={{ alignItems: 'center' }}>
          <div>
            <div className="badge-pill" style={{ marginBottom: '0.65rem' }}>
              <LockKeyhole size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>GOVERNANCE AND QUALITY CONTROL</span>
            </div>

            <h3>Eight areas of UAT governance</h3>
          </div>

          <div className="badge-pill" style={{ fontSize: '0.74rem', padding: '0.35rem 0.8rem' }}>
            <span>08 CORE CAPABILITIES</span>
          </div>
        </div>

        {/* Open capability grid */}
        <div className="uat-capability-grid">
          {capabilities.map((c, i) => {
            const Icon = c.icon;

            return (
              <article className="uat-capability" key={c.title}>
                <div className="uat-capability-top">
                  <span className="uat-capability-number">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="uat-capability-icon">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>
                </div>

                <span className="uat-chip">{c.chip}</span>

                <h4>{c.title}</h4>

                <p className="uat-capability-description">
                  {c.description}
                </p>

                <div className="uat-assurance">
                  <CheckCircle2 size={14} />
                  <span>{c.assurance}</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing statement */}
        <div className="uat-closing">
          <div className="uat-closing-copy">
            <div className="uat-closing-icon">
              <ClipboardCheck size={22} />
            </div>

            <div>
              <strong>Govern every stage of the release process</strong>
              <span>
                From business acceptance and audit evidence to production
                readiness and post-launch oversight.
              </span>
            </div>
          </div>

          <a
            href={getAppUrl('/contact')}
            onClick={(e) => {
              e.preventDefault();
              if (onOpenConsultation) {
                onOpenConsultation('Quality-led Release Process Consultation');
              } else if (onNavigate) {
                onNavigate('/contact');
              } else {
                window.location.href = getAppUrl('/contact');
              }
            }}
            className="uat-closing-mark"
            style={{
              textDecoration: 'none',
              cursor: 'pointer',
              padding: '0.55rem 1.15rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(62, 143, 42, 0.08)',
              border: '1px solid rgba(62, 143, 42, 0.22)',
              color: 'var(--uat-green-dark)',
              transition: 'all 0.25s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--brand-primary, #3E8F2A)';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 14px rgba(62, 143, 42, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(62, 143, 42, 0.08)';
              e.currentTarget.style.color = 'var(--uat-green-dark)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <span>QUALITY-LED RELEASE PROCESS</span>
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
};
