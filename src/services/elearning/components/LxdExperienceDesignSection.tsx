import React from 'react';
import {
  Compass,
  Layers,
  Sparkles,
  Target,
  Layout,
  Sliders,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  Check,
  BrainCircuit,
  Workflow,
  Search,
  Eye,
  Award,
  Zap
} from 'lucide-react';

interface LxdOffering {
  title: string;
  desc: string;
  deliverables: string[];
}

interface LxdExperienceDesignSectionProps {
  whatWeProvide: {
    heading: string;
    description: string;
    offerings: LxdOffering[];
  };
  onOpenConsultation?: (topic: string) => void;
}

export const LxdExperienceDesignSection: React.FC<LxdExperienceDesignSectionProps> = ({
  whatWeProvide,
  onOpenConsultation
}) => {
  // 6 structured capability cards matching the reference 3x2 matrix layout
  const cards = [
    {
      id: '01',
      isDark: true,
      icon: Search,
      title: whatWeProvide.offerings[0]?.title || 'Learner and task analysis',
      desc: whatWeProvide.offerings[0]?.desc || 'Understand the audience, job responsibilities, existing knowledge, and performance needs.',
      deliverables: whatWeProvide.offerings[0]?.deliverables || [
        'Learner context profiles',
        'Task and competency analysis',
        'Performance goal alignment'
      ],
      motif: 'personas'
    },
    {
      id: '02',
      isDark: false,
      icon: Layers,
      title: whatWeProvide.offerings[1]?.title || 'Learning structure and flow',
      desc: whatWeProvide.offerings[1]?.desc || 'Organize content into a logical sequence with appropriate explanations, examples, and practice.',
      deliverables: whatWeProvide.offerings[1]?.deliverables || [
        'Curriculum blueprints',
        'Logical content sequences',
        'Scaffolded practice outlines'
      ]
    },
    {
      id: '03',
      isDark: false,
      icon: Sliders,
      title: whatWeProvide.offerings[2]?.title || 'Interaction and assessment design',
      desc: whatWeProvide.offerings[2]?.desc || 'Select activities, questions, scenarios, and feedback that support the learning objectives.',
      deliverables: whatWeProvide.offerings[2]?.deliverables || [
        'Practice activity frameworks',
        'Formative scenario wireframes',
        'Objective-aligned rubrics'
      ]
    },
    {
      id: '04',
      isDark: false,
      icon: Layout,
      title: whatWeProvide.offerings[3]?.title || 'Interface and experience design',
      desc: whatWeProvide.offerings[3]?.desc || 'Plan navigation, visual hierarchy, readability, and responsive behaviour.',
      deliverables: whatWeProvide.offerings[3]?.deliverables || [
        'Clear interface navigation',
        'Visual hierarchy specifications',
        'Responsive layout testing'
      ]
    },
    {
      id: '05',
      isDark: false,
      icon: Eye,
      title: whatWeProvide.offerings[4]?.title || 'Evaluation and refinement',
      desc: whatWeProvide.offerings[4]?.desc || 'Review the learning experience against agreed objectives, usability, and accessibility requirements.',
      deliverables: whatWeProvide.offerings[4]?.deliverables || [
        'Usability walkthroughs',
        'Objective alignment reviews',
        'Accessibility and feedback checks'
      ]
    },
    {
      id: '06',
      isDark: true,
      icon: Award,
      title: 'Continuous mastery & telemetry',
      desc: 'Validate long-term retention, evaluate workplace behavioral transfer, and establish xAPI learning analytics.',
      deliverables: [
        'WCAG, ADA, and 508 compliance',
        'xAPI & LMS telemetry mapping',
        'Long-term transfer validation'
      ],
      motif: 'telemetry'
    }
  ];

  return (
    <section
      id="service-capabilities"
      style={{
        backgroundColor: '#ffffff',
        paddingTop: '5rem',
        paddingBottom: '5.5rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container-wide">
        <style>{`
          .lxd-solutions-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 3.5rem;
            align-items: flex-start;
          }

          @media (min-width: 1140px) {
            .lxd-solutions-grid {
              grid-template-columns: 410px 1fr;
              gap: 3.25rem;
            }
          }

          .lxd-cards-matrix {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.35rem;
          }

          @media (min-width: 680px) and (max-width: 1040px) {
            .lxd-cards-matrix {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (min-width: 1041px) {
            .lxd-cards-matrix {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          .lxd-step-rail-line {
            position: absolute;
            top: 20px;
            left: 20px;
            right: 20px;
            height: 1px;
            border-top: 1.5px dashed rgba(0, 45, 120, 0.15);
            z-index: 0;
          }

          @media (max-width: 480px) {
            .lxd-step-rail-grid {
              grid-template-columns: 1fr !important;
              gap: 1.25rem !important;
            }
            .lxd-step-rail-line {
              display: none !important;
            }
          }

          .lxd-card-interactive {
            transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
          }
          .lxd-card-interactive:hover {
            transform: translateY(-4px);
          }
          .lxd-card-interactive.dark:hover {
            box-shadow: 0 16px 36px rgba(2, 26, 34, 0.45);
            border-color: rgba(103, 200, 74, 0.4) !important;
          }
          .lxd-card-interactive.light:hover {
            box-shadow: 0 16px 36px rgba(0, 45, 120, 0.1);
            border-color: rgba(0, 69, 147, 0.25) !important;
          }
        `}</style>

        <div className="lxd-solutions-grid">
          {/* ======================================================== */}
          {/* LEFT COLUMN: TITLE, PHILOSOPHY, PROCESS STEPS, CALLOUT  */}
          {/* ======================================================== */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* 1. BADGE */}
            <div style={{ marginBottom: '1.25rem' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(103, 200, 74, 0.1)',
                  border: '1px solid rgba(103, 200, 74, 0.3)',
                  color: '#2e7d32',
                  fontSize: '0.80rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                <Compass size={14} color="#2e7d32" />
                <span>LXD ARCHITECTURE</span>
              </div>
            </div>

            {/* 2. MAIN HEADLINE */}
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #000c22)',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                marginBottom: '1.25rem'
              }}
            >
              Shape the experience around the objective
            </h2>

            {/* 3. PARAGRAPH DESCRIPTION */}
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                marginBottom: '2.5rem'
              }}
            >
              {whatWeProvide.description}
            </p>

            {/* 4. HORIZONTAL 3-STEP FLOW RAIL */}
            <div
              className="lxd-step-rail-grid"
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
                marginBottom: '2.5rem',
                paddingTop: '0.25rem'
              }}
            >
              <div className="lxd-step-rail-line" aria-hidden="true" />

              {/* STEP 01 */}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                        flexShrink: 0,
                    backgroundColor: '#001a24',
                    border: '2px solid #ffffff',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.85rem'
                  }}
                >
                  <Search size={16} color="#67C84A" strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#2e7d32', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  01/DISCOVER
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '2px', lineHeight: 1.3 }}>
                  Audience & task
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginTop: '2px', lineHeight: 1.35 }}>
                  Persona & cognitive goals
                </div>
              </div>

              {/* STEP 02 */}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                        flexShrink: 0,
                    backgroundColor: '#001a24',
                    border: '2px solid #ffffff',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.85rem'
                  }}
                >
                  <Layers size={16} color="#67C84A" strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#2e7d32', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  02/BLUEPRINT
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '2px', lineHeight: 1.3 }}>
                  Flow & interaction
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginTop: '2px', lineHeight: 1.35 }}>
                  Scaffolded pathways & UI
                </div>
              </div>

              {/* STEP 03 */}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                        flexShrink: 0,
                    backgroundColor: '#001a24',
                    border: '2px solid #ffffff',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '0.85rem'
                  }}
                >
                  <Award size={16} color="#67C84A" strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#2e7d32', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  03/REFINE
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '2px', lineHeight: 1.3 }}>
                  Mastery & impact
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginTop: '2px', lineHeight: 1.35 }}>
                  Usability & transfer audits
                </div>
              </div>
            </div>

            {/* 5. BOTTOM DARK CALLOUT BOX */}
            <div
              style={{
                backgroundColor: '#001620',
                borderRadius: '16px',
                padding: '1.25rem 1.35rem',
                border: '1px solid rgba(0, 210, 212, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                boxShadow: '0 10px 25px rgba(0, 22, 32, 0.25)',
                marginTop: 'auto'
              }}
            >
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(103, 200, 74, 0.14)',
                  border: '1px solid rgba(103, 200, 74, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <ArrowUpRight size={20} color="#67C84A" />
              </div>
              <div>
                <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.25 }}>
                  From task analysis to mastery
                </div>
                <div style={{ fontSize: '0.8rem', color: '#ffffff', marginTop: '3px', lineHeight: 1.4 }}>
                  We architect learning experiences around real human performance, not slide counts.
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: 3x2 MATRIX OF 6 CARDS (EXACT REFERENCE)   */}
          {/* ======================================================== */}
          <div className="lxd-cards-matrix">
            {cards.map((card) => {
              const Icon = card.icon;

              if (card.isDark) {
                // DARK CARD VARIANT (Cards 01 and 06)
                return (
                  <div
                    key={card.id}
                    className="lxd-card-interactive dark"
                    style={{
                      backgroundColor: '#001924',
                      backgroundImage: 'linear-gradient(155deg, #001f2c 0%, #00121a 100%)',
                      borderRadius: '18px',
                      padding: '1.65rem 1.45rem',
                      border: '1px solid rgba(0, 210, 212, 0.22)',
                      boxShadow: '0 10px 28px rgba(0, 22, 32, 0.35)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                      overflow: 'hidden',
                      minHeight: '340px'
                    }}
                  >
                    <div>
                      {/* Top Header: Icon + Number */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                        <div
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                        flexShrink: 0,
                            backgroundColor: 'rgba(0, 210, 212, 0.12)',
                            border: '1px solid rgba(0, 210, 212, 0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <Icon size={18} color="#00D2D4" />
                        </div>
                        <span
                          style={{
                            fontSize: '0.85rem',
                            fontWeight: 800,
                            color: '#67C84A',
                            letterSpacing: '0.05em'
                          }}
                        >
                          {card.id}
                        </span>
                      </div>

                      {/* Title */}
                      <h3
                        style={{
                          fontSize: '1.15rem',
                          fontWeight: 800,
                          color: '#ffffff',
                          lineHeight: 1.3,
                          marginBottom: '0.65rem',
                          letterSpacing: '-0.01em'
                        }}
                      >
                        {card.title}
                      </h3>

                      {/* Description */}
                      <p
                        style={{
                          fontSize: '0.83rem',
                          color: '#ffffff',
                          lineHeight: 1.55,
                          marginBottom: '1.35rem'
                        }}
                      >
                        {card.desc}
                      </p>
                    </div>

                    {/* Bottom Deliverables Section */}
                    <div style={{ position: 'relative', zIndex: 1 }}>
                      <div
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          color: '#67C84A',
                          marginBottom: '0.65rem'
                        }}
                      >
                        Key deliverables
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {card.deliverables.map((item, idx) => (
                          <div
                            key={idx}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              fontSize: '0.8rem',
                              color: '#ffffff',
                              fontWeight: 600,
                              lineHeight: 1.3
                            }}
                          >
                            <span style={{ color: '#67C84A', fontWeight: 800 }}>✓</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Subtle Wireframe Art in Bottom Right */}
                    {card.motif === 'personas' && (
                      <svg
                        width="80"
                        height="65"
                        viewBox="0 0 100 80"
                        fill="none"
                        style={{
                          position: 'absolute',
                          bottom: '-8px',
                          right: '-8px',
                          opacity: 0.28,
                          pointerEvents: 'none'
                        }}
                        aria-hidden="true"
                      >
                        <circle cx="50" cy="30" r="16" stroke="#00D2D4" strokeWidth="1.5" />
                        <path d="M22 68C22 52 34 46 50 46C66 46 78 52 78 68" stroke="#67C84A" strokeWidth="1.5" />
                        <line x1="15" y1="20" x2="30" y2="20" stroke="#00D2D4" strokeWidth="1" strokeDasharray="3 3" />
                        <line x1="70" y1="20" x2="85" y2="20" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 3" />
                      </svg>
                    )}
                    {card.motif === 'telemetry' && (
                      <svg
                        width="70"
                        height="65"
                        viewBox="0 0 80 80"
                        fill="none"
                        style={{
                          position: 'absolute',
                          bottom: '-6px',
                          right: '-6px',
                          opacity: 0.32,
                          pointerEvents: 'none'
                        }}
                        aria-hidden="true"
                      >
                        <polyline points="10,65 25,45 42,52 60,25 75,32" stroke="#67C84A" strokeWidth="1.5" />
                        <circle cx="25" cy="45" r="3" fill="#00D2D4" />
                        <circle cx="42" cy="52" r="3" fill="#67C84A" />
                        <circle cx="60" cy="25" r="3" fill="#00D2D4" />
                        <line x1="10" y1="70" x2="75" y2="70" stroke="#00D2D4" strokeWidth="1" strokeDasharray="2 2" />
                      </svg>
                    )}
                  </div>
                );
              }

              // WHITE CARD VARIANT (Cards 02, 03, 04, 05)
              return (
                <div
                  key={card.id}
                  className="lxd-card-interactive light"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '18px',
                    padding: '1.65rem 1.45rem',
                    border: '1px solid rgba(0, 45, 120, 0.08)',
                    boxShadow: '0 6px 20px -3px rgba(0, 45, 120, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '340px'
                  }}
                >
                  <div>
                    {/* Top Header: Icon + Number */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                        flexShrink: 0,
                          backgroundColor: '#002533',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Icon size={18} color="#00D2D4" />
                      </div>
                      <span
                        style={{
                          fontSize: '0.85rem',
                          fontWeight: 800,
                          color: '#2e7d32',
                          letterSpacing: '0.05em'
                        }}
                      >
                        {card.id}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontSize: '1.15rem',
                        fontWeight: 800,
                        color: 'var(--brand-navy-950, #000c22)',
                        lineHeight: 1.3,
                        marginBottom: '0.65rem',
                        letterSpacing: '-0.01em'
                      }}
                    >
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '0.83rem',
                        color: 'var(--text-secondary, #475569)',
                        lineHeight: 1.55,
                        marginBottom: '1.35rem'
                      }}
                    >
                      {card.desc}
                    </p>
                  </div>

                  {/* Bottom Deliverables Section */}
                  <div>
                    <div
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        color: '#2e7d32',
                        marginBottom: '0.65rem'
                      }}
                    >
                      Key deliverables
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      {card.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.8rem',
                            color: 'var(--brand-navy-950, #000c22)',
                            fontWeight: 600,
                            lineHeight: 1.3
                          }}
                        >
                          <span style={{ color: '#2e7d32', fontWeight: 800 }}>✓</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
