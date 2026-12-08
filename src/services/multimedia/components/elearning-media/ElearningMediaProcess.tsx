
import React from 'react';
import {
  Search,
  Compass,
  Clapperboard,
  ScanEye,
  PackageCheck,
  Workflow,
} from 'lucide-react';

export const ElearningMediaProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Understand',
      description:
        'Review learning objectives, target learner demographics, course structure, and LMS delivery environments.',
      icon: Search,
      detail: 'Learning context',
      color: '#67C84A',
    },
    {
      step: '02',
      title: 'Plan',
      description:
        'Identify the most appropriate media types, visual styles, and asset requirements aligned with instructional goals.',
      icon: Compass,
      detail: 'Creative direction',
      color: '#00D2D4',
    },
    {
      step: '03',
      title: 'Produce',
      description:
        'Develop vector graphics, screen demonstrations, voiceover narration, and supporting interactive assets.',
      icon: Clapperboard,
      detail: 'Media development',
      color: '#67C84A',
    },
    {
      step: '04',
      title: 'Review',
      description:
        'Validate technical accuracy, WCAG, ADA, and 508 compliance, and visual consistency with the course.',
      icon: ScanEye,
      detail: 'Quality assurance',
      color: '#00D2D4',
    },
    {
      step: '05',
      title: 'Deliver',
      description:
        'Supply approved media in optimized, lightweight formats engineered for the target learning platform.',
      icon: PackageCheck,
      detail: 'Platform ready',
      color: '#67C84A',
    },
  ];

  return (
    <section className="media-process">
      <style>{`
        .media-process {
          --mp-navy: #001238;
          --mp-green: #67C84A;
          --mp-cyan: #00D2D4;
          position: relative;
          padding: clamp(3.5rem, 5.5vw, 5rem) 1.5rem;
          background: #fff;
          overflow: hidden;
          border-bottom: 1px solid #e7edf2;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .media-process * {
          box-sizing: border-box;
        }

        .mp-container {
          max-width: 1280px;
          margin: 0 auto;
          position: relative;
        }

        .mp-header {
          text-align: center;
          max-width: 820px;
          margin: 0 auto 4rem;
        }

        .mp-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border: 1px solid #dce9e0;
          border-radius: 100px;
          background: #f5faf3;
          color: #347b2b;
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }

        .mp-header h2 {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -.025em;
          color: var(--mp-navy);
          margin: 0 0 .85rem;
        }

        .mp-header p {
          max-width: 780px;
          margin: 0 auto;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
          color: #475569;
        }

        /* Journey line */

        .mp-journey {
          position: relative;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 0;
          padding-top: 12px;
        }

        .mp-track {
          position: absolute;
          top: 43px;
          left: 9.8%;
          right: 9.8%;
          height: 2px;
          background: #dce6e9;
          overflow: hidden;
        }

        .mp-track-fill {
          position: absolute;
          inset: 0;
          width: 100%;
          background: linear-gradient(
            90deg,
            #67C84A,
            #00D2D4,
            #67C84A
          );
          transform-origin: left;
          animation: mpTrack 2s ease-out both;
        }

        .mp-step {
          position: relative;
          min-width: 0;
          padding: 0 13px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          animation: mpStepReveal .7s both;
        }

        .mp-step:nth-of-type(2) { animation-delay: .1s; }
        .mp-step:nth-of-type(3) { animation-delay: .2s; }
        .mp-step:nth-of-type(4) { animation-delay: .3s; }
        .mp-step:nth-of-type(5) { animation-delay: .4s; }
        .mp-step:nth-of-type(6) { animation-delay: .5s; }

        .mp-node-wrap {
          height: 64px;
          width: 64px;
          display: grid;
          place-items: center;
          position: relative;
          z-index: 2;
          margin-bottom: 25px;
          background: #fff;
          border-radius: 50%;
        }

        .mp-node {
          width: 52px;
          height: 52px;
          border-radius: 17px;
          display: grid;
          place-items: center;
          background: #f3f9f1;
          color: #3e8f2a;
          border: 1px solid #d6e9d0;
          box-shadow: 0 5px 18px rgba(0,18,56,.07);
          transition: transform .35s ease, box-shadow .35s ease;
          position: relative;
        }

        .mp-step:nth-child(even) .mp-node {
          background: #eefafa;
          color: #078b91;
          border-color: #cceced;
        }

        .mp-step:hover .mp-node {
          transform: translateY(-5px) rotate(-5deg);
          box-shadow: 0 12px 25px rgba(0,18,56,.13);
        }

        .mp-node::after {
          content: '';
          position: absolute;
          inset: -6px;
          border-radius: 22px;
          border: 1px solid rgba(103,200,74,.28);
          animation: mpNodePulse 3s ease-in-out infinite;
        }

        .mp-step:nth-child(even) .mp-node::after {
          border-color: rgba(0,210,212,.28);
          animation-delay: .8s;
        }

        .mp-index {
          position: absolute;
          top: -10px;
          right: -12px;
          width: 21px;
          height: 21px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--mp-navy);
          color: white;
          font-size: 9px;
          font-weight: 800;
          border: 2px solid #fff;
        }

        .mp-detail {
          font-size: .68rem;
          font-weight: 800;
          letter-spacing: .09em;
          color: #498b3b;
          text-transform: uppercase;
          margin-bottom: 9px;
        }

        .mp-step:nth-child(even) .mp-detail {
          color: #078b91;
        }

        .mp-step h3 {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.1rem, 1.7vw, 1.35rem);
          font-weight: 800;
          letter-spacing: -.025em;
          line-height: 1.3;
          color: var(--mp-navy);
          margin: 0 0 11px;
        }

        .mp-step p {
          max-width: 215px;
          font-size: .85rem;
          line-height: 1.65;
          color: #536174;
          margin: 0;
        }

        .mp-step-bottom {
          width: 100%;
          margin-top: 22px;
          height: 3px;
          border-radius: 10px;
          background: #e8eef0;
          overflow: hidden;
        }

        .mp-step-bottom span {
          display: block;
          width: 0;
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(90deg, #67C84A, #00D2D4);
          transition: width .6s ease;
        }

        .mp-step:hover .mp-step-bottom span {
          width: 100%;
        }

        /* Closing delivery strip */

        .mp-delivery {
          margin-top: 3.8rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 17px 22px;
          border-radius: 12px;
          background: linear-gradient(105deg, #001238, #092b43);
          position: relative;
          overflow: hidden;
        }

        .mp-delivery::after {
          content: '';
          position: absolute;
          width: 240px;
          height: 240px;
          right: 10%;
          top: -170px;
          border-radius: 50%;
          background: rgba(103,200,74,.2);
          filter: blur(35px);
          pointer-events: none;
        }

        .mp-delivery-left {
          display: flex;
          align-items: center;
          gap: 13px;
          position: relative;
          z-index: 1;
        }

        .mp-delivery-icon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border-radius: 11px;
          background: rgba(103,200,74,.14);
          border: 1px solid rgba(103,200,74,.3);
          display: grid;
          place-items: center;
          color: #8ce36f;
        }

        .mp-delivery-title {
          font-size: .9rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 3px;
        }

        .mp-delivery-subtitle {
          font-size: .76rem;
          color: #a9bfd1;
        }

        .mp-delivery-end {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #a5e98b;
          font-size: .77rem;
          font-weight: 700;
          position: relative;
          z-index: 1;
          white-space: nowrap;
        }

        .mp-delivery-end svg {
          animation: mpArrow 1.8s ease-in-out infinite;
        }

        @keyframes mpTrack {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        @keyframes mpStepReveal {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes mpNodePulse {
          0%, 100% { transform: scale(1); opacity: .65; }
          50% { transform: scale(1.1); opacity: .2; }
        }

        @keyframes mpArrow {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }

        @media (max-width: 900px) {
          .mp-journey {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 40px;
          }

          .mp-track { display: none; }

          .mp-step {
            padding: 0 14px;
          }
        }

        @media (max-width: 600px) {
          .media-process {
            padding-left: 1.1rem;
            padding-right: 1.1rem;
          }

          .mp-header {
            margin-bottom: 2.8rem;
          }

          .mp-journey {
            display: flex;
            flex-direction: column;
            gap: 0;
            padding: 0;
          }

          .mp-step {
            display: grid;
            grid-template-columns: 58px minmax(0, 1fr);
            column-gap: 16px;
            align-items: start;
            text-align: left;
            padding: 0 0 30px;
            animation: none;
          }

          .mp-node-wrap {
            width: 58px;
            height: 58px;
            margin: 0;
            grid-row: 1 / span 4;
          }

          .mp-node {
            width: 46px;
            height: 46px;
            border-radius: 14px;
          }

          .mp-node::after {
            border-radius: 19px;
          }

          .mp-step h3 {
            margin: 0 0 7px;
            font-size: 1.2rem;
          }

          .mp-detail {
            margin: 1px 0 6px;
            font-size: .66rem;
          }

          .mp-step p {
            max-width: none;
            font-size: .87rem;
          }

          .mp-step-bottom {
            grid-column: 2;
            margin-top: 13px;
            height: 2px;
          }

          .mp-step:not(:last-child)::after {
            content: '';
            position: absolute;
            top: 55px;
            left: 28px;
            width: 1px;
            height: calc(100% - 55px);
            background: linear-gradient(to bottom, #b6d9a8, #dce9ec);
          }

          .mp-delivery {
            margin-top: 1rem;
            padding: 16px;
            align-items: flex-start;
          }
        }

        @media (max-width: 390px) {
          .mp-delivery {
            flex-direction: column;
            gap: 13px;
          }

          .mp-delivery-end {
            margin-left: 51px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .media-process *,
          .media-process *::before,
          .media-process *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="mp-container">
        <header className="mp-header">
          <div className="mp-eyebrow">
            <Workflow size={14} />
            <span>PRODUCTION METHODOLOGY</span>
          </div>

          <h2>Five-stage governed creative delivery</h2>

          <p>
            Every engagement follows verified production checkpoints,
            ensuring creative quality, brand consistency, and predictable timelines.
          </p>
        </header>

        <div className="mp-journey">
          <div className="mp-track">
            <div className="mp-track-fill" />
          </div>

          {steps.map((st) => {
            const Icon = st.icon;

            return (
              <article className="mp-step" key={st.step}>
                <div className="mp-node-wrap">
                  <div className="mp-node">
                    <Icon size={22} strokeWidth={1.8} />
                    <span className="mp-index">{st.step}</span>
                  </div>
                </div>

                <div className="mp-detail">{st.detail}</div>

                <h3>{st.title}</h3>

                <p>{st.description}</p>

                <div className="mp-step-bottom">
                  <span />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mp-delivery">
          <div className="mp-delivery-left">
            <div className="mp-delivery-icon">
              <PackageCheck size={20} />
            </div>

            <div>
              <div className="mp-delivery-title">
                Ready for the learning experience
              </div>
              <div className="mp-delivery-subtitle">
                Reviewed, optimized, and prepared for LMS deployment.
              </div>
            </div>
          </div>

          <div className="mp-delivery-end">
            Final media delivery
          </div>
        </div>
      </div>
    </section>
  );
};
