import React from 'react';
import {
  Workflow,
  Search,
  Network,
  PanelsTopLeft,
  MousePointerClick,
  CheckCheck,
  CheckCircle2,
} from 'lucide-react';

export const UiUxDesignProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Discover',
      description:
        'Understand users, stakeholder objectives, user personas, and core functional requirements.',
      milestone: 'Research & requirements aligned',
      icon: Search,
      color: '#67C84A',
    },
    {
      step: '02',
      title: 'Structure',
      description:
        'Map user flows, information architecture, and organize content hierarchies for clarity.',
      milestone: 'Information architecture approved',
      icon: Network,
      color: '#00D2D4',
    },
    {
      step: '03',
      title: 'Design',
      description:
        'Develop wireframes and transition into polished, high-fidelity interface design concepts.',
      milestone: 'Interface direction approved',
      icon: PanelsTopLeft,
      color: '#70A7FF',
    },
    {
      step: '04',
      title: 'Prototype',
      description:
        'Connect key screens into interactive user journeys to validate workflows with stakeholders.',
      milestone: 'Interactive flows validated',
      icon: MousePointerClick,
      color: '#B39AFF',
    },
    {
      step: '05',
      title: 'Refine & handoff',
      description:
        'Incorporate user feedback and prepare pixel-perfect design specifications for development teams.',
      milestone: 'Development handoff complete',
      icon: CheckCheck,
      color: '#8FE078',
    },
  ];

  return (
    <section className="ux-process-section">
      <style>{`
        .ux-process-section {
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          overflow: hidden;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .ux-process-container {
          max-width: 1440px;
          margin: 0 auto;
        }

        .ux-process-heading {
          max-width: 820px;
          margin: 0 auto 4.5rem;
          text-align: center;
        }

        .ux-process-heading h2 {
          margin: 0 auto 0.85rem;
          color: #001238;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
        }

        .ux-process-heading p {
          max-width: 780px;
          margin: 0 auto;
          color: #475569;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* Five-stage process timeline */

        .ux-process-timeline {
          position: relative;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 1.15rem;
          isolation: isolate;
        }

        .ux-process-timeline::before {
          content: "";
          position: absolute;
          top: 34px;
          left: 10%;
          right: 10%;
          height: 2px;
          z-index: 0;
          background: linear-gradient(
            90deg,
            #67c84a 0%,
            #00d2d4 25%,
            #5488db 50%,
            #8b72d8 75%,
            #3e8f2a 100%
          );
          opacity: 0.65;
        }

        .ux-process-item {
          position: relative;
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .ux-process-marker {
          width: 68px;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 22px;
          background: #ffffff;
          border: 1px solid #dce5ed;
          box-shadow: 0 5px 18px rgba(0, 18, 56, 0.07);
          margin-bottom: 1.7rem;
          position: relative;
          z-index: 1;
          transition:
            transform 0.3s ease,
            box-shadow 0.3s ease;
        }

        .ux-process-marker::after {
          content: "";
          position: absolute;
          width: 11px;
          height: 11px;
          right: -5px;
          bottom: -5px;
          border-radius: 50%;
          background: var(--step-color);
          border: 3px solid #ffffff;
        }

        .ux-process-item:hover .ux-process-marker {
          transform: translateY(-5px);
          box-shadow: 0 12px 26px rgba(0, 18, 56, 0.12);
        }

        /* Dark gradient cards */

        .ux-process-content {
          position: relative;
          width: 100%;
          min-height: 275px;
          padding: 1.45rem;
          border-radius: 18px;
          cursor: default;
          overflow: hidden;

          background:
            radial-gradient(
              circle at 85% 85%,
              rgba(34, 197, 94, 0.22),
              transparent 65%
            ),
            linear-gradient(
              145deg,
              rgb(0, 60, 69) 0%,
              rgb(0, 43, 56) 48%,
              rgb(0, 20, 42) 100%
            );

          border: 1px solid rgba(103, 200, 74, 0.38);
          box-shadow: 0 18px 50px rgba(0, 0, 0, 0.18);

          display: flex;
          flex-direction: column;
          justify-content: space-between;

          transition:
            transform 0.3s,
            box-shadow 0.3s,
            border-color 0.3s;
        }

        .ux-process-content::before {
          content: "";
          position: absolute;
          top: -55px;
          right: -55px;
          width: 145px;
          height: 145px;
          border: 1px solid rgba(103, 200, 74, 0.13);
          border-radius: 50%;
          pointer-events: none;
        }

        .ux-process-content::after {
          content: "";
          position: absolute;
          top: -28px;
          right: -28px;
          width: 90px;
          height: 90px;
          border: 1px solid rgba(0, 210, 212, 0.13);
          border-radius: 50%;
          pointer-events: none;
        }

        .ux-process-item:hover .ux-process-content {
          transform: translateY(-4px);
          border-color: rgba(103, 200, 74, 0.75);
          box-shadow: 0 22px 55px rgba(0, 20, 42, 0.25);
        }

        .ux-process-stage {
          display: block;
          margin-bottom: 0.65rem;
          color: #8fe078;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          text-align: center;
        }

        .ux-process-content h3 {
          position: relative;
          z-index: 1;
          margin: 0 0 0.65rem;
          color: #ffffff;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.15rem, 1.45vw, 1.35rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -0.01em;
          text-align: center;
        }

        .ux-process-content p {
          position: relative;
          z-index: 1;
          margin: 0;
          color: #c4d5df;
          font-size: 0.89rem;
          line-height: 1.65;
          text-align: center;
        }

        .ux-process-milestone {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: auto;
          padding-top: 1.25rem;
          color: #e2f2e8;
          font-size: 0.76rem;
          font-weight: 700;
          line-height: 1.45;
          text-align: center;
        }

        .ux-process-milestone svg {
          flex-shrink: 0;
          color: #8fe078;
        }

        /* Outcome strip */

        .ux-process-bottom {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          margin: 2.5rem auto 0;
          color: #64748b;
          font-size: 0.8rem;
          font-weight: 700;
          text-align: center;
        }

        .ux-process-bottom-line {
          width: 34px;
          height: 1px;
          background: #cbd5e1;
        }

        .ux-process-bottom strong {
          color: #3e8f2a;
        }

        /* Tablet */

        @media (max-width: 1100px) {
          .ux-process-timeline {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 2.5rem;
          }

          .ux-process-timeline::before {
            display: none;
          }

          .ux-process-content {
            min-height: 245px;
          }
        }

        /* Mobile */

        @media (max-width: 700px) {
          .ux-process-section {
            padding-left: 1.1rem;
            padding-right: 1.1rem;
          }

          .ux-process-heading {
            margin-bottom: 2.8rem;
          }

          .ux-process-timeline {
            grid-template-columns: 1fr;
            gap: 1.35rem;
            padding-left: 0.2rem;
          }

          .ux-process-timeline::before {
            display: block;
            top: 34px;
            bottom: 35px;
            left: 33px;
            right: auto;
            width: 2px;
            height: auto;
            background: linear-gradient(
              180deg,
              #67c84a,
              #00d2d4,
              #5488db,
              #8b72d8,
              #3e8f2a
            );
          }

          .ux-process-item {
            display: grid;
            grid-template-columns: 68px minmax(0, 1fr);
            gap: 1rem;
            align-items: start;
          }

          .ux-process-marker {
            margin-bottom: 0;
            z-index: 1;
          }

          .ux-process-content {
            min-height: 0;
            padding: 1.25rem;
            text-align: left;
          }

          .ux-process-stage {
            text-align: left;
          }

          .ux-process-content h3 {
            text-align: left;
          }

          .ux-process-content p {
            text-align: left;
          }

          .ux-process-milestone {
            padding-top: 1rem;
            justify-content: flex-start;
          }

          .ux-process-bottom {
            margin-top: 2rem;
            font-size: 0.73rem;
          }
        }

        /* Small mobile */

        @media (max-width: 380px) {
          .ux-process-item {
            grid-template-columns: 54px minmax(0, 1fr);
            gap: 0.75rem;
          }

          .ux-process-marker {
            width: 54px;
            height: 54px;
            border-radius: 17px;
          }

          .ux-process-timeline::before {
            left: 26px;
            top: 27px;
          }

          .ux-process-content {
            padding: 1rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ux-process-marker,
          .ux-process-content {
            transition: none;
          }
        }
      `}</style>

      <div className="ux-process-container">
        <header className="ux-process-heading">
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Workflow size={14} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.4} />
            <span>PRODUCTION METHODOLOGY</span>
          </div>

          <h2>From user insight to development-ready design</h2>

          <p>
            A structured UX process that turns research into intuitive
            experiences, validates every interaction, and prepares
            consistent designs for development.
          </p>
        </header>

        <div className="ux-process-timeline">
          {steps.map((st) => {
            const Icon = st.icon;

            return (
              <article
                className="ux-process-item"
                key={st.step}
                style={{ '--step-color': st.color } as React.CSSProperties}
              >
                <div className="ux-process-marker">
                  <Icon
                    size={25}
                    color={st.color}
                    strokeWidth={1.8}
                  />
                </div>

                <div className="ux-process-content">
                  <div>
                    <span className="ux-process-stage">
                      Stage {st.step}
                    </span>

                    <h3>{st.title}</h3>

                    <p>{st.description}</p>
                  </div>

                  <div className="ux-process-milestone">
                    <CheckCircle2 size={15} />
                    <span>{st.milestone}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="ux-process-bottom">
          <span className="ux-process-bottom-line" />
          <span>
            <strong>Outcome:</strong> A validated, development-ready user experience
          </span>
          <span className="ux-process-bottom-line" />
        </div>
      </div>
    </section>
  );
};
