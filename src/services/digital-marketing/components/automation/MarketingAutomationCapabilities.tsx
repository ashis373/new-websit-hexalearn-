
import React from 'react';
import { Mail, GitBranch, RefreshCw, Zap, Users, Database } from 'lucide-react';

interface MarketingAutomationCapabilitiesProps {
  onStartProject?: () => void;
}

export const MarketingAutomationCapabilities: React.FC<MarketingAutomationCapabilitiesProps> = ({ onStartProject }) => {
  const capabilities = [
    {
      title: 'Email marketing automation',
      description: 'Develop automated email campaigns and communication sequences.',
      deliverables: [
        'Dynamic template design & responsive rendering',
        'Personalized token & dynamic content blocks',
        'Spam filter scoring & inbox deliverability audits',
        'Automated re-send logic for non-openers'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: Mail,
      chip: 'Email workflows'
    },
    {
      title: 'Lead nurturing workflows',
      description: 'Guide prospects through relevant communication based on their interests and engagement.',
      deliverables: [
        'Multi-stage drip sequences by industry vertical',
        'Lead qualification & engagement scoring models',
        'Automated hand-off routing to sales directors',
        'Content re-engagement for stalled opportunities'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#3E8F2A',
      iconBorder: '#bbf7d0',
      icon: GitBranch,
      chip: 'Lead nurture'
    },
    {
      title: 'Customer lifecycle campaigns',
      description: 'Design onboarding, retention, renewal, and re-engagement journeys.',
      deliverables: [
        'Automated client onboarding sequence blueprints',
        'Contract renewal reminder triggers (90/60/30 days)',
        'Product adoption milestone celebrations',
        'Inactive account win-back & revival tracks'
      ],
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      iconBorder: '#fde68a',
      icon: RefreshCw,
      chip: 'Lifecycle tracks'
    },
    {
      title: 'Behavior-based triggers',
      description: 'Use defined customer actions and events to initiate relevant communications.',
      deliverables: [
        'Page visit & high-intent resource download triggers',
        'Cart & demo request form abandonment flows',
        'Feature inactivity & drop-off notification webhooks',
        'Real-time account alerting for sales development'
      ],
      iconBg: '#ecfdf5',
      iconColor: '#059669',
      iconBorder: '#a7f3d0',
      icon: Zap,
      chip: 'Event triggers'
    },
    {
      title: 'Audience segmentation',
      description: 'Organize audiences using agreed attributes, interests, and engagement signals.',
      deliverables: [
        'Dynamic smart lists updated by behavioral telemetry',
        'Account-based marketing (ABM) tier groupings',
        'Engagement velocity & lifecycle stage tags',
        'Suppression list & compliance governance'
      ],
      iconBg: '#f5f3ff',
      iconColor: '#7c3aed',
      iconBorder: '#ddd6fe',
      icon: Users,
      chip: 'Smart segmentation'
    },
    {
      title: 'CRM & platform integration',
      description: 'Connect suitable marketing systems and customer data workflows.',
      deliverables: [
        'Bi-directional sync with HubSpot, Salesforce, & Marketo',
        'Custom webhook receivers & Zapier/Make automations',
        'Data hygiene, deduplication, & field mapping',
        'Closed-loop revenue attribution reporting'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: Database,
      chip: 'CRM connectivity'
    }
  ];

  return (
    <section
      id="section-capabilities"
      className="marketing-capabilities"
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
        {/* Section introduction */}
        <div className="marketing-capabilities-header">
          <div className="marketing-capabilities-heading">
            <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
              <Zap size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>AUTOMATION CAPABILITIES</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                color: '#001238',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Deliver the right message at the right moment
            </h2>
          </div>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              margin: '0',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Marketing automation helps organizations coordinate communication across the customer lifecycle, from initial interest to conversion, retention, and re-engagement.
          </p>
        </div>

        {/* Lifecycle and capabilities */}
        <div className="marketing-capabilities-layout">
          {/* Capability content */}
          <div className="marketing-capabilities-grid">
            {capabilities.map((c, i) => {
              const Icon = c.icon;

              return (
                <article className="marketing-capability-item" key={i}>
                  <div className="capability-topline">
                    <div
                      className="capability-icon"
                      style={{
                        backgroundColor: c.iconBg,
                        borderColor: c.iconBorder
                      }}
                    >
                      <Icon size={24} color={c.iconColor} />
                    </div>

                    <span className="capability-chip">
                      {c.chip}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                      fontWeight: 700,
                      color: '#001238',
                      marginBottom: '0.75rem',
                      lineHeight: 1.3,
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {c.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: '#64748b',
                      lineHeight: 1.6,
                      marginBottom: '1.5rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {c.description}
                  </p>

                  <div className="capability-deliverables">
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: '#94a3b8',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginBottom: '0.75rem'
                      }}
                    >
                      CORE DELIVERABLES:
                    </div>

                    <ul>
                      {c.deliverables.map((d, di) => (
                        <li key={di}>
                          <span className="capability-bullet">•</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .marketing-capabilities-header {
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          align-items: end;
          gap: 4rem;
          max-width: 1100px;
          margin: 0 auto 4rem;
        }

        .marketing-capabilities-heading {
          max-width: 650px;
        }

        .marketing-capabilities-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          align-items: stretch;
        }

        /* Lifecycle sidebar */
        .marketing-lifecycle-sidebar {
          position: relative;
          padding: 1.5rem 1.5rem 1.5rem 0;
          border-right: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
        }

        .lifecycle-sidebar-title {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: .78rem;
          font-weight: 800;
          line-height: 1.5;
          letter-spacing: .12em;
          color: #001238;
          margin-bottom: 2rem;
        }

        .lifecycle-track {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .lifecycle-track-item {
          display: flex;
          align-items: center;
          gap: .85rem;
          position: relative;
          min-height: 66px;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: .88rem;
          font-weight: 600;
          color: #475569;
        }

        .lifecycle-track-marker {
          width: 35px;
          height: 35px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid;
          border-radius: 50%;
          background: #ffffff;
          font-size: .68rem;
          font-weight: 800;
          position: relative;
          z-index: 1;
          transition: transform .25s ease, background .25s ease;
        }

        .lifecycle-track-item:hover .lifecycle-track-marker {
          transform: scale(1.12);
          background: #f0fdf4;
        }

        .lifecycle-track-line {
          position: absolute;
          width: 1px;
          height: 31px;
          background: linear-gradient(to bottom, #cbd5e1, #10B981);
          left: 17px;
          top: 49px;
        }

        .lifecycle-sidebar-footer {
          display: flex;
          align-items: center;
          gap: .6rem;
          margin-top: auto;
          padding-top: 2rem;
          color: #64748b;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: .75rem;
          font-weight: 600;
        }

        /* Capability grid */
        .marketing-capabilities-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: 3rem;
          row-gap: 0;
        }

        .marketing-capability-item {
          position: relative;
          padding: 1.5rem 0 2rem;
          border-bottom: 1px solid #e2e8f0;
          transition: border-color .25s ease;
        }

        .marketing-capability-item:nth-child(odd) {
          padding-right: 1.5rem;
        }

        .marketing-capability-item:nth-child(even) {
          padding-left: 1.5rem;
        }

        .marketing-capability-item:nth-last-child(-n+2) {
          border-bottom: none;
        }

        .marketing-capability-item:hover {
          border-color: #10B981;
        }

        .capability-topline {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          gap: 0.85rem;
          margin-bottom: 1.35rem;
        }

        .capability-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform .25s ease;
        }

        .marketing-capability-item:hover .capability-icon {
          transform: translateY(-3px);
        }

        .capability-chip {
          font-size: .75rem;
          font-weight: 700;
          color: #0f172a;
          background: #f1f5f9;
          padding: .28rem .75rem;
          border-radius: 9999px;
          letter-spacing: .03em;
          white-space: nowrap;
        }

        .capability-deliverables {
          border-top: 1px solid #f1f5f9;
          padding-top: 1.25rem;
        }

        .capability-deliverables ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: .65rem;
        }

        .capability-deliverables li {
          font-size: .92rem;
          color: #334155;
          display: flex;
          align-items: flex-start;
          gap: .6rem;
          line-height: 1.6;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .capability-bullet {
          color: var(--brand-primary, #3E8F2A);
          font-weight: 800;
          margin-top: 1px;
          flex-shrink: 0;
        }

        @media (max-width: 1050px) {
          .marketing-capabilities-layout {
            grid-template-columns: 150px minmax(0, 1fr);
            gap: 2rem;
          }

          .marketing-capabilities-grid {
            column-gap: 1.75rem;
          }

          .marketing-capability-item:nth-child(odd) {
            padding-right: .75rem;
          }

          .marketing-capability-item:nth-child(even) {
            padding-left: .75rem;
          }

          .marketing-capabilities-header {
            gap: 2rem;
          }
        }

        @media (max-width: 760px) {
          .marketing-capabilities-header {
            grid-template-columns: 1fr;
            gap: .5rem;
            margin-bottom: 2.5rem;
          }

          .marketing-capabilities-layout {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .marketing-lifecycle-sidebar {
            border-right: none;
            border-bottom: 1px solid #e2e8f0;
            padding: 0 0 1.5rem;
          }

          .lifecycle-sidebar-title {
            margin-bottom: 1rem;
          }

          .lifecycle-track {
            flex-direction: row;
            justify-content: space-between;
            gap: .4rem;
          }

          .lifecycle-track-item {
            flex-direction: column;
            gap: .5rem;
            min-height: auto;
            text-align: center;
            font-size: .72rem;
            flex: 1;
          }

          .lifecycle-track-line {
            display: none;
          }

          .lifecycle-sidebar-footer {
            display: none;
          }
        }

        @media (max-width: 560px) {
          .marketing-capabilities-grid {
            grid-template-columns: 1fr;
          }

          .marketing-capability-item:nth-child(odd),
          .marketing-capability-item:nth-child(even) {
            padding: 1.5rem 0 2rem;
          }

          .marketing-capability-item:nth-last-child(2) {
            border-bottom: 1px solid #e2e8f0;
          }

          .marketing-capability-item:last-child {
            border-bottom: none;
          }
        }
      `}</style>
    </section>
  );
};
