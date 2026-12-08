
import React from 'react';
import {
  Compass,
  Calendar,
  Image,
  MessageSquare,
  Target,
  BarChart3,
  Share2,
  ArrowUpRight
} from 'lucide-react';

interface SocialMarketingCapabilitiesProps {
  onStartProject?: () => void;
}

export const SocialMarketingCapabilities: React.FC<SocialMarketingCapabilitiesProps> = ({
  onStartProject
}) => {
  const capabilities = [
    {
      title: 'Social media strategy',
      description: 'Define platform priorities, audience segments, messaging, and engagement objectives.',
      deliverables: [
        'Platform role definition (LinkedIn, X, YouTube, and Meta)',
        'Executive voice & brand tone guidelines',
        'Competitor social footprint benchmarking',
        'Audience interest & engagement matrix'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: Compass,
      chip: 'Channel strategy'
    },
    {
      title: 'Content planning & calendars',
      description: 'Organize campaigns, publishing schedules, and recurring content themes.',
      deliverables: [
        'Monthly thematic content calendars',
        'Peak engagement time distribution scheduling',
        'Real-time cultural & industry moment reactivity',
        'Cross-platform asset preparation timelines'
      ],
      iconBg: '#f0fdf4',
      iconColor: '#3E8F2A',
      iconBorder: '#bbf7d0',
      icon: Calendar,
      chip: 'Editorial calendar'
    },
    {
      title: 'Creative content development',
      description: 'Produce social graphics, short-form videos, and campaign assets.',
      deliverables: [
        'High-resolution carousel slides & data infographics',
        'Vertical short-form video snippets (Reels and Shorts)',
        'Animated motion graphics & quote cards',
        'Interactive poll & survey creative design'
      ],
      iconBg: '#fef3c7',
      iconColor: '#d97706',
      iconBorder: '#fde68a',
      icon: Image,
      chip: 'Creative assets'
    },
    {
      title: 'Community engagement',
      description: 'Support audience interaction, response planning, and brand communication.',
      deliverables: [
        'Rapid comment monitoring & SLA-based responses',
        'Escalation protocols for technical inquiries',
        'Peer discussion initiation in enterprise groups',
        'Sentiment moderation & brand safety compliance'
      ],
      iconBg: '#fdf2f8',
      iconColor: '#db2777',
      iconBorder: '#fbcfe8',
      icon: MessageSquare,
      chip: 'Community care'
    },
    {
      title: 'Social campaigns',
      description: 'Develop organic and paid social initiatives aligned with business objectives.',
      deliverables: [
        'Product launch & corporate milestone campaigns',
        'Employee advocacy & brand ambassador programs',
        'Influencer & industry analyst co-promotions',
        'Event & conference live social amplification'
      ],
      iconBg: '#f5f3ff',
      iconColor: '#7c3aed',
      iconBorder: '#ddd6fe',
      icon: Target,
      chip: 'Campaign growth'
    },
    {
      title: 'Performance reporting',
      description: 'Evaluate reach, engagement, traffic, and other relevant campaign indicators.',
      deliverables: [
        'Weekly & monthly engagement telemetry dashboards',
        'Referral traffic attribution in Google Analytics 4',
        'Audience growth velocity & demographic reports',
        'Top-performing content format post-mortems'
      ],
      iconBg: '#eff6ff',
      iconColor: '#0284c7',
      iconBorder: '#bfdbfe',
      icon: BarChart3,
      chip: 'Social telemetry'
    }
  ];

  return (
    <section
      id="section-capabilities"
      className="social-capabilities-section"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <style>
        {`
          .social-capabilities-section .capability-item {
            position: relative;
            display: flex;
            flex-direction: column;
            padding: 2rem 1.75rem 2.25rem;
            border-top: 1px solid #e2e8f0;
            transition: background-color .25s ease, border-color .25s ease;
          }

          .social-capabilities-section .capability-item:hover {
            background-color: #f8fafc;
            border-top-color: #b9dcae;
          }

          .social-capabilities-section .capability-icon {
            width: 48px;
            height: 48px;
            flex-shrink: 0;
            border-radius: 13px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform .25s ease;
          }

          .social-capabilities-section .capability-item:hover .capability-icon {
            transform: translateY(-3px);
          }

          .social-capabilities-section .capability-number {
            font-size: 0.75rem;
            font-weight: 800;
            color: #94a3b8;
            letter-spacing: .08em;
            font-family: var(--font-sans, "Inter", sans-serif);
          }

          .social-capabilities-section .capability-chip {
            font-size: 0.72rem;
            font-weight: 700;
            color: #0f172a;
            background-color: #f1f5f9;
            padding: 0.25rem 0.65rem;
            border-radius: 9999px;
            letter-spacing: .04em;
            white-space: nowrap;
          }

          .social-capabilities-section .deliverable-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: .65rem;
          }

          .social-capabilities-section .deliverable-list li {
            font-size: .92rem;
            color: #334155;
            display: flex;
            align-items: flex-start;
            gap: .65rem;
            line-height: 1.55;
          }

          .social-capabilities-section .capability-arrow {
            color: #94a3b8;
            transition: transform .25s ease, color .25s ease;
          }

          .social-capabilities-section .capability-item:hover .capability-arrow {
            color: #3E8F2A;
            transform: translate(3px, -3px);
          }

          .social-capabilities-section .capability-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: 2.5rem;
          }

          .social-capabilities-section .capability-header {
            display: grid;
            grid-template-columns: 1fr .85fr;
            align-items: end;
            gap: 3rem;
            margin-bottom: 3.5rem;
          }

          .social-capabilities-section .capability-intro {
            padding-left: 1.75rem;
            border-left: 2px solid #67C84A;
          }

          @media (max-width: 900px) {
            .social-capabilities-section .capability-header {
              grid-template-columns: 1fr;
              gap: 1.25rem;
              margin-bottom: 2.5rem;
            }

            .social-capabilities-section .capability-intro {
              padding-left: 1rem;
            }

            .social-capabilities-section .capability-grid {
              column-gap: 1rem;
            }
          }

          @media (max-width: 640px) {
            .social-capabilities-section .capability-grid {
              grid-template-columns: 1fr;
            }

            .social-capabilities-section .capability-item {
              padding: 1.5rem .75rem 1.75rem;
            }
          }
        `}
      </style>

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        {/* Editorial heading */}
        <div className="capability-header">

          <div>
            <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
              <Share2 size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>ENGAGEMENT CAPABILITIES</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                color: '#001238',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Turn digital interactions into stronger brand relationships
            </h2>
          </div>

          <div className="capability-intro">
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#475569',
                margin: '0',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              A consistent digital presence helps organizations communicate their value, share useful information, and build stronger connections with their audiences.
            </p>
          </div>

        </div>

        {/* Capability editorial grid */}
        <div className="capability-grid">
          {capabilities.map((c, i) => {
            const Icon = c.icon;

            return (
              <article
                key={i}
                className="capability-item"
              >
                {/* Top information row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    marginBottom: '1.5rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span className="capability-number">
                      0{i + 1}
                    </span>

                    <div
                      className="capability-icon"
                      style={{
                        backgroundColor: c.iconBg,
                        border: `1px solid ${c.iconBorder}`
                      }}
                    >
                      <Icon size={24} color={c.iconColor} />
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                    fontWeight: 700,
                    color: '#001238',
                    marginBottom: '0.75rem',
                    lineHeight: 1.3,
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                  }}
                >
                  {c.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: '0.95rem',
                    color: '#64748b',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  {c.description}
                </p>

                {/* Deliverables */}
                <div
                  style={{
                    borderTop: '1px solid #f1f5f9',
                    paddingTop: '1.25rem',
                    marginTop: 'auto'
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginBottom: '.85rem'
                    }}
                  >
                    CORE DELIVERABLES:
                  </div>

                  <ul className="deliverable-list">
                    {c.deliverables.map((d, di) => (
                      <li key={di}>
                        <span
                          style={{
                            color: 'var(--brand-primary, #3E8F2A)',
                            fontWeight: 800,
                            fontSize: '1rem',
                            lineHeight: '1.4',
                            flexShrink: 0
                          }}
                        >
                          •
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
