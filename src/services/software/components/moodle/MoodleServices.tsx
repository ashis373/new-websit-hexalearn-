import React, { useState } from 'react';
import { Palette, Puzzle, Workflow, BarChart3, Layers } from 'lucide-react';

export const MoodleServices: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const services = [
    {
      category: 'THEME & BRANDING',
      title: 'Theme and interface customization',
      description: 'Transform standard Moodle layouts into modern, intuitive corporate academies and university portals aligned with your brand guidelines and accessibility requirements.',
      deliverables: [
        'Custom Boost child themes & SCSS design systems',
        'WCAG, ADA, and 508 compliance',
        'Mobile-first responsive UX and custom dashboard widgets',
        'Custom login, registration, and course catalog views'
      ],
      icon: Palette
    },
    {
      category: 'BESPOKE PLUGINS',
      title: 'Custom plugin development',
      description: 'Engineer bespoke Moodle plugins—local plugins, activity modules, question types, blocks, and course formats—adhering strictly to Moodle coding guidelines for zero upgrade friction.',
      deliverables: [
        'Custom activity modules & interactive learning tools',
        'Automated enrollment & course completion plugins',
        'Custom repository & file management integrations',
        'PSR-12 compliant, secure PHP and Mustache templates'
      ],
      icon: Puzzle
    },
    {
      category: 'WORKFLOW AUTOMATION',
      title: 'Course and user workflow enhancements',
      description: 'Eliminate repetitive administrative overhead with automated cohort allocations, rule-based course assignments, re-certification reminders, and streamlined grading interfaces.',
      deliverables: [
        'Automated cohort management & role provisioning',
        'Multi-stage rubric grading & peer review flows',
        'Automated prerequisite tracks & conditional access gates',
        'Email & SMS automated reminder notifications'
      ],
      icon: Workflow
    },
    {
      category: 'ANALYTICS & BI',
      title: 'Reporting and administration improvements',
      description: 'Build customized administrative dashboards, manager drill-downs, compliance transcripts, and automated data extractors connecting Moodle directly into corporate business intelligence tools.',
      deliverables: [
        'Configurable report builder custom sources & columns',
        'Executive completion, time-on-task, and dropout metrics',
        'Automated manager compliance digest emails',
        'Scheduled CSV/JSON data lake synchronization'
      ],
      icon: BarChart3
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative'
      }}
    >
      <style>{`
        .moodle-services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }
        .moodle-deliv-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.85rem 1.25rem;
        }
        @media (max-width: 992px) {
          .moodle-services-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .moodle-deliv-grid {
            grid-template-columns: 1fr !important;
            gap: 0.65rem !important;
          }
        }
      `}</style>

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>MOODLE DEVELOPMENT SERVICES</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#001738',
              letterSpacing: '-0.02em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Extend your LMS
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#475569',
              maxWidth: '800px',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            HexaLearn helps organizations unlock the full power of Moodle through tailored themes, bespoke plugins, automated workflows, and enterprise integrations.
          </p>
        </div>

        <div className="moodle-services-grid">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  borderRadius: '20px',
                  border: isHovered ? '1px solid #3E8F2A' : '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  padding: '2.5rem 2.25rem',
                  boxShadow: isHovered
                    ? '0 16px 36px rgba(0, 23, 56, 0.09)'
                    : '0 4px 18px rgba(0, 23, 56, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.25s ease',
                  transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Brand Green Highlight Bar on Hover */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    backgroundColor: '#3E8F2A',
                    opacity: isHovered ? 1 : 0,
                    transition: 'opacity 0.25s ease'
                  }}
                />

                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                  {/* Card Header: Icon + Category Badge */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.5rem'
                    }}
                  >
                    <div
                      style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '14px',
                        backgroundColor: isHovered ? '#3E8F2A' : '#f0fdf4',
                        color: isHovered ? '#ffffff' : '#3E8F2A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.25s ease',
                        border: '1px solid rgba(62, 143, 42, 0.25)'
                      }}
                    >
                      <Icon size={26} strokeWidth={2.2} />
                    </div>

                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        color: '#64748b',
                        backgroundColor: '#f8fafc',
                        padding: '0.3rem 0.75rem',
                        borderRadius: '6px',
                        border: '1px solid #e2e8f0',
                        fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                      }}
                    >
                      {svc.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: 'clamp(1.25rem, 2vw, 1.45rem)',
                      fontWeight: 700,
                      color: '#001738',
                      marginBottom: '0.85rem',
                      lineHeight: 1.35,
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '0.95rem',
                      color: '#64748b',
                      lineHeight: 1.65,
                      marginBottom: '1.75rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    {svc.description}
                  </p>
                </div>

                {/* Core Deliverables Grid */}
                <div
                  style={{
                    borderTop: '1px solid #f1f5f9',
                    paddingTop: '1.25rem',
                    marginTop: 'auto'
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#94a3b8',
                      marginBottom: '0.85rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}
                  >
                    CORE DELIVERABLES:
                  </div>

                  <div className="moodle-deliv-grid">
                    {svc.deliverables.map((deliv, dIdx) => (
                      <div
                        key={dIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          fontSize: '0.86rem',
                          color: '#334155',
                          lineHeight: 1.45,
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                        }}
                      >
                        <span
                          style={{
                            color: '#3E8F2A',
                            fontWeight: 800,
                            flexShrink: 0,
                            lineHeight: 1.2
                          }}
                        >
                          ✓
                        </span>
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
