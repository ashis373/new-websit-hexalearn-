
import React from 'react';
import { CheckCircle2, ArrowUpRight, ShieldCheck } from 'lucide-react';

export const ContentStrategyProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'Understand your audience, industry, subject expertise, and business goals.',
      deliverable: 'Stakeholder interviews & audience intelligence brief'
    },
    {
      num: '02',
      title: 'Strategize',
      desc: 'Define content themes, formats, messaging, and editorial priorities.',
      deliverable: 'Comprehensive editorial calendar & pillar roadmap'
    },
    {
      num: '03',
      title: 'Develop',
      desc: 'Create content using approved inputs, research, and subject matter expertise.',
      deliverable: 'SME-reviewed long-form drafts & visual assets'
    },
    {
      num: '04',
      title: 'Optimize',
      desc: 'Refine content for readability, search relevance, consistency, and audience value.',
      deliverable: 'Search intent optimization & executive copy polish'
    },
    {
      num: '05',
      title: 'Distribute & improve',
      desc: 'Support content distribution and evaluate engagement and performance.',
      deliverable: 'Repurposing distribution queue & lead attribution audit'
    }
  ];

  return (
    <section className="content-process-section">
      <style>{`
        .content-process-section {
          background: #000c22;
          color: #ffffff;
          padding: clamp(4rem, 6vw, 6rem) 0;
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        .content-process-section *,
        .content-process-section *::before,
        .content-process-section *::after {
          box-sizing: border-box;
        }

        .content-process-section .process-grid {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          opacity: 0.2;
          background-image:
            linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: linear-gradient(
            to bottom,
            transparent,
            black 20%,
            black 80%,
            transparent
          );
        }

        .content-process-section .process-glow {
          position: absolute;
          width: 620px;
          height: 420px;
          top: 20%;
          left: 50%;
          transform: translateX(-50%);
          background: radial-gradient(
            ellipse,
            rgba(103, 200, 74, 0.09),
            rgba(0, 210, 212, 0.035) 45%,
            transparent 72%
          );
          pointer-events: none;
          z-index: -1;
        }

        .content-process-section .process-container {
          width: 100%;
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
          position: relative;
          z-index: 1;
        }

        /* Section heading */

        .content-process-section .process-heading {
          max-width: 800px;
          margin: 0 auto clamp(3rem, 5vw, 4.5rem);
          text-align: center;
        }

        .content-process-section .process-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.9rem;
          border: 1px solid rgba(103, 200, 74, 0.35);
          border-radius: 999px;
          background: rgba(103, 200, 74, 0.1);
          color: #67C84A;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          margin-bottom: 1.15rem;
        }

        .content-process-section .process-heading h2 {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.025em;
          color: #ffffff;
          margin: 0 0 1rem;
        }

        .content-process-section .process-heading p {
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
          color: #94a3b8;
          margin: 0;
        }

        /* Timeline */

        .content-process-section .process-timeline {
          position: relative;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 0;
          padding-top: 0.2rem;
        }

        .content-process-section .timeline-track {
          position: absolute;
          top: 24px;
          left: calc(1.1rem + 24px);
          width: 80%;
          height: 1px;
          background: rgba(148, 163, 184, 0.25);
          overflow: hidden;
        }

        .content-process-section .timeline-progress {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, #67C84A, #00D2D4);
          transform-origin: left;
          animation: contentTimelineReveal 1.8s ease-out both;
        }

        .content-process-section .process-step {
          position: relative;
          min-width: 0;
          padding: 0 1.1rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .content-process-section .process-node {
          position: relative;
          z-index: 2;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          border: 1px solid rgba(103, 200, 74, 0.65);
          border-radius: 50%;
          background: #000c22;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #67C84A;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 0.82rem;
          font-weight: 800;
          box-shadow: 0 0 0 7px rgba(0, 12, 34, 0.95);
          transition: all 0.3s ease;
        }

        .content-process-section .process-step:hover .process-node {
          background: #67C84A;
          color: #000c22;
          border-color: #67C84A;
          box-shadow:
            0 0 0 7px rgba(0, 12, 34, 0.95),
            0 0 24px rgba(103, 200, 74, 0.3);
          transform: scale(1.08);
        }

        /* Equal-height content area keeps deliverables aligned */

        .content-process-section .process-step-content {
          width: 100%;
          padding-top: 1.8rem;
          display: flex;
          flex-direction: column;
          min-height: 310px;
        }

        .content-process-section .process-step h3 {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1rem, 1.25vw, 1.2rem);
          font-weight: 700;
          line-height: 1.4;
          color: #ffffff;
          margin: 0 0 0.75rem;
          min-height: 2.7rem;
        }

        .content-process-section .process-step-description {
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: 0.95rem;
          line-height: 1.65;
          color: #cbd5e1;
          margin: 0;
        }

        .content-process-section .process-deliverable {
          margin-top: auto;
          padding-top: 1rem;
          min-height: 88px;
          border-top: 1px solid rgba(148, 163, 184, 0.22);
          display: flex;
          align-items: flex-start;
          gap: 0.55rem;
          color: #ffffff;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: 0.88rem;
          line-height: 1.55;
          transition: border-color 0.3s ease;
        }

        .content-process-section .process-step:hover .process-deliverable {
          border-color: rgba(103, 200, 74, 0.55);
        }

        .content-process-section .process-deliverable svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: #67C84A;
        }

        /* Bottom label */

        .content-process-section .process-bottom-line {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          margin-top: 3.5rem;
          color: #64748b;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .content-process-section .process-bottom-line::before,
        .content-process-section .process-bottom-line::after {
          content: '';
          width: 36px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #67C84A);
        }

        .content-process-section .process-bottom-line::after {
          transform: rotate(180deg);
        }

        .content-process-section .process-bottom-line svg {
          color: #67C84A;
        }

        /* Animation */

        @keyframes contentTimelineReveal {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        /* Tablet */

        @media (max-width: 1024px) {
          .content-process-section .process-timeline {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            row-gap: 3rem;
          }

          .content-process-section .timeline-track {
            display: none;
          }

          .content-process-section .process-step {
            padding: 0 1rem;
          }

          .content-process-section .process-step-content {
            min-height: 300px;
          }

          .content-process-section .process-step h3 {
            min-height: auto;
          }
        }

        /* Mobile */

        @media (max-width: 640px) {
          .content-process-section {
            padding: 3.5rem 0;
          }

          .content-process-section .process-container {
            padding: 0 1.25rem;
          }

          .content-process-section .process-heading {
            text-align: left;
            margin-bottom: 2.75rem;
          }

          .content-process-section .process-timeline {
            display: flex;
            flex-direction: column;
            gap: 0;
          }

          .content-process-section .process-step {
            display: grid;
            grid-template-columns: 48px minmax(0, 1fr);
            column-gap: 1.2rem;
            padding: 0 0 2.5rem;
          }

          .content-process-section .process-step:not(:last-child)::after {
            content: '';
            position: absolute;
            left: 23px;
            top: 48px;
            bottom: 0;
            width: 1px;
            background: linear-gradient(
              to bottom,
              rgba(103, 200, 74, 0.65),
              rgba(0, 210, 212, 0.12)
            );
          }

          .content-process-section .process-node {
            grid-column: 1;
            grid-row: 1;
            width: 46px;
            height: 46px;
          }

          .content-process-section .process-step-content {
            grid-column: 2;
            grid-row: 1;
            min-height: auto;
            padding-top: 0.25rem;
          }

          .content-process-section .process-step h3 {
            margin-bottom: 0.55rem;
          }

          .content-process-section .process-deliverable {
            margin-top: 1rem;
            min-height: auto;
            padding-top: 0.8rem;
          }

          .content-process-section .process-bottom-line {
            margin-top: 0.5rem;
            font-size: 0.65rem;
            letter-spacing: 0.08em;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .content-process-section *,
          .content-process-section *::before,
          .content-process-section *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="process-grid" />
      <div className="process-glow" />

      <div className="process-container">
        <div className="process-heading">
          <div className="badge-pill dark" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>EXECUTION METHODOLOGY</span>
          </div>

          <h2>A consistent framework for content development</h2>

          <p>
            We bring structure to content planning and production so your
            communication remains relevant, consistent, and aligned with
            business objectives.
          </p>
        </div>

        <div className="process-timeline">
          <div className="timeline-track">
            <div className="timeline-progress" />
          </div>

          {steps.map((step) => (
            <div className="process-step" key={step.num}>
              <div className="process-node">
                {step.num}
              </div>

              <div className="process-step-content">
                <h3>{step.title}</h3>

                <p className="process-step-description">
                  {step.desc}
                </p>

                <div className="process-deliverable">
                  <CheckCircle2 size={14} />
                  <span>{step.deliverable}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="process-bottom-line">
          <ArrowUpRight size={14} />
          <span>From insight to measurable impact</span>
        </div>
      </div>
    </section>
  );
};
