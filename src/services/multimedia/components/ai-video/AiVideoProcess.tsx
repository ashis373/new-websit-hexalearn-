import React from 'react';
import { Workflow, CheckCircle2 } from 'lucide-react';

export const AiVideoProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Define',
      description:
        'Establish the audience, communication purpose, key messaging, compliance parameters, and delivery specifications.',
    },
    {
      step: '02',
      title: 'Select',
      description:
        'Identify suitable AI-assisted tools and workflows that enhance production while safeguarding brand standards.',
    },
    {
      step: '03',
      title: 'Create',
      description:
        'Develop scripts, generate visuals, synthesize narration, and composite sequences under expert art direction.',
    },
    {
      step: '04',
      title: 'Review',
      description:
        'Human-in-the-loop review for factual accuracy, visual continuity, copyright licensing, and brand fidelity.',
    },
    {
      step: '05',
      title: 'Deliver',
      description:
        'Finalize approved master video content in high-resolution broadcast and digital formats.',
    },
  ];

  return (
    <section className="aip-section">
      <style>{`
        .aip-section {
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          overflow: hidden;
        }

        .aip-container {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
        }

        .aip-header {
          max-width: 820px;
          margin: 0 auto 3.75rem;
          text-align: center;
        }

        .aip-header .badge-pill {
          margin: 0 auto 0.85rem;
        }

        .aip-heading {
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          color: var(--brand-navy-950, #001238);
          line-height: 1.18;
          letter-spacing: -0.025em;
          margin: 0 auto 0.85rem;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
        }

        .aip-intro {
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          color: var(--text-secondary, #334155);
          line-height: 1.65;
          margin: 0 auto;
          max-width: 780px;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        /* Timeline layout */
        .aip-timeline {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          position: relative;
          gap: 0;
          align-items: stretch;
        }

        .aip-step {
          position: relative;
          min-width: 0;
          padding: 0 1rem;
        }

        /* Connecting line */
        .aip-timeline::before {
          content: "";
          position: absolute;
          top: 27px;
          left: 10%;
          right: 10%;
          height: 2px;
          background: linear-gradient(
            90deg,
            #67c84a 0%,
            #3e8f2a 48%,
            #00d2d4 100%
          );
          opacity: 0.55;
        }

        .aip-step-marker {
          width: 56px;
          height: 56px;
          margin: 0 auto 1.5rem;
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: #ffffff;
          border: 1px solid #dce9d8;
          box-shadow: 0 5px 18px rgba(0, 18, 56, 0.07);
          color: #3e8f2a;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .aip-step:hover .aip-step-marker {
          transform: translateY(-4px);
          box-shadow: 0 10px 24px rgba(0, 18, 56, 0.13);
        }

        .aip-step-number {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 0.88rem;
          font-weight: 800;
          letter-spacing: 0.02em;
        }

        /* Content panels */
        .aip-step-content {
          height: calc(100% - 80px);
          padding: 1.5rem 1.25rem 1.6rem;
          background: #f8fafc;
          border: 1px solid #e7edf2;
          border-radius: 12px;
          position: relative;
          transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .aip-step-content::before {
          content: "";
          position: absolute;
          top: 0;
          left: 1.25rem;
          right: 1.25rem;
          height: 3px;
          border-radius: 0 0 4px 4px;
          background: linear-gradient(90deg, #67c84a, #00d2d4);
          opacity: 0.75;
        }

        .aip-step:hover .aip-step-content {
          transform: translateY(-4px);
          border-color: #c9dfc2;
          box-shadow: 0 12px 28px rgba(0, 18, 56, 0.07);
        }

        .aip-step-title {
          font-size: clamp(1.15rem, 1.5vw, 1.35rem);
          font-weight: 800;
          color: var(--brand-navy-950, #001238);
          margin: 0 0 0.75rem;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          letter-spacing: -0.02em;
        }

        .aip-step-description {
          font-size: 0.88rem;
          color: #475569;
          line-height: 1.65;
          margin: 0;
          font-family: var(--font-sans, "Inter", sans-serif);
          hyphens: none;
          word-break: normal;
        }

        .aip-step-index {
          display: block;
          margin-top: 1.25rem;
          padding-top: 0.8rem;
          border-top: 1px solid #e2e8f0;
          color: #64748b;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.09em;
          text-transform: uppercase;
        }

        @media (max-width: 1100px) {
          .aip-timeline {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 2rem;
          }

          .aip-timeline::before {
            display: none;
          }

          .aip-step {
            padding: 0 0.65rem;
          }

          .aip-step-content {
            min-height: 230px;
          }
        }

        @media (max-width: 680px) {
          .aip-section {
            padding: 3.5rem 1.1rem;
          }

          .aip-header {
            margin-bottom: 2.5rem;
          }

          .aip-timeline {
            grid-template-columns: 1fr;
            gap: 1.15rem;
          }

          .aip-step {
            display: grid;
            grid-template-columns: 48px minmax(0, 1fr);
            gap: 0.9rem;
            padding: 0;
            align-items: start;
          }

          .aip-step-marker {
            width: 46px;
            height: 46px;
            margin: 0;
            border-radius: 14px;
          }

          .aip-step-content {
            height: auto;
            min-height: 0;
            padding: 1.25rem 1.1rem 1.2rem;
          }

          .aip-step-content::before {
            left: 1.1rem;
            right: 1.1rem;
          }

          .aip-step-title {
            font-size: 1.2rem;
          }

          .aip-step-description {
            font-size: 0.88rem;
          }

          .aip-step-index {
            margin-top: 1rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aip-step-marker,
          .aip-step-content {
            transition: none;
          }
        }
      `}</style>

      <div className="aip-container">
        <div className="aip-header">
          <div className="badge-pill">
            <Workflow size={14} color="var(--brand-blue-600, #004593)" />
            <span>PRODUCTION METHODOLOGY</span>
          </div>

          <h2 className="aip-heading">
            Five-stage governed creative delivery
          </h2>

          <p className="aip-intro">
            Every engagement follows verified production checkpoints, ensuring
            creative quality, brand consistency, and predictable timelines.
          </p>
        </div>

        <div className="aip-timeline">
          {steps.map((st) => (
            <div className="aip-step" key={st.step}>
              <div className="aip-step-marker">
                <span className="aip-step-number">{st.step}</span>
              </div>

              <div className="aip-step-content">
                <h3 className="aip-step-title">{st.title}</h3>

                <p className="aip-step-description">{st.description}</p>

                <span className="aip-step-index">
                  <CheckCircle2
                    size={12}
                    style={{
                      display: 'inline',
                      verticalAlign: 'middle',
                      marginRight: '5px',
                      color: '#3e8f2a',
                    }}
                  />
                  Production stage
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};