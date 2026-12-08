import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

export const ApisFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const faqs = [
    {
      q: 'Which enterprise HR systems and payroll platforms are supported?',
      a: 'We build integrations with all major enterprise HR systems and payroll providers, including Workday, BambooHR, ADP Workforce Now, UKG (UltiPro), SAP SuccessFactors, Ceridian Dayforce, Gusto, and Rippling. We also build custom database connectors for proprietary on-premises employee databases.'
    },
    {
      q: 'Real-time vs scheduled sync: which model is best for business systems?',
      a: 'We implement a resilient hybrid model. High-urgency events (such as employee termination, security role revocation, or urgent customer orders) are dispatched in real time via instant webhooks. Less volatile data (such as end-of-day billing aggregates or bulk timesheet syncs) is processed through scheduled off-peak batch pipelines to conserve API quota.'
    },
    {
      q: 'How do you safeguard sensitive employee and financial data during API transmission?',
      a: `All data is encrypted in transit using TLS 1.3 with mutual TLS (mTLS) authentication and encrypted at rest using AES-256 in compliance with ${iso27001Fact.display || 'ISO/IEC 27001:2022'} standards. Furthermore, sensitive fields (such as Social Security Numbers, banking details, and salary figures) are masked or tokenized before leaving the source perimeter.`
    },
    {
      q: 'How do you prevent data conflicts and duplicate records during bi-directional synchronization?',
      a: 'We establish an explicit "System of Record" hierarchy for each data entity (for example, the HR system remains the authoritative master for employee names and departments, while the ERP remains the master for billing codes). We enforce idempotent transaction IDs and distributed timestamp locks so that out-of-order webhook packets never overwrite newer data.'
    },
    {
      q: 'How do you overcome strict third-party rate limits and API downtime?',
      a: 'We decouple API callers from destination services using asynchronous message brokers (AWS SQS or Apache Kafka). When a third-party platform experiences downtime or returns HTTP 429 (Too Many Requests), our middleware buffers outgoing transactions in dead-letter queues, applying intelligent exponential backoff and automatic retry loops once the service recovers.'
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
              From HR system connectors and real-time webhook resilience to data encryption and rate-limit buffering, here are the answers enterprises typically explore before building custom integration pipelines.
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
                API & data integration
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
                      fontSize: '15.5px',
                      lineHeight: 1.45,
                      fontWeight: 700,
                      color: isOpen ? '#071426' : '#1e293b',
                      paddingRight: '10px',
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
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
                          fontSize: '0.925rem',
                          lineHeight: 1.7,
                          fontWeight: 400,
                          color: 'var(--text-secondary, #475569)',
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)'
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
