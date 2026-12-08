import React from 'react';
import {
  ShieldCheck,
  Map,
  Users,
  Workflow,
  Plug,
  TrendingUp,
  ArrowRight
} from 'lucide-react';

export const MarketingAutomationProcess: React.FC = () => {
  const steps = [
    { num: '01', title: 'Map', icon: Map },
    { num: '02', title: 'Segment', icon: Users },
    { num: '03', title: 'Design', icon: Workflow },
    { num: '04', title: 'Integrate', icon: Plug },
    { num: '05', title: 'Optimize', icon: TrendingUp }
  ];

  return (
    <section
      style={{
        backgroundColor: '#000c22',
        color: '#ffffff',
        padding: 'clamp(4rem, 6vw, 6rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>{`
        .ma-process-track {
          position: relative;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          align-items: start;
          gap: 0;
        }

        .ma-process-track::before {
          content: '';
          position: absolute;
          top: 46px;
          left: 10%;
          right: 10%;
          height: 2px;
          background: linear-gradient(
            90deg,
            rgba(103, 200, 74, 0.2),
            #67C84A 50%,
            rgba(0, 210, 212, 0.25)
          );
        }

        .ma-process-step {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          z-index: 1;
        }

        .ma-process-icon {
          width: 92px;
          height: 92px;
          border-radius: 26px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #67C84A;
          background: #000c22;
          background-image: linear-gradient(
            145deg,
            rgba(103, 200, 74, 0.18),
            rgba(0, 210, 212, 0.08)
          );
          border: 1px solid rgba(103, 200, 74, 0.35);
          box-shadow: 0 0 35px rgba(103, 200, 74, 0.07);
          transition: all 0.3s ease;
          position: relative;
          z-index: 2;
        }

        .ma-process-icon:hover {
          transform: translateY(-7px);
          background-color: #001226;
          background-image: linear-gradient(
            145deg,
            rgba(103, 200, 74, 0.28),
            rgba(0, 210, 212, 0.14)
          );
          border-color: #67C84A;
          box-shadow: 0 12px 35px rgba(103, 200, 74, 0.22);
        }

        .ma-process-number {
          margin-top: 1.5rem;
          color: #67C84A;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.12em;
        }

        .ma-process-title {
          margin: 0.45rem 0 0;
          color: #ffffff;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(1.05rem, 1.5vw, 1.3rem);
          font-weight: 700;
        }

        @media (max-width: 760px) {
          .ma-process-track {
            grid-template-columns: 1fr;
            gap: 1.5rem;
            max-width: 420px;
            margin: 0 auto;
          }

          .ma-process-track::before {
            top: 35px;
            bottom: 35px;
            left: 35px;
            right: auto;
            width: 2px;
            height: auto;
            background: linear-gradient(
              180deg,
              rgba(103, 200, 74, 0.2),
              #67C84A 50%,
              rgba(0, 210, 212, 0.25)
            );
          }

          .ma-process-step {
            flex-direction: row;
            text-align: left;
            gap: 1.25rem;
          }

          .ma-process-icon {
            width: 72px;
            height: 72px;
            min-width: 72px;
            border-radius: 20px;
          }

          .ma-process-icon svg {
            width: 27px;
            height: 27px;
          }

          .ma-process-labels {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
          }

          .ma-process-number {
            margin-top: 0;
          }

          .ma-process-title {
            margin-top: 0;
            font-size: 1.2rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ma-process-icon {
            transition: none;
          }
        }
      `}</style>

      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          width: '650px',
          height: '650px',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          background:
            'radial-gradient(circle, rgba(16,185,129,0.09) 0%, transparent 68%)',
          pointerEvents: 'none'
        }}
      />

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          position: 'relative',
          zIndex: 2,
          boxSizing: 'border-box'
        }}
      >
        {/* Heading */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 'clamp(3.5rem, 6vw, 5rem)'
          }}
        >
          <div className="badge-pill dark" style={{ marginBottom: '1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>EXECUTION METHODOLOGY</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              color: '#ffffff',
              margin: 0,
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Build marketing workflows that scale
          </h2>
        </div>

        {/* Visual process */}
        <div className="ma-process-track">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div className="ma-process-step" key={step.num}>
                <div style={{ position: 'relative' }}>
                  <div className="ma-process-icon">
                    <Icon size={34} strokeWidth={1.7} />
                  </div>
                </div>

                <div className="ma-process-labels">
                  <div className="ma-process-number">
                    STEP {step.num}
                  </div>
                  <h3 className="ma-process-title">{step.title}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};