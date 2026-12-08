import React, { useState } from 'react';
import { 
  Target, 
  FileCode2, 
  Terminal, 
  ShieldCheck, 
  Bug, 
  CheckCircle2, 
  ArrowRight,
  Layers,
  Sparkles,
  Zap
} from 'lucide-react';
import { useFactFormatter } from '../../../services/businessFacts';

export interface QaPhaseData {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  primaryTools: string[];
  keyDeliverable: string;
  metricLabel: string;
  metricValue: string;
  accentColor: string;
  stageAngle: number;
}

export const QA_CYCLE_PHASES: QaPhaseData[] = [
  {
    id: 'plan-scope',
    number: '01',
    title: 'Scope & test planning',
    eyebrow: 'Requirements & architecture',
    description: 'Deconstruct product requirements into acceptance criteria, establish testing scope, construct risk matrices, and map continuous regression boundaries.',
    primaryTools: ['Jira Software', 'Confluence', 'Xray Test Mgmt', 'Miro Architecture'],
    keyDeliverable: 'Master test strategy & traceability matrix',
    metricLabel: 'REQUIREMENTS COVERAGE',
    metricValue: '100% Traceable',
    accentColor: '#3E8F2A', // var(--brand-primary)
    stageAngle: 270 // 12 o'clock
  },
  {
    id: 'design-script',
    number: '02',
    title: 'Test design & scripting',
    eyebrow: 'Behavioral test modeling',
    description: 'Design modular test harnesses, build reusable page object models, generate synthetic test fixtures, and author behavioral end-to-end scenarios.',
    primaryTools: ['Playwright', 'TypeScript', 'Cucumber BDD', 'Faker API'],
    keyDeliverable: 'Version-controlled test automation repository',
    metricLabel: 'AUTOMATION READINESS',
    metricValue: '1,420+ Test Cases',
    accentColor: '#008b8d', // Accessible deep teal (>4.5:1 contrast)
    stageAngle: 330 // 2 o'clock
  },
  {
    id: 'execute-ci-cd',
    number: '03',
    title: 'Continuous CI/CD execution',
    eyebrow: 'Parallel execution matrix',
    description: 'Dispatch parallel test suites across distributed Docker workers running Chromium, Firefox, WebKit, and mobile emulators on every pull request.',
    primaryTools: ['GitHub Actions', 'Docker Grid', 'Allure Reports', 'BrowserStack'],
    keyDeliverable: 'Parallel CI build telemetry & artifact logs',
    metricLabel: 'EXECUTION VELOCITY',
    metricValue: '3.8 Min Parallel Run',
    accentColor: '#246B45', // Accessible forest green (>4.5:1 contrast)
    stageAngle: 30 // 4 o'clock
  },
  {
    id: 'audit-compliance',
    number: '04',
    title: 'Audit & compliance validation',
    eyebrow: 'Compliance & security inspection',
    description: 'Execute automated axe-core scanning and manual screen reader audits against WCAG, ADA, and 508 compliance alongside OWASP ZAP security checks.',
    primaryTools: ['axe-core', 'NVDA', 'JAWS', 'OWASP ZAP', 'k6 Cloud'],
    keyDeliverable: 'VPAT 2.4/ACR audit evidence & DAST report',
    metricLabel: 'ACCESSIBILITY STANDARD',
    metricValue: 'WCAG, ADA, and 508 compliance',
    accentColor: '#004593', // var(--brand-blue-600)
    stageAngle: 90 // 6 o'clock
  },
  {
    id: 'defect-retest',
    number: '05',
    title: 'Defect analysis & retesting',
    eyebrow: 'Root-cause triage & retest',
    description: 'Isolate regressions through DOM session snapshots, trace network waterfalls, log reproduction steps, and trigger automated verification re-runs.',
    primaryTools: ['Sentry', 'LogRocket', 'Playwright Traces', 'GitHub Issues'],
    keyDeliverable: 'Resolved defect audit trail & zero-regression seal',
    metricLabel: 'DEFECT ESCAPE RATE',
    metricValue: '0 Critical Bugs',
    accentColor: '#3E8F2A', // var(--brand-primary)
    stageAngle: 150 // 8 o'clock
  },
  {
    id: 'release-signoff',
    number: '06',
    title: 'Quality reporting & sign-off',
    eyebrow: 'Enterprise release gate',
    description: 'Consolidate pass/fail logs, code coverage metrics, and compliance scorecards to authorize production deployment with verifiable evidence.',
    primaryTools: ['SonarQube', 'Datadog', 'SOC 2 Type II', 'ISO/IEC 27001:2022'],
    keyDeliverable: 'Certified QA release gate authorization',
    metricLabel: 'RELEASE CONFIDENCE',
    metricValue: '100% Production Ready',
    accentColor: '#246B45', // Accessible forest green (>4.5:1 contrast)
    stageAngle: 210 // 10 o'clock
  }
];

