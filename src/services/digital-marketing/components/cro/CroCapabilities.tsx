import React from 'react';
import {
  Filter,
  Layout,
  Eye,
  GitCompare,
  CheckSquare,
  Sliders,
  TrendingUp,
  ArrowUpRight,
  MousePointer2,
  Target,
  Activity
} from 'lucide-react';

interface CroCapabilitiesProps {
  onStartProject?: () => void;
}

export const CroCapabilities: React.FC<CroCapabilitiesProps> = ({
  onStartProject
}) => {
  const capabilities = [
    {
      title: 'Conversion funnel analysis',
      description: 'Identify where visitors leave or disengage during key journeys.',
      deliverables: [
        'Multi-step drop-off tracking in GA4 & Mixpanel',
        'Visitor flow & exit path diagnostics',
        'Micro-conversion and high-intent action mapping',
        'Heuristic evaluation of funnel bottlenecks'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: Filter,
      chip: 'Funnel audit'
    },
    {
      title: 'Landing page optimization',
      description: 'Improve page structure, messaging, content hierarchy, and calls to action.',
      deliverables: [
        'Above-the-fold value proposition clarity',
        'Social proof & trust signal placement audits',
        'Sticky CTA & mobile scroll velocity tuning',
        'Cognitive load reduction across layouts'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#3E8F2A',
      iconBorder: '#bbf7d0',
      icon: Layout,
      chip: 'Page optimization'
    },
    {
      title: 'User behavior analysis',
      description: 'Understand navigation patterns and potential usability barriers.',
      deliverables: [
        'Click, move & scroll heatmaps via Clarity/Hotjar',
        'Session replay reviews & rage click telemetry',
        'Form interaction analytics & field dwell timing',
        'Customer hesitation pattern identification'
      ],
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      iconBorder: '#fde68a',
      icon: Eye,
      chip: 'Behavioral insights'
    },
    {
      title: 'A/B & multivariate testing',
      description: 'Compare suitable variations to evaluate their impact on conversion outcomes.',
      deliverables: [
        'ICE (Impact, Confidence, Ease) test roadmap',
        'Zero-flicker frontend test variant engineering',
        'Frequentist & Bayesian statistical significance models',
        'Post-experiment promotion to production code'
      ],
      iconBg: '#f5f3ff',
      iconColor: '#7c3aed',
      iconBorder: '#ddd6fe',
      icon: GitCompare,
      chip: 'A/B experimentation'
    },
    {
      title: 'Form & checkout optimization',
      description: 'Reduce unnecessary friction in important lead generation and purchase journeys.',
      deliverables: [
        'Field reduction & progressive profiling logic',
        'Inline validation & error message clarity',
        'Autofill & single-column mobile input UX',
        'Payment gateway & calendar booking streamlining'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: CheckSquare,
      chip: 'Form friction'
    },
    {
      title: 'UX & conversion improvements',
      description: 'Align interface design and content with user expectations and business goals.',
      deliverables: [
        'WCAG, ADA, and 508 compliance accessibility checks',
        'Typography hierarchy & visual contrast refinement',
        'Device-responsive parity across mobile & desktop',
        'Continuous sprint-based conversion iteration'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#3E8F2A',
      iconBorder: '#bbf7d0',
      icon: Sliders,
      chip: 'UX alignment'
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>{`
        .cro-cap-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(min(100%, 300px), .82fr);
          column-gap: clamp(2.5rem, 5vw, 5rem);
          row-gap: 3rem;
          align-items: start;
        }

        .cro-cap-intro {
          max-width: 820px;
          margin: 0 auto clamp(3rem, 5vw, 4.5rem);
          text-align: center;
        }

        .cro-cap-list {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .cro-cap-item {
          position: relative;
          display: grid;
          grid-template-columns: 54px minmax(0, 1fr);
          gap: 1.1rem;
          padding: 1.4rem 0;
          border-bottom: 1px solid #e8edf3;
          transition: all .25s ease;
        }

        .cro-cap-item:first-child {
          padding-top: 0;
        }

        .cro-cap-item:last-child {
          border-bottom: 0;
        }

        .cro-cap-item:hover {
          border-bottom-color: rgba(62, 143, 42, 0.35);
        }

        .cro-cap-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform .25s ease;
        }

        .cro-cap-item:hover .cro-cap-icon {
          transform: translateY(-3px) rotate(-4deg);
        }

        .cro-cap-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: .5rem;
        }

        .cro-cap-heading h3 {
          margin: 0;
          font-size: clamp(1.1rem, 1.5vw, 1.3rem);
          line-height: 1.3;
          font-weight: 700;
          color: #001238;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
        }

        .cro-cap-index {
          font-size: .72rem;
          font-weight: 800;
          color: #94a3b8;
          letter-spacing: .08em;
          white-space: nowrap;
        }

        .cro-cap-description {
          font-size: .92rem;
          color: #64748b;
          line-height: 1.6;
          margin: 0 0 .9rem;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .cro-cap-deliverables {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: .55rem 1.2rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .cro-cap-deliverables li {
          display: flex;
          align-items: flex-start;
          gap: .45rem;
          color: #334155;
          font-size: .79rem;
          line-height: 1.5;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .cro-cap-bullet {
          flex: 0 0 6px;
          height: 6px;
          border-radius: 50%;
          background: #67C84A;
          margin-top: 6px;
        }

        .cro-cap-visual {
          position: sticky;
          top: 100px;
          min-height: 590px;
          border-radius: 24px;
          padding: clamp(1.5rem, 3vw, 2.3rem);
          background: #000c22;
          color: #ffffff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .cro-cap-visual::before {
          content: '';
          position: absolute;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(103,200,74,.16), transparent 70%);
          top: 10%;
          left: 50%;
          transform: translateX(-50%);
          pointer-events: none;
        }

        .cro-cap-visual::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(255,255,255,.12) .8px, transparent .8px);
          background-size: 22px 22px;
          opacity: .15;
          pointer-events: none;
        }

        .cro-cap-visual-content {
          position: relative;
          z-index: 1;
        }

        .cro-cap-visual-eyebrow {
          color: #67C84A;
          font-size: .72rem;
          font-weight: 800;
          letter-spacing: .13em;
        }

        .cro-cap-visual-title {
          margin: .85rem 0 .5rem;
          color: #fff;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          line-height: 1.25;
          font-weight: 800;
        }

        .cro-cap-visual-copy {
          color: #94a3b8;
          font-size: .88rem;
          line-height: 1.65;
          max-width: 350px;
          margin: 0;
        }

        .cro-cap-journey {
          position: relative;
          margin: 2.5rem 0 2rem;
          padding: 1.25rem 0;
        }

        .cro-cap-journey-line {
          position: absolute;
          left: 23px;
          top: 26px;
          bottom: 26px;
          width: 1px;
          background: linear-gradient(to bottom, #38bdf8, #67C84A);
        }

        .cro-cap-journey-step {
          display: flex;
          align-items: center;
          gap: 1rem;
          position: relative;
          margin: 0 0 1.35rem;
        }

        .cro-cap-journey-step:last-child {
          margin-bottom: 0;
        }

        .cro-cap-journey-node {
          width: 47px;
          height: 47px;
          flex: 0 0 47px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: #0b1d39;
          border: 1px solid rgba(103,200,74,.45);
          color: #67C84A;
          box-shadow: 0 0 18px rgba(103,200,74,.07);
        }

        .cro-cap-journey-label {
          color: #e2e8f0;
          font-size: .9rem;
          font-weight: 650;
        }

        .cro-cap-journey-caption {
          display: block;
          color: #64748b;
          font-size: .72rem;
          margin-top: .2rem;
        }

        .cro-cap-visual-footer {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(255,255,255,.12);
          padding-top: 1.25rem;
          gap: 1rem;
        }

        .cro-cap-visual-footer span {
          color: #94a3b8;
          font-size: .76rem;
        }

        .cro-cap-growth {
          display: flex;
          align-items: center;
          gap: .4rem;
          color: #67C84A !important;
          font-weight: 800;
        }

        .cro-cap-growth svg {
          animation: croCapArrow 1.8s ease-in-out infinite;
        }

        @keyframes croCapArrow {
          0%, 100% { transform: translateY(2px); }
          50% { transform: translateY(-3px); }
        }

        @media (max-width: 900px) {
          .cro-cap-layout {
            grid-template-columns: 1fr;
          }

          .cro-cap-visual {
            position: relative;
            top: auto;
            min-height: auto;
          }

          .cro-cap-journey {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.2rem;
          }

          .cro-cap-journey-line {
            display: none;
          }

          .cro-cap-journey-step {
            margin: 0;
          }
        }

        @media (max-width: 560px) {
          .cro-cap-item {
            grid-template-columns: 44px minmax(0, 1fr);
            gap: .8rem;
          }

          .cro-cap-icon {
            width: 42px;
            height: 42px;
            border-radius: 12px;
          }

          .cro-cap-icon svg {
            width: 21px;
            height: 21px;
          }

          .cro-cap-heading {
            align-items: flex-start;
          }

          .cro-cap-index {
            font-size: .65rem;
          }

          .cro-cap-deliverables {
            grid-template-columns: 1fr;
          }

          .cro-cap-journey {
            grid-template-columns: 1fr;
          }

          .cro-cap-visual-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cro-cap-item,
          .cro-cap-icon,
          .cro-cap-growth svg {
            transition: none;
            animation: none;
          }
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
        {/* Section heading */}
        <div className="cro-cap-intro">
          <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <TrendingUp size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CONVERSION CAPABILITIES</span>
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
            Remove friction from the customer journey
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Getting visitors to your website is only one part of growth. The experience must also help them understand your offering, build confidence, and take the next step.
          </p>
        </div>

        <div className="cro-cap-layout">
          {/* Left: Capability list */}
          <div className="cro-cap-list">
            {capabilities.map((c, i) => {
              const Icon = c.icon;

              return (
                <article className="cro-cap-item" key={c.title}>
                  <div
                    className="cro-cap-icon"
                    style={{
                      backgroundColor: c.iconBg,
                      border: `1px solid ${c.iconBorder}`
                    }}
                  >
                    <Icon size={23} color={c.iconColor} />
                  </div>

                  <div>
                    <div className="cro-cap-heading">
                      <h3>{c.title}</h3>
                      <span className="cro-cap-index">
                        0{i + 1}
                      </span>
                    </div>

                    <p className="cro-cap-description">
                      {c.description}
                    </p>

                    <ul className="cro-cap-deliverables">
                      {c.deliverables.map((d, di) => (
                        <li key={di}>
                          <span className="cro-cap-bullet" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Visual conversion journey */}
          <aside className="cro-cap-visual">
            <div className="cro-cap-visual-content">
              <div className="cro-cap-visual-eyebrow">
                THE CRO FRAMEWORK
              </div>

              <h3 className="cro-cap-visual-title">
                Every interaction is an opportunity to improve.
              </h3>

              <p className="cro-cap-visual-copy">
                Connect visitor insights, experience design, experimentation, and continuous improvement into one conversion journey.
              </p>

              <div className="cro-cap-journey">
                <div className="cro-cap-journey-line" />

                <div className="cro-cap-journey-step">
                  <div className="cro-cap-journey-node">
                    <Activity size={21} />
                  </div>
                  <div>
                    <div className="cro-cap-journey-label">Understand</div>
                    <span className="cro-cap-journey-caption">
                      Analyze visitor behavior
                    </span>
                  </div>
                </div>

                <div className="cro-cap-journey-step">
                  <div className="cro-cap-journey-node">
                    <Eye size={21} />
                  </div>
                  <div>
                    <div className="cro-cap-journey-label">Identify</div>
                    <span className="cro-cap-journey-caption">
                      Discover friction points
                    </span>
                  </div>
                </div>

                <div className="cro-cap-journey-step">
                  <div className="cro-cap-journey-node">
                    <GitCompare size={21} />
                  </div>
                  <div>
                    <div className="cro-cap-journey-label">Experiment</div>
                    <span className="cro-cap-journey-caption">
                      Test better experiences
                    </span>
                  </div>
                </div>

                <div className="cro-cap-journey-step">
                  <div className="cro-cap-journey-node">
                    <Target size={21} />
                  </div>
                  <div>
                    <div className="cro-cap-journey-label">Convert</div>
                    <span className="cro-cap-journey-caption">
                      Improve meaningful actions
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="cro-cap-visual-footer">
              <span>Insight-led optimization</span>
              <span className="cro-cap-growth">
                <TrendingUp size={16} />
                Continuous improvement
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};