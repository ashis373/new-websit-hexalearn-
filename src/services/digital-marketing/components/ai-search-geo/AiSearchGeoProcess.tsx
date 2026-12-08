
import React from 'react';
import {
  ScanSearch,
  Network,
  Layers3,
  ShieldCheck,
  Activity,
} from 'lucide-react';

export const AiSearchGeoProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Assess',
      desc: 'Review existing content, brand visibility, search presence, and target topics.',
      icon: ScanSearch,
    },
    {
      num: '02',
      title: 'Map',
      desc: 'Identify important entities, questions, audience needs, and content opportunities.',
      icon: Network,
    },
    {
      num: '03',
      title: 'Structure',
      desc: 'Improve content organization, semantic clarity, and relevant structured data.',
      icon: Layers3,
    },
    {
      num: '04',
      title: 'Strengthen',
      desc: 'Develop useful supporting content and consistent brand information.',
      icon: ShieldCheck,
    },
    {
      num: '05',
      title: 'Monitor',
      desc: 'Review visibility across selected platforms and refine the strategy as discovery behavior evolves.',
      icon: Activity,
    },
  ];

  return (
    <section className="aigeo-process">

      {/* BACKGROUND EFFECTS */}
      <div className="aigeo-grid" />
      <div className="aigeo-glow aigeo-glow-one" />
      <div className="aigeo-glow aigeo-glow-two" />

      <div className="aigeo-container">

        {/* SECTION HEADING */}
        <header className="aigeo-heading">

          <div className="aigeo-eyebrow">
            <ShieldCheck size={14} />
            <span>EXECUTION METHODOLOGY</span>
          </div>

          <h2>
            Build a discovery strategy for an
             evolving search landscape
          </h2>

          <p>
            We focus on making your digital information clear, consistent,
            and useful for both people and AI-driven discovery systems.
          </p>

        </header>

        {/* PROCESS TIMELINE */}
        <div className="aigeo-timeline">

          {/* CONNECTING LINE */}
          <div className="aigeo-track">
            <div className="aigeo-track-progress" />
          </div>

          {/* PROCESS STEPS */}
          <div className="aigeo-steps">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  className="aigeo-step"
                  key={step.num}
                >

                  {/* ICON MARKER */}
                  <div className="aigeo-marker">

                    <div className="aigeo-icon-circle">
                      <Icon
                        size={23}
                        strokeWidth={1.8}
                      />
                    </div>

                    <span className="aigeo-number">
                      {step.num}
                    </span>

                  </div>

                  {/* STEP CONTENT */}
                  <div className="aigeo-content">

                    <span className="aigeo-phase">
                      PHASE {step.num}
                    </span>

                    <h3>{step.title}</h3>

                    <p>{step.desc}</p>

                  </div>

                </article>
              );
            })}

          </div>
        </div>

        {/* FOOTER STATEMENT */}
        <footer className="aigeo-footer">

          <div className="aigeo-footer-line" />

          <div className="aigeo-footer-text">
            <span className="aigeo-footer-dot" />

            <p>
              A continuous optimization cycle — from understanding your
              brand to improving its visibility across AI search.
            </p>
          </div>

          <div className="aigeo-footer-line" />

        </footer>

      </div>

      <style>{`

        /* =====================================
           MAIN SECTION
        ===================================== */

        .aigeo-process {
          --aigeo-green: #67C84A;
          --aigeo-light-green: #80D267;
          --aigeo-cyan: #00D2D4;
          --aigeo-navy: #000c22;
          --aigeo-muted: #A6B5C7;

          position: relative;
          isolation: isolate;
          overflow: hidden;
          width: 100%;
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;

          background: var(--aigeo-navy);
          color: #fff;

          box-sizing: border-box;
        }

        .aigeo-process *,
        .aigeo-process *::before,
        .aigeo-process *::after {
          box-sizing: border-box;
        }

        /* =====================================
           BACKGROUND
        ===================================== */

        .aigeo-grid {
          position: absolute;
          inset: 0;
          z-index: -2;
          pointer-events: none;

          background-image:
            linear-gradient(
              rgba(137,169,197,.045) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(137,169,197,.045) 1px,
              transparent 1px
            );

          background-size: 48px 48px;

          mask-image: linear-gradient(
            to bottom,
            transparent,
            #000 15%,
            #000 85%,
            transparent
          );
        }

        .aigeo-glow {
          position: absolute;
          z-index: -1;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: .12;
          pointer-events: none;
        }

        .aigeo-glow-one {
          top: -250px;
          left: 5%;
          background: #247D56;
        }

        .aigeo-glow-two {
          right: -220px;
          bottom: -250px;
          background: #087E9D;
        }

        .aigeo-container {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        /* =====================================
           HEADING
        ===================================== */

        .aigeo-heading {
          max-width: 820px;
          margin: 0 auto 5rem;
          text-align: center;
        }

        .aigeo-eyebrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;

          padding: 7px 13px;
          margin-bottom: 18px;

          border: 1px solid rgba(103,200,74,.35);
          border-radius: 50px;

          background: rgba(103,200,74,.09);
          color: var(--aigeo-green);

          font-size: 0.8rem;
          font-weight: 750;
          letter-spacing: .07em;
        }

        .aigeo-heading h2 {
          margin: 0 0 16px;

          color: #fff;
          font-family: var(
            --font-heading,
            "Plus Jakarta Sans",
            sans-serif
          );

          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -.035em;
        }

        .aigeo-heading h2 span {
          color: var(--aigeo-light-green);
        }

        .aigeo-heading > p {
          max-width: 760px;
          margin: 0 auto;

          color: var(--aigeo-muted);
          font-family: var(--font-sans, "Inter", sans-serif);

          font-size: 18px;
          line-height: 1.7;
        }

        /* =====================================
           TIMELINE
        ===================================== */

        .aigeo-timeline {
          position: relative;
          width: 100%;
        }

        .aigeo-steps {
          position: relative;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 24px;
          width: 100%;
        }

        /* =====================================
           CONNECTING LINE
        ===================================== */

        .aigeo-track {
          position: absolute;

          /* Exactly through icon centers */
          top: 36px;
          left: 10%;
          right: 10%;

          height: 1px;

          background: rgba(151,183,207,.25);

          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .aigeo-track-progress {
          position: absolute;
          top: 0;
          left: 0;

          width: 30%;
          height: 100%;

          background: linear-gradient(
            90deg,
            transparent,
            var(--aigeo-green),
            var(--aigeo-cyan),
            transparent
          );

          box-shadow: 0 0 10px rgba(103,200,74,.6);

          animation: aigeo-line-flow 5s ease-in-out infinite;
        }

        @keyframes aigeo-line-flow {
          0% {
            transform: translateX(-110%);
          }

          100% {
            transform: translateX(440%);
          }
        }

        /* =====================================
           INDIVIDUAL STEP
        ===================================== */

        .aigeo-step {
          position: relative;
          z-index: 1;

          display: flex;
          flex-direction: column;
          align-items: center;

          min-width: 0;
          text-align: center;
        }

        /* =====================================
           ICON CIRCLE
        ===================================== */

        .aigeo-marker {
          position: relative;
          z-index: 2;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 72px !important;
          height: 72px !important;
          min-width: 72px;
          flex-shrink: 0;

          margin: 0 0 22px;

          border: 1px solid rgba(103,200,74,.42);
          border-radius: 50%;

          background: #061A30;

          box-shadow:
            0 0 0 7px var(--aigeo-navy),
            0 0 22px rgba(103,200,74,.06);

          transition:
            border-color .3s ease,
            box-shadow .3s ease;
        }

        .aigeo-step:hover .aigeo-marker {
          border-color: var(--aigeo-cyan);

          box-shadow:
            0 0 0 7px var(--aigeo-navy),
            0 0 22px rgba(0,210,212,.15);
        }

        .aigeo-icon-circle {
          display: flex;
          align-items: center;
          justify-content: center;

          width: 48px !important;
          height: 48px !important;

          border-radius: 50%;
          background: rgba(103,200,74,.12);

          color: var(--aigeo-light-green);

          transition: all .3s ease;
        }

        .aigeo-icon-circle svg {
          display: block;
          width: 23px;
          height: 23px;
          flex-shrink: 0;
        }

        .aigeo-step:hover .aigeo-icon-circle {
          background: rgba(103,200,74,.22);
          color: var(--aigeo-cyan);
          transform: scale(1.08);
        }

        /* =====================================
           NUMBER BADGE
        ===================================== */

        .aigeo-number {
          position: absolute;
          top: -7px;
          right: -7px;

          display: flex;
          align-items: center;
          justify-content: center;

          width: 24px !important;
          height: 24px !important;
          min-width: 24px;

          border: 3px solid var(--aigeo-navy);
          border-radius: 50%;

          background: var(--aigeo-green);
          color: #001238;

          font-size: 9px;
          font-weight: 850;
          line-height: 1;
        }

        /* =====================================
           STEP CONTENT
        ===================================== */

        .aigeo-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;

          width: 100%;
          min-width: 0;

          text-align: center;
        }

        .aigeo-phase {
          display: block;
          margin-bottom: 10px;

          color: var(--aigeo-light-green);

          font-size: 10px;
          font-weight: 800;
          letter-spacing: .12em;
          line-height: 1.4;
        }

        .aigeo-content h3 {
          width: 100%;
          margin: 0 0 9px;

          color: #fff;

          font-family: var(
            --font-heading,
            "Plus Jakarta Sans",
            sans-serif
          );

          font-size: clamp(1.15rem, 1.5vw, 1.4rem);
          font-weight: 750;
          line-height: 1.3;

          text-align: center;
        }

        .aigeo-content p {
          width: 100%;
          max-width: 235px;

          min-height: 100px;
          margin: 0 auto;

          color: #C2CEDC;

          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: 13px;
          line-height: 1.75;

          text-align: center;
        }

        /* =====================================
           FOOTER
        ===================================== */

        .aigeo-footer {
          display: flex;
          align-items: center;
          justify-content: center;

          gap: 20px;
          margin-top: 48px;
        }

        .aigeo-footer-line {
          flex: 1;
          height: 1px;

          background: linear-gradient(
            90deg,
            transparent,
            rgba(103,200,74,.25),
            transparent
          );
        }

        .aigeo-footer-text {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .aigeo-footer-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;

          border-radius: 50%;
          background: var(--aigeo-green);

          box-shadow: 0 0 10px rgba(103,200,74,.8);
        }

        .aigeo-footer-text p {
          margin: 0;

          color: #A6B5C7;
          font-size: 11px;
          line-height: 1.6;
          text-align: center;
        }

        /* =====================================
           TABLET
        ===================================== */

        @media (max-width: 1050px) {

          .aigeo-heading {
            margin-bottom: 4rem;
          }

          .aigeo-steps {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            column-gap: 25px;
            row-gap: 45px;
          }

          .aigeo-track {
            display: none;
          }

          .aigeo-content p {
            min-height: 85px;
          }

          .aigeo-footer {
            margin-top: 42px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 680px) {

          .aigeo-process {
            padding: 58px 0;
          }

          .aigeo-container {
            padding: 0 20px;
          }

          .aigeo-heading {
            margin-bottom: 44px;
            text-align: center;
          }

          .aigeo-heading h2 {
            font-size: clamp(27px, 7vw, 35px);
            line-height: 1.22;
          }

          .aigeo-heading > p {
            font-size: 14px;
          }

          .aigeo-steps {
            grid-template-columns: 1fr;
            gap: 36px;
          }

          .aigeo-track {
            display: none;
          }

          .aigeo-step {
            align-items: center;
            text-align: center;
          }

          .aigeo-marker {
            width: 66px !important;
            height: 66px !important;
            min-width: 66px;
            margin-bottom: 17px;
          }

          .aigeo-icon-circle {
            width: 44px !important;
            height: 44px !important;
          }

          .aigeo-icon-circle svg {
            width: 21px;
            height: 21px;
          }

          .aigeo-content {
            align-items: center;
            text-align: center;
          }

          .aigeo-phase {
            margin-bottom: 7px;
          }

          .aigeo-content h3 {
            font-size: 21px;
            margin-bottom: 8px;
            text-align: center;
          }

          .aigeo-content p {
            max-width: 320px;
            min-height: 0;
            font-size: 13px;
            text-align: center;
          }

          .aigeo-footer {
            margin-top: 38px;
            gap: 0;
          }

          .aigeo-footer-line {
            display: none;
          }

          .aigeo-footer-text {
            max-width: 340px;
            justify-content: center;
            text-align: center;
          }

          .aigeo-footer-text p {
            font-size: 11px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 380px) {

          .aigeo-container {
            padding: 0 16px;
          }

          .aigeo-heading h2 {
            font-size: 27px;
          }

          .aigeo-content p {
            max-width: 290px;
          }
        }

        /* ACCESSIBILITY */

        @media (prefers-reduced-motion: reduce) {
          .aigeo-process *,
          .aigeo-process *::before,
          .aigeo-process *::after {
            animation: none !important;
            transition: none !important;
          }
        }

      `}</style>
    </section>
  );
};
