import React from 'react';
import {
  Clock,
  Sparkles,
  Smartphone,
  CheckCircle2,
  ArrowUpRight,
  Search,
  BookOpen,
  Layout,
  RefreshCw,
  Award,
  Zap,
  Target,
  FileCheck2
} from 'lucide-react';

interface MicrolearningOffering {
  title: string;
  desc: string;
  deliverables: string[];
}

interface MicrolearningSectionProps {
  whatWeProvide: {
    heading: string;
    description: string;
    offerings: MicrolearningOffering[];
  };
  onOpenConsultation?: (topic: string) => void;
}

export const MicrolearningSection: React.FC<MicrolearningSectionProps> = ({
  whatWeProvide,
  onOpenConsultation
}) => {
  // 6 structured capability cards matching the high-authority 3x2 matrix layout
  const cards = [
    {
      id: '01',
      isDark: true,
      icon: Search,
      title: whatWeProvide.offerings[0]?.title || 'Content analysis and segmentation',
      desc: whatWeProvide.offerings[0]?.desc || 'Identify meaningful learning units within existing material, documentation, or operational guidelines.',
      deliverables: whatWeProvide.offerings[0]?.deliverables || [
        'Curriculum breakdown maps',
        'Single-objective unit outlines',
        'Modular topic blueprints'
      ],
      motif: 'segmentation'
    },
    {
      id: '02',
      isDark: false,
      icon: Target,
      title: whatWeProvide.offerings[1]?.title || 'Focused instructional design',
      desc: whatWeProvide.offerings[1]?.desc || 'Give each unit a clear objective, logical instructional flow, and practical relevance.',
      deliverables: whatWeProvide.offerings[1]?.deliverables || [
        'Concise storyboards',
        'Action-oriented scriptwriting',
        'Focused interaction wireframes'
      ]
    },
    {
      id: '03',
      isDark: false,
      icon: Zap,
      title: whatWeProvide.offerings[2]?.title || 'Interactive practice and knowledge checks',
      desc: whatWeProvide.offerings[2]?.desc || 'Use suitable questions, examples, short scenarios, or interactions to reinforce comprehension.',
      deliverables: whatWeProvide.offerings[2]?.deliverables || [
        'Formative decision checks',
        'Interactive knowledge widgets',
        'Immediate feedback rubrics'
      ]
    },
    {
      id: '04',
      isDark: false,
      icon: Smartphone,
      title: whatWeProvide.offerings[3]?.title || 'Responsive digital development',
      desc: whatWeProvide.offerings[3]?.desc || 'Design learning for the agreed devices, screen resolutions, and delivery environments.',
      deliverables: whatWeProvide.offerings[3]?.deliverables || [
        'Responsive HTML5 modules',
        'Mobile-friendly micro-assets',
        'Optimized lightweight packages'
      ]
    },
    {
      id: '05',
      isDark: false,
      icon: RefreshCw,
      title: whatWeProvide.offerings[4]?.title || 'Learning sequence and reinforcement',
      desc: whatWeProvide.offerings[4]?.desc || 'Connect individual units into a structured pathway or use them as targeted refreshers where appropriate.',
      deliverables: whatWeProvide.offerings[4]?.deliverables || [
        'Curated learning tracks',
        'Refresher scheduling maps',
        'Quick-reference digital job aids'
      ]
    },
    {
      id: '06',
      isDark: true,
      icon: Award,
      title: 'Micro-telemetry & compliance',
      desc: 'Track point-of-need completions, micro-quiz attempts, and mobile engagement across enterprise environments.',
      deliverables: [
        'WCAG, ADA, and 508 compliance',
        'Mobile & LMS xAPI statement tracking',
        'Searchable digital job aids'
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
          .micro-solutions-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 3.5rem;
            align-items: flex-start;
          }

          @media (min-width: 1140px) {
            .micro-solutions-grid {
              grid-template-columns: 410px 1fr;
              gap: 3.25rem;
            }
          }

          .micro-cards-matrix {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.35rem;
          }

          @media (min-width: 680px) and (max-width: 1040px) {
            .micro-cards-matrix {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (min-width: 1041px) {
            .micro-cards-matrix {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          .micro-step-rail-line {
            position: absolute;
            top: 20px;
            left: 20px;
            right: 20px;
            height: 1px;
            border-top: 1.5px dashed rgba(0, 45, 120, 0.15);
            z-index: 0;
          }

          @media (max-width: 480px) {
            .micro-step-rail-grid {
              grid-template-columns: 1fr !important;
              gap: 1.25rem !important;
            }
            .micro-step-rail-line {
              display: none !important;
            }
          }

          .micro-card-interactive {
            transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
          }
          .micro-card-interactive:hover {
            transform: translateY(-4px);
          }
          .micro-card-interactive.dark:hover {
            box-shadow: 0 16px 36px rgba(2, 26, 34, 0.45);
            border-color: rgba(103, 200, 74, 0.4) !important;
          }
          .micro-card-interactive.light:hover {
            box-shadow: 0 16px 36px rgba(0, 45, 120, 0.1);
            border-color: rgba(0, 69, 147, 0.25) !important;
          }
        `}</style>

        <div className="micro-solutions-grid">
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
                <Clock size={14} color="#2e7d32" />
                <span>MODULAR ARCHITECTURE</span>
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
              Create short learning experiences with a clear purpose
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
              className="micro-step-rail-grid"
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
                marginBottom: '2.5rem',
                paddingTop: '0.25rem'
              }}
            >
              <div className="micro-step-rail-line" aria-hidden="true" />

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
                  01/SEGMENT
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '2px', lineHeight: 1.3 }}>
                  Topic blueprint
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginTop: '2px', lineHeight: 1.35 }}>
                  Single-objective breakdown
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
                  <Smartphone size={16} color="#67C84A" strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#2e7d32', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  02/DEVELOP
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '2px', lineHeight: 1.3 }}>
                  Mobile & rapid
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginTop: '2px', lineHeight: 1.35 }}>
                  Interactive micro-assets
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
                  03/DEPLOY
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '2px', lineHeight: 1.3 }}>
                  Point of need
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginTop: '2px', lineHeight: 1.35 }}>
                  Job aids & xAPI telemetry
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
                  From complex topics to 3-minute mastery
                </div>
                <div style={{ fontSize: '0.8rem', color: '#ffffff', marginTop: '3px', lineHeight: 1.4 }}>
                  We engineer purposeful microlearning designed for targeted recall,{' '}
                  <span style={{ color: '#67C84A', fontWeight: 700 }}>not sliced-up slides.</span>
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: 3x2 MATRIX OF 6 CARDS (REFERENCE PATTERN)  */}
          {/* ======================================================== */}
          <div className="micro-cards-matrix">
            {cards.map((card) => {
              const Icon = card.icon;

              if (card.isDark) {
                // DARK CARD VARIANT (Cards 01 and 06)
                return (
                  <div
                    key={card.id}
                    className="micro-card-interactive dark"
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
                    {card.motif === 'segmentation' && (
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
                        <rect x="15" y="10" width="30" height="25" rx="3" stroke="#00D2D4" strokeWidth="1.5" />
                        <rect x="55" y="10" width="30" height="25" rx="3" stroke="#67C84A" strokeWidth="1.5" />
                        <rect x="15" y="45" width="30" height="25" rx="3" stroke="#67C84A" strokeWidth="1.5" />
                        <rect x="55" y="45" width="30" height="25" rx="3" stroke="#00D2D4" strokeWidth="1.5" />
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
                        <rect x="20" y="15" width="40" height="55" rx="6" stroke="#00D2D4" strokeWidth="1.5" />
                        <line x1="28" y1="28" x2="52" y2="28" stroke="#67C84A" strokeWidth="1.5" />
                        <line x1="28" y1="38" x2="46" y2="38" stroke="#00D2D4" strokeWidth="1.5" />
                        <line x1="28" y1="48" x2="52" y2="48" stroke="#67C84A" strokeWidth="1.5" />
                      </svg>
                    )}
                  </div>
                );
              }

              // WHITE CARD VARIANT (Cards 02, 03, 04, 05)
              return (
                <div
                  key={card.id}
                  className="micro-card-interactive light"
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
