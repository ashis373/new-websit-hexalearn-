import React, { useState } from 'react';
import {
  GitBranch,
  Layers,
  Users,
  ShieldCheck,
  Cpu,
  Share2,
  CheckCircle2,
  Radio,
  ArrowRight,
  Database,
  CloudLightning,
  Server
} from 'lucide-react';

interface WorkflowNode {
  id: string;
  tier: number;
  tierLabel: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  badgeBorder: string;
  description: string;
  deliverables: string[];
  metrics: string;
  accentColor: string;
  icon: React.ComponentType<{ size?: number; color?: string; style?: React.CSSProperties }>;
}

export const AuthoringWorkflow: React.FC = () => {
  const [activeNodeId, setActiveNodeId] = useState<string>('node-authoring');

  const nodes: WorkflowNode[] = [
    {
      id: 'node-authoring',
      tier: 1,
      tierLabel: 'STAGE 01 • TREE ROOT',
      title: 'Course authoring and screen builder',
      subtitle: 'Visual screen sequencing & logic trees',
      badge: 'ORIGIN NODE',
      badgeBg: 'rgba(62, 143, 42, 0.08)',
      badgeColor: 'var(--brand-primary, #3E8F2A)',
      badgeBorder: '1px solid rgba(62, 143, 42, 0.25)',
      description: 'Authors assemble modular storyboards with drag-and-drop interactions, conditional screen branches, and centralized media assets before entering the validation pipeline.',
      deliverables: [
        'Visual drag-and-drop screen sequencing',
        'Branching logic trees and conditional gates',
        'Central cloud Digital Asset Management (DAM)',
        'Pre-approved corporate design system templates'
      ],
      metrics: '4x faster course drafting',
      accentColor: '#3E8F2A',
      icon: Layers
    },
    {
      id: 'node-review',
      tier: 2,
      tierLabel: 'STAGE 02A • BRANCH FORK',
      title: 'Collaborative stakeholder review',
      subtitle: 'Contextual SME annotations & sign-off',
      badge: 'REVIEW BRANCH',
      badgeBg: 'rgba(56, 189, 248, 0.1)',
      badgeColor: '#38bdf8',
      badgeBorder: '1px solid rgba(56, 189, 248, 0.25)',
      description: 'Subject matter experts and enterprise stakeholders review live courses via zero-login preview links, dropping pinpoint annotations and approving content with complete revision audit trails.',
      deliverables: [
        'Pinpoint visual annotations on live screens',
        'Role-based review links with zero login friction',
        'Automated revision logs and task resolution audits',
        'Real-time author and reviewer presence'
      ],
      metrics: '70% faster stakeholder sign-off',
      accentColor: '#38bdf8',
      icon: Users
    },
    {
      id: 'node-compliance',
      tier: 2,
      tierLabel: 'STAGE 02B • BRANCH FORK',
      title: 'Universal accessibility and device QA',
      subtitle: 'Automated compliance and responsive checks',
      badge: 'COMPLIANCE GATE',
      badgeBg: 'rgba(245, 158, 11, 0.08)',
      badgeColor: '#d97706',
      badgeBorder: '1px solid rgba(245, 158, 11, 0.25)',
      description: 'Automated test runners validate WCAG, ADA, and 508 compliance, verify color contrast ratios, test screen reader keyboard navigation, and simulate fluid reflow across desktop, tablet, and mobile displays.',
      deliverables: [
        'WCAG, ADA, and 508 compliance validation',
        'Screen reader & keyboard navigation testing',
        'Fluid viewport reflow (desktop, tablet, and mobile)',
        'Automated color contrast and closed-caption audits'
      ],
      metrics: '100% accessibility verified',
      accentColor: '#f59e0b',
      icon: ShieldCheck
    },
    {
      id: 'node-compiler',
      tier: 3,
      tierLabel: 'STAGE 03 • CONVERGENCE HUB',
      title: 'Multi-standard packaging compiler',
      subtitle: 'Universal e-learning runtime generation',
      badge: 'COMPILER HUB',
      badgeBg: 'rgba(62, 143, 42, 0.12)',
      badgeColor: 'var(--brand-primary, #3E8F2A)',
      badgeBorder: '1px solid rgba(62, 143, 42, 0.35)',
      description: 'The dual review and compliance branches converge into HexaLearn’s publishing compiler. It transforms verified courses into universally compliant packages with automated manifest generation and bookmarking rules.',
      deliverables: [
        'SCORM 1.2/2004 (2nd, 3rd, and 4th Editions)',
        'xAPI (Tin Can) with custom LRS statement endpoints',
        'cmi5 runtime packaging with AU launch compliance',
        'Offline-cached HTML5 and PWA packages'
      ],
      metrics: '100% zero data loss runtime',
      accentColor: '#49A429',
      icon: Cpu
    },
    {
      id: 'node-dispatch',
      tier: 4,
      tierLabel: 'STAGE 04 • DISTRIBUTION CANOPY',
      title: 'Multi-channel LMS and cloud delivery',
      subtitle: 'Instant publishing without ZIP re-upload',
      badge: 'DISTRIBUTION LEAF',
      badgeBg: 'rgba(73, 164, 41, 0.08)',
      badgeColor: 'var(--brand-accent, #49A429)',
      badgeBorder: '1px solid rgba(73, 164, 41, 0.25)',
      description: 'Courses branch out to enterprise HR systems, academic LMS platforms, cloud content dispatch dynamic links, and telemetry pipelines without breaking learner bookmarks or course progress.',
      deliverables: [
        'Direct API sync to enterprise LMS and HR systems',
        'Moodle, Canvas, and Blackboard native LMS delivery',
        'Cloud content dispatch dynamic links (zero re-upload)',
        'Real-time LRS telemetry streams and analytics'
      ],
      metrics: 'Zero-reupload instant updates',
      accentColor: '#3E8F2A',
      icon: Share2
    }
  ];

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[0];

  return (
    <section
      id="section-workflow"
      style={{
        backgroundColor: '#000c22',
        backgroundImage: 'radial-gradient(ellipse at 50% 15%, rgba(0, 34, 79, 0.55) 0%, #000c22 80%)',
        color: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      {/* Background Decorative Tech Grid Lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, transparent 80%)',
          pointerEvents: 'none'
        }}
      />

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
          <div className="badge-pill dark" style={{ marginBottom: '1rem' }}>
            <GitBranch size={14} color="var(--brand-accent, #49A429)" />
            <span>PUBLISHING &amp; CONTENT WORKFLOW</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: '#ffffff',
              letterSpacing: '-0.025em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Designed for the learning ecosystem
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: 'var(--text-inverse-muted, #94a3b8)',
              maxWidth: '800px',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Connect every stage of the digital authoring lifecycle from storyboard creation and collaborative peer review to multi-standard packaging and instant zero-reupload LMS cloud delivery.
          </p>
        </div>

        {/* =========================================================
            DESKTOP VISUAL FLOW TREE (Viewports >= 1024px)
        ========================================================= */}
        <div
          className="authoring-workflow-tree-desktop"
          style={{
            position: 'relative',
            backgroundColor: 'rgba(15, 23, 42, 0.7)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '2.5rem 2rem',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45)',
            marginBottom: '2rem'
          }}
        >
          {/* Top Tree Status Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              paddingBottom: '1.25rem',
              marginBottom: '2rem',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                        flexShrink: 0,
                  backgroundColor: '#67C84A',
                  boxShadow: '0 0 12px #67C84A'
                }}
              />
              <span
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase'
                }}
              >
                HexaLearn End-to-End Publishing Flow Tree
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#3E8F2A' }} />
                <span>Authoring</span>
              </div>
              <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>→</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#f59e0b' }} />
                <span>Dual Branch QA</span>
              </div>
              <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>→</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#67C84A' }} />
                <span>Publishing Hub</span>
              </div>
              <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>→</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#38bdf8' }} />
                <span>LMS Delivery</span>
              </div>
            </div>
          </div>

          {/* SVG Connector Tree Conduits (Desktop Background Overlay) */}
          <svg
            className="tree-conduit-svg"
            viewBox="0 0 1200 460"
            fill="none"
            style={{
              position: 'absolute',
              top: '120px',
              left: '40px',
              width: 'calc(100% - 80px)',
              height: '380px',
              pointerEvents: 'none',
              zIndex: 1
            }}
          >
            <defs>
              <linearGradient id="treeBranchA" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#3E8F2A" />
                <stop offset="50%" stopColor="#67C84A" />
                <stop offset="100%" stopColor="#49A429" />
              </linearGradient>

              <linearGradient id="treeBranchB" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#3E8F2A" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#49A429" />
              </linearGradient>

              <linearGradient id="treeCanopy" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#49A429" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>

              <filter id="branchGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Path 1: Root Node (x: 180, y: 190) -> Branch A Upper (x: 480, y: 80) */}
            <path
              d="M 230 190 C 330 190, 350 80, 430 80"
              stroke="#67C84A"
              strokeWidth="3.5"
              strokeDasharray="8 6"
              className="tree-pulse-conduit"
            />

            {/* Path 2: Root Node (x: 180, y: 190) -> Branch B Lower (x: 480, y: 300) */}
            <path
              d="M 230 190 C 330 190, 350 300, 430 300"
              stroke="#FBBF24"
              strokeWidth="3.5"
              strokeDasharray="8 6"
              className="tree-pulse-conduit"
            />

            {/* Path 3: Branch A Upper (x: 640, y: 80) -> Compiler Hub (x: 770, y: 190) */}
            <path
              d="M 640 80 C 700 80, 710 190, 770 190"
              stroke="#67C84A"
              strokeWidth="3.5"
              strokeDasharray="8 6"
              className="tree-pulse-conduit"
            />

            {/* Path 4: Branch B Lower (x: 640, y: 300) -> Compiler Hub (x: 770, y: 190) */}
            <path
              d="M 640 300 C 700 300, 710 190, 770 190"
              stroke="#FBBF24"
              strokeWidth="3.5"
              strokeDasharray="8 6"
              className="tree-pulse-conduit"
            />

            {/* Path 5: Compiler Hub (x: 930, y: 190) -> Output Leaf 1 (Top) */}
            <path
              d="M 940 190 C 1000 190, 1020 70, 1070 70"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeDasharray="6 5"
              className="tree-pulse-conduit"
            />

            {/* Path 6: Compiler Hub (x: 930, y: 190) -> Output Leaf 2 */}
            <path
              d="M 940 190 C 1000 190, 1020 150, 1070 150"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeDasharray="6 5"
              className="tree-pulse-conduit"
            />

            {/* Path 7: Compiler Hub (x: 930, y: 190) -> Output Leaf 3 */}
            <path
              d="M 940 190 C 1000 190, 1020 230, 1070 230"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeDasharray="6 5"
              className="tree-pulse-conduit"
            />

            {/* Path 8: Compiler Hub (x: 930, y: 190) -> Output Leaf 4 (Bottom) */}
            <path
              d="M 940 190 C 1000 190, 1020 310, 1070 310"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeDasharray="6 5"
              className="tree-pulse-conduit"
            />

            {/* Junction Nodes with Pulsing Halos */}
            <circle cx="230" cy="190" r="6" fill="#67C84A" stroke="#ffffff" strokeWidth="2" />
            <circle cx="430" cy="80" r="5.5" fill="#67C84A" stroke="#ffffff" strokeWidth="2" />
            <circle cx="430" cy="300" r="5.5" fill="#FBBF24" stroke="#ffffff" strokeWidth="2" />
            <circle cx="640" cy="80" r="5.5" fill="#67C84A" stroke="#ffffff" strokeWidth="2" />
            <circle cx="640" cy="300" r="5.5" fill="#FBBF24" stroke="#ffffff" strokeWidth="2" />
            <circle cx="770" cy="190" r="7" fill="#38BDF8" stroke="#ffffff" strokeWidth="2" />
            <circle cx="940" cy="190" r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
          </svg>

          {/* 4-Tier Interactive Node Columns */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 0.95fr) minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 1fr)',
              gap: '1.75rem',
              alignItems: 'center',
              minHeight: '400px'
            }}
          >
            {/* TIER 1: ROOT NODE (Stage 01 Origin) */}
            <div>
              <div
                onClick={() => setActiveNodeId('node-authoring')}
                style={{
                  backgroundColor:
                    activeNodeId === 'node-authoring'
                      ? 'rgba(0, 34, 79, 0.85)'
                      : 'rgba(15, 23, 42, 0.9)',
                  borderRadius: '16px',
                  border:
                    activeNodeId === 'node-authoring'
                      ? '2px solid #67C84A'
                      : '1px solid rgba(255, 255, 255, 0.12)',
                  padding: '1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow:
                    activeNodeId === 'node-authoring'
                      ? '0 0 25px rgba(103, 200, 74, 0.35)'
                      : 'none'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.85rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#67C84A',
                      letterSpacing: '0.06em'
                    }}
                  >
                    STAGE 01
                  </span>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      color: '#94a3b8',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px'
                    }}
                  >
                    TREE ROOT
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(62, 143, 42, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Layers size={18} color="#67C84A" />
                  </div>
                  <h3
                    style={{
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      margin: 0,
                      lineHeight: 1.25,
                      fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                    }}
                  >
                    Authoring & screens
                  </h3>
                </div>

                <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.5, margin: '0 0 1rem' }}>
                  Visual storyboard canvas with branching decision logic & modular screen sequencing.
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.75rem',
                    color: '#67C84A',
                    fontWeight: 600
                  }}
                >
                  <CheckCircle2 size={13} color="#67C84A" />
                  <span>Content draft locked</span>
                </div>
              </div>
            </div>

            {/* TIER 2: DUAL BRANCHING FORK (Stage 02A & 02B) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Branch A: Collaborative Review */}
              <div
                onClick={() => setActiveNodeId('node-review')}
                style={{
                  backgroundColor:
                    activeNodeId === 'node-review'
                      ? 'rgba(0, 34, 79, 0.85)'
                      : 'rgba(15, 23, 42, 0.9)',
                  borderRadius: '16px',
                  border:
                    activeNodeId === 'node-review'
                      ? '2px solid #67C84A'
                      : '1px solid rgba(255, 255, 255, 0.12)',
                  padding: '1.25rem 1.35rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow:
                    activeNodeId === 'node-review'
                      ? '0 0 25px rgba(103, 200, 74, 0.35)'
                      : 'none'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.65rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: '#38bdf8',
                      letterSpacing: '0.06em'
                    }}
                  >
                    STAGE 02A • BRANCH A
                  </span>
                  <span style={{ fontSize: '0.66rem', color: '#94a3b8' }}>PEER REVIEW</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(56, 189, 248, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Users size={16} color="#38bdf8" />
                  </div>
                  <h3
                    style={{
                      fontSize: '0.98rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      margin: 0,
                      lineHeight: 1.25
                    }}
                  >
                    Stakeholder review
                  </h3>
                </div>

                <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.45, margin: 0 }}>
                  Live inline canvas annotations, zero-login SME preview links & audit logs.
                </p>
              </div>

              {/* Branch B: Compliance & Accessibility */}
              <div
                onClick={() => setActiveNodeId('node-compliance')}
                style={{
                  backgroundColor:
                    activeNodeId === 'node-compliance'
                      ? 'rgba(0, 34, 79, 0.85)'
                      : 'rgba(15, 23, 42, 0.9)',
                  borderRadius: '16px',
                  border:
                    activeNodeId === 'node-compliance'
                      ? '2px solid #f59e0b'
                      : '1px solid rgba(255, 255, 255, 0.12)',
                  padding: '1.25rem 1.35rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow:
                    activeNodeId === 'node-compliance'
                      ? '0 0 25px rgba(245, 158, 11, 0.35)'
                      : 'none'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.65rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: '#f59e0b',
                      letterSpacing: '0.06em'
                    }}
                  >
                    STAGE 02B • BRANCH B
                  </span>
                  <span style={{ fontSize: '0.66rem', color: '#94a3b8' }}>COMPLIANCE</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(245, 158, 11, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <ShieldCheck size={16} color="#f59e0b" />
                  </div>
                  <h3
                    style={{
                      fontSize: '0.98rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      margin: 0,
                      lineHeight: 1.25
                    }}
                  >
                    Accessibility & QA
                  </h3>
                </div>

                <p style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.45, margin: 0 }}>
                  WCAG, ADA, and 508 compliance testing & cross-device fluid reflow check.
                </p>
              </div>
            </div>

            {/* TIER 3: CONVERGENCE COMPILER HUB (Stage 03) */}
            <div>
              <div
                onClick={() => setActiveNodeId('node-compiler')}
                style={{
                  backgroundColor:
                    activeNodeId === 'node-compiler'
                      ? 'rgba(0, 34, 79, 0.95)'
                      : 'rgba(15, 23, 42, 0.92)',
                  borderRadius: '18px',
                  border:
                    activeNodeId === 'node-compiler'
                      ? '2px solid #67C84A'
                      : '1px solid rgba(103, 200, 74, 0.35)',
                  padding: '1.6rem 1.4rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow:
                    activeNodeId === 'node-compiler'
                      ? '0 0 30px rgba(103, 200, 74, 0.45)'
                      : '0 8px 24px rgba(0, 0, 0, 0.3)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.85rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#67C84A',
                      letterSpacing: '0.06em'
                    }}
                  >
                    STAGE 03
                  </span>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      color: '#67C84A',
                      backgroundColor: 'rgba(103, 200, 74, 0.15)',
                      padding: '0.2rem 0.55rem',
                      borderRadius: '4px',
                      fontWeight: 700
                    }}
                  >
                    COMPILER HUB
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(62, 143, 42, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Cpu size={20} color="#67C84A" />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: '#ffffff',
                        margin: 0,
                        lineHeight: 1.2,
                        fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                      }}
                    >
                      Packaging compiler
                    </h3>
                    <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Multi-format engine</span>
                  </div>
                </div>

                {/* Standards Chips */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.4rem',
                    marginBottom: '1rem'
                  }}
                >
                  {['SCORM 1.2/2004', 'xAPI', 'cmi5', 'HTML5'].map((std) => (
                    <span
                      key={std}
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.45rem',
                        borderRadius: '4px',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        color: '#e2e8f0'
                      }}
                    >
                      {std}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.75rem',
                    color: '#67C84A',
                    fontWeight: 600
                  }}
                >
                  <CheckCircle2 size={13} color="#67C84A" />
                  <span>100% zero data loss</span>
                </div>
              </div>
            </div>

            {/* TIER 4: DISTRIBUTION CANOPY (Stage 04 Outgoing Leaves) */}
            <div>
              <div
                onClick={() => setActiveNodeId('node-dispatch')}
                style={{
                  backgroundColor:
                    activeNodeId === 'node-dispatch'
                      ? 'rgba(0, 34, 79, 0.85)'
                      : 'rgba(15, 23, 42, 0.9)',
                  borderRadius: '16px',
                  border:
                    activeNodeId === 'node-dispatch'
                      ? '2px solid #38bdf8'
                      : '1px solid rgba(255, 255, 255, 0.12)',
                  padding: '1.35rem 1.25rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow:
                    activeNodeId === 'node-dispatch'
                      ? '0 0 25px rgba(56, 189, 248, 0.35)'
                      : 'none'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.8rem'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#38bdf8',
                      letterSpacing: '0.06em'
                    }}
                  >
                    STAGE 04
                  </span>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      color: '#94a3b8',
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px'
                    }}
                  >
                    TREE CANOPY
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(56, 189, 248, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Share2 size={18} color="#38bdf8" />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#ffffff',
                        margin: 0,
                        lineHeight: 1.25
                      }}
                    >
                      LMS & cloud delivery
                    </h3>
                  </div>
                </div>

                {/* 4 Distribution Branch Leaves */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.74rem',
                      color: '#cbd5e1'
                    }}
                  >
                    <Server size={12} color="#38bdf8" />
                    <span>Enterprise HR systems</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.74rem',
                      color: '#cbd5e1'
                    }}
                  >
                    <Database size={12} color="#67C84A" />
                    <span>Moodle & Canvas delivery</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.74rem',
                      color: '#cbd5e1'
                    }}
                  >
                    <CloudLightning size={12} color="#f59e0b" />
                    <span>Cloud content dispatch</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.74rem',
                      color: '#cbd5e1'
                    }}
                  >
                    <Radio size={12} color="#38bdf8" />
                    <span>Live LRS telemetry stream</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            MOBILE/TABLET TREE VIEW (< 1140px Viewports)
        ========================================================= */}
        <div className="authoring-workflow-tree-mobile" style={{ display: 'none', marginBottom: '2rem' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem'
            }}
          >
            {nodes.map((node, nIdx) => {
              const IconComp = node.icon;
              const isSelected = activeNodeId === node.id;
              const isLast = nIdx === nodes.length - 1;
              return (
                <div key={node.id} style={{ display: 'flex', gap: '1rem', alignItems: 'stretch' }}>
                  {/* Left Rail Column: Center-aligned Dot & Connecting Line */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      width: '24px',
                      flexShrink: 0
                    }}
                  >
                    <div
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        backgroundColor: '#001738',
                        border: `3px solid ${node.accentColor}`,
                        boxShadow: isSelected ? `0 0 12px ${node.accentColor}` : 'none',
                        marginTop: '1.25rem',
                        flexShrink: 0,
                        zIndex: 2,
                        transition: 'all 0.2s ease'
                      }}
                    />
                    {!isLast && (
                      <div
                        style={{
                          width: '3px',
                          flexGrow: 1,
                          minHeight: '24px',
                          background: `linear-gradient(to bottom, ${node.accentColor} 0%, ${nodes[nIdx + 1].accentColor} 100%)`,
                          borderRadius: '9999px',
                          marginTop: '6px',
                          marginBottom: '6px'
                        }}
                      />
                    )}
                  </div>

                  {/* Node Card */}
                  <div
                    onClick={() => setActiveNodeId(node.id)}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      backgroundColor: isSelected ? 'rgba(0, 34, 79, 0.9)' : 'rgba(15, 23, 42, 0.85)',
                      borderRadius: '16px',
                      border: isSelected ? `2px solid ${node.accentColor}` : '1px solid rgba(255, 255, 255, 0.1)',
                      padding: '1.25rem',
                      boxShadow: isSelected ? `0 8px 24px ${node.accentColor}33` : '0 4px 16px rgba(0,0,0,0.3)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      marginBottom: '0.75rem'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.65rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: node.accentColor,
                          letterSpacing: '0.06em'
                        }}
                      >
                        {node.tierLabel}
                      </span>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          color: '#94a3b8',
                          backgroundColor: 'rgba(255, 255, 255, 0.06)',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '4px'
                        }}
                      >
                        {node.badge}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.65rem' }}>
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '8px',
                          backgroundColor: `${node.accentColor}22`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <IconComp size={18} color={node.accentColor} />
                      </div>
                      <h3
                        style={{
                          fontSize: '1.05rem',
                          fontWeight: 700,
                          color: '#ffffff',
                          margin: 0,
                          lineHeight: 1.3
                        }}
                      >
                        {node.title}
                      </h3>
                    </div>

                    <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5, margin: '0 0 1rem' }}>
                      {node.description}
                    </p>

                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem'
                      }}
                    >
                      {node.deliverables.slice(0, 2).map((deliv, dIdx) => (
                        <li
                          key={dIdx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.45rem',
                            fontSize: '0.78rem',
                            color: '#cbd5e1',
                            lineHeight: 1.4
                          }}
                        >
                          <span style={{ color: node.accentColor, fontWeight: 700 }}>✓</span>
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================
            INSPECTED NODE TECHNICAL SPECIFICATION PANEL
        ========================================================= */}
        <div
          style={{
            backgroundColor: 'rgba(0, 23, 56, 0.85)',
            borderRadius: '20px',
            border: `1px solid ${activeNode.accentColor}55`,
            padding: '2rem',
            backdropFilter: 'blur(12px)',
            boxShadow: `0 12px 35px ${activeNode.accentColor}18`,
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '2.5rem',
            alignItems: 'center',
            minHeight: '290px'
          }}
          className="workflow-spec-drawer"
        >
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.75rem' }}>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: activeNode.accentColor,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                {activeNode.tierLabel}
              </span>
              <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>•</span>
              <span style={{ fontSize: '0.75rem', color: '#67C84A', fontWeight: 700 }}>
                {activeNode.metrics}
              </span>
            </div>

            <h3
              style={{
                fontSize: 'clamp(1.35rem, 2vw, 1.65rem)',
                fontWeight: 800,
                color: '#ffffff',
                marginBottom: '0.75rem',
                lineHeight: 1.25,
                minHeight: '2.5rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              {activeNode.title}
            </h3>

            <p
              style={{
                fontSize: '0.95rem',
                color: '#cbd5e1',
                lineHeight: 1.65,
                margin: 0,
                minHeight: '4.8rem',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              {activeNode.description}
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(0, 12, 34, 0.65)',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '1.5rem',
              minHeight: '220px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <div
              style={{
                fontSize: '0.69rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#94a3b8',
                marginBottom: '0.85rem'
              }}
            >
              PIPELINE VERIFICATION GATES:
            </div>

            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem'
              }}
            >
              {activeNode.deliverables.map((deliv, idx) => (
                <li
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.55rem',
                    fontSize: '0.84rem',
                    color: '#ffffff',
                    lineHeight: 1.45,
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  <span style={{ color: '#67C84A', fontWeight: 700, flexShrink: 0 }}>✓</span>
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Embedded CSS for Animation & Responsive Media Queries */}
      <style>{`
        @keyframes treePulseFlow {
          0% {
            stroke-dashoffset: 40;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        .tree-pulse-conduit {
          animation: treePulseFlow 12s linear infinite;
        }

        @media (max-width: 1140px) {
          .authoring-workflow-tree-desktop {
            display: none !important;
          }
          .authoring-workflow-tree-mobile {
            display: block !important;
          }
          .workflow-spec-drawer {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
            padding: 1.5rem !important;
          }
        }

        @media (max-width: 640px) {
          .workflow-spec-drawer {
            padding: 1.25rem 1rem !important;
          }
        }
      `}</style>
    </section>
  );
};
