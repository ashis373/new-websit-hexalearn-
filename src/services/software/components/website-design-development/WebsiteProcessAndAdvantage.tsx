import React from 'react';
import {
  GitBranch,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';
import { useBusinessFact, useFactFormatter } from '../../../../services/businessFacts';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    desc: 'Audit business goals, audience journeys, legacy content, analytics baselines, and technical constraints.',
    chip: 'Requirements & scope brief'
  },
  {
    step: '02',
    title: 'Plan',
    desc: 'Define sitemap taxonomy, CMS or custom stack architecture, API integrations, and delivery milestones.',
    chip: 'Architecture blueprint'
  },
  {
    step: '03',
    title: 'Design',
    desc: 'Produce wireframes, Figma design systems, high-craft visual assets, and interactive prototypes.',
    chip: 'Approved Figma prototype'
  },
  {
    step: '04',
    title: 'Develop',
    desc: 'Engineer responsive React, Next.js, PHP, WordPress, Shopify, and headless CMS solutions.',
    chip: 'Clean versioned codebase'
  },
  {
    step: '05',
    title: 'Test',
    desc: 'Validate cross-browser parity, Core Web Vitals, technical SEO, security headers, and WCAG, ADA, and 508 compliance.',
    chip: 'QA & compliance sign-off'
  },
  {
    step: '06',
    title: 'Launch & support',
    desc: 'Deploy cleanly to production with GA4 telemetry, ongoing monitoring, maintenance updates, and iterative growth.',
    chip: 'Managed SLA & care'
  }
];

const ADVANTAGES = [
  {
    num: '01',
    title: 'Design-led development approach',
    detail: 'UI/UX architects and engineers collaborate from day one so responsive fidelity survives handoff into production code.'
  },
  {
    num: '02',
    title: 'Business-focused digital experiences',
    detail: 'Every page template, landing flow, and checkout step is structured around measurable conversion and clarity.'
  },
  {
    num: '03',
    title: 'Scalable and maintainable architecture',
    detail: 'Modular components, documented APIs, and clean CMS content models prevent technical debt as teams grow.'
  },
  {
    num: '04',
    title: 'Responsive and accessible websites',
    detail: 'Tested across mobile, tablet, and desktop breakpoints for reliable WCAG, ADA, and 508 compliance.'
  },
  {
    num: '05',
    title: 'Secure technology integrations',
    detail: 'ISO 9001:2015 & ISO/IEC 27001:2022 aligned engineering practices protect forms, payment gateways, and databases.'
  },
  {
    num: '06',
    title: 'Performance-driven solutions',
    detail: 'Optimized asset payloads, clean markup, and edge caching keep Core Web Vitals and PageSpeed metrics consistently green.'
  },
  {
    num: '07',
    title: 'Ongoing technical support',
    detail: 'Post-launch maintenance, security patching, CMS enhancements, and analytics telemetry monitoring keep your platform healthy.'
  }
];

