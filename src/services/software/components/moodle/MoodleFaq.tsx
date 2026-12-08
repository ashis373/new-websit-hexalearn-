import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export const MoodleFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How do you ensure custom Moodle plugins do not break during future core updates?',
      a: 'We strictly adhere to Moodle’s official Coding Guidelines and standard plugin architecture (such as local, mod, block, auth, and enrol types). We never modify Moodle core files directly. All custom logic interacts exclusively through official Moodle APIs, events, and hooks, guaranteeing smooth, error-free core upgrades.'
    },
    {
      q: 'Which Moodle versions and distributions do you support?',
      a: 'We support all active Moodle releases, including Moodle 4.1 LTS, 4.2, 4.3, 4.4, and Moodle Workplace. We also support legacy modernization for organizations running Moodle 3.x seeking migration to the latest PHP 8.x supported versions.'
    },
    {
      q: 'What is your process for executing complex Moodle upgrades with minimal downtime?',
      a: 'We follow a rigorous three-phase upgrade protocol: First, we clone your production database and moodledata directory into an isolated staging environment. Second, we test all existing plugins and themes against the target Moodle version, refactoring any deprecated functions. Third, we execute a rehearsed, automated maintenance-window migration with verified rollback snapshots.'
    },
    {
      q: 'How do you handle enterprise SSO and HR systems integrations in Moodle?',
      a: 'We implement SAML 2.0/OpenID Connect (OIDC) authentication plugins connecting Moodle to Okta, Microsoft Azure AD/Entra ID, or Google Workspace. For user provisioning and enrollment, we configure automated cron-based synchronizers that read employee status and organizational unit changes directly from your HR systems (such as Workday or BambooHR).'
    },
    {
      q: 'Can you create custom Moodle themes that match our corporate identity and accessibility standards?',
      a: 'Yes. We engineer bespoke child themes based on Moodle’s modern Boost framework. We customize every touchpoint—from color palettes, typography, and card components to dashboard layouts—while strictly guaranteeing WCAG, ADA, and 508 compliance and responsive mobile usability.'
    }
  ];

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#ffffff',
        padding: '75px 24px 80px',
        borderTop: '1px solid #edf1f5'
      }}
    >
      {/* Subtle background grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          opacity: 0.35,
          backgroundImage:
            'linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)'
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto'
        }}
      >
        {/* =====================================================
            HEADER
        ===================================================== */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.75fr 1.25fr',
            gap: '70px',
            alignItems: 'end',
            marginBottom: '48px'
          }}
          className="faq-header"
        >
          {/* LEFT TITLE */}
          <div>
            <div className="badge-pill" style={{ marginBottom: '15px' }}>
              <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #000c22)',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Questions
              <br />

              before we build

              <br />
              together
            </h2>
          </div>

          {/* RIGHT INTRO */}
          <div
            style={{
              maxWidth: '570px',
              paddingBottom: '4px'
            }}
          >
            <p
              style={{
                margin: 0,
                color: 'var(--text-secondary, #334155)',
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                fontWeight: 400,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              From custom Moodle plugin architecture and zero-friction upgrades to enterprise SSO, HR system connectors, and WCAG, ADA, and 508 compliance themes, here are the technical answers enterprises explore before engineering Moodle platforms.
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '18px'
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                        flexShrink: 0,
                  background: '#22c55e',
                  boxShadow: '0 0 0 5px rgba(34,197,94,0.10)'
                }}
              />

              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#000000',
                  textTransform: 'uppercase',
                  fontFamily: 'system-ui, -apple-system, sans-serif'
                }}
              >
                Moodle engineering & plugins
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
            FAQ LIST
        ===================================================== */}
        <div
          style={{
            borderTop: '1px solid #dfe6ec'
          }}
        >
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;

            return (
              <div
                key={idx}
                className={`faq-row ${isOpen ? 'faq-row-active' : ''}`}
                style={{
                  position: 'relative',
                  borderBottom: '1px solid #dfe6ec',
                  transition: 'background 0.25s ease'
                }}
              >
                {/* ACTIVE LEFT INDICATOR */}
                {isOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '14px',
                      bottom: '14px',
                      width: '3px',
                      borderRadius: '0 4px 4px 0',
                      background: 'linear-gradient(to bottom, #22c55e, #15803d)',
                      boxShadow: '0 0 12px rgba(34,197,94,0.22)'
                    }}
                  />
                )}

                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'grid',
                    gridTemplateColumns: '48px 1fr',
                    alignItems: 'center',
                    textAlign: 'left',
                    padding: '20px 8px 20px 20px',
                    gap: '16px',
                    gridAutoFlow: 'column'
                  }}
                >
                  {/* NUMBER */}
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: 800,
                      color: isOpen ? '#16a34a' : '#94a3b8',
                      letterSpacing: '0.08em'
                    }}
                  >
                    0{idx + 1}
                  </span>

                  {/* QUESTION */}
                  <span
                    style={{
                      fontSize: '15px',
                      lineHeight: 1.45,
                      fontWeight: 750,
                      color: isOpen ? '#071426' : '#1e293b',
                      paddingRight: '10px'
                    }}
                  >
                    {faq.q}
                  </span>

                  {/* PLUS / MINUS */}
                  <span
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      border: isOpen ? '1px solid #22c55e' : '1px solid #d5dee7',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isOpen ? '#15803d' : '#64748b',
                      fontSize: '17px',
                      fontWeight: 400,
                      background: isOpen ? 'rgba(34,197,94,0.06)' : '#ffffff',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {/* ANSWER */}
                {isOpen && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '48px 1fr',
                      gap: '16px',
                      padding: '0 20px 22px 20px'
                    }}
                    className="faq-answer"
                  >
                    {/* Empty number column */}
                    <div />

                    <div
                      style={{
                        borderLeft: '1px solid #dce5df',
                        paddingLeft: '20px',
                        width: '100%', maxWidth: '100%'
                      }}
                    >
                      <div
                        style={{
                          width: '28px',
                          height: '2px',
                          background: '#22c55e',
                          marginBottom: '11px'
                        }}
                      />

                      <p
                        style={{
                          margin: 0,
                          fontSize: '14px',
                          lineHeight: 1.75,
                          fontWeight: 600,
                          color: '#52637a'
                        }}
                      >
                        {faq.a}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* =====================================================
            BOTTOM SIGNAL
        ===================================================== */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '28px',
            paddingTop: '4px'
          }}
          className="faq-bottom"
        >
          <span
            style={{
              fontSize: '13px',
              fontWeight: 800,
              color: '#000000',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontFamily: 'system-ui, -apple-system, sans-serif'
            }}
          >
            CLEAR ANSWERS. BETTER DECISIONS.
          </span>

          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              fontSize: '13px',
              fontWeight: 800,
              color: '#000000',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontFamily: 'system-ui, -apple-system, sans-serif'
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                        flexShrink: 0,
                background: '#22c55e'
              }}
            />
            READY TO BUILD
          </span>
        </div>
      </div>

      {/* =====================================================
          RESPONSIVE
      ===================================================== */}
      <style>
        {`
          @media (max-width: 800px) {
            .faq-header {
              grid-template-columns: 1fr !important;
              gap: 28px !important;
              margin-bottom: 38px !important;
            }
          }

          @media (max-width: 600px) {
            .faq-header h2 {
              font-size: 38px !important;
            }

            .faq-row button {
              grid-template-columns: 32px 1fr 34px !important;
              gap: 10px !important;
              padding: 18px 4px 18px 16px !important;
            }

            .faq-answer {
              grid-template-columns: 32px 1fr !important;
              gap: 10px !important;
              padding: 0 20px 20px 16px !important;
            }

            /* Fixed: preserved answer on mobile/tablet */

            .faq-answer > div:nth-child(2) {
              padding-left: 15px !important;
            }

            .faq-row button > span:nth-child(2) {
              font-size: 14px !important;
            }

            .faq-bottom {
              flex-direction: column !important;
              align-items: flex-start !important;
              gap: 12px !important;
            }
          }
        `}
      </style>
    </section>
  );
};
