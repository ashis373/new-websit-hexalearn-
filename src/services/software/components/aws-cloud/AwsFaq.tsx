import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

export const AwsFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  const faqs = [
    {
      q: 'How do you design AWS cloud architectures for enterprise scalability and reliability?',
      a: 'We design architectures based on the six pillars of the AWS Well-Architected Framework: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability. We deploy decoupled containerized workloads across multiple Availability Zones with auto-scaling groups and Multi-AZ database clustering.'
    },
    {
      q: 'What is your methodology for migrating legacy on-premises applications to AWS?',
      a: 'We follow the AWS 7 Rs migration framework (Rehost, Replatform, Refactor, Repurchase, Retain, Retire, Relocate). We begin with a Total Cost of Ownership (TCO) and dependency assessment, execute automated pilot migrations to validate network latencies, and execute cutovers with minimal downtime using AWS Database Migration Service (DMS).'
    },
    {
      q: 'How do you implement CI/CD pipelines to ensure safe, automated deployments?',
      a: 'We codify deployment pipelines using GitHub Actions, GitLab CI, or AWS CodePipeline. Every code merge triggers automated linting, unit tests, container security scanning (Trivy), and deployment to staging. Production updates utilize blue/green or canary deployment strategies with automated rollback if synthetic canary tests detect anomalies.'
    },
    {
      q: `How do you enforce cloud security and compliance (${iso27001Label}, SOC 2)?`,
      a: `We implement defense-in-depth security: least-privilege IAM policies, AWS WAF rules, GuardDuty threat detection, AWS Security Hub continuous audits, and complete encryption at rest and in transit via AWS KMS. All configurations align with ${iso27001Label}, SOC 2, and CIS AWS Foundations benchmarks.`
    },
    {
      q: 'How do you optimize and reduce recurring AWS cloud costs (FinOps)?',
      a: 'Our FinOps engineers analyze CloudWatch and Cost Explorer telemetry to identify idle resources, oversized EC2/RDS instances, and unattached EBS volumes. We implement automated scheduling for staging environments, compute Savings Plans and Reserved Instances, and migrate static assets to S3 Intelligent-Tiering, routinely cutting enterprise cloud bills by 25% to 40%.'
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
              From AWS Well-Architected Framework design and migration strategies to CI/CD automation, cloud security, and FinOps cost reduction, here are the technical answers enterprises explore before deploying on AWS.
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
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                Cloud & DevOps infrastructure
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
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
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
                          fontSize: '0.925rem',
                          lineHeight: 1.7,
                          fontWeight: 400,
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                          color: 'var(--text-secondary, #475569)'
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