export const WebsiteProcessAndAdvantage: React.FC = () => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const formatFacts = useFactFormatter();
  return (
    <>
      {/* =================================================================== */}
      {/* SECTION 06 — OUR DEVELOPMENT PROCESS                                */}
      {/* =================================================================== */}
      <section
        id="section-process"
        style={{
          backgroundColor: '#f8fafc',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <style>{`
          .wd-process-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 1.35rem;
          }
          @media (max-width: 1024px) {
            .wd-process-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            }
          }
          @media (max-width: 640px) {
            .wd-process-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        <div style={{ maxWidth: 'var(--container-max, 1280px)', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ maxWidth: '800px', marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)' }}>
            <div
              className="badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(73, 164, 41, 0.10)',
                color: 'var(--brand-primary, #3E8F2A)',
                border: '1px solid rgba(73, 164, 41, 0.25)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem',
                textAlign: 'left'
              }}
            >
              <GitBranch size={14} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
              <span>OUR DEVELOPMENT PROCESS</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: '#001238',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                margin: '0 0 1rem 0',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Structured execution from discovery through ongoing support
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: '#475569',
                lineHeight: 1.65,
                maxWidth: '800px',
                margin: 0,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Clear milestones, transparent staging builds, and strict verification gates ensure
              every release ships cleanly on schedule.
            </p>
          </div>

          <div className="wd-process-grid">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  boxShadow: '0 4px 16px -6px rgba(0, 18, 56, 0.06)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-display, "Outfit", sans-serif)',
                        fontSize: '1.35rem',
                        fontWeight: 800,
                        color: '#004593'
                      }}
                    >
                      {item.step}
                    </span>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: '#3E8F2A',
                        backgroundColor: 'rgba(103, 200, 74, 0.12)',
                        borderRadius: '9999px',
                        padding: '0.25rem 0.7rem',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase'
                      }}
                    >
                      STAGE {item.step}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.2rem, 1.8vw, 1.38rem)',
                      fontWeight: 800,
                      color: '#001238',
                      lineHeight: 1.3,
                      margin: '0 0 0.5rem 0',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    {item.title}
                  </h3>

                  <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '0.85rem',
                    borderTop: '1px solid #f1f5f9',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <CheckCircle2 size={14} color="#3E8F2A" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#001238' }}>
                    {item.chip}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 07 — WHY CHOOSE HEXALEARN                                   */}
      {/* =================================================================== */}
      <section
        id="section-why-hexalearn"
        style={{
          backgroundColor: '#001238',
          color: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <style>{`
          .wd-why-grid {
            display: grid;
            grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.18fr);
            gap: 3rem;
            align-items: start;
          }
          .wd-kpi-mini-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.85rem;
          }
          @media (max-width: 991px) {
            .wd-why-grid {
              grid-template-columns: 1fr !important;
              gap: 2rem !important;
            }
          }
          @media (max-width: 520px) {
            .wd-kpi-mini-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        <div style={{ maxWidth: 'var(--container-max, 1280px)', margin: '0 auto', padding: '0 1.5rem' }}>
          <div className="wd-why-grid">
            {/* Left Authority Column */}
            <div>
              <div
                className="badge-pill dark"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontWeight: 800,
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full, 9999px)',
                  backgroundColor: 'rgba(0, 210, 212, 0.12)',
                  color: 'var(--brand-cyan-300, #00D2D4)',
                  border: '1px solid rgba(0, 210, 212, 0.25)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.85rem',
                  textAlign: 'left'
                }}
              >
                <ShieldCheck size={14} color="var(--brand-cyan-300, #00D2D4)" style={{ flexShrink: 0 }} />
                <span>WHY CHOOSE HEXALEARN</span>
              </div>

              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  lineHeight: 1.18,
                  letterSpacing: '-0.025em',
                  margin: '0 0 1.1rem 0',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Engineering rigor meets thoughtful visual craft
              </h2>

              <p
                style={{
                  fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                  color: '#94a3b8',
                  lineHeight: 1.65,
                  margin: '0 0 2rem 0',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                Unlike surface-level web agencies, HexaLearn pairs creative design specialists with
                senior software engineers, security architects, and dedicated QA teams under one
                accountable delivery framework.
              </p>

              {/* Quantitative Assurance Cards */}
              <div className="wd-kpi-mini-grid">
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(103, 200, 74, 0.28)',
                    borderRadius: '14px',
                    padding: '1.1rem'
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display, "Outfit", sans-serif)',
                      fontSize: '1.75rem',
                      fontWeight: 800,
                      color: '#67C84A',
                      lineHeight: 1.1
                    }}
                  >
                    100%
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', marginTop: '0.3rem' }}>
                    Client code ownership
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                    Zero vendor or theme lock-in
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(0, 210, 212, 0.28)',
                    borderRadius: '14px',
                    padding: '1.1rem'
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display, "Outfit", sans-serif)',
                      fontSize: '1.35rem',
                      fontWeight: 800,
                      color: '#00D2D4',
                      lineHeight: 1.2
                    }}
                  >
                    {iso27001Fact.display || 'ISO/IEC 27001:2022'}
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff', marginTop: '0.35rem' }}>
                    Certified security posture
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                    WCAG, ADA, and 508 compliance ready
                  </div>
                </div>
              </div>
            </div>

            {/* Right Structured Differentiators List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {ADVANTAGES.map((adv) => (
                <div
                  key={adv.num}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.09)',
                    borderRadius: '14px',
                    padding: '1rem 1.2rem'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-display, "Outfit", sans-serif)',
                      fontSize: '0.85rem',
                      fontWeight: 800,
                      color: '#67C84A',
                      backgroundColor: 'rgba(103, 200, 74, 0.14)',
                      border: '1px solid rgba(103, 200, 74, 0.3)',
                      borderRadius: '8px',
                      width: '32px',
                      height: '32px',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: '2px'
                    }}
                  >
                    {adv.num}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <h3
                      style={{
                        fontSize: '1.02rem',
                        fontWeight: 700,
                        color: '#ffffff',
                        lineHeight: 1.3,
                        margin: '0 0 0.25rem 0',
                        fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                      }}
                    >
                      {adv.title}
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: '#94a3b8', lineHeight: 1.55, margin: 0 }}>
                      {formatFacts(adv.detail)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
