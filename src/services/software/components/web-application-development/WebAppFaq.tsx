import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

export const WebAppFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const faqs = [
    {
      q: 'What technologies do you use for web applications?',
      a: 'We engineer modern frontend interfaces using React, Next.js, TypeScript, and modern responsive CSS architectures. On the backend, we build high-throughput APIs and microservices in Node.js, Go, and Python. We back our applications with PostgreSQL, MongoDB, Redis, and Elasticsearch, containerized via Docker and orchestrated on AWS, Azure, or GCP with Kubernetes.'
    },
    {
      q: 'How do you ensure security and data protection?',
      a: `Security is architected from day one. Our delivery pipelines strictly adhere to OWASP Top 10 standards and ${iso27001Fact.display || 'ISO/IEC 27001:2022'} ISMS principles. We implement TLS 1.3 encryption for data in transit, AES-256 for data at rest, OAuth 2.0/OIDC role-based access control, zero-trust network policies, and automated SAST/DAST vulnerability scanning in every CI/CD deployment.`
    },
    {
      q: 'Can you integrate with our existing systems?',
      a: 'Yes. We regularly connect custom web applications with legacy mainframes, enterprise ERPs (SAP, NetSuite, Oracle), CRMs (Salesforce, HubSpot), payment gateways (Stripe, Adyen), and internal authentication systems (Okta, Azure AD). We build resilient integrations using REST, GraphQL, gRPC, and asynchronous webhook queues.'
    },
    {
      q: 'What happens after launch?',
      a: 'We provide comprehensive 30-day post-launch hypercare followed by custom SLA-backed maintenance and support agreements. This includes 24/7 uptime monitoring with Datadog/Prometheus, continuous performance tuning, automated security patches, cloud cost optimization, and ongoing agile development sprints for new features.'
    }
  ];

  return (
    <section
      id="faq-section"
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
            <div className="badge-pill" style={{ marginBottom: '1rem' }}>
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
              From modern frontend architecture and cloud backends to security protocols and SLA-backed maintenance, here are the answers enterprises typically explore before building custom web applications.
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
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'var(--brand-primary, #16a34a)',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                Web application engineering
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
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--text-secondary, #64748b)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Clear answers. Better decisions.
          </span>

          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '7px',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--brand-primary, #16a34a)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                        flexShrink: 0,
                background: '#16a34a'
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
