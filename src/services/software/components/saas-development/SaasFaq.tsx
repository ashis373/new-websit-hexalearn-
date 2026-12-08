import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export const SaasFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is SaaS architecture development?',
      a: 'SaaS architecture development involves designing and building the technical foundation of a Software-as-a-Service product. It includes application architecture, tenant management, data isolation, user access, subscription workflows, integrations, deployment, and operational monitoring.'
    },
    {
      q: 'What is multi-tenant SaaS architecture?',
      a: 'Multi-tenant architecture allows a single software platform to serve multiple customer organizations, known as tenants. Depending on the design, tenants may share application infrastructure and databases while access controls and data boundaries separate their information.'
    },
    {
      q: 'How do you protect data between SaaS tenants?',
      a: "Tenant data protection requires multiple controls, including server-side authorization, tenant-aware data access, appropriate database permissions, secure API design, and testing for cross-tenant access vulnerabilities. Database-level controls can provide additional protection where supported by the chosen database and architecture. The specific approach depends on the application's risk and data requirements."
    },
    {
      q: 'Should we use a shared database or a separate database for each tenant?',
      a: 'There is no single best option for every SaaS product. A shared database can simplify operations and reduce infrastructure overhead, while separate databases may provide stronger isolation or support specific customer requirements. Schema-per-tenant designs are another option. The decision depends on security, compliance, scale, customization, and operating costs.'
    },
    {
      q: 'Can you integrate subscription billing and payment gateways?',
      a: "Yes. Subscription workflows can be integrated with suitable payment providers to support plan selection, recurring billing, payment status updates, renewals, and subscription changes. The implementation depends on the provider's capabilities, the product's pricing model, and applicable business requirements."
    },
    {
      q: 'Can our SaaS platform support enterprise SSO?',
      a: "Enterprise single sign-on can be implemented using supported identity protocols such as SAML 2.0 or OpenID Connect. The design can account for organization-level identity configuration, user provisioning, and access policies, depending on the requirements of the platform and the customer's identity provider."
    },
    {
      q: 'Can you scale an existing SaaS application?',
      a: 'Yes. An existing platform can be assessed for database bottlenecks, inefficient application workflows, infrastructure limitations, and architectural constraints. Improvements may include query optimization, caching, application scaling, background processing, or architecture changes, depending on the findings.'
    },
    {
      q: 'Which technologies are used to develop SaaS platforms?',
      a: 'Technology selection depends on the product, team, integrations, and operating requirements. A solution may use React or another frontend framework, an appropriate backend framework, relational databases, APIs, cloud infrastructure, and automated deployment tooling. The architecture should fit the product rather than rely on a fixed technology stack.'
    },
    {
      q: 'How long does it take to develop a SaaS platform?',
      a: 'The timeline depends on product complexity, tenant requirements, subscription workflows, integrations, security needs, and the scope of the initial release. A focused minimum viable product generally requires less work than a mature enterprise platform. Requirements discovery and architecture planning help establish a realistic estimate.'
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
              From multi-tenant data isolation models and subscription billing to enterprise SSO, database partitioning, and scaling roadmaps, here are the architectural answers SaaS leaders explore before engineering software platforms.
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
                SaaS platform engineering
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
