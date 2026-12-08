import React, { useState } from 'react';
import {
  User,
  Search,
  Cpu,
  Wrench,
  MessageSquare,
  ShieldCheck,
  ClipboardCheck,
  Gauge,
  Database,
  Lock,
  Users,
  FileText,
  Scale,
  Target,
  UserCheck,
  Eye,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

export const AiArchitecture: React.FC = () => {
  const [activeControl, setActiveControl] = useState<string | null>(null);
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const transactionSteps = [
    { id: 'step-1', name: 'User request', icon: User, num: '01' },
    { id: 'step-2', name: 'Retrieval', icon: Search, num: '02' },
    { id: 'step-3', name: 'Model reasoning', icon: Cpu, num: '03' },
    { id: 'step-4', name: 'Tool call', icon: Wrench, num: '04' },
    { id: 'step-5', name: 'Response', icon: MessageSquare, num: '05' }
  ];

  const governanceControls = [
    {
      id: 'input-controls',
      title: 'Input controls',
      description: 'Validate, sanitize, and assess risk of inputs before execution.',
      icon: ShieldCheck,
      color: '#3E8F2A',
      position: 'top-1',
      linkedStep: 'User request'
    },
    {
      id: 'policy-checks',
      title: 'Policy checks',
      description: 'Enforce enterprise compliance rules before processing decisions.',
      icon: ClipboardCheck,
      color: '#0284c7',
      position: 'top-3',
      linkedStep: 'Model reasoning'
    },
    {
      id: 'output-evaluation',
      title: 'Output evaluation',
      description: 'Evaluate quality, safety, accuracy, and policy compliance.',
      icon: Gauge,
      color: '#3E8F2A',
      position: 'top-5',
      linkedStep: 'Response'
    },
    {
      id: 'retrieval-gov',
      title: 'Retrieval governance',
      description: 'Ensure relevance, source trust, and data privacy policies.',
      icon: Database,
      color: '#00224f',
      position: 'bottom-2',
      linkedStep: 'Retrieval'
    },
    {
      id: 'tool-auth',
      title: 'Tool authorization',
      description: 'Verify tool permissions, API access, and enforce execution constraints.',
      icon: Lock,
      color: '#d97706',
      position: 'bottom-4',
      linkedStep: 'Tool call'
    },
    {
      id: 'human-review',
      title: 'Human review',
      description: 'Escalate high-risk decisions and edge queries for human validation.',
      icon: Users,
      color: '#0284c7',
      position: 'bottom-5',
      linkedStep: 'Response'
    },
    {
      id: 'audit-trail',
      title: 'Audit trail',
      description: 'Record every decision, action, and outcome for immutable accountability.',
      icon: FileText,
      color: '#3E8F2A',
      position: 'center-bottom',
      linkedStep: 'Complete lifecycle'
    }
  ];

  const objectives = [
    { title: 'Safety', desc: 'Zero hallucination & prompt defenses', icon: ShieldCheck, color: '#3E8F2A' },
    { title: 'Compliance', desc: `${iso27001Fact.display || 'ISO/IEC 27001:2022'} secured`, icon: Scale, color: '#00224f' },
    { title: 'Privacy', desc: 'Zero retention on customer IP', icon: Lock, color: '#0284c7' },
    { title: 'Accuracy', desc: 'Grounded citation provenance', icon: Target, color: '#3E8F2A' },
    { title: 'Accountability', desc: 'Full deterministic decision trail', icon: UserCheck, color: '#00224f' },
    { title: 'Transparency', desc: 'Page & paragraph verification', icon: Eye, color: '#0284c7' }
  ];

  return (
    <section
      id="section-architecture"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box',
          position: 'relative',
          zIndex: 2
        }}
      >
        {/* =========================================================
            SECTION HEADER
        ========================================================= */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>ARCHITECTURE &amp; GOVERNANCE</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: 'var(--brand-navy-950, #000c22)',
              letterSpacing: '-0.025em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Governance at every decision point in a live AI transaction
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: 'var(--text-secondary, #334155)',
              maxWidth: '800px',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Every transaction passes through a 5-step execution pipeline governed by pre-processing guardrails, runtime retrieval gates, and continuous audit trails.
          </p>
        </div>

        {/* =========================================================
            TRANSACTION GOVERNANCE MATRIX (Exact Layout as Requested)
        ========================================================= */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '24px',
            border: '1px solid #e2e8f0',
            padding: 'clamp(1.75rem, 3vw, 2.5rem)',
            boxShadow: '0 20px 45px rgba(0, 23, 56, 0.06), 0 2px 6px rgba(0, 0, 0, 0.02)',
            marginBottom: '2rem',
            position: 'relative'
          }}
          className="governance-matrix-wrapper"
        >
          {/* Architecture Visual Guide Legend */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              paddingBottom: '1rem',
              marginBottom: '1.25rem',
              borderBottom: '1px solid #f1f5f9'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#00224f' }} />
              <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#001738', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Core Execution Pipeline (Steps 01 → 05)
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#475569' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#3E8F2A' }} />
                <span>Pre-execution &amp; safety checks</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#475569' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#0284c7' }} />
                <span>Runtime governance &amp; human review</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#475569' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#0e7490' }} />
                <span>Continuous audit trail</span>
              </div>
            </div>
          </div>
          <style>{`
            @keyframes govDashPulse {
              0% { stroke-dashoffset: 40; }
              100% { stroke-dashoffset: 0; }
            }
            .gov-flow-dash {
              stroke-dasharray: 6 4;
              animation: govDashPulse 3s linear infinite;
            }
            .gov-card-interactive {
              transition: all 0.22s ease;
            }
            .gov-card-interactive:hover {
              transform: translateY(-2px);
              box-shadow: 0 8px 20px rgba(0, 34, 79, 0.08);
            }

            /* Responsive Switching */
            .gov-desktop-matrix {
              display: block;
            }
            .gov-mobile-matrix {
              display: none;
            }

            @media (max-width: 1040px) {
              .gov-desktop-matrix {
                display: none !important;
              }
              .gov-mobile-matrix {
                display: block !important;
              }
            }
            @media (max-width: 640px) {
              .governance-matrix-wrapper {
                padding: 1.15rem 0.85rem !important;
                border-radius: 16px !important;
              }
            }
          `}</style>

          {/* =========================================================
              DESKTOP VIEW (Exact Match to User Reference Blueprint)
          ========================================================= */}
          <div className="gov-desktop-matrix" style={{ position: 'relative', width: '100%', minHeight: '520px' }}>
            {/* SVG Connecting Perimeter & Conduits */}
            <svg
              viewBox="0 0 1060 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 1
              }}
            >
              <defs>
                <linearGradient id="govBorderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="50%" stopColor="#00224f" />
                  <stop offset="100%" stopColor="#3E8F2A" />
                </linearGradient>
              </defs>

              {/* 1. Outer Continuous Governance Perimeter Loop */}
              <rect
                x="30"
                y="30"
                width="1000"
                height="340"
                rx="20"
                fill="none"
                stroke="#0e7490"
                strokeWidth="1.8"
                opacity="0.85"
              />

              {/* 2. Horizontal Flow Arrows Between the 5 Process Steps */}
              {/* Step 1 -> Step 2 */}
              <path d="M 180 200 L 235 200" stroke="#00224f" strokeWidth="2.5" />
              <path d="M 230 196 L 237 200 L 230 204" fill="#00224f" />

              {/* Step 2 -> Step 3 */}
              <path d="M 390 200 L 445 200" stroke="#00224f" strokeWidth="2.5" />
              <path d="M 440 196 L 447 200 L 440 204" fill="#00224f" />

              {/* Step 3 -> Step 4 */}
              <path d="M 600 200 L 655 200" stroke="#00224f" strokeWidth="2.5" />
              <path d="M 650 196 L 657 200 L 650 204" fill="#00224f" />

              {/* Step 4 -> Step 5 */}
              <path d="M 810 200 L 865 200" stroke="#00224f" strokeWidth="2.5" />
              <path d="M 860 196 L 867 200 L 860 204" fill="#00224f" />

              {/* 3. Vertical Dashed Conduits Linking Process Steps to Governance Gates */}
              {/* Top: Input Controls -> User Request */}
              <line x1="105" y1="95" x2="105" y2="172" stroke="#0e7490" strokeWidth="1.6" strokeDasharray="4 3" />
              <circle cx="105" cy="172" r="3" fill="#0e7490" />

              {/* Top: Policy Checks -> Model Reasoning */}
              <line x1="525" y1="95" x2="525" y2="172" stroke="#0e7490" strokeWidth="1.6" strokeDasharray="4 3" />
              <circle cx="525" cy="172" r="3" fill="#0e7490" />

              {/* Top: Output Evaluation -> Response */}
              <line x1="935" y1="95" x2="935" y2="172" stroke="#0e7490" strokeWidth="1.6" strokeDasharray="4 3" />
              <circle cx="935" cy="172" r="3" fill="#0e7490" />

              {/* Bottom: Retrieval Governance -> Retrieval */}
              <line x1="315" y1="228" x2="315" y2="255" stroke="#0e7490" strokeWidth="1.6" strokeDasharray="4 3" />
              <circle cx="315" cy="228" r="3" fill="#0e7490" />

              {/* Bottom: Tool Authorization -> Tool Call */}
              <line x1="735" y1="228" x2="735" y2="255" stroke="#0e7490" strokeWidth="1.6" strokeDasharray="4 3" />
              <circle cx="735" cy="228" r="3" fill="#0e7490" />

              {/* Bottom: Human Review -> Response */}
              <line x1="935" y1="228" x2="935" y2="255" stroke="#0e7490" strokeWidth="1.6" strokeDasharray="4 3" />
              <circle cx="935" cy="228" r="3" fill="#0e7490" />

              {/* Center Bottom: Outer Loop Conduits to Audit Trail */}
              <line x1="530" y1="370" x2="530" y2="395" stroke="#0e7490" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="530" cy="370" r="3.5" fill="#0e7490" />
            </svg>

            {/* =======================================================
                LAYER 1: TOP 3 GOVERNANCE GATES
            ======================================================= */}
            <div style={{ position: 'relative', zIndex: 2, height: '90px', marginBottom: '45px' }}>
              {/* Gate 1: Input Controls (x: ~90) */}
              <div
                className="gov-card-interactive"
                style={{
                  position: 'absolute',
                  left: '80px',
                  top: '12px',
                  width: '215px',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1.2px solid #cbd5e1',
                  padding: '0.75rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 4px 14px rgba(0, 23, 56, 0.05)'
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(62, 143, 42, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <ShieldCheck size={20} color="#3E8F2A" />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#001738', lineHeight: 1.2 }}>
                    Input controls
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#475569', lineHeight: 1.35, marginTop: '2px' }}>
                    Validate, sanitize, and assess risk of inputs.
                  </div>
                </div>
              </div>

              {/* Gate 2: Policy Checks (x: ~420) */}
              <div
                className="gov-card-interactive"
                style={{
                  position: 'absolute',
                  left: '420px',
                  top: '12px',
                  width: '215px',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1.2px solid #cbd5e1',
                  padding: '0.75rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 4px 14px rgba(0, 23, 56, 0.05)'
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(2, 132, 199, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <ClipboardCheck size={20} color="#0284c7" />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#001738', lineHeight: 1.2 }}>
                    Policy checks
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#475569', lineHeight: 1.35, marginTop: '2px' }}>
                    Enforce policies before processing decisions.
                  </div>
                </div>
              </div>

              {/* Gate 3: Output Evaluation (x: ~760) */}
              <div
                className="gov-card-interactive"
                style={{
                  position: 'absolute',
                  right: '80px',
                  top: '12px',
                  width: '215px',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1.2px solid #cbd5e1',
                  padding: '0.75rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 4px 14px rgba(0, 23, 56, 0.05)'
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(62, 143, 42, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Gauge size={20} color="#3E8F2A" />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#001738', lineHeight: 1.2 }}>
                    Output evaluation
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#475569', lineHeight: 1.35, marginTop: '2px' }}>
                    Evaluate quality, safety, and policy compliance.
                  </div>
                </div>
              </div>
            </div>

            {/* =======================================================
                LAYER 2: CENTRAL HORIZONTAL 5 TRANSACTION STEPS
            ======================================================= */}
            <div
              className="ai-arch-steps-grid"
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: '40px',
                padding: '0 30px',
                marginBottom: '45px'
              }}
            >
              {transactionSteps.map((step) => {
                const IconComp = step.icon;
                return (
                  <div
                    key={step.id}
                    className="gov-card-interactive"
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '14px',
                      border: '2px solid #00224f',
                      padding: '0.75rem 0.95rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      boxShadow: '0 4px 12px rgba(0, 23, 56, 0.07)'
                    }}
                  >
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        backgroundColor: '#00224f',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <IconComp size={18} color="#ffffff" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: '0.66rem',
                          fontWeight: 800,
                          color: '#3E8F2A',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          marginBottom: '2px'
                        }}
                      >
                        STEP {step.num}
                      </div>
                      <div
                        style={{
                          fontSize: '0.90rem',
                          fontWeight: 800,
                          color: '#001738',
                          lineHeight: 1.2,
                          fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                        }}
                      >
                        {step.name}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* =======================================================
                LAYER 3: BOTTOM 3 GOVERNANCE GATES
            ======================================================= */}
            <div style={{ position: 'relative', zIndex: 2, height: '90px', marginBottom: '35px' }}>
              {/* Gate 4: Retrieval Governance (x: ~220) */}
              <div
                className="gov-card-interactive"
                style={{
                  position: 'absolute',
                  left: '210px',
                  top: '0px',
                  width: '220px',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1.2px solid #cbd5e1',
                  padding: '0.75rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 4px 14px rgba(0, 23, 56, 0.05)'
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(0, 34, 79, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Database size={20} color="#00224f" />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#001738', lineHeight: 1.2 }}>
                    Retrieval governance
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#475569', lineHeight: 1.35, marginTop: '2px' }}>
                    Ensure relevance, source trust, and data use policies.
                  </div>
                </div>
              </div>

              {/* Gate 5: Tool Authorization (x: ~620) */}
              <div
                className="gov-card-interactive"
                style={{
                  position: 'absolute',
                  left: '585px',
                  top: '0px',
                  width: '220px',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1.2px solid #cbd5e1',
                  padding: '0.75rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 4px 14px rgba(0, 23, 56, 0.05)'
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(217, 119, 6, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Lock size={20} color="#d97706" />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#001738', lineHeight: 1.2 }}>
                    Tool authorization
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#475569', lineHeight: 1.35, marginTop: '2px' }}>
                    Verify tool permissions and enforce constraints.
                  </div>
                </div>
              </div>

              {/* Gate 6: Human Review (x: ~830) */}
              <div
                className="gov-card-interactive"
                style={{
                  position: 'absolute',
                  right: '30px',
                  top: '0px',
                  width: '215px',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1.2px solid #cbd5e1',
                  padding: '0.75rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  boxShadow: '0 4px 14px rgba(0, 23, 56, 0.05)'
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(2, 132, 199, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Users size={20} color="#0284c7" />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#001738', lineHeight: 1.2 }}>
                    Human review
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#475569', lineHeight: 1.35, marginTop: '2px' }}>
                    Escalate high-risk outputs for human validation.
                  </div>
                </div>
              </div>
            </div>

            {/* =======================================================
                LAYER 4: CENTER BOTTOM AUDIT TRAIL ANCHOR
            ======================================================= */}
            <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
              <div
                className="gov-card-interactive"
                style={{
                  width: '260px',
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1.5px solid #0e7490',
                  padding: '0.8rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  boxShadow: '0 4px 16px rgba(14, 116, 144, 0.12)'
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(62, 143, 42, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <FileText size={22} color="#3E8F2A" />
                </div>
                <div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#001738', lineHeight: 1.2 }}>
                    Audit trail
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#475569', lineHeight: 1.35, marginTop: '2px' }}>
                    Record every decision, action, and outcome for accountability.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================
              MOBILE/TABLET RESPONSIVE STACK (< 1040px Viewports)
          ========================================================= */}
          <div className="gov-mobile-matrix">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
              {transactionSteps.map((step, idx) => {
                const IconComp = step.icon;
                const associatedGates = governanceControls.filter((g) => g.linkedStep === step.name);
                return (
                  <React.Fragment key={step.id}>
                    <div
                      style={{
                        backgroundColor: '#f8fafc',
                        borderRadius: '16px',
                        border: '1.5px solid #e2e8f0',
                        padding: '1.25rem',
                        position: 'relative'
                      }}
                    >
                      {/* Step Title Header */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
                        <div
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '50%',
                            backgroundColor: '#00224f',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}
                        >
                          <IconComp size={16} color="#ffffff" />
                        </div>
                        <div style={{ fontSize: '1rem', fontWeight: 800, color: '#001738' }}>
                          {step.num}. {step.name}
                        </div>
                      </div>

                      {/* Associated Governance Controls for this step */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {associatedGates.map((g) => {
                          const GIcon = g.icon;
                          return (
                            <div
                              key={g.id}
                              style={{
                                backgroundColor: '#ffffff',
                                borderRadius: '10px',
                                border: `1px solid ${g.color}35`,
                                padding: '0.65rem 0.85rem',
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '0.65rem'
                              }}
                            >
                              <GIcon size={16} color={g.color} style={{ marginTop: '2px', flexShrink: 0 }} />
                              <div>
                                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#001738' }}>
                                  {g.title}
                                </div>
                                <div style={{ fontSize: '0.76rem', color: '#475569', lineHeight: 1.35 }}>
                                  {g.description}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step Conduit Indicator */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', margin: '-0.35rem 0' }}>
                      <div style={{ width: '2px', height: '14px', backgroundColor: '#0284c7' }} />
                      <ArrowRight size={13} color="#0284c7" style={{ transform: 'rotate(90deg)' }} />
                      <div style={{ width: '2px', height: '14px', backgroundColor: '#0284c7' }} />
                    </div>
                  </React.Fragment>
                );
              })}

              {/* Mobile Audit Trail Anchor Card */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  border: '2px solid #0e7490',
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  boxShadow: '0 4px 14px rgba(14, 116, 144, 0.12)'
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(62, 143, 42, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <FileText size={22} color="#3E8F2A" />
                </div>
                <div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#001738' }}>
                    Audit trail &amp; decision provenance
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.4 }}>
                    Record every decision, action, and outcome for immutable accountability.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================
              BOTTOM BAR: 6 GOVERNANCE OBJECTIVES (Exact Match)
          ========================================================= */}
          <div
            style={{
              marginTop: '2.5rem',
              backgroundColor: '#f8fafc',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              padding: '1.25rem 1.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap'
            }}
            className="gov-objectives-bar"
          >
            {/* Left Header */}
            <div
              style={{
                fontSize: '0.88rem',
                fontWeight: 900,
                color: 'var(--brand-navy-950, #000c22)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                borderRight: '2px solid #cbd5e1',
                paddingRight: '1.5rem',
                flexShrink: 0
              }}
              className="gov-obj-title"
            >
              Governance
              <br />
              Objectives
            </div>

            {/* 6 Objective Badges */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(6, 1fr)',
                gap: '1rem',
                flex: 1,
                alignItems: 'center'
              }}
              className="gov-obj-grid"
            >
              {objectives.map((obj, oIdx) => {
                const ObjIcon = obj.icon;
                return (
                  <div
                    key={oIdx}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <div
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.03)'
                      }}
                    >
                      <ObjIcon size={16} color={obj.color} />
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#001738' }}>
                      {obj.title}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <style>{`
            @media (max-width: 1100px) {
              .ai-arch-steps-grid {
                grid-template-columns: repeat(2, 1fr) !important;
                gap: 1rem !important;
                padding: 0 !important;
              }
            }
            @media (max-width: 600px) {
              .ai-arch-steps-grid {
                grid-template-columns: 1fr !important;
              }
            }
            @media (max-width: 900px) {
              .gov-objectives-bar {
                flex-direction: column !important;
                align-items: flex-start !important;
                gap: 1rem !important;
                padding: 1.25rem !important;
              }
              .gov-obj-title {
                border-right: none !important;
                padding-right: 0 !important;
                border-bottom: 2px solid #cbd5e1 !important;
                padding-bottom: 0.5rem !important;
                width: 100% !important;
              }
              .gov-obj-grid {
                grid-template-columns: repeat(3, 1fr) !important;
                width: 100% !important;
                gap: 1.25rem !important;
              }
            }
            @media (max-width: 520px) {
              .gov-obj-grid {
                grid-template-columns: repeat(2, 1fr) !important;
              }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
};
