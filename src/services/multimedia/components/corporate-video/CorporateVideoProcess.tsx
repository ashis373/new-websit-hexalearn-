
import React from 'react';
import { Workflow, ArrowRight, CheckCircle2 } from 'lucide-react';

export const CorporateVideoProcess: React.FC = () => {
  const steps = [
    {
      step: "01",
      title: "Brief",
      description: "Define the communication purpose, target audience, core messages, filming logistics, and timeline."
    },
    {
      step: "02",
      title: "Plan",
      description: "Develop the concept, script, storyboard, shoot schedule, crew coordination, and location call sheets."
    },
    {
      step: "03",
      title: "Produce",
      description: "Execute professional 4K cinema filming with certified directors, lighting technicians, and audio engineers."
    },
    {
      step: "04",
      title: "Edit",
      description: "Refine footage with precision pacing, DaVinci Resolve color grading, motion lower-thirds, and sound design."
    },
    {
      step: "05",
      title: "Deliver",
      description: "Prepare approved videos in required broadcast formats, aspect ratios, and web/LMS encodings."
    }
  ];

  return (
    <section className="corporate-process">
      <style>{`
        .corporate-process {
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #fff;
          border-bottom: 1px solid #e2e8f0;
          font-family: var(--font-sans, 'Inter', sans-serif);
        }

        .corporate-process *,
        .corporate-process *::before,
        .corporate-process *::after {
          box-sizing: border-box;
        }

        .corporate-process__container {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
        }

        .corporate-process__header {
          max-width: 820px;
          margin: 0 auto 4.5rem;
          text-align: center;
        }

        .corporate-process__badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin: 0 auto .85rem;
        }

        .corporate-process__header h2 {
          margin: 0 auto .85rem;
          color: var(--brand-navy-950, #001238);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -.025em;
        }

        .corporate-process__header p {
          max-width: 780px;
          margin: 0 auto;
          color: var(--text-secondary, #334155);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* Horizontal timeline */
        .corporate-process__timeline {
          position: relative;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 0;
        }

        .corporate-process__track {
          position: absolute;
          top: 29px;
          right: 10%;
          left: 10%;
          height: 2px;
          background: #dce6ed;
        }

        .corporate-process__track-progress {
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            #67C84A 0%,
            #3E8F2A 55%,
            #00D2D4 100%
          );
          transform-origin: left;
          animation: corporateTrackReveal 1.5s ease-out both;
        }

        .corporate-process__step {
          position: relative;
          min-width: 0;
          padding: 0 1.1rem;
        }

        .corporate-process__marker-wrap {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .corporate-process__marker {
          display: flex;
          width: 60px;
          height: 60px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(103, 200, 74, .45);
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 0 7px #fff, 0 7px 20px rgba(0, 18, 56, .08);
          color: #3E8F2A;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1.05rem;
          font-weight: 800;
          transition: background .25s ease, color .25s ease, transform .25s ease;
        }

        .corporate-process__step:hover .corporate-process__marker {
          color: #fff;
          background: #001238;
          border-color: #67C84A;
          transform: translateY(-4px);
        }

        .corporate-process__content {
          padding-top: .1rem;
        }

        .corporate-process__stage {
          display: block;
          margin-bottom: .55rem;
          color: #3E8F2A;
          font-size: .72rem;
          font-weight: 800;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .corporate-process__content h3 {
          margin: 0 0 .65rem;
          color: #001238;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.2rem, 1.7vw, 1.45rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -.01em;
        }

        .corporate-process__content p {
          margin: 0;
          color: #475569;
          font-size: .875rem;
          line-height: 1.7;
        }

        .corporate-process__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-top: 3.5rem;
          padding: 1.15rem 1.4rem;
          border: 1px solid #dce8e9;
          border-radius: 12px;
          background: linear-gradient(
            100deg,
            rgba(103, 200, 74, .07),
            rgba(0, 210, 212, .06)
          );
        }

        .corporate-process__footer-label {
          display: flex;
          align-items: center;
          gap: .7rem;
          color: #001238;
          font-size: .875rem;
          font-weight: 700;
        }

        .corporate-process__footer-label svg {
          flex-shrink: 0;
          color: #3E8F2A;
        }

        .corporate-process__footer-note {
          color: #64748b;
          font-size: .78rem;
          font-weight: 600;
          text-align: right;
        }

        @keyframes corporateTrackReveal {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        @media (max-width: 1000px) {
          .corporate-process__timeline {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 3rem;
          }

          .corporate-process__track {
            display: none;
          }

          .corporate-process__step {
            padding: 0 1rem;
          }

          .corporate-process__marker-wrap {
            justify-content: flex-start;
            margin-bottom: 1.4rem;
          }

          .corporate-process__marker {
            box-shadow: 0 0 0 5px #fff, 0 7px 20px rgba(0, 18, 56, .08);
          }
        }

        @media (max-width: 650px) {
          .corporate-process {
            padding: 3.5rem 1.1rem;
          }

          .corporate-process__header {
            margin-bottom: 2.8rem;
            text-align: left;
          }

          .corporate-process__badge {
            margin-left: 0;
          }

          .corporate-process__header h2,
          .corporate-process__header p {
            margin-left: 0;
          }

          .corporate-process__timeline {
            display: flex;
            flex-direction: column;
            gap: 0;
          }

          .corporate-process__step {
            display: grid;
            grid-template-columns: 48px minmax(0, 1fr);
            gap: 1rem;
            padding: 0 0 2rem;
          }

          .corporate-process__marker-wrap {
            position: relative;
            justify-content: flex-start;
            margin: 0;
          }

          .corporate-process__marker-wrap::after {
            position: absolute;
            top: 48px;
            bottom: -2rem;
            left: 22px;
            width: 2px;
            background: linear-gradient(
              to bottom,
              #67C84A,
              #00D2D4
            );
            content: "";
          }

          .corporate-process__step:last-child .corporate-process__marker-wrap::after {
            display: none;
          }

          .corporate-process__marker {
            width: 46px;
            height: 46px;
            font-size: .9rem;
            box-shadow: none;
          }

          .corporate-process__content {
            padding-top: .15rem;
          }

          .corporate-process__content h3 {
            font-size: 1.25rem;
          }

          .corporate-process__content p {
            font-size: .9rem;
          }

          .corporate-process__footer {
            align-items: flex-start;
            flex-direction: column;
            gap: .45rem;
            margin-top: 1rem;
            padding: 1rem;
          }

          .corporate-process__footer-note {
            text-align: left;
            padding-left: 1.9rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .corporate-process__track-progress {
            animation: none;
          }

          .corporate-process__marker {
            transition: none;
          }
        }
      `}</style>

      <div className="corporate-process__container">
        <header className="corporate-process__header">
          <div className="badge-pill corporate-process__badge">
            <Workflow size={14} color="var(--brand-blue-600, #004593)" />
            <span>PRODUCTION METHODOLOGY</span>
          </div>

          <h2>Five-stage governed creative delivery</h2>

          <p>
            Every engagement follows verified production checkpoints, ensuring creative quality, brand consistency, and predictable timelines.
          </p>
        </header>

        <div className="corporate-process__timeline">
          <div className="corporate-process__track">
            <div className="corporate-process__track-progress" />
          </div>

          {steps.map((st) => (
            <article className="corporate-process__step" key={st.step}>
              <div className="corporate-process__marker-wrap">
                <div className="corporate-process__marker">
                  {st.step}
                </div>
              </div>

              <div className="corporate-process__content">
                <span className="corporate-process__stage">
                  Production stage {st.step}
                </span>

                <h3>{st.title}</h3>

                <p>{st.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="corporate-process__footer">
          <div className="corporate-process__footer-label">
            <CheckCircle2 size={18} />
            Quality checkpoints throughout production
          </div>
          <div className="corporate-process__footer-note">
            From initial brief to final approved delivery
          </div>
        </div>
      </div>
    </section>
  );
};
