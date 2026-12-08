import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useBusinessFact } from "../../../../services/businessFacts";

export const UatGovernanceFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const iso9001Fact = useBusinessFact("compliance.iso_9001");
  const iso27001Fact = useBusinessFact("compliance.iso_27001");
  const iso9001Label = iso9001Fact.display || "ISO 9001:2015";
  const iso27001Label = iso27001Fact.display || "ISO/IEC 27001:2022";

  const faqs = [
    {
      q: "What is User Acceptance Testing?",
      a: "User Acceptance Testing (UAT) allows business users or designated stakeholders to validate whether a solution meets agreed business needs and acceptance criteria.",
    },
    {
      q: "Who is responsible for UAT approval?",
      a: "The designated business owners or authorized stakeholders typically make acceptance decisions, supported by documented test results.",
    },
    {
      q: "What is release governance?",
      a: "It is the process of evaluating test outcomes, defects, risks, approvals, and readiness criteria before a release decision.",
    },
    {
      q: "Can you help with ISO-related quality documentation?",
      a: `Yes. We can help organize relevant testing evidence and processes against agreed organizational requirements aligned with ${iso9001Label} & ${iso27001Label} frameworks. This is not the same as providing certification.`,
    },
    {
      q: "What documentation can be included?",
      a: "Depending on scope, deliverables may include test plans, acceptance scenarios, execution records, defect logs, risk summaries, approval records, and release-readiness reports.",
    },
  ];

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#ffffff",
        padding: "75px 24px 80px",
        borderTop: "1px solid #edf1f5",
      }}
    >
      {/* Subtle background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.35,
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "var(--container-wide, 1440px)",
          margin: "0 auto",
        }}
      >
        {/* =====================================================
            HEADER
        ===================================================== */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.75fr 1.25fr",
            gap: "70px",
            alignItems: "end",
            marginBottom: "48px",
          }}
          className="faq-header"
        >
          {/* LEFT TITLE */}
          <div>
            <div className="badge-pill" style={{ marginBottom: "15px" }}>
              <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                lineHeight: 1.18,
                letterSpacing: "-0.025em",
                fontWeight: 800,
                color: "var(--brand-navy-950, #000c22)",
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
              }}
            >
              Questions
              <br />
              before release
              <br />
              governance
            </h2>
          </div>

          {/* RIGHT INTRO */}
          <div
            style={{
              maxWidth: "570px",
              paddingBottom: "4px",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "var(--text-secondary, #334155)",
                fontSize: "clamp(1rem, 1.2vw, 1.125rem)",
                lineHeight: 1.65,
                fontWeight: 400,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)',
              }}
            >
              From stakeholder acceptance criteria and defect triage to release readiness reviews and {iso9001Label} &amp; {iso27001Label} quality audit evidence, here are the essential governance answers.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "18px",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                        flexShrink: 0,
                  background: "#22c55e",
                  boxShadow: "0 0 0 5px rgba(34,197,94,0.10)",
                }}
              />

              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: "#000000",
                  textTransform: "uppercase",
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                }}
              >
                ISO & RELEASE GOVERNANCE
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
            FAQ LIST
        ===================================================== */}
        <div
          style={{
            borderTop: "1px solid #dfe6ec",
          }}
        >
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;

            return (
              <div
                key={idx}
                className={`faq-row ${isOpen ? "faq-row-active" : ""}`}
                style={{
                  position: "relative",
                  borderBottom: "1px solid #dfe6ec",
                  transition: "background 0.25s ease",
                }}
              >
                {/* ACTIVE LEFT INDICATOR */}
                {isOpen && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "14px",
                      bottom: "14px",
                      width: "3px",
                      borderRadius: "0 4px 4px 0",
                      background: "linear-gradient(to bottom, #22c55e, #15803d)",
                      boxShadow: "0 0 12px rgba(34,197,94,0.22)",
                    }}
                  />
                )}

                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    display: "grid",
                    gridTemplateColumns: '48px 1fr',
                    alignItems: "center",
                    textAlign: "left",
                    padding: "20px 8px 20px 20px",
                    gap: "16px",
                    gridAutoFlow: "column",
                  }}
                >
                  {/* NUMBER */}
                  <span
                    style={{
                      fontSize: "12.5px",
                      fontWeight: 800,
                      color: isOpen ? "#16a34a" : "#94a3b8",
                      letterSpacing: "0.08em",
                    }}
                  >
                    0{idx + 1}
                  </span>

                  {/* QUESTION */}
                  <span
                    style={{
                      fontSize: "15.5px",
                      lineHeight: 1.45,
                      fontWeight: 700,
                      color: isOpen ? "#071426" : "#1e293b",
                      paddingRight: "10px",
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                    }}
                  >
                    {faq.q}
                  </span>

                  {/* PLUS / MINUS */}
                  <span
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      border: isOpen ? "1px solid #22c55e" : "1px solid #d5dee7",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: isOpen ? "#15803d" : "#64748b",
                      fontSize: "17px",
                      fontWeight: 400,
                      background: isOpen ? "rgba(34,197,94,0.06)" : "#ffffff",
                      transition: "all 0.25s ease",
                    }}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* ANSWER */}
                {isOpen && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: '48px 1fr',
                      gap: "16px",
                      padding: '0 20px 22px 20px',
                    }}
                    className="faq-answer"
                  >
                    {/* Empty number column */}
                    <div />

                    <div
                      style={{
                        borderLeft: "1px solid #dce5df",
                        paddingLeft: "20px",
                        width: '100%', maxWidth: '100%',
                      }}
                    >
                      <div
                        style={{
                          width: "28px",
                          height: "2px",
                          background: "#22c55e",
                          marginBottom: "11px",
                        }}
                      />

                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.925rem",
                          lineHeight: 1.7,
                          fontWeight: 400,
                          color: "var(--text-secondary, #475569)",
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)',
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
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "28px",
            paddingTop: "4px",
          }}
          className="faq-bottom"
        >
          <span
            style={{
              fontSize: "13px",
              fontWeight: 800,
              color: "#000000",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontFamily: 'var(--font-sans, "Inter", sans-serif)',
            }}
          >
            CLEAR ANSWERS. BETTER DECISIONS.
          </span>

          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              fontSize: "13px",
              fontWeight: 800,
              color: "#000000",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontFamily: 'var(--font-sans, "Inter", sans-serif)',
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                        flexShrink: 0,
                background: "#22c55e",
              }}
            />
            READY TO RELEASE
          </span>
        </div>
      </div>

      {/* =====================================================
          RESPONSIVE
      ===================================================== */}
      <style>
        {`
          @media (max-width: 1024px) {
            .faq-answer {
              display: grid !important;
            }
            .faq-answer > div:nth-child(2) {
              display: block !important;
              opacity: 1 !important;
              visibility: visible !important;
            }
          }

          @media (max-width: 800px) {
            .faq-header {
              grid-template-columns: 1fr !important;
              gap: 28px !important;
              margin-bottom: 38px !important;
            }
          }

          @media (max-width: 600px) {
            .faq-header h2 {
              font-size: clamp(1.75rem, 6vw, 2.25rem) !important;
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
              display: block !important;
              opacity: 1 !important;
              visibility: visible !important;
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
