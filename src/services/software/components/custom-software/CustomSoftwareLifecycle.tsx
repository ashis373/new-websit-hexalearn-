import React from "react";
import { ShieldCheck } from "lucide-react";

export const CustomSoftwareLifecycle: React.FC = () => {
  const stages = [
    {
      number: "01",
      title: "Discover",
      subtitle: "Understand the business",
      description:
        "We define your goals, users, workflows, and technical requirements before development begins.",
      technologies: ["Business Analysis", "UX Research", "Requirements"],
      accent: "#16A34A",
    },
    {
      number: "02",
      title: "Design",
      subtitle: "Plan the right solution",
      description:
        "We create the product architecture, user experience, data models, and technical blueprint.",
      technologies: ["UI/UX", "Architecture", "Prototyping"],
      accent: "#16A34A",
    },
    {
      number: "03",
      title: "Build",
      subtitle: "Engineer the platform",
      description:
        "Our engineers build scalable web, mobile, API, and backend systems using modern technologies.",
      technologies: ["React", "Next.js", "Node.js", "React Native"],
      accent: "#16A34A",
    },
    {
      number: "04",
      title: "Integrate",
      subtitle: "Connect your ecosystem",
      description:
        "We connect APIs, databases, third-party services, payments, analytics, and enterprise systems.",
      technologies: ["REST", "GraphQL", "PostgreSQL", "Cloud"],
      accent: "#16A34A",
    },
    {
      number: "05",
      title: "Validate",
      subtitle: "Test for reliability",
      description:
        "Security, performance, accessibility, and automated testing ensure the platform is ready for production.",
      technologies: ["QA", "Security", "Performance"],
      accent: "#16A34A",
    },
    {
      number: "06",
      title: "Launch",
      subtitle: "Deploy with confidence",
      description:
        "We release your software through controlled deployments with monitoring and production safeguards.",
      technologies: ["CI/CD", "Docker", "AWS", "Monitoring"],
      accent: "#16A34A",
    },
  ];

  return (
    <section
      id="section-lifecycle"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#ffffff",
        padding: "72px 24px 75px",
        color: "#000000",
      }}
    >
      {/* =========================================================
          BACKGROUND
      ========================================================= */}

      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 82% 15%, rgba(15,23,42,0.03), transparent 28%), radial-gradient(circle at 8% 85%, rgba(34,197,94,0.04), transparent 28%)",
        }}
      />

      {/* Engineering grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.28,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          maskImage:
            "linear-gradient(to bottom, black 0%, transparent 82%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, transparent 82%)",
        }}
      />

      {/* Decorative engineering circles */}
      <div
        style={{
          position: "absolute",
          top: "70px",
          right: "-180px",
          width: "440px",
          height: "440px",
          border: "1px solid rgba(0,0,0,0.04)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "125px",
          right: "-125px",
          width: "330px",
          height: "330px",
          border: "1px solid rgba(34,197,94,0.07)",
          borderRadius: "50%",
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
        {/* =========================================================
            HEADER
        ========================================================= */}

        <div
          className="lifecycle-header"
          style={{
            display: "grid",
            gridTemplateColumns:
              "minmax(min(100%, 300px), 0.95fr) minmax(min(100%, 350px), 1.05fr)",
            gap: "55px",
            alignItems: "end",
            marginBottom: "48px",
          }}
        >
          {/* LEFT */}
          <div>
            <div className="badge-pill" style={{ marginBottom: "14px" }}>
              <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>SOFTWARE DELIVERY LIFECYCLE</span>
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
                maxWidth: "610px",
              }}
            >
              From business idea
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, var(--brand-navy-950, #000c22) 20%, var(--brand-primary, #3E8F2A) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                to software in production.
              </span>
            </h2>
          </div>

          {/* RIGHT */}
          <div>
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                maxWidth: "580px",
                fontSize: "clamp(1rem, 1.2vw, 1.125rem)",
                lineHeight: 1.65,
                fontWeight: 500,
                color: "var(--text-secondary, #334155)",
              }}
            >
              We take software from strategy to launch through a structured
              engineering process. Every stage is connected, measurable, and
              designed to reduce risk while keeping delivery fast.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
                marginTop: "17px",
              }}
            >
              {[
                { label: "Strategy", isAccent: false },
                { label: "UX", isAccent: false },
                { label: "Engineering", isAccent: true },
                { label: "Integration", isAccent: false },
                { label: "Quality", isAccent: false },
                { label: "Cloud", isAccent: true },
              ].map((item) => (
                <span
                  key={item.label}
                  style={{
                    padding: "6px 12px",
                    border: item.isAccent ? "1px solid rgba(34,197,94,0.3)" : "1px solid #E2E8F0",
                    borderRadius: "999px",
                    background: item.isAccent ? "rgba(34,197,94,0.07)" : "#F8FAFC",
                    color: item.isAccent ? "#15803D" : "#0F172A",
                    fontSize: "12px",
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================
            SOFTWARE FLOW
        ========================================================= */}

        <div
          className="software-flow-wrapper"
          style={{
            position: "relative",
            padding: "30px 0 8px",
          }}
        >
          {/* Horizontal pipeline */}
          <div
            className="software-pipeline"
            style={{
              position: "absolute",
              left: "5%",
              right: "5%",
              top: "57px",
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, #E2E8F0 15%, #22C55E 50%, #E2E8F0 85%, transparent)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "-18%",
                width: "18%",
                height: "100%",
                background:
                  "linear-gradient(90deg, transparent, #22C55E, transparent)",
                animation: "softwareFlow 3.2s linear infinite",
              }}
            />
          </div>

          {/* Stage grid */}
          <div
            className="software-stage-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: "12px",
              position: "relative",
            }}
          >
            {stages.map((stage, index) => (
              <div
                key={stage.number}
                className="software-stage"
                style={{
                  position: "relative",
                  minWidth: 0,
                }}
              >
                {/* NODE */}
                <div
                  className="software-stage-node"
                  style={{
                    position: "relative",
                    width: "48px",
                    height: "48px",
                    margin: "0 auto 20px",
                    borderRadius: "50%",
                    background:
                      index === 2
                        ? "linear-gradient(135deg, #0A0F1D 0%, #020617 100%)"
                        : "#FFFFFF",
                    border:
                      index === 2
                        ? "2.5px solid #22C55E"
                        : "2px solid #0F172A",
                    boxShadow:
                      index === 2
                        ? "0 0 0 7px rgba(34,197,94,0.12), 0 8px 24px rgba(0,0,0,0.18)"
                        : "0 3px 12px rgba(0,0,0,0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 3,
                    transition:
                      "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 900,
                      color:
                        index === 2
                          ? "#FFFFFF"
                          : "#000000",
                    }}
                  >
                    {stage.number}
                  </span>
                </div>

                {/* CONTENT */}
                <div
                  className="software-stage-content"
                  style={{
                    padding: "0 6px",
                    textAlign: "center",
                    transition: "transform 0.3s ease",
                  }}
                >
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: 800,
                      color: "#000000",
                      marginBottom: "5px",
                      lineHeight: 1.2,
                    }}
                  >
                    {stage.title}
                  </div>

                  <div
                    style={{
                      fontSize: "12.5px",
                      fontWeight: 800,
                      color: "#16A34A",
                      marginBottom: "9px",
                      lineHeight: 1.3,
                    }}
                  >
                    {stage.subtitle}
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: "13.5px",
                      lineHeight: 1.55,
                      color: "#53657B",
                    }}
                  >
                    {stage.description}
                  </p>

                  {/* TECHNOLOGIES */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      flexWrap: "wrap",
                      gap: "4px",
                      marginTop: "11px",
                    }}
                  >
                    {stage.technologies.map((tech, techIndex) => (
                      <span
                        key={tech}
                        style={{
                          padding: "4px 7px",
                          borderRadius: "4px",
                          background:
                            techIndex === 0
                              ? "rgba(34,197,94,0.08)"
                              : "#F8FAFC",
                          border:
                            techIndex === 0
                              ? "1px solid rgba(34,197,94,0.25)"
                              : "1px solid #E2E8F0",
                          color:
                            techIndex === 0
                              ? "#15803D"
                              : "#52677C",
                          fontSize: "11px",
                          fontWeight: 700,
                          lineHeight: 1.2,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================
            ENGINEERING SIGNAL
        ========================================================= */}

        <div
          className="engineering-signal"
          style={{
            marginTop: "42px",
            position: "relative",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            alignItems: "center",
            gap: "25px",
            padding: "18px 24px",
            borderTop: "1px solid #E2E8F0",
            borderBottom: "1px solid #E2E8F0",
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.015), rgba(34,197,94,0.025), transparent)",
          }}
        >
          {/* SIGNAL */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#22C55E",
                boxShadow:
                  "0 0 0 6px rgba(34,197,94,0.12)",
                animation:
                  "livePulse 2s ease-in-out infinite",
                flexShrink: 0,
              }}
            />

            <div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 800,
                  color: "#000000",
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",
                  fontFamily: "system-ui, -apple-system, sans-serif",
                }}
              >
                Continuous engineering
              </div>

              <div
                style={{
                  marginTop: "3px",
                  fontSize: "13px",
                  color: "#718096",
                }}
              >
                Plan → Build → Validate → Deploy → Improve
              </div>
            </div>
          </div>

          {/* METRICS */}
          <div
            className="metrics"
            style={{
              display: "flex",
              gap: "28px",
              alignItems: "center",
            }}
          >
            <Metric
              value="6"
              label="Delivery stages"
              accent="#000000"
            />

            <Metric
              value="24/7"
              label="Monitoring"
              accent="#000000"
            />

            <Metric
              value="CI/CD"
              label="Automation"
              accent="#000000"
            />
          </div>
        </div>

        {/* =========================================================
            BOTTOM
        ========================================================= */}

        <div
          className="lifecycle-bottom"
          style={{
            marginTop: "30px",
            // padding: "24px 30px",
            // borderRadius: "16px",
            // background: "linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)",
            // border: "1px solid #E2E8F0",
            // boxShadow:
            //   "0 4px 20px -4px rgba(0,0,0,0.04), 0 0 0 1px rgba(34,197,94,0.12)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "25px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "4px 12px",
                borderRadius: "999px",
                background: "rgba(34,197,94,0.08)",
                border: "1px solid rgba(34,197,94,0.25)",
                color: "#15803D",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: "10px",
                fontFamily: "system-ui, -apple-system, sans-serif",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                        flexShrink: 0,
                  background: "#22C55E",
                  boxShadow: "0 0 0 3px rgba(34,197,94,0.2)",
                }}
              />
              BUILT TO EVOLVE
            </div>

            <div
              style={{
                fontSize: "clamp(20px, 2.4vw, 26px)",
                fontWeight: 850,
                letterSpacing: "-0.03em",
                lineHeight: 1.25,
                color: "#000000",
              }}
            >
              Software that grows{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #000000 25%, #16A34A 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                with your business.
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "9px 18px",
              borderRadius: "999px",
              background: "#FFFFFF",
              border: "1px solid #CBD5E1",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              whiteSpace: "nowrap",
              fontSize: "12.5px",
              fontWeight: 800,
              color: "#0F172A",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                        flexShrink: 0,
                background: "#22C55E",
                boxShadow: "0 0 0 4px rgba(34,197,94,0.2)",
              }}
            />
            ENGINEERED FOR SCALE
          </div>
        </div>
      </div>

      {/* =========================================================
          ANIMATION + RESPONSIVE
      ========================================================= */}

      <style>
        {`
          @keyframes softwareFlow {
            0% {
              transform: translateX(0);
            }

            100% {
              transform: translateX(650%);
            }
          }

          @keyframes livePulse {
            0%, 100% {
              transform: scale(1);
              opacity: 1;
            }

            50% {
              transform: scale(1.35);
              opacity: 0.65;
            }
          }

          .software-stage:hover .software-stage-content {
            transform: translateY(-5px);
          }

          .software-stage:hover .software-stage-node {
            transform: scale(1.08);
          }

          @media (max-width: 1050px) {
            .software-stage-grid {
              grid-template-columns: repeat(3, 1fr) !important;
              row-gap: 40px !important;
            }

            .software-pipeline {
              display: none !important;
            }

            .software-stage-content {
              text-align: center !important;
            }
          }

          @media (max-width: 850px) {
            .lifecycle-header {
              grid-template-columns: 1fr !important;
              gap: 25px !important;
              margin-bottom: 40px !important;
            }

            .software-stage-grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }

            .engineering-signal {
              grid-template-columns: 1fr !important;
              gap: 18px !important;
            }

            .metrics {
              justify-content: flex-start !important;
            }
          }

          @media (max-width: 600px) {
            #section-lifecycle {
              padding: 55px 18px 60px !important;
            }

            .software-stage-grid {
              grid-template-columns: 1fr !important;
              row-gap: 30px !important;
            }

            .software-stage {
              display: grid !important;
              grid-template-columns: 48px 1fr !important;
              gap: 15px !important;
              text-align: left !important;
            }

            .software-stage-node {
              margin: 0 !important;
            }

            .software-stage-content {
              text-align: left !important;
              padding: 0 !important;
            }

            .software-stage-content > div:first-child {
              font-size: 18px !important;
            }

            .software-stage-content > div:nth-child(2) {
              text-align: left !important;
            }

            .software-stage-content > div:last-child {
              justify-content: flex-start !important;
            }

            .software-stage::before {
              content: "";
              position: absolute;
              left: 23px;
              top: 48px;
              bottom: -30px;
              width: 1px;
              background:
                linear-gradient(
                  to bottom,
                  #22C55E,
                  #E2E8F0
                );
            }

            .software-stage:last-child::before {
              display: none;
            }

            .metrics {
              gap: 22px !important;
              flex-wrap: wrap;
            }

            .lifecycle-bottom {
              flex-direction: column !important;
              align-items: flex-start !important;
            }
          }

          @media (max-width: 420px) {
            .metrics {
              gap: 18px !important;
            }

            .lifecycle-bottom > div:last-child {
              display: none !important;
            }
          }
        `}
      </style>
    </section>
  );
};

/* =========================================================
   METRIC COMPONENT
========================================================= */

const Metric: React.FC<{
  value: string;
  label: string;
  accent: string;
}> = ({ value, label, accent }) => {
  return (
    <div
      style={{
        textAlign: "center",
        minWidth: "62px",
      }}
    >
      <div
        style={{
          fontSize: "17px",
          fontWeight: 900,
          color: accent,
          lineHeight: 1,
        }}
      >
        {value}
      </div>

      <div
        style={{
          marginTop: "5px",
          fontSize: "11px",
          color: "#7A8999",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
    </div>
  );
};