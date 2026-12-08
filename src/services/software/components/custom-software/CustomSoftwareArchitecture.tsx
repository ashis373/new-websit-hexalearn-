import React from 'react';
import {
  Monitor, Server, Cpu, Database,
  CheckCircle2, ArrowRight, ArrowDown,
  Shield, TrendingUp, Layers, Zap, Users, ShieldCheck
} from 'lucide-react';

export const CustomSoftwareArchitecture: React.FC = () => {

  const layers = [
    {
      id: 0, eyebrow: 'FRONTEND', title: 'The experience your users see',
      desc: 'Modern web and mobile interfaces designed for speed, accessibility, and a seamless user experience.',
      icon: Monitor, color: '#38BDF8',
      points: ['React/Next.js', 'Responsive interfaces', 'Accessible experiences']
    },
    {
      id: 1, eyebrow: 'APPLICATION & APIs', title: 'The connection between everything',
      desc: 'Secure APIs connect your applications, business tools, and third-party services while keeping data flowing reliably.',
      icon: Server, color: '#22C55E',
      points: ['REST/GraphQL APIs', 'Secure authentication', 'Third-party integrations']
    },
    {
      id: 2, eyebrow: 'BUSINESS LOGIC', title: 'The engine behind your product',
      desc: 'Core business processes are organized into manageable services that can be updated and scaled as your business grows.',
      icon: Cpu, color: '#00D2D4',
      points: ['Business workflows', 'Independent services', 'Scalable architecture']
    },
    {
      id: 3, eyebrow: 'DATA & INFRASTRUCTURE', title: 'The foundation that keeps everything running',
      desc: 'Reliable databases and cloud infrastructure keep your information secure, available, and ready to scale.',
      icon: Database, color: '#67C84A',
      points: ['PostgreSQL/MySQL', 'Cloud infrastructure', 'Backup & monitoring']
    }
  ];

  const flowSteps = [
    { label: 'Users', icon: Users, color: '#38BDF8' },
    { label: 'Web & Mobile Experience', icon: Monitor, color: '#22C55E' },
    { label: 'Secure APIs', icon: Server, color: '#00D2D4' },
    { label: 'Business Services', icon: Cpu, color: '#67C84A' },
    { label: 'Data & Cloud Infrastructure', icon: Database, color: '#38BDF8' }
  ];

  const benefits = [
    { icon: Layers, title: 'Independent components', desc: 'Update one part without rebuilding the entire platform.', color: '#38BDF8' },
    { icon: TrendingUp, title: 'Built for growth', desc: 'Add users, features, and integrations without redesigning the entire system.', color: '#22C55E' },
    { icon: Shield, title: 'Reliable by design', desc: 'Reduce single points of failure and keep critical services running.', color: '#00D2D4' },
    { icon: Zap, title: 'Easier to maintain', desc: 'A clean architecture makes future development faster, safer, and more predictable.', color: '#67C84A' }
  ];

  return (
    <section
      id="section-architecture"
      style={{ fontFamily: 'var(--font-sans, "Inter", sans-serif)', background: '#F8FAFC', overflow: 'hidden' }}
    >
      <style>{`
        .arch-tier-col { transition: background 0.25s ease; }
        .arch-tier-col:hover { background: rgba(255,255,255,0.06) !important; }
        .arch-benefit-card { transition: all 0.25s ease; }
        .arch-benefit-card:hover { transform: translateY(-3px); box-shadow: 0 10px 28px rgba(0,0,0,0.08) !important; }
        @keyframes bounce-down {
          0%, 100% { transform: translateY(0); opacity: 0.6; }
          50% { transform: translateY(4px); opacity: 1; }
        }
        .flow-arrow-anim { animation: bounce-down 1.8s ease-in-out infinite; }

        .arch-comparison-grid {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 60px 1fr;
          align-items: center;
          gap: 1rem;
          z-index: 2;
        }
        .arch-vs-divider {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .arch-vs-line-v {
          width: 1px;
          height: 55px;
          background: linear-gradient(to bottom, rgba(34,197,94,.4), transparent);
        }
        .arch-vs-line-h {
          display: none;
        }

        @media (max-width: 1024px) {
          .arch-comparison-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .arch-vs-divider {
            flex-direction: row !important;
            width: 100% !important;
            gap: 1rem !important;
            margin: 0.5rem 0 !important;
          }
          .arch-vs-line-v {
            display: none !important;
          }
          .arch-vs-line-h {
            display: block !important;
            flex: 1 !important;
            height: 1px !important;
            background: linear-gradient(to right, transparent, rgba(34,197,94,0.35), transparent) !important;
          }
          .arch-tier-col {
            border-right: none !important;
            border-bottom: 1px solid rgba(255,255,255,0.07) !important;
          }
          .arch-tier-arrow {
            display: none !important;
          }
        }
      `}</style>

      {/* ═══════════════════════════════════════════════════════════════
          ONE UNIFIED SECTION — same background, headline top, dark box below
      ═══════════════════════════════════════════════════════════════ */}
      <div style={{ padding: '5.5rem 1.5rem 5.5rem' }}>
        <div className="container-wide" style={{ maxWidth: 'var(--container-wide, 1440px)', margin: '0 auto' }}>

          {/* ── TOP ROW: Headline LEFT, Comparison panels RIGHT ── */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '1rem',
            alignItems: 'start',
            marginBottom: '2.75rem'   /* ← tight gap to dark box below */
          }}>

            {/* LEFT: Headline + metrics */}
            <div>
              <div className="badge-pill" style={{ marginBottom: '1rem' }}>
                <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>SYSTEM ARCHITECTURE</span>
              </div>

              <h2 style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800, color: 'var(--brand-navy-950, #000c22)',
                lineHeight: 1.18, letterSpacing: '-0.025em', margin: '0 0 1.1rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}>
                Software that stays reliable{' '}

                as your business grows

              </h2>

              <p style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                maxWidth: '440px',
                margin: '0 0 1.75rem',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}>
                We build software with a strong foundation from day one. Each part of the system is designed to work independently, so your application can handle more users, new features, and changing business needs without becoming difficult to maintain.
              </p>

              {/* Metric badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {[
                  '99.99% uptime & reliability',
                  'Built for growth',
                  'Protected by design'
                ].map((label, i) => (
                  <div key={i} style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    background: '#fff', border: '1.5px solid #E2E8F0',
                    borderRadius: '9999px', padding: '0.38rem 0.95rem',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.04)'
                  }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600 }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Two comparison panels side by side with modern interactive styling */}
            {/* ARCHITECTURE COMPARISON — NO CARDS */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                padding: '1.5rem 0 0',
              }}
            >
              {/* Background architecture lines */}
              <div
                style={{
                  position: 'absolute',
                  inset: '0',
                  pointerEvents: 'none',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    width: '420px',
                    height: '420px',
                    border: '1px solid rgba(34,197,94,0.08)',
                    borderRadius: '50%',
                    top: '-120px',
                    right: '-80px',
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    width: '280px',
                    height: '280px',
                    border: '1px dashed rgba(34,197,94,0.10)',
                    borderRadius: '50%',
                    top: '-50px',
                    right: '-10px',
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    width: '1px',
                    height: '100%',
                    left: '50%',
                    top: '0',
                    background:
                      'linear-gradient(to bottom, transparent, rgba(34,197,94,0.15), transparent)',
                  }}
                />
              </div>

              {/* Comparison Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '2rem',
                  marginBottom: '1.5rem',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
              </div>

              {/* MAIN COMPARISON */}
              <div className="arch-comparison-grid">
                {/* OUR ARCHITECTURE */}
                <div
                  style={{
                    position: 'relative',
                    padding: '1.35rem 1.4rem',
                    borderLeft: '3px solid #22C55E',
                    background:
                      'linear-gradient(90deg, rgba(34,197,94,.075), rgba(34,197,94,.015), transparent)',
                  }}
                >
                  {/* top label */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.1rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 800,
                        color: '#000000',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                      }}
                    >
                      Our Architecture
                    </span>
                  </div>

                  {/* architecture flow */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0',
                    }}
                  >
                    {[
                      {
                        num: '01',
                        title: 'Independent layers',
                        desc: 'Each part of the system can evolve independently.',
                      },
                      {
                        num: '02',
                        title: 'Fault isolation',
                        desc: 'A problem in one service does not bring down everything.',
                      },
                      {
                        num: '03',
                        title: 'Flexible scaling',
                        desc: 'Scale only the services that need more capacity.',
                      },
                      {
                        num: '04',
                        title: 'Faster delivery',
                        desc: 'Teams can deploy and update features without full-system risk.',
                      },
                    ].map((item, index) => (
                      <div
                        key={item.num}
                        style={{
                          position: 'relative',
                          display: 'grid',
                          gridTemplateColumns: '34px 1fr',
                          gap: '12px',
                          minHeight: '62px',
                        }}
                      >
                        {/* connector */}
                        {index < 3 && (
                          <div
                            style={{
                              position: 'absolute',
                              left: '16px',
                              top: '31px',
                              width: '1px',
                              height: '42px',
                              background:
                                'linear-gradient(to bottom, #22C55E, rgba(34,197,94,.12))',
                            }}
                          />
                        )}

                        {/* node */}
                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#ECFDF5',
                            border: '1px solid rgba(34,197,94,.35)',
                            color: '#16A34A',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            zIndex: 1,
                          }}
                        >
                          {item.num}
                        </div>

                        <div style={{ paddingBottom: '12px' }}>
                          <div
                            style={{
                              fontSize: '0.9rem',
                              fontWeight: 750,
                              color: '#0F172A',
                              lineHeight: 1.25,
                            }}
                          >
                            {item.title}
                          </div>

                          <div
                            style={{
                              fontSize: '0.82rem',
                              color: '#64748B',
                              lineHeight: 1.45,
                              marginTop: '3px',
                            }}
                          >
                            {item.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* bottom result */}
                  <div
                    style={{
                      marginTop: '5px',
                      paddingTop: '12px',
                      borderTop: '1px solid rgba(34,197,94,.15)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span
                      style={{
                        color: '#16A34A',
                        fontSize: '0.9rem',
                        fontWeight: 900,
                      }}
                    >
                      ✓
                    </span>

                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: '#15803D',
                      }}
                    >
                      Stable • Scalable • Maintainable
                    </span>
                  </div>
                </div>

                {/* CENTER */}
                <div className="arch-vs-divider">
                  <div className="arch-vs-line-h" />
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#001238',
                      border: '2px solid #22C55E',
                      color: '#67C84A',
                      fontSize: '0.75rem',
                      fontWeight: 900,
                      boxShadow: '0 0 25px rgba(34,197,94,.18)',
                      flexShrink: 0,
                    }}
                  >
                    VS
                  </div>
                  <div className="arch-vs-line-h" />
                  <div className="arch-vs-line-v" />
                </div>

                {/* TYPICAL APPROACH */}
                <div
                  style={{
                    position: 'relative',
                    padding: '1.35rem 1.4rem',
                    borderLeft: '3px solid #CBD5E1',
                    background:
                      'linear-gradient(90deg, rgba(148,163,184,.07), transparent)',
                    opacity: 0.9,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.1rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 800,
                        color: '#000000',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                      }}
                    >
                      Traditional Architecture
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0',
                    }}
                  >
                    {[
                      {
                        num: '01',
                        title: 'Tightly coupled',
                        desc: 'Changes in one area can affect the entire application.',
                      },
                      {
                        num: '02',
                        title: 'Cascading failures',
                        desc: 'One service problem can impact the complete system.',
                      },
                      {
                        num: '03',
                        title: 'Difficult to scale',
                        desc: 'The entire application often needs to scale together.',
                      },
                      {
                        num: '04',
                        title: 'Slower releases',
                        desc: 'Small changes may require testing and redeploying everything.',
                      },
                    ].map((item, index) => (
                      <div
                        key={item.num}
                        style={{
                          position: 'relative',
                          display: 'grid',
                          gridTemplateColumns: '34px 1fr',
                          gap: '12px',
                          minHeight: '62px',
                        }}
                      >
                        {index < 3 && (
                          <div
                            style={{
                              position: 'absolute',
                              left: '16px',
                              top: '31px',
                              width: '1px',
                              height: '42px',
                              background:
                                'linear-gradient(to bottom, #CBD5E1, rgba(203,213,225,.1))',
                            }}
                          />
                        )}

                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: '#F8FAFC',
                            border: '1px solid #CBD5E1',
                            color: '#94A3B8',
                            fontSize: '0.72rem',
                            fontWeight: 800,
                            zIndex: 1,
                          }}
                        >
                          {item.num}
                        </div>

                        <div style={{ paddingBottom: '12px' }}>
                          <div
                            style={{
                              fontSize: '0.9rem',
                              fontWeight: 700,
                              color: '#475569',
                              lineHeight: 1.25,
                            }}
                          >
                            {item.title}
                          </div>

                          <div
                            style={{
                              fontSize: '0.82rem',
                              color: '#94A3B8',
                              lineHeight: 1.45,
                              marginTop: '3px',
                            }}
                          >
                            {item.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      marginTop: '5px',
                      paddingTop: '12px',
                      borderTop: '1px solid #E2E8F0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span
                      style={{
                        color: '#ff0808ff',
                        fontSize: '0.9rem',
                        fontWeight: 900,
                      }}
                    >
                      !
                    </span>

                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: '#f10606ff',
                      }}
                    >
                      Fragile • Costly • Harder to evolve
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom architecture statement */}
              <div
                style={{
                  marginTop: '1.5rem',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  padding: '13px 20px',
                  borderTop: '1px solid rgba(15,23,42,.08)',
                  borderBottom: '1px solid rgba(15,23,42,.08)',
                }}
              >
                <span
                  style={{
                    width: '24px',
                    height: '1px',
                    background: '#22C55E',
                  }}
                />

                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: '#334155',
                    textAlign: 'center',
                  }}
                >
                  Independent components → controlled complexity → reliable software
                </span>

                <span
                  style={{
                    width: '24px',
                    height: '1px',
                    background: '#22C55E',
                  }}
                />
              </div>
            </div>
          </div>

          {/* ── DARK BOX: directly below top row, same section ── */}
          <div style={{
            background: 'linear-gradient(160deg, #010D1F 0%, #001525 55%, #011A10 100%)',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 -4px 0 0 #F8FAFC, 0 24px 60px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.07)'
          }}>

            {/* Header */}
            <div style={{ textAlign: 'center', padding: '2.5rem 2rem 2rem' }}>
              <div
                className="badge-pill dark"
                style={{
                  margin: '0 auto 0.85rem',
                  backgroundColor: 'rgba(34, 197, 94, 0.12)',
                  borderColor: 'rgba(34, 197, 94, 0.3)',
                  color: '#22C55E',
                }}
              >
                <ShieldCheck size={14} color="#22C55E" />
                <span>OUR APPROACH</span>
              </div>
              <h3 style={{
                fontSize: 'clamp(1.25rem, 2.2vw, 1.65rem)',
                fontWeight: 800,
                color: '#F1F5F9',
                letterSpacing: '-0.025em',
                margin: '0 0 0.6rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}>
                Built to grow and designed to adapt
              </h3>
              <p style={{
                fontSize: '0.95rem',
                color: 'var(--text-inverse-muted, #94a3b8)',
                margin: 0,
                maxWidth: '560px',
                marginLeft: 'auto',
                marginRight: 'auto',
                lineHeight: 1.65,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}>
                Instead of building everything into one tightly connected system, we separate the major parts of your software so they can evolve independently.
              </p>
            </div>

            {/* Thin divider */}
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '0 2rem' }} />

            {/* 4 Tier columns */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))' }}>
              {layers.map((layer, idx) => {
                const LayerIcon = layer.icon;
                const isLast = idx === layers.length - 1;
                return (
                  <div key={layer.id} className="arch-tier-col" style={{
                    position: 'relative', padding: '2rem 1.65rem 2.25rem',
                    background: 'rgba(255,255,255,0.02)',
                    borderRight: isLast ? 'none' : '1px solid rgba(255,255,255,0.07)'
                  }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${layer.color}BB, transparent)` }} />

                    <div style={{ fontSize: '0.72rem', fontWeight: 800, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)', color: layer.color, letterSpacing: '0.16em', marginBottom: '1rem' }}>
                      {layer.eyebrow}
                    </div>

                    <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${layer.color}15`, border: `1.5px solid ${layer.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', boxShadow: `0 0 16px ${layer.color}20` }}>
                      <LayerIcon size={20} color={layer.color} />
                    </div>

                    <h4 style={{
                      fontSize: '0.92rem',
                      fontWeight: 700,
                      color: '#F1F5F9',
                      margin: '0 0 0.55rem',
                      lineHeight: 1.35,
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}>{layer.title}</h4>
                    <p style={{
                      fontSize: '0.84rem',
                      color: '#94A3B8',
                      margin: '0 0 1.1rem',
                      lineHeight: 1.6,
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}>{layer.desc}</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {layer.points.map((pt, pi) => (
                        <div key={pi} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <ArrowRight size={11} color={layer.color} style={{ flexShrink: 0 }} />
                          <span style={{ fontSize: '0.84rem', color: '#CBD5E1', fontWeight: 500, fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>{pt}</span>
                        </div>
                      ))}
                    </div>

                    {!isLast && (
                      <div className="arch-tier-arrow" style={{ display: 'flex', position: 'absolute', right: '-13px', top: '42%', transform: 'translateY(-50%)', zIndex: 5, width: '26px', height: '26px', borderRadius: '50%', background: '#010D1F', border: `1.5px solid ${layer.color}55`, alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowRight size={11} color={layer.color} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom bar — still inside dark box */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '1.25rem 2rem 1.4rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', background: 'rgba(34,197,94,0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22C55E', flexShrink: 0, boxShadow: '0 0 8px rgba(34,197,94,0.6)' }} />
                {['1 Master engineering contract', 'Synchronized sprint cycles', 'Zero handoff disputes'].map((t, i, arr) => (
                  <React.Fragment key={i}>
                    <span style={{ fontSize: '0.875rem', color: '#CBD5E1', fontWeight: 600 }}>{t}</span>
                    {i < arr.length - 1 && <span style={{ color: '#334155' }}> • </span>}
                  </React.Fragment>
                ))}
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#67C84A', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>COORDINATED EXECUTION</div>
                <div style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: 500, marginTop: '0.2rem', lineHeight: 1.4 }}>One team. One roadmap. One outcome.</div>
              </div>
            </div>
          </div>
        </div>
      </div>


    </section>
  );
};
