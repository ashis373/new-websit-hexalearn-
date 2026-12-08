import React from "react";
import { ShieldCheck } from "lucide-react";

export const CustomSoftwareUseCases: React.FC = () => {
  const useCases = [
    {
      number: "01",
      sector: "EDTECH ENTERPRISE",
      title: "High-concurrency online assessment engine",
      metric: "150K+",
      metricLabel: "CONCURRENT USERS",
      detail:
        "Re-architected a legacy assessment platform into a scalable cloud architecture capable of handling peak examination traffic while maintaining 99.99% availability.",
      tech: ["React", "Node.js", "PostgreSQL", "AWS ECS", "Redis"],
      accent: "#00C2C6",
    },
    {
      number: "02",
      sector: "FINANCIAL SERVICES",
      title: "Automated compliance & audit workflow",
      metric: "70%",
      metricLabel: "FASTER AUDIT PREPARATION",
      detail:
        "Engineered a secure workflow platform that automated document indexing, approval chains, audit trails, and compliance operations.",
      tech: ["TypeScript", "Python", "GraphQL", "AWS KMS", "Docker"],
      accent: "#FFCD26",
    },
    {
      number: "03",
      sector: "HEALTHCARE & LIFESCIENCES",
      title: "HIPAA-compliant clinician training platform",
      metric: "100%",
      metricLabel: "DATA ISOLATION",
      detail:
        "Built a multi-tenant clinical learning platform with encrypted data flows, granular audit logging, role-based access, and HR system provisioning.",
      tech: ["Next.js", "Go", "MySQL", "OAuth2", "AWS Lambda"],
      accent: "#3E8F2A",
    },
  ];

  return (
    <section
      id="section-use-cases"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#000C22",
        color: "#ffffff",
        padding: "72px 22px 76px",
      }}
    >
      {/* =========================================================
          TECHNICAL BACKGROUND
      ========================================================= */}

      {/* Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.22,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(0,194,198,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(0,194,198,0.10) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 70%, transparent 100%)",
        }}
      />

      {/* Cyan glow */}
      <div
        style={{
          position: "absolute",
          width: "520px",
          height: "520px",
          top: "-260px",
          right: "-150px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,194,198,0.12), transparent 68%)",
          pointerEvents: "none",
        }}
      />

      {/* Green glow */}
      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          bottom: "-220px",
          left: "-150px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(62,143,42,0.10), transparent 68%)",
          pointerEvents: "none",
        }}
      />

      {/* Decorative circuit line - top right */}
      <div
        style={{
          position: "absolute",
          top: "100px",
          right: "0",
          width: "240px",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(0,194,198,0.45))",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "100px",
          right: "238px",
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: "#00C2C6",
          boxShadow: "0 0 18px rgba(0,194,198,0.7)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "150px",
          left: "0",
          width: "210px",
          height: "1px",
          background:
            "linear-gradient(90deg, rgba(62,143,42,0.4), transparent)",
          pointerEvents: "none",
        }}
      />

      {/* =========================================================
          MAIN CONTAINER
      ========================================================= */}

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "var(--container-wide, 1440px)",
          margin: "0 auto",
        }}
      >
        {/* =======================================================
            HEADER
        ======================================================= */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: "60px",
            alignItems: "end",
            marginBottom: "44px",
          }}
        >
          {/* LEFT */}
          <div>
            <div className="badge-pill dark" style={{ marginBottom: "14px" }}>
              <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
              <span>REAL-WORLD IMPACT</span>
            </div>

            <h2
              style={{
                margin: 0,
                maxWidth: "620px",
                fontSize: "clamp(2rem, 3.5vw, 2.75rem)",
                lineHeight: 1.18,
                letterSpacing: "-0.025em",
                fontWeight: 800,
                color: "#ffffff",
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
              }}
            >
              Software engineered for
              <span
                style={{
                  display: "block",
                  color: "#00C2C6",
                }}
              >
                measurable impact.
              </span>
            </h2>
          </div>

          {/* RIGHT */}
          <div>
            <p
              style={{
                margin: "0 0 16px",
                maxWidth: "510px",
                fontSize: "clamp(1rem, 1.2vw, 1.125rem)",
                lineHeight: 1.65,
                fontWeight: 400,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                color: "rgba(255, 255, 255, 0.8)",
              }}
            >
              We build custom software around real operational challenges —
              combining scalable architecture, secure engineering, and
              measurable business outcomes.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "13px",
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: "#3E8F2A",
                textTransform: "uppercase",
                fontFamily: "system-ui, -apple-system, sans-serif",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                        flexShrink: 0,
                  background: "#3E8F2A",
                  boxShadow: "0 0 10px rgba(62,143,42,0.7)",
                }}
              />
              Engineering outcomes that scale
            </div>
          </div>
        </div>

        {/* =======================================================
            CASE STUDY PIPELINE
        ======================================================= */}

        <div
          style={{
            position: "relative",
            borderTop: "1px solid rgba(0,194,198,0.18)",
          }}
        >
          {/* Main vertical system line */}
          <div
            style={{
              position: "absolute",
              left: "39px",
              top: "0",
              bottom: "0",
              width: "1px",
              background:
                "linear-gradient(to bottom, rgba(0,194,198,0.5), rgba(0,194,198,0.08), rgba(62,143,42,0.35))",
              pointerEvents: "none",
            }}
          />

          {useCases.map((uc, index) => (
            <div
              key={uc.number}
              className="impact-row"
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "80px minmax(0, 1fr) 245px",
                gap: "30px",
                alignItems: "center",
                padding: "25px 12px 25px 0",
                borderBottom: "1px solid rgba(148,163,184,0.13)",
                transition: "background 0.25s ease",
              }}
            >
              {/* =================================================
                  NUMBER / NODE
              ================================================= */}

              <div
                style={{
                  position: "relative",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "flex-start",
                  paddingTop: "3px",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#000C22",
                    border: `1px solid ${uc.accent}`,
                    boxShadow: `0 0 0 5px rgba(0,194,198,0.035), 0 0 16px ${uc.accent}33`,
                    zIndex: 2,
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 900,
                      color: uc.accent,
                      fontFamily: "monospace",
                    }}
                  >
                    {uc.number}
                  </span>
                </div>
              </div>

              {/* =================================================
                  CONTENT
              ================================================= */}

              <div style={{ minWidth: 0 }}>
                {/* Sector */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                    marginBottom: "8px",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    background: `${uc.accent}12`,
                    border: `1px solid ${uc.accent}30`,
                    color: uc.accent,
                    fontSize: "11px",
                    fontWeight: 900,
                    letterSpacing: "0.1em",
                    fontFamily: "monospace",
                  }}
                >
                  <span
                    style={{
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background: uc.accent,
                      boxShadow: `0 0 7px ${uc.accent}`,
                    }}
                  />

                  {uc.sector}
                </div>

                {/* Title */}
                <h3
                  style={{
                    margin: "0 0 8px",
                    fontSize: "20px",
                    lineHeight: 1.25,
                    letterSpacing: "-0.025em",
                    fontWeight: 800,
                    color: "#ffffff",
                  }}
                >
                  {uc.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    margin: 0,
                    maxWidth: "650px",
                    fontSize: "13px",
                    lineHeight: 1.65,
                    fontWeight: 600,
                    color: "#8799b0",
                  }}
                >
                  {uc.detail}
                </p>

                {/* Technology row */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "5px",
                    marginTop: "12px",
                  }}
                >
                  {uc.tech.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: "4px 7px",
                        borderRadius: "3px",
                        background: "rgba(255,255,255,0.035)",
                        border: "1px solid rgba(148,163,184,0.16)",
                        color: "#91a3b9",
                        fontSize: "11px",
                        fontWeight: 700,
                        fontFamily: "monospace",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* =================================================
                  IMPACT METRIC
              ================================================= */}

              <div
                style={{
                  position: "relative",
                  minHeight: "112px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  padding: "18px 20px",
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.045), rgba(255,255,255,0.015))",
                  border: `1px solid ${uc.accent}35`,
                  borderRadius: "7px",
                  overflow: "hidden",
                }}
              >
                {/* Corner graphic */}
                <div
                  style={{
                    position: "absolute",
                    right: "-18px",
                    top: "-18px",
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    border: `1px solid ${uc.accent}25`,
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    right: "16px",
                    top: "16px",
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    background: uc.accent,
                    boxShadow: `0 0 10px ${uc.accent}`,
                  }}
                />

                {/* Accent line */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "16px",
                    bottom: "16px",
                    width: "2px",
                    background: uc.accent,
                    boxShadow: `0 0 10px ${uc.accent}55`,
                  }}
                />

                <div
                  style={{
                    fontSize: "32px",
                    lineHeight: 1,
                    fontWeight: 900,
                    letterSpacing: "-0.045em",
                    color: uc.accent,
                    textShadow: `0 0 20px ${uc.accent}22`,
                  }}
                >
                  {uc.metric}
                </div>

                <div
                  style={{
                    marginTop: "7px",
                    fontSize: "11.5px",
                    fontWeight: 900,
                    letterSpacing: "0.09em",
                    color: "#d3dce8",
                    fontFamily: "monospace",
                  }}
                >
                  {uc.metricLabel}
                </div>

                <div
                  style={{
                    width: "32px",
                    height: "1px",
                    marginTop: "12px",
                    background: uc.accent,
                    opacity: 0.6,
                  }}
                />

                <div
                  style={{
                    marginTop: "6px",
                    fontSize: "11px",
                    color: "#687b93",
                  }}
                >
                  Measurable outcome
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* =======================================================
            BOTTOM SYSTEM SIGNAL
        ======================================================= */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "25px",
            marginTop: "20px",
            padding: "14px 4px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              fontSize: "13px",
              fontWeight: 800,
              color: "#9aabc0",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                        flexShrink: 0,
                background: "#3E8F2A",
                boxShadow: "0 0 10px rgba(62,143,42,0.8)",
              }}
            />

            Business outcome first
          </div>

          {/* System flow */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              fontSize: "11px",
              fontWeight: 800,
              color: "#667b95",
              letterSpacing: "0.08em",
              fontFamily: "monospace",
            }}
          >
            <span style={{ color: "#00C2C6" }}>STRATEGY</span>

            <span style={{ color: "#334961" }}>—</span>

            <span style={{ color: "#00C2C6" }}>ENGINEERING</span>

            <span style={{ color: "#334961" }}>—</span>

            <span style={{ color: "#FFCD26" }}>OUTCOME</span>

            <span style={{ color: "#334961" }}>—</span>

            <span style={{ color: "#3E8F2A" }}>SCALE</span>
          </div>
        </div>
      </div>

      {/* =========================================================
          RESPONSIVE
      ========================================================= */}

      <style>
        {`
          .impact-row:hover {
            background: linear-gradient(
              90deg,
              rgba(0,194,198,0.025),
              rgba(0,194,198,0.055),
              rgba(0,194,198,0.015)
            );
          }

          .impact-row:hover h3 {
            color: #00C2C6 !important;
            transition: color 0.25s ease;
          }

          @media (max-width: 900px) {
            .impact-row {
              grid-template-columns: 60px 1fr !important;
              gap: 20px !important;
            }

            .impact-row > div:nth-child(3) {
              grid-column: 2;
            }
          }

          @media (max-width: 700px) {
            #section-use-cases {
              padding: 58px 17px 62px !important;
            }

            #section-use-cases > div > div:first-child {
              grid-template-columns: 1fr !important;
              gap: 22px !important;
              margin-bottom: 34px !important;
            }

            .impact-row {
              grid-template-columns: 38px 1fr !important;
              gap: 14px !important;
              padding: 22px 0 !important;
            }

            .impact-row > div:nth-child(3) {
              grid-column: 2 !important;
            }

            .impact-row h3 {
              font-size: 18px !important;
            }

            .impact-row > div:nth-child(3) {
              min-height: 100px !important;
              padding: 16px 18px !important;
            }

            .impact-row > div:nth-child(3) > div:nth-child(3) {
              font-size: 28px !important;
            }
          }

          @media (max-width: 480px) {
            .impact-row {
              grid-template-columns: 1fr !important;
            }

            .impact-row > div:first-child {
              display: none !important;
            }

            .impact-row > div:nth-child(3) {
              grid-column: 1 !important;
            }

            #section-use-cases > div > div:last-child {
              flex-direction: column !important;
              align-items: flex-start !important;
            }
          }
        `}
      </style>
    </section>
  );
};