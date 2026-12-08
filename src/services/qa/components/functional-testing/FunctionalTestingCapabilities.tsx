
import React from 'react';
import {
  CheckCircle2,
  Workflow,
  Layers,
  AlertCircle,
  Compass,
  FileText,
  Users,
  Eye,
  Sliders,
  GitBranch
} from 'lucide-react';

interface FunctionalTestingCapabilitiesProps {
  onStartProject?: () => void;
}

export const FunctionalTestingCapabilities: React.FC<
  FunctionalTestingCapabilitiesProps
> = ({ onStartProject }) => {
  const capabilities = [
    {
      title: 'Requirement-based testing',
      description:
        'Validate features against approved specifications, acceptance criteria, and business user stories.',
      assurance: 'Traceability matrix & spec mapping',
      color: '#004593',
      icon: CheckCircle2,
      chip: 'Requirements'
    },
    {
      title: 'End-to-end workflow testing',
      description:
        'Test complete user journeys across multi-role personas, from authentication to final transaction sign-off.',
      assurance: 'Persona journey continuity',
      color: '#059669',
      icon: Workflow,
      chip: 'End-to-end'
    },
    {
      title: 'Integration testing',
      description:
        'Verify data exchange between connected microservices, third-party APIs, webhooks, and core databases.',
      assurance: 'Schema & payload integrity',
      color: '#d97706',
      icon: Layers,
      chip: 'Integration'
    },
    {
      title: 'Negative testing',
      description:
        'Probe invalid inputs, boundary values, network timeouts, and unhandled exception states.',
      assurance: 'Resilient exception handling',
      color: '#e11d48',
      icon: AlertCircle,
      chip: 'Edge cases'
    },
    {
      title: 'Exploratory testing',
      description:
        'Uncover unexpected defect states and subtle usability edge scenarios using structured, experience-driven charters.',
      assurance: 'Time-boxed charter sessions',
      color: '#7c3aed',
      icon: Compass,
      chip: 'Exploratory'
    },
    {
      title: 'Defect documentation & triage',
      description:
        'Document reproducible defects with\u00A0step\u2011by\u2011step logs, video screen captures, and severity matrices.',
      assurance: 'Deterministic reproduction logs',
      color: '#0891b2',
      icon: FileText,
      chip: 'Defect triage'
    },
    {
      title: 'User journey simulation',
      description:
        'Validate multi-role permission matrices, session continuity, and state handoffs between enterprise user roles.',
      assurance: 'Zero session drop-off',
      color: '#0284c7',
      icon: Users,
      chip: 'User personas'
    },
    {
      title: 'Accessibility verification',
      description:
        'Audit keyboard navigation, screen reader accessibility, and dynamic layout contrast for full regulatory compliance.',
      assurance: 'WCAG, ADA, and 508 compliance',
      color: '#10b981',
      icon: Eye,
      chip: 'Accessibility'
    }
  ];

  return (
    <section id="section-capabilities" className="functional-tree-section">
      <style>{`
        .functional-tree-section {
          --tree-navy: #000c22;
          --tree-green: #49A429;
          --tree-text: #526174;
          --tree-border: #e5eaf0;

          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          background: #ffffff;
          border-bottom: 1px solid var(--tree-border);
          font-family: var(--font-sans, 'Inter', sans-serif);
          overflow: hidden;
        }

        .functional-tree-container {
          width: 100%;
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
          box-sizing: border-box;
        }

        /* Header */

        .functional-tree-header {
          max-width: 820px;
          margin: 0 auto 2.5rem;
          text-align: center;
        }

        .functional-tree-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.85rem;
          margin-bottom: 1.2rem;
          color: #397d25;
          background: #f1f8ed;
          border: 1px solid #d9ebd0;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.07em;
        }

        .functional-tree-header h2 {
          margin: 0 0 1rem;
          color: var(--tree-navy);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.03em;
        }

        .functional-tree-header p {
          max-width: 780px;
          margin: 0 auto;
          color: var(--tree-text);
          font-size: clamp(1rem, 1.2vw, 1.1rem);
          line-height: 1.7;
        }

        /* Root node */

        .tree-root-wrap {
          position: relative;
          display: flex;
          justify-content: center;
          padding-bottom: 55px;
        }

        .tree-root-wrap::after {
          content: '';
          position: absolute;
          left: 50%;
          bottom: 0;
          width: 2px;
          height: 55px;
          background: #c9d8c3;
          transform: translateX(-50%);
        }

        .tree-root {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 1.1rem;
          width: min(100%, 430px);
          padding: 1.2rem 1.5rem;
          background: var(--tree-navy);
          border: 1px solid var(--tree-navy);
          border-radius: 14px;
          box-sizing: border-box;
        }

        .tree-root-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          flex-shrink: 0;
          color: #ffffff;
          background: var(--tree-green);
          border-radius: 12px;
        }

        .tree-root-content span {
          display: block;
          margin-bottom: 0.25rem;
          color: #a9d995;
          font-size: 0.67rem;
          font-weight: 800;
          letter-spacing: 0.09em;
        }

        .tree-root-content h3 {
          margin: 0;
          color: #ffffff;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1.2rem;
          font-weight: 800;
          line-height: 1.35;
        }

        /* Branch structure */

        .tree-branches {
          position: relative;
          padding-top: 0;
        }

        .tree-branches::before {
          content: '';
          position: absolute;
          top: 0;
          left: 6.25%;
          right: 6.25%;
          height: 2px;
          background: #c9d8c3;
        }

        .tree-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 2rem 1.15rem;
        }

        /* Each branch */

        .tree-branch {
          position: relative;
          min-width: 0;
          padding-top: 30px;
        }

        .tree-branch::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          height: 30px;
          width: 2px;
          background: #c9d8c3;
          transform: translateX(-50%);
        }

        .tree-branch::after {
          content: '';
          position: absolute;
          top: 25px;
          left: 50%;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--branch-color);
          border: 3px solid #ffffff;
          box-shadow: 0 0 0 1px var(--branch-color);
          transform: translateX(-50%);
          z-index: 2;
        }

        /* Capability node */

        .tree-node {
          position: relative;
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 255px;
          padding: 1.35rem;
          background: #ffffff;
          border: 1px solid var(--tree-border);
          border-top: 3px solid var(--branch-color);
          border-radius: 12px;
          box-sizing: border-box;
        }

        .tree-node-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 1.1rem;
        }

        .tree-node-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          color: var(--branch-color);
          background: var(--branch-bg);
          border: 1px solid var(--branch-border);
          border-radius: 10px;
        }

        .tree-node-number {
          color: #9aa5b4;
          font-family: 'Outfit', sans-serif;
          font-size: 0.77rem;
          font-weight: 800;
        }

        .tree-node-chip {
          display: inline-flex;
          align-self: flex-start;
          padding: 0.25rem 0.5rem;
          margin-bottom: 0.65rem;
          color: var(--branch-color);
          background: var(--branch-bg);
          border: 1px solid var(--branch-border);
          border-radius: 5px;
          font-size: 0.64rem;
          font-weight: 800;
        }

        .tree-node h4 {
          margin: 0 0 0.6rem;
          color: var(--tree-navy);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1rem;
          font-weight: 800;
          line-height: 1.4;
        }

        .tree-node-description {
          flex: 1;
          margin: 0 0 1rem;
          color: var(--tree-text);
          font-size: 0.82rem;
          line-height: 1.65;
        }

        .tree-node-assurance {
          display: flex;
          align-items: flex-start;
          gap: 0.4rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--tree-border);
          color: var(--branch-color);
          font-size: 0.72rem;
          font-weight: 700;
          line-height: 1.5;
        }

        .tree-node-assurance svg {
          flex-shrink: 0;
          margin-top: 1px;
        }

        /* Closing statement */

        .tree-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          margin-top: 2.5rem;
          padding: 1.25rem 1.5rem;
          background: #f7f9fb;
          border: 1px solid var(--tree-border);
          border-radius: 12px;
        }

        .tree-footer-copy {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          color: var(--tree-navy);
          font-size: 0.88rem;
          font-weight: 700;
        }

        .tree-footer-copy svg {
          flex-shrink: 0;
          color: var(--tree-green);
        }

        .tree-footer button {
          padding: 0.75rem 1.2rem;
          color: #ffffff;
          background: var(--tree-navy);
          border: 1px solid var(--tree-navy);
          border-radius: 999px;
          font-family: inherit;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
        }

        /* Tablet */

        @media (max-width: 1000px) {
          .tree-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.5rem 1rem;
          }

          .tree-branches::before {
            left: 25%;
            right: 25%;
          }

          .tree-branch {
            padding-top: 30px;
          }
        }

        /* Mobile */

        @media (max-width: 600px) {
          .functional-tree-container {
            padding: 0 1.1rem;
          }

          .functional-tree-header {
            margin-bottom: 2rem;
          }

          .tree-root {
            padding: 1rem;
          }

          .tree-root-wrap {
            padding-bottom: 35px;
          }

          .tree-root-wrap::after {
            height: 35px;
          }

          .tree-branches {
            padding-left: 22px;
          }

          .tree-branches::before {
            left: 0;
            right: auto;
            top: 0;
            bottom: 0;
            width: 2px;
            height: auto;
          }

          .tree-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .tree-branch {
            padding: 0 0 0 22px;
          }

          .tree-branch::before {
            top: 25px;
            left: 0;
            width: 22px;
            height: 2px;
            transform: none;
          }

          .tree-branch::after {
            top: 20px;
            left: 0;
            transform: translateX(-50%);
          }

          .tree-node {
            min-height: auto;
            padding: 1.25rem;
          }

          .tree-footer {
            align-items: flex-start;
            flex-direction: column;
          }

          .tree-footer button {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .functional-tree-section * {
            transition: none !important;
          }
        }
      `}</style>

      <div className="functional-tree-container">

        {/* Section heading */}
        <header className="functional-tree-header">
          <div className="badge-pill" style={{ marginBottom: '1.2rem' }}>
            <Sliders size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CORE QUALITY ENGINEERING CAPABILITIES</span>
          </div>

          <h2>Verify functionality against real requirements</h2>

          <p>
            Ensure your software behaves deterministically with structured
            functional test matrices and deep heuristic exploratory investigation.
          </p>
        </header>

        {/* Root of the tree */}
        <div className="tree-root-wrap">
          <div className="tree-root">
            <div className="tree-root-icon">
              <GitBranch size={25} />
            </div>

            <div className="tree-root-content">
              <span>QUALITY ENGINEERING FRAMEWORK</span>
              <h3>Functional testing</h3>
            </div>
          </div>
        </div>

        {/* Capability branches */}
        <div className="tree-branches">
          <div className="tree-grid">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <div
                  className="tree-branch"
                  key={capability.title}
                  style={{
                    '--branch-color': capability.color,
                    '--branch-bg': `${capability.color}10`,
                    '--branch-border': `${capability.color}30`
                  } as React.CSSProperties}
                >
                  <article className="tree-node">
                    <div className="tree-node-header">
                      <div className="tree-node-icon">
                        <Icon size={21} strokeWidth={1.8} />
                      </div>

                      <span className="tree-node-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <span className="tree-node-chip">
                      {capability.chip}
                    </span>

                    <h4>{capability.title}</h4>

                    <p className="tree-node-description">
                      {capability.description}
                    </p>

                    <div className="tree-node-assurance">
                      <CheckCircle2 size={14} />
                      <span>{capability.assurance}</span>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="tree-footer">
          <div className="tree-footer-copy">
            <CheckCircle2 size={21} />
            <span>
              Eight testing disciplines. One consistent quality framework.
            </span>
          </div>

          {onStartProject && (
            <button type="button" onClick={onStartProject}>
              Discuss your project
            </button>
          )}
        </div>

      </div>
    </section>
  );
};