interface QaProcessCycleGraphicProps {
  onOpenConsultation?: (topic: string) => void;
  className?: string;
}

export const QaProcessCycleGraphic: React.FC<QaProcessCycleGraphicProps> = ({
  onOpenConsultation,
  className = ''
}) => {
  const formatFacts = useFactFormatter();
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);
  const activePhase = QA_CYCLE_PHASES[activePhaseIndex];

  // Helper to get polar coordinates: Center at (320, 240), Radius = 172
  const centerX = 320;
  const centerY = 240;
  const orbitRadius = 172;

  const getNodePos = (angleDeg: number) => {
    const angleRad = (angleDeg * Math.PI) / 180;
    return {
      x: centerX + orbitRadius * Math.cos(angleRad),
      y: centerY + orbitRadius * Math.sin(angleRad)
    };
  };

  const getPhaseIcon = (number: string, color: string) => {
    switch (number) {
      case '01': return <Target size={18} color={color} />;
      case '02': return <FileCode2 size={18} color={color} />;
      case '03': return <Terminal size={18} color={color} />;
      case '04': return <ShieldCheck size={18} color={color} />;
      case '05': return <Bug size={18} color={color} />;
      case '06': return <CheckCircle2 size={18} color={color} />;
      default: return <Sparkles size={18} color={color} />;
    }
  };

  return (
    <div className={`qa-process-cycle-wrapper ${className}`} style={{ width: '100%' }}>
      <style>{`
        @keyframes qaOrbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes qaDashStream {
          to { stroke-dashoffset: -120; }
        }
        @keyframes qaPulseCoreSmooth {
          0%, 100% {
            opacity: 0.92;
            filter: drop-shadow(0 0 12px rgba(0, 210, 212, 0.35));
          }
          50% {
            opacity: 1;
            filter: drop-shadow(0 0 24px rgba(103, 200, 74, 0.65));
          }
        }
        .qa-orbit-track {
          stroke-dasharray: 8 10;
          animation: qaDashStream 14s linear infinite;
        }
        .qa-core-glow {
          animation: qaPulseCoreSmooth 4s ease-in-out infinite;
        }
        .qa-interactive-node {
          cursor: pointer;
        }
        .qa-interactive-node .qa-node-circle {
          transition: stroke 0.2s ease, stroke-width 0.2s ease, filter 0.2s ease;
        }
        .qa-interactive-node:hover .qa-node-circle {
          stroke: var(--brand-cyan-300, #00d2d4) !important;
          filter: drop-shadow(0 0 10px rgba(0, 210, 212, 0.7)) !important;
        }
        @media (max-width: 992px) {
          .qa-cycle-layout-grid {
            grid-template-columns: minmax(0, 1fr) !important;
          }
          .qa-cycle-col {
            min-height: auto !important;
          }
        }
      `}</style>

      {/* Main 2-Column Split: Interactive Animated SVG Loop on Left, Live Stage Telemetry on Right */}
      <div
        className="qa-cycle-layout-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
          gap: 'clamp(2rem, 3.5vw, 3.5rem)',
          alignItems: 'start',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          border: '1.5px solid var(--border-light, #e2e8f0)',
          padding: 'clamp(1.75rem, 3vw, 2.75rem)',
          boxShadow: '0 18px 45px rgba(0, 18, 56, 0.06)',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        {/* Decorative Top-Right Glow */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '320px',
            height: '320px',
            background: `radial-gradient(circle at 100% 0%, ${activePhase.accentColor}18 0%, transparent 70%)`,
            pointerEvents: 'none'
          }}
        />

        {/* ========================================================================= */}
        {/* LEFT COLUMN: HIGH-FIDELITY ANIMATED CLOSED-LOOP QA CYCLE SVG              */}
        {/* ========================================================================= */}
        <div
          className="qa-cycle-col"
          style={{
            position: 'relative',
            width: '100%',
            minWidth: 0,
            maxWidth: '720px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignSelf: 'start',
            minHeight: '480px'
          }}
        >
          <svg
            viewBox="-35 -16 710 516"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
            style={{ display: 'block', overflow: 'visible' }}
            role="img"
            aria-label="HexaLearn Continuous Quality Assurance Lifecycle Diagram"
          >
            <defs>
              {/* Radial Gradients */}
              <radialGradient id="qaCoreSphere" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#082b52" />
                <stop offset="60%" stopColor="#021731" />
                <stop offset="100%" stopColor="#000c1e" />
              </radialGradient>

              <radialGradient id="qaAmbientLight" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(0, 210, 212, 0.25)" />
                <stop offset="50%" stopColor="rgba(103, 200, 74, 0.12)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>

              {/* Node Glass Background */}
              <linearGradient id="qaNodeBg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f8fafc" />
              </linearGradient>

              <linearGradient id="qaNodeBgActive" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f0fdf4" />
              </linearGradient>

              {/* Arrow Head Marker for Flow */}
              <marker
                id="qaFlowArrow"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#00d2d4" />
              </marker>

              {/* Filters */}
              <filter id="qaNodeShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="rgba(0, 18, 56, 0.12)" />
                <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#00d2d4" floodOpacity="0.3" />
              </filter>

              <filter id="qaNodeShadowActive" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="8" stdDeviation="14" floodColor="rgba(0, 18, 56, 0.18)" />
                <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#67C84A" floodOpacity="0.55" />
              </filter>
            </defs>

            {/* Ambient Background Glow */}
            <circle cx="320" cy="240" r="230" fill="url(#qaAmbientLight)" />

            {/* Concentric Decorative Rings */}
            <circle cx="320" cy="240" r="210" fill="none" stroke="rgba(0, 210, 212, 0.12)" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="320" cy="240" r="130" fill="none" stroke="rgba(103, 200, 74, 0.14)" strokeWidth="1" strokeDasharray="3 5" />

            {/* Closed Loop Orbital Track (Radius = 172) */}
            <circle
              cx="320"
              cy="240"
              r="172"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="4"
            />

            {/* Animated Energy Flow Stream along the closed track */}
            <circle
              cx="320"
              cy="240"
              r="172"
              fill="none"
              stroke="#00d2d4"
              strokeWidth="4"
              className="qa-orbit-track"
            />

            {/* Dynamic Clockwise Flow Directional Chevrons */}
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x = 320 + 172 * Math.cos(rad);
              const y = 240 + 172 * Math.sin(rad);
              return (
                <g key={deg} transform={`translate(${x}, ${y}) rotate(${deg + 90})`}>
                  <path
                    d="M -4 -5 L 4 0 L -4 5"
                    fill="none"
                    stroke="#67C84A"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.85"
                  />
                </g>
              );
            })}

            {/* Center Core Holographic Hub: Continuous QA Lifecycle */}
            <g className="qa-core-glow" style={{ cursor: 'pointer' }} onClick={() => setActivePhaseIndex(0)}>
              <circle
                cx="320"
                cy="240"
                r="64"
                fill="url(#qaCoreSphere)"
                stroke={activePhase.accentColor}
                strokeWidth="2.5"
                filter="url(#qaNodeShadowActive)"
              />
              <circle
                cx="320"
                cy="240"
                r="72"
                fill="none"
                stroke={activePhase.accentColor}
                strokeWidth="1.5"
                strokeDasharray="5 7"
                opacity="0.6"
              />

              {/* Center Emblem & Typography */}
              <g transform="translate(309, 204)">
                <Zap size={22} color="#00d2d4" style={{ filter: 'drop-shadow(0 0 6px #00d2d4)' }} />
              </g>
              <text
                x="320"
                y="243"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="10"
                fontWeight="800"
                fontFamily="Plus Jakarta Sans, sans-serif"
                letterSpacing="0.08em"
              >
                CONTINUOUS QA
              </text>
              <text
                x="320"
                y="258"
                textAnchor="middle"
                fill="#67C84A"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
                letterSpacing="0.05em"
              >
                FEEDBACK LOOP
              </text>
            </g>

            {/* 6 Interconnected Nodes on the Orbit */}
            {QA_CYCLE_PHASES.map((phase, idx) => {
              const pos = getNodePos(phase.stageAngle);
              const isActive = activePhaseIndex === idx;

              return (
                <g
                  key={phase.id}
                  className="qa-interactive-node"
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => setActivePhaseIndex(idx)}
                >
                  {/* Outer Pulsing Halo when active */}
                  {isActive && (
                    <circle
                      cx="0"
                      cy="0"
                      r="38"
                      fill="none"
                      stroke={phase.accentColor}
                      strokeWidth="2"
                      opacity="0.5"
                      strokeDasharray="4 4"
                    />
                  )}

                  {/* Node Background Disc */}
                  <circle
                    className="qa-node-circle"
                    cx="0"
                    cy="0"
                    r="28"
                    fill={isActive ? 'url(#qaNodeBgActive)' : 'url(#qaNodeBg)'}
                    stroke={isActive ? phase.accentColor : 'var(--border-light, #cbd5e1)'}
                    strokeWidth={isActive ? '2.5' : '1.8'}
                    filter={isActive ? 'url(#qaNodeShadowActive)' : 'url(#qaNodeShadow)'}
                  />

                  {/* Phase Number Badge */}
                  <circle
                    cx="18"
                    cy="-18"
                    r="10"
                    fill={isActive ? phase.accentColor : '#001238'}
                  />
                  <text
                    x="18"
                    y="-14.5"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    {phase.number}
                  </text>

                  {/* Node Icon Centered */}
                  <g transform="translate(-9, -9)">
                    {getPhaseIcon(phase.number, isActive ? phase.accentColor : '#001238')}
                  </g>

                  {/* 2-Line Readable Node Label Positioned Cleanly Outside Orbit */}
                  {(() => {
                    const isTop = phase.stageAngle === 270;
                    const isBottom = phase.stageAngle === 90;
                    const isRightSide = phase.stageAngle === 330 || phase.stageAngle === 30;
                    const labelX = isTop || isBottom ? 0 : isRightSide ? 44 : -44;
                    const labelY = isTop ? -62 : isBottom ? 52 : -4;
                    const anchor = isTop || isBottom ? 'middle' : isRightSide ? 'start' : 'end';

                    const twoLineLabels: Record<string, [string, string]> = {
                      '01': ['Scope & test', 'planning'],
                      '02': ['Test design &', 'scripting'],
                      '03': ['Continuous CI/CD', 'execution'],
                      '04': ['Audit & compliance', 'validation'],
                      '05': ['Defect analysis', '& retesting'],
                      '06': ['Quality reporting', '& sign-off']
                    };
                    const [line1, line2] = twoLineLabels[phase.number] || [phase.title, ''];

                    return (
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor={anchor}
                        fill={isActive ? 'var(--brand-navy-950, #001238)' : 'var(--text-secondary, #334155)'}
                        fontSize="13.5"
                        fontWeight={isActive ? '800' : '700'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        <tspan x={labelX} dy="0">{line1}</tspan>
                        {line2 && <tspan x={labelX} dy="17">{line2}</tspan>}
                      </text>
                    );
                  })()}
                </g>
              );
            })}
          </svg>

          {/* Hint Below SVG */}
          <div style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.78rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
            Click any phase to inspect automation telemetry &amp; validation gates
          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: ACTIVE PHASE TELEMETRY & GATE VERIFICATION INSPECTOR        */}
        {/* ========================================================================= */}
        <div
          className="qa-cycle-col"
          style={{
            backgroundColor: 'var(--bg-secondary, #f8fafc)',
            borderRadius: '18px',
            border: '1.5px solid var(--border-light, #e2e8f0)',
            padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minWidth: 0,
            minHeight: '480px',
            height: '100%',
            boxSizing: 'border-box',
            position: 'relative'
          }}
        >
          <div>
            {/* Phase Eyebrow Tag */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.75rem',
                fontWeight: 800,
                padding: '0.3rem 0.75rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: `${activePhase.accentColor}15`,
                color: activePhase.accentColor,
                border: `1px solid ${activePhase.accentColor}35`,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginBottom: '0.85rem'
              }}
            >
              <span>{activePhase.eyebrow}</span>
            </div>

            {/* Phase Headline */}
            <h3
              style={{
                fontSize: 'clamp(1.35rem, 2vw, 1.65rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.25,
                margin: '0 0 0.85rem'
              }}
            >
              {activePhase.title}
            </h3>

            {/* Description */}
            <p
              style={{
                fontSize: '0.94rem',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                margin: '0 0 1.5rem'
              }}
            >
              {activePhase.description}
            </p>

            {/* Key Deliverable Box */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '12px',
                padding: '1rem 1.15rem',
                border: '1px solid var(--border-light, #e2e8f0)',
                marginBottom: '1.25rem'
              }}
            >
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: 'var(--text-muted, #64748b)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: '0.35rem'
                }}
              >
                CORE SPRINT DELIVERABLE:
              </div>
              <div
                style={{
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: 'var(--brand-navy-950, #001238)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem'
                }}
              >
                <CheckCircle2 size={16} color={activePhase.accentColor} />
                <span>{activePhase.keyDeliverable}</span>
              </div>
            </div>

            {/* Telemetry Metric Pill */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '12px',
                padding: '0.85rem 1.15rem',
                border: '1px solid var(--border-light, #e2e8f0)',
                marginBottom: '1.5rem'
              }}
            >
              <div
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  color: 'var(--text-muted, #64748b)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  marginBottom: '0.35rem'
                }}
              >
                {activePhase.metricLabel}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.5rem 0.75rem'
                }}
              >
                <div
                  style={{
                    fontSize: '0.98rem',
                    fontWeight: 800,
                    color: activePhase.accentColor,
                    lineHeight: 1.3
                  }}
                >
                  {activePhase.metricValue}
                </div>
                <div
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(62, 143, 42, 0.08)',
                    color: '#3E8F2A',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    lineHeight: 1.2,
                    flexShrink: 0,
                    whiteSpace: 'nowrap'
                  }}
                >
                  VERIFIED PASS
                </div>
              </div>
            </div>

            {/* Primary Tools Tags */}
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                AUTOMATION SUITE TOOLCHAIN:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {activePhase.primaryTools.map((tool) => (
                  <span
                    key={tool}
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      padding: '0.25rem 0.65rem',
                      borderRadius: 'var(--radius-full, 9999px)',
                      backgroundColor: '#ffffff',
                      color: 'var(--brand-navy-950, #001238)',
                      border: '1px solid var(--border-light, #cbd5e1)'
                    }}
                  >
                    {formatFacts(tool)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Navigation & CTA */}
          <div
            style={{
              paddingTop: '1.25rem',
              marginTop: '1.5rem',
              borderTop: '1px solid var(--border-light, #e2e8f0)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem'
            }}
          >
            {/* Quick Cycle Nav */}
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              {QA_CYCLE_PHASES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhaseIndex(i)}
                  aria-label={`Go to phase ${i + 1}`}
                  style={{
                    width: activePhaseIndex === i ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '9999px',
                    backgroundColor: activePhaseIndex === i ? activePhase.accentColor : 'var(--border-light, #cbd5e1)',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'all 0.2s ease'
                  }}
                />
              ))}
            </div>

            <button
              onClick={() => onOpenConsultation?.(`QA Lifecycle Strategy: ${activePhase.title}`)}
              className="btn btn-primary"
              style={{
                fontSize: '15.2px',
                fontWeight: 700,
                borderRadius: 'var(--radius-full, 9999px)',
                padding: '0.55rem 1.35rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}
            >
              <span>Consult with QA lead</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QaProcessCycleGraphic;
