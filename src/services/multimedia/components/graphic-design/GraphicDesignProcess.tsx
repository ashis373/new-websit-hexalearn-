import React from 'react';
import {
  Workflow,
  Search,
  Lightbulb,
  PenTool,
  ScanEye,
  PackageCheck,
} from 'lucide-react';

export const GraphicDesignProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      stage: 'STAGE 01',
      title: 'Discover',
      icon: Search,
      deliverable: 'Audience & Brand Brief',
      description:
        'Understand your audience, communication objectives, source content, and corporate brand guidelines.'
    },
    {
      step: '02',
      stage: 'STAGE 02',
      title: 'Conceptualize',
      icon: Lightbulb,
      deliverable: 'Visual Direction & Hierarchy',
      description:
        'Establish the visual direction, layout grids, typography hierarchy, and creative storytelling approach.'
    },
    {
      step: '03',
      stage: 'STAGE 03',
      title: 'Create',
      icon: PenTool,
      deliverable: 'High-Fidelity Asset Creation',
      description:
        'Develop the selected concepts into polished creative assets using industry-standard design tools.'
    },
    {
      step: '04',
      stage: 'STAGE 04',
      title: 'Refine',
      icon: ScanEye,
      deliverable: 'Accessibility & Contrast Review',
      description:
        'Incorporate stakeholder feedback and rigorously check visual consistency, readability, and contrast accuracy.'
    },
    {
      step: '05',
      stage: 'STAGE 05',
      title: 'Deliver',
      icon: PackageCheck,
      deliverable: 'Source Packages & Print Specs',
      description:
        'Supply approved assets in agreed digital and print-ready formats with complete source file packages.'
    }
  ];

  return (
    <section
      id="section-process"
      style={{
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 1.5rem',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        position: 'relative'
      }}
    >
      <style>{`
        .gdp-process-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 1.25rem;
          position: relative;
        }

        .gdp-process-card {
          background-color: #f8fafc;
          border-radius: 16px;
          padding: 1.75rem 1.4rem;
          border: 1px solid #e2e8f0;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-sizing: border-box;
        }

        .gdp-process-card:hover {
          transform: translateY(-4px);
          background-color: #ffffff;
          border-color: rgba(62, 143, 42, 0.35);
          box-shadow: 0 16px 32px rgba(0, 18, 56, 0.08), 0 2px 6px rgba(0, 18, 56, 0.04);
        }

        .gdp-process-card:hover .gdp-icon-wrap {
          background: linear-gradient(135deg, #eaf6e6 0%, #d8f3ce 100%);
          color: #3e8f2a;
          transform: scale(1.05);
        }

        .gdp-footer-banner {
          margin-top: 2.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          text-align: center;
        }

        .gdp-footer-line {
          height: 1px;
          flex: 1;
          max-width: 140px;
          background: linear-gradient(90deg, transparent, #cbd5e1);
        }

        .gdp-footer-line:last-child {
          background: linear-gradient(90deg, #cbd5e1, transparent);
        }

        .gdp-footer-text {
          font-size: 0.76rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #64748b;
          text-transform: uppercase;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        @media (max-width: 1100px) {
          .gdp-process-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 768px) {
          .gdp-process-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 540px) {
          .gdp-process-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{ maxWidth: 'var(--container-wide, 1440px)', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ maxWidth: '820px', margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)', textAlign: 'center' }}>
          <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
            <Workflow size={14} color="var(--brand-blue-600, #004593)" />
            <span>PRODUCTION METHODOLOGY</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: 'var(--brand-navy-950, #001238)',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              margin: '0 auto 0.85rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Five-stage governed creative delivery
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-secondary, #334155)',
              lineHeight: 1.65,
              margin: '0 auto',
              maxWidth: '780px',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Every engagement follows verified production checkpoints, ensuring creative quality, brand consistency, and predictable timelines.
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="gdp-process-grid">
          {steps.map((st, idx) => {
            const Icon = st.icon;

            return (
              <div key={idx} className="gdp-process-card">
                <div>
                  {/* Top Bar: Icon + Stage Indicator */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.25rem'
                    }}
                  >
                    <div
                      className="gdp-icon-wrap"
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(0, 69, 147, 0.07)',
                        color: '#004593',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.25s ease'
                      }}
                    >
                      <Icon size={20} />
                    </div>

                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        color: '#3E8F2A',
                        backgroundColor: 'rgba(103, 200, 74, 0.12)',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                      }}
                    >
                      {st.stage}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #001238)',
                      marginBottom: '0.35rem',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {st.title}
                  </h3>

                  {/* Deliverable Micro-Chip */}
                  <div style={{ marginBottom: '0.75rem' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#0284c7',
                        backgroundColor: 'rgba(2, 132, 199, 0.08)',
                        padding: '2px 7px',
                        borderRadius: '4px',
                        display: 'inline-block'
                      }}
                    >
                      {st.deliverable}
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '0.86rem',
                      color: '#475569',
                      lineHeight: 1.6,
                      margin: 0,
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {st.description}
                  </p>
                </div>

                {/* Step Checkpoint Bottom Bar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: '1.25rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid #edf2f7'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#94a3b8',
                      letterSpacing: '0.04em'
                    }}
                  >
                    Checkpoint
                  </span>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #001238)',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {st.step}/05
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Statement */}
        <div className="gdp-footer-banner">
          <span className="gdp-footer-line" />
          <span className="gdp-footer-text">From creative direction to production-ready assets</span>
          <span className="gdp-footer-line" />
        </div>
      </div>
    </section>
  );
};
