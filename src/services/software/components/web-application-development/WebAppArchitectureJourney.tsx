import React from 'react';
import { ArrowRight, Cpu } from 'lucide-react';

export const WebAppArchitectureJourney: React.FC = () => {
  const steps = [
    {
      id: 'browser',
      title: 'Browser',
      subtitle: 'Modern, responsive interfaces',
      renderIcon: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Browser Window Frame */}
          <rect x="3.5" y="5.5" width="33" height="27" rx="4" stroke="#0F172A" strokeWidth="2" fill="#FFFFFF" />
          {/* Header Title Bar */}
          <line x1="3.5" y1="13" x2="36.5" y2="13" stroke="#0F172A" strokeWidth="1.75" />
          {/* Window Control Micro Dots */}
          <circle cx="8" cy="9.25" r="1.25" fill="#0F172A" />
          <circle cx="12.5" cy="9.25" r="1.25" fill="#0F172A" />
          <circle cx="17" cy="9.25" r="1.25" fill="#0F172A" />
          {/* Inner Web Page Container with Translucent Sky Tint */}
          <rect x="7" y="16.5" width="26" height="13" rx="2" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1" />
          {/* Vertical Sidebar Divider */}
          <line x1="14.5" y1="16.5" x2="14.5" y2="29.5" stroke="#38BDF8" strokeWidth="1" />
          {/* Content Preview Lines */}
          <line x1="18" y1="20.5" x2="29.5" y2="20.5" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="18" y1="24.5" x2="25.5" y2="24.5" stroke="#7DD3FC" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'experience',
      title: 'Experience Layer',
      subtitle: 'SPA/PWA\n(React/Next.js)',
      renderIcon: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Layered Modern UI Device Frame */}
          <rect x="6" y="5" width="28" height="30" rx="5" stroke="#0F172A" strokeWidth="2" fill="#FFFFFF" />
          {/* Top Header Navigation Line */}
          <line x1="11" y1="10" x2="29" y2="10" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
          {/* Floating UI Component Card with Vibrant Emerald Accent */}
          <rect x="9" y="14" width="22" height="16" rx="3" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.5" />
          {/* Primary Action Button Chip */}
          <rect x="12" y="17.5" width="8" height="3.5" rx="1.75" fill="#16A34A" />
          {/* Interactive UI Layout Bars */}
          <line x1="12" y1="24.5" x2="27" y2="24.5" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
          {/* Micro Component Node */}
          <circle cx="27" cy="18" r="2" fill="#38BDF8" />
        </svg>
      )
    },
    {
      id: 'gateway',
      title: 'API Gateway',
      subtitle: 'Security, routing,\n& rate limiting',
      renderIcon: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Protective Security Hexagon */}
          <polygon
            points="20,4.5 33.5,12.2 33.5,27.8 20,35.5 6.5,27.8 6.5,12.2"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="#FFFFFF"
          />
          {/* Central Circular Gateway Routing Hub */}
          <circle cx="20" cy="20" r="6" stroke="#0F172A" strokeWidth="1.75" fill="#F8FAFC" />
          <circle cx="20" cy="20" r="2.5" fill="#16A34A" />

          {/* Traffic Spoke Routers */}
          <line x1="20" y1="4.5" x2="20" y2="14" stroke="#16A34A" strokeWidth="1.75" strokeLinecap="round" />
          <line x1="20" y1="26" x2="20" y2="35.5" stroke="#16A34A" strokeWidth="1.75" strokeLinecap="round" />
          <line x1="25.2" y1="17" x2="33.5" y2="12.2" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="25.2" y1="23" x2="33.5" y2="27.8" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14.8" y1="23" x2="6.5" y2="27.8" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="14.8" y1="17" x2="6.5" y2="12.2" stroke="#0F172A" strokeWidth="1.5" strokeLinecap="round" />

          {/* Outer Network Node Points */}
          <circle cx="20" cy="4.5" r="1.5" fill="#16A34A" />
          <circle cx="20" cy="35.5" r="1.5" fill="#16A34A" />
          <circle cx="33.5" cy="12.2" r="1.25" fill="#0F172A" />
          <circle cx="33.5" cy="27.8" r="1.25" fill="#0F172A" />
          <circle cx="6.5" cy="27.8" r="1.25" fill="#0F172A" />
          <circle cx="6.5" cy="12.2" r="1.25" fill="#0F172A" />
        </svg>
      )
    },
    {
      id: 'services',
      title: 'Services',
      subtitle: 'Microservices\n& business logic',
      renderIcon: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Enterprise Server Blade Chassis */}
          <rect x="7" y="4.5" width="26" height="31" rx="3.5" stroke="#0F172A" strokeWidth="2" fill="#FFFFFF" />
          {/* Horizontal Shelf Partition Dividers */}
          <line x1="7" y1="14.5" x2="33" y2="14.5" stroke="#0F172A" strokeWidth="1.75" />
          <line x1="7" y1="25" x2="33" y2="25" stroke="#0F172A" strokeWidth="1.75" />

          {/* Blade Unit 1: LEDs + Drive Vents */}
          <circle cx="12" cy="9.5" r="1.5" fill="#16A34A" />
          <circle cx="16.5" cy="9.5" r="1.5" fill="#38BDF8" />
          <line x1="22" y1="9.5" x2="28.5" y2="9.5" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

          {/* Blade Unit 2: LEDs + Drive Vents */}
          <circle cx="12" cy="19.75" r="1.5" fill="#16A34A" />
          <circle cx="16.5" cy="19.75" r="1.5" fill="#38BDF8" />
          <line x1="22" y1="19.75" x2="28.5" y2="19.75" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

          {/* Blade Unit 3: LEDs + Drive Vents */}
          <circle cx="12" cy="30" r="1.5" fill="#16A34A" />
          <circle cx="16.5" cy="30" r="1.5" fill="#CBD5E1" />
          <line x1="22" y1="30" x2="28.5" y2="30" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'data',
      title: 'Data',
      subtitle: 'Relational/NoSQL\n(caching & search)',
      renderIcon: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Top Cylinder Cap Disc */}
          <ellipse cx="20" cy="8.5" rx="12.5" ry="4" stroke="#0F172A" strokeWidth="2" fill="#F8FAFC" />
          <circle cx="20" cy="8.5" r="1.5" fill="#16A34A" />

          {/* Segment 1 */}
          <path d="M 7.5,8.5 L 7.5,16.5 A 12.5 4 0 0 0 32.5,16.5 L 32.5,8.5" stroke="#0F172A" strokeWidth="2" fill="none" />
          <line x1="17.5" y1="16.5" x2="22.5" y2="16.5" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />

          {/* Segment 2 */}
          <path d="M 7.5,16.5 L 7.5,24.5 A 12.5 4 0 0 0 32.5,24.5 L 32.5,16.5" stroke="#0F172A" strokeWidth="2" fill="none" />
          <line x1="17.5" y1="24.5" x2="22.5" y2="24.5" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />

          {/* Bottom Base */}
          <path d="M 7.5,24.5 L 7.5,31.5 A 12.5 4 0 0 0 32.5,31.5 L 32.5,24.5" stroke="#0F172A" strokeWidth="2" fill="none" />
        </svg>
      )
    },
    {
      id: 'cloud',
      title: 'Cloud',
      subtitle: 'AWS/Azure/GCP\nscalable infra',
      renderIcon: () => (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Organic Enterprise Cloud Silhouette */}
          <path
            d="M 11 31 C 6.5 31 3 27.5 3 23 C 3 19.2 5.7 16 9.4 15.2 C 10.5 9.5 15.5 5 21.5 5 C 28.4 5 34 10.6 34 17.5 C 34 18.1 33.95 18.7 33.85 19.3 C 36.2 20.4 37.8 22.8 37.8 25.7 C 37.8 29.1 35.1 31.8 31.7 31.8 L 11 31.8"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#FFFFFF"
          />
          {/* Sub-node micro accent */}
          <circle cx="29" cy="26" r="2" fill="#38BDF8" />
          {/* Infrastructure Sync Upload Vector */}
          <line x1="19.5" y1="26" x2="19.5" y2="17.5" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
          <polyline points="16,20.5 19.5,17 23,20.5" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ];

  return (
    <section
      id="architecture-journey"
      style={{
        backgroundColor: '#ffffff',
        padding: '2.75rem 1.5rem',
        borderBottom: '1px solid #e2e8f0',
        position: 'relative'
      }}
    >
      <div className="container-wide" style={{
        maxWidth: 'var(--container-wide, 1440px)',
        margin: '0 auto',
        boxSizing: 'border-box'
      }}
      >
        <div className="journey-split-layout">
          <style>{`
            .journey-split-layout {
              display: grid;
              grid-template-columns: 310px 1px 1fr;
              gap: 2.5rem;
              align-items: center;
            }
            .journey-divider-line {
              width: 1px;
              height: 100%;
              min-height: 105px;
              background-color: #e2e8f0;
            }
            .journey-steps-row {
              display: grid;
              grid-template-columns: repeat(11, auto);
              align-items: flex-start;
              justify-content: space-between;
              width: 100%;
            }
            .journey-step-col {
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              max-width: 112px;
              cursor: default;
              transition: all 0.25s ease;
            }
            .journey-step-icon {
              width: 50px;
              height: 50px;
              border-radius: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
              margin-bottom: 0.5rem;
              transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
              background: transparent;
            }
            .journey-step-col:hover .journey-step-icon {
              transform: translateY(-4px) scale(1.08);
              background: #f0fdf4;
              box-shadow: 0 8px 20px rgba(22, 163, 74, 0.12);
            }
            .journey-step-col:hover .journey-step-title {
              color: #16a34a !important;
            }

            /* Gentle Floating Animation on Step Icons */
            .journey-icon-animated-0 { animation: journeyFloat 4s ease-in-out infinite 0s; }
            .journey-icon-animated-1 { animation: journeyFloat 4s ease-in-out infinite 0.4s; }
            .journey-icon-animated-2 { animation: journeyFloat 4s ease-in-out infinite 0.8s; }
            .journey-icon-animated-3 { animation: journeyFloat 4s ease-in-out infinite 1.2s; }
            .journey-icon-animated-4 { animation: journeyFloat 4s ease-in-out infinite 1.6s; }
            .journey-icon-animated-5 { animation: journeyFloat 4s ease-in-out infinite 2.0s; }

            @keyframes journeyFloat {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-3px); }
            }

            /* Flowing animated green arrows */
            .journey-arrow-col {
              display: flex;
              align-items: center;
              justify-content: center;
              padding-top: 13px;
              color: #16a34a;
              animation: arrowFlowPulse 2.8s ease-in-out infinite;
            }
            .journey-arrow-1 { animation-delay: 0.2s; }
            .journey-arrow-2 { animation-delay: 0.6s; }
            .journey-arrow-3 { animation-delay: 1.0s; }
            .journey-arrow-4 { animation-delay: 1.4s; }
            .journey-arrow-5 { animation-delay: 1.8s; }

            @keyframes arrowFlowPulse {
              0%, 100% {
                transform: translateX(0);
                opacity: 0.65;
              }
              50% {
                transform: translateX(4px);
                opacity: 1;
                filter: drop-shadow(0 0 5px rgba(22, 163, 74, 0.6));
              }
            }

            @media (max-width: 1120px) {
              .journey-split-layout {
                grid-template-columns: 1fr;
                gap: 2rem;
              }
              .journey-divider-line {
                display: none;
              }
              .journey-steps-row {
                grid-template-columns: repeat(6, 1fr);
                gap: 1.25rem;
              }
              .journey-arrow-col {
                display: none;
              }
              .journey-step-col {
                max-width: 100%;
              }
            }

            @media (max-width: 640px) {
              .journey-steps-row {
                grid-template-columns: repeat(2, 1fr);
                gap: 1.5rem 1rem;
              }
            }
          `}</style>

          {/* Left Column: Heading & Description */}
          <div>
            <div className="badge-pill" style={{ marginBottom: '0.75rem' }}>
              <Cpu size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>THE ARCHITECTURE JOURNEY</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                marginBottom: '0.65rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              From browser to cloud:<br />a connected ecosystem
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: 'var(--text-secondary, #64748b)',
                margin: 0,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              We design and build modern web applications using a scalable, secure, and modular architecture.
            </p>
          </div>

          {/* Center Vertical Divider */}
          <div className="journey-divider-line" aria-hidden="true" />

          {/* Right Column: Clean Horizontal Step Sequence with Animated Green Arrows */}
          <div className="journey-steps-row">
            {steps.map((step, idx) => {
              const isLast = idx === steps.length - 1;

              return (
                <React.Fragment key={step.id}>
                  <div className="journey-step-col">
                    <div className={`journey-step-icon journey-icon-animated-${idx}`}>
                      {step.renderIcon()}
                    </div>
                    <div
                      className="journey-step-title"
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: 800,
                        color: '#001238',
                        marginBottom: '0.2rem',
                        letterSpacing: '-0.01em',
                        whiteSpace: 'nowrap',
                        transition: 'color 0.2s ease'
                      }}
                    >
                      {step.title}
                    </div>
                    <div
                      style={{
                        fontSize: '0.725rem',
                        color: '#64748b',
                        lineHeight: 1.35,
                        whiteSpace: 'pre-line'
                      }}
                    >
                      {step.subtitle}
                    </div>
                  </div>

                  {!isLast && (
                    <div className={`journey-arrow-col journey-arrow-${idx + 1}`} aria-hidden="true">
                      <ArrowRight size={17} strokeWidth={2.5} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
