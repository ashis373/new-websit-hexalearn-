import React from 'react';
import {
  Workflow,
  FileCheck2,
  Compass,
  Box,
  PlayCircle,
  CheckCircle2
} from 'lucide-react';

export const ThreeDAnimationProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      stage: 'STAGE 01',
      title: 'Assess',
      icon: FileCheck2,
      deliverable: 'CAD Ingestion & Scope',
      description:
        'Review Computer-Aided Design (CAD) files (STEP, IGES, SolidWorks), technical drawings, reference photography, and project objectives.'
    },
    {
      step: '02',
      stage: 'STAGE 02',
      title: 'Plan',
      icon: Compass,
      deliverable: 'Camera & Motion Blocking',
      description:
        'Define the shot list, level of mechanical detail, camera trajectories, and animation timeline.'
    },
    {
      step: '03',
      stage: 'STAGE 03',
      title: 'Model & prepare',
      icon: Box,
      deliverable: 'PBR Texturing & Rigging',
      description:
        'Clean geometry, optimize polygons, rig mechanical linkages, and apply Physically Based Rendering (PBR) shaders, textures, and materials.'
    },
    {
      step: '04',
      stage: 'STAGE 04',
      title: 'Animate & render',
      icon: PlayCircle,
      deliverable: '4K Studio Lighting & Render',
      description:
        'Animate movements, configure realistic studio lighting, and render final sequences in 4K Ultra High Definition (UHD) resolution.'
    },
    {
      step: '05',
      stage: 'STAGE 05',
      title: 'Validate & deliver',
      icon: CheckCircle2,
      deliverable: 'SME Sign-Off & Delivery',
      description:
        'Review technical engineering details with Subject Matter Experts (SMEs) and deliver master video files and web-ready assets.'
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
        .threeD-process-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 1.25rem;
          position: relative;
        }

        .threeD-process-card {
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

        .threeD-process-card:hover {
          transform: translateY(-4px);
          background-color: #ffffff;
          border-color: rgba(62, 143, 42, 0.35);
          box-shadow: 0 16px 32px rgba(0, 18, 56, 0.08), 0 2px 6px rgba(0, 18, 56, 0.04);
        }

        .threeD-process-card:hover .threeD-icon-wrap {
          background: linear-gradient(135deg, #eaf6e6 0%, #d8f3ce 100%);
          color: #3e8f2a;
          transform: scale(1.05);
        }

        @media (max-width: 1100px) {
          .threeD-process-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 768px) {
          .threeD-process-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 540px) {
          .threeD-process-grid {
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
            Every engagement follows verified production checkpoints, ensuring engineering accuracy, creative quality, and predictable timelines.
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="threeD-process-grid">
          {steps.map((st, idx) => {
            const Icon = st.icon;

            return (
              <div key={idx} className="threeD-process-card">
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
                      className="threeD-icon-wrap"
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
                        borderRadius: '6px'
                      }}
                    >
                      {st.stage}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: '1.125rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #001238)',
                      marginBottom: '0.65rem',
                      lineHeight: 1.3,
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {st.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '0.85rem',
                      color: '#475569',
                      lineHeight: 1.65,
                      margin: 0,
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {st.description}
                  </p>
                </div>

                {/* Bottom Deliverable Chip */}
                <div
                  style={{
                    marginTop: '1.25rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid #e9eff5',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span
                    style={{
                      width: '5px',
                      height: '5px',
                      borderRadius: '50%',
                        flexShrink: 0,
                      backgroundColor: '#3E8F2A'
                    }}
                  />
                  <span
                    style={{
                      fontSize: '11.5px',
                      fontWeight: 700,
                      color: '#001238',
                      letterSpacing: '0.02em',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {st.deliverable}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ThreeDAnimationProcess;
