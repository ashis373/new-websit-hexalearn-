import React from 'react';
import {
  ShieldCheck,
  Check,
  Zap,
  Users,
  ArrowUpRight,
  ArrowRight,
  Laptop,
  Compass,
  BookOpen,
  RefreshCw,
  Server,
  BarChart3,
  Layers,
  Sparkles
} from 'lucide-react';

interface BlendedOffering {
  title: string;
  desc: string;
  deliverables: string[];
}

interface BlendedLearningLifecycleSectionProps {
  whatWeProvide: {
    heading: string;
    description: string;
    offerings: BlendedOffering[];
  };
  onOpenConsultation?: (topic: string) => void;
}

export const BlendedLearningLifecycleSection: React.FC<BlendedLearningLifecycleSectionProps> = ({
  whatWeProvide,
  onOpenConsultation
}) => {
  // 6 structured cards matching the reference 3x2 grid layout
  const cards = [
    {
      id: '01',
      isDark: true,
      icon: Compass,
      title: whatWeProvide.offerings[0]?.title || 'Learning journey design',
      desc: whatWeProvide.offerings[0]?.desc || 'Define how online and facilitated activities fit together into a cohesive structure.',
      deliverables: whatWeProvide.offerings[0]?.deliverables || [
        'Blended curriculum architecture',
        'Activity mapping across stages',
        'Learner journey pathways'
      ],
      motif: 'laptop'
    },
    {
      id: '02',
      isDark: false,
      icon: Laptop,
      title: whatWeProvide.offerings[1]?.title || 'Digital learning development',
      desc: whatWeProvide.offerings[1]?.desc || 'Create online modules, preparation materials, practice activities, and assessments as required.',
      deliverables: whatWeProvide.offerings[1]?.deliverables || [
        'Pre-session digital modules',
        'Interactive self-paced exercises',
        'Knowledge checks & assessments'
      ]
    },
    {
      id: '03',
      isDark: false,
      icon: Users,
      title: whatWeProvide.offerings[2]?.title || 'Facilitator & learner resources',
      desc: whatWeProvide.offerings[2]?.desc || 'Develop supporting guides, activities, and materials when included in project scope.',
      deliverables: whatWeProvide.offerings[2]?.deliverables || [
        'Facilitator session guides',
        'Participant workbooks',
        'Discussion prompts & job aids'
      ]
    },
    {
      id: '04',
      isDark: false,
      icon: RefreshCw,
      title: whatWeProvide.offerings[3]?.title || 'Reinforcement & follow-up',
      desc: whatWeProvide.offerings[3]?.desc || 'Plan refreshers, follow-up activities, or knowledge checks where appropriate.',
      deliverables: whatWeProvide.offerings[3]?.deliverables || [
        'Post-training micro-refreshers',
        'Workplace application assignments',
        'Follow-up knowledge checks'
      ]
    },
    {
      id: '05',
      isDark: false,
      icon: Server,
      title: whatWeProvide.offerings[4]?.title || 'Platform & delivery coordination',
      desc: whatWeProvide.offerings[4]?.desc || 'Consider LMS delivery, access, scheduling, and the relationship between digital and instructor-led components.',
      deliverables: whatWeProvide.offerings[4]?.deliverables || [
        'LMS trackable packages',
        'Delivery schedule mapping',
        'Access & technical verification'
      ]
    },
    {
      id: '06',
      isDark: true,
      icon: BarChart3,
      title: 'Analytics & learning telemetry',
      desc: 'Track learner progression, quiz performance, live workshop attendance, and on-the-job mastery across all touchpoints.',
      deliverables: [
        'Cross-modality completion dashboards',
        'xAPI & SCORM behavioral telemetry',
        'Continuous cohort insights'
      ],
      motif: 'database'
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
          .blended-solutions-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 3.5rem;
            align-items: flex-start;
          }

          @media (min-width: 1140px) {
            .blended-solutions-grid {
              grid-template-columns: 410px 1fr;
              gap: 3.25rem;
            }
          }

          .blended-cards-matrix {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.35rem;
          }

          @media (min-width: 680px) and (max-width: 1040px) {
            .blended-cards-matrix {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (min-width: 1041px) {
            .blended-cards-matrix {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          .step-rail-line {
            position: absolute;
            top: 20px;
            left: 20px;
            right: 20px;
            height: 1px;
            border-top: 1.5px dashed rgba(0, 45, 120, 0.15);
            z-index: 0;
          }

          @media (max-width: 480px) {
            .blended-step-rail-grid {
              grid-template-columns: 1fr !important;
              gap: 1.25rem !important;
            }
            .step-rail-line {
              display: none !important;
            }
          }

          .blended-card-interactive {
            transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
          }
          .blended-card-interactive:hover {
            transform: translateY(-4px);
          }
          .blended-card-interactive.dark:hover {
            box-shadow: 0 16px 36px rgba(2, 26, 34, 0.45);
            border-color: rgba(103, 200, 74, 0.4) !important;
          }
          .blended-card-interactive.light:hover {
            box-shadow: 0 16px 36px rgba(0, 45, 120, 0.1);
            border-color: rgba(0, 69, 147, 0.25) !important;
          }
        `}</style>

        <div className="blended-solutions-grid">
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
                <ShieldCheck size={14} color="#2e7d32" />
                <span>OUR SOLUTIONS</span>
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
              Build the right learning mix designed for high performance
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
              className="blended-step-rail-grid"
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
                marginBottom: '2.5rem',
                paddingTop: '0.25rem'
              }}
            >
              <div className="step-rail-line" aria-hidden="true" />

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
                  <Check size={16} color="#67C84A" strokeWidth={3} />
                </div>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#2e7d32', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  01/DIGITAL
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '2px', lineHeight: 1.3 }}>
                  Self-paced
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginTop: '2px', lineHeight: 1.35 }}>
                  Prep modules & assessments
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
                  <Zap size={16} color="#67C84A" strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#2e7d32', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  02/LIVE
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '2px', lineHeight: 1.3 }}>
                  Facilitated
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginTop: '2px', lineHeight: 1.35 }}>
                  Workshops & coaching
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
                  <Users size={16} color="#67C84A" strokeWidth={2.5} />
                </div>
                <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#2e7d32', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  03/IMPACT
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '2px', lineHeight: 1.3 }}>
                  Retention
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted, #64748b)', marginTop: '2px', lineHeight: 1.35 }}>
                  Reinforcement & LMS sync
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
                  From blueprint to impact
                </div>
                <div style={{ fontSize: '0.8rem', color: '#ffffff', marginTop: '3px', lineHeight: 1.4 }}>
                  We design blended learning that adapts to your goals,{' '}
                  <span style={{ color: '#67C84A', fontWeight: 700 }}>not the other way around.</span>
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* RIGHT COLUMN: 3x2 MATRIX OF 6 CARDS (EXACT REFERENCE)   */}
          {/* ======================================================== */}
          <div className="blended-cards-matrix">
            {cards.map((card) => {
              const Icon = card.icon;

              if (card.isDark) {
                // DARK CARD VARIANT (Cards 01 and 06 in the screenshot)
                return (
                  <div
                    key={card.id}
                    className="blended-card-interactive dark"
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
                        Key benefits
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

                    {/* Subtle Wireframe Art in Bottom Right (matching screenshot) */}
                    {card.motif === 'laptop' && (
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
                        <rect x="15" y="10" width="70" height="45" rx="4" stroke="#00D2D4" strokeWidth="1.5" />
                        <line x1="25" y1="22" x2="75" y2="22" stroke="#67C84A" strokeWidth="1" strokeDasharray="3 3" />
                        <line x1="25" y1="32" x2="65" y2="32" stroke="#00D2D4" strokeWidth="1" strokeDasharray="3 3" />
                        <path d="M5 60L95 60L85 68L15 68Z" stroke="#67C84A" strokeWidth="1.5" />
                      </svg>
                    )}
                    {card.motif === 'database' && (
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
                        <ellipse cx="40" cy="22" rx="28" ry="10" stroke="#67C84A" strokeWidth="1.5" />
                        <path d="M12 22V38C12 43.5 24.5 48 40 48C55.5 48 68 43.5 68 38V22" stroke="#00D2D4" strokeWidth="1.5" />
                        <path d="M12 38V54C12 59.5 24.5 64 40 64C55.5 64 68 59.5 68 54V38" stroke="#67C84A" strokeWidth="1.5" />
                      </svg>
                    )}
                  </div>
                );
              }

              // WHITE CARD VARIANT (Cards 02, 03, 04, 05 in the screenshot)
              return (
                <div
                  key={card.id}
                  className="blended-card-interactive light"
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
                      Key benefits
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
