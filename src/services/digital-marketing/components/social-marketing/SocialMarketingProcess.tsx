
import React from 'react';
import { ShieldCheck, CheckCircle2, Workflow, Sprout, RefreshCw } from 'lucide-react';

export const SocialMarketingProcess: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Understand',
      desc: 'Review your brand, audience, existing channels, and communication goals.',
      deliverable: 'Brand voice audit & audience persona profiling'
    },
    {
      num: '02',
      title: 'Strategize',
      desc: 'Select relevant platforms, content themes, and engagement priorities.',
      deliverable: 'Platform role framework & thematic posting rhythm'
    },
    {
      num: '03',
      title: 'Create',
      desc: 'Develop channel-specific content and creative assets.',
      deliverable: 'Multi-format graphics, carousels, & video shorts'
    },
    {
      num: '04',
      title: 'Publish & engage',
      desc: 'Coordinate publishing and agreed audience engagement activities.',
      deliverable: 'Scheduled dispatch & 15-minute community response protocol'
    },
    {
      num: '05',
      title: 'Analyze',
      desc: 'Review performance and refine the content and channel strategy.',
      deliverable: 'Monthly engagement analytics & sentiment growth report'
    }
  ];

  return (
    <section
      className="social-process-section"
      style={{
        backgroundColor: '#000c22',
        color: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>
        {`
          .social-process-section .tree-canvas {
            position: relative;
            padding-top: 1rem;
          }

          .social-process-section .tree-line {
            position: absolute;
            top: 110px;
            left: 10%;
            width: 80%;
            height: 2px;
            background: linear-gradient(
              90deg,
              transparent,
              rgba(103,200,74,.8),
              rgba(0,210,212,.8),
              rgba(103,200,74,.8),
              transparent
            );
          }

          .social-process-section .tree-grid {
            display: grid;
            grid-template-columns: repeat(5, minmax(0, 1fr));
            gap: 1.25rem;
            position: relative;
          }

          .social-process-section .tree-step {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            min-width: 0;
            height: 100%;
          }

          .social-process-section .tree-branch {
            position: absolute;
            width: 1px;
            height: 54px;
            background: linear-gradient(
              180deg,
              rgba(103,200,74,.8),
              rgba(0,210,212,.25)
            );
            left: 50%;
            transform: translateX(-50%);
          }

          .social-process-section .tree-step:nth-child(odd) .tree-branch {
            top: 110px;
          }

          .social-process-section .tree-step:nth-child(even) .tree-branch {
            top: 110px;
          }

          .social-process-section .tree-node {
            width: 64px;
            height: 64px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
            z-index: 2;
            background: #092747;
            border: 2px solid #67C84A;
            box-shadow: 0 0 0 8px rgba(103,200,74,.07),
                        0 0 24px rgba(103,200,74,.12);
            transition: .3s ease;
          }

          .social-process-section .tree-step:nth-child(even) .tree-node {
            border-color: #00d2d4;
            box-shadow: 0 0 0 8px rgba(0,210,212,.07),
                        0 0 24px rgba(0,210,212,.12);
          }

          .social-process-section .tree-step:hover .tree-node {
            transform: scale(1.1);
            box-shadow: 0 0 0 12px rgba(103,200,74,.1),
                        0 0 30px rgba(103,200,74,.25);
          }

          .social-process-section .tree-content {
            width: 100%;
            margin-top: 3.5rem;
            padding: 1.35rem 1.1rem;
            border-top: 1px solid rgba(103,200,74,.45);
            background: linear-gradient(
              180deg,
              rgba(255,255,255,.045),
              rgba(255,255,255,.012)
            );
            transition: .3s ease;
            flex: 1;
            display: flex;
            flex-direction: column;
            min-height: 250px;
          }

          .social-process-section .tree-step:nth-child(even) .tree-content {
            border-top-color: rgba(0,210,212,.5);
          }

          .social-process-section .tree-step:hover .tree-content {
            background-color: rgba(255,255,255,.07);
            transform: translateY(-3px);
          }

          .social-process-section .tree-deliverable {
            display: flex;
            align-items: flex-start;
            gap: .4rem;
            padding-top: .85rem;
            margin-top: auto;
            border-top: 1px solid rgba(255,255,255,.09);
            text-align: left;
          }

          .social-process-section .tree-trunk {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: .75rem;
            margin: 0 auto 3rem;
            width: fit-content;
            padding: .7rem 1.4rem;
            border: 1px solid rgba(103,200,74,.35);
            border-radius: 999px;
            background: rgba(103,200,74,.08);
            color: #b8e6a8;
            font-size: .8rem;
            font-weight: 700;
            letter-spacing: .06em;
            text-transform: uppercase;
          }

          .social-process-section .tree-footer {
            margin: 3rem auto 0;
            max-width: 500px;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: .75rem;
            text-align: center;
            color: #9bb8cd;
            font-size: .85rem;
          }

          .social-process-section .tree-footer-icon {
            width: 35px;
            height: 35px;
            border: 1px solid rgba(0,210,212,.4);
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #00d2d4;
            flex-shrink: 0;
          }

          @media (max-width: 1050px) {
            .social-process-section .tree-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
              row-gap: 2rem;
            }

            .social-process-section .tree-line {
              display: none;
            }

            .social-process-section .tree-step .tree-branch {
              display: none;
            }
          }

          @media (max-width: 650px) {
            .social-process-section .tree-grid {
              grid-template-columns: 1fr;
              gap: 0;
              padding-left: 1rem;
            }

            .social-process-section .tree-step {
              display: grid;
              grid-template-columns: 58px 1fr;
              align-items: start;
              gap: 1rem;
              text-align: left;
              padding-bottom: 1.75rem;
            }

            .social-process-section .tree-node {
              width: 54px;
              height: 54px;
              grid-row: 1;
            }

            .social-process-section .tree-content {
              margin-top: 0;
              padding: .5rem 0 1.25rem;
              background: transparent;
              border-top: none;
              border-bottom: 1px solid rgba(255,255,255,.1);
            }

            .social-process-section .tree-step:hover .tree-content {
              transform: none;
              background: transparent;
            }

            .social-process-section .tree-step::before {
              content: '';
              position: absolute;
              left: 26px;
              top: 55px;
              bottom: 0;
              width: 1px;
              background: linear-gradient(
                180deg,
                rgba(103,200,74,.7),
                rgba(0,210,212,.15)
              );
            }

            .social-process-section .tree-step:last-child::before {
              display: none;
            }

            .social-process-section .tree-trunk {
              margin-bottom: 2rem;
            }

            .social-process-section .tree-footer {
              justify-content: flex-start;
              text-align: left;
            }
          }
        `}
      </style>

      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '650px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,210,212,.07) 0%, transparent 70%)',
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
            maxWidth: '800px',
            margin: '0 auto clamp(2.5rem, 4vw, 3.5rem)'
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
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            A consistent approach to social growth
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#94a3b8',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            We build social engagement programs around your brand voice, audience expectations, and channel-specific requirements.
          </p>
        </div>

        {/* Tree root */}


        {/* Tree process */}
        <div className="tree-canvas">
          <div className="tree-line" />

          <div className="tree-grid">
            {steps.map((s, idx) => (
              <div className="tree-step" key={idx}>
                <div className="tree-node">
                  <span
                    style={{
                      fontSize: '1rem',
                      fontWeight: 800,
                      color: idx % 2 === 0 ? '#67C84A' : '#00d2d4',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {s.num}
                  </span>
                </div>

                <div className="tree-branch" />

                <div className="tree-content">
                  <h3
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      marginBottom: '0.65rem',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {s.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.88rem',
                      color: '#94a3b8',
                      lineHeight: 1.55,
                      marginBottom: '1.25rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                      flexGrow: 1
                    }}
                  >
                    {s.desc}
                  </p>

                  <div className="tree-deliverable">
                    <CheckCircle2
                      size={13}
                      color="#67C84A"
                      style={{ flexShrink: 0, marginTop: '2px' }}
                    />
                    <span
                      style={{
                        fontSize: '0.78rem',
                        color: '#ffffffff',
                        lineHeight: 1.5
                      }}
                    >
                      {s.deliverable}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Continuous growth */}
        <div className="tree-footer">
          <span className="tree-footer-icon">
            <RefreshCw size={16} />
          </span>
          <span>
            Insights from every stage inform the next cycle of social growth.
          </span>
        </div>
      </div>
    </section>
  );
};
