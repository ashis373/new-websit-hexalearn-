import React, { useEffect, useState } from 'react';

interface CapabilityFlowGraphicProps {
  activeDepartmentIndex: number;
  onSelectDepartment?: (index: number) => void;
  accentColor?: string;
}

/**
 * CapabilityFlowGraphic — Responsive Enterprise Vector Architecture
 * 
 * Implements a dual-mode responsive layout:
 * - Desktop/Tablet: Wide 1080x580 viewBox with undulating sine wave pathway + dual-column split and radial hub.
 * - Mobile: Tailored native responsive SVG composition with crisp scalable typography, zero horizontal clipping, and touch-friendly interactive nodes.
 */
export const CapabilityFlowGraphic: React.FC<CapabilityFlowGraphicProps> = ({
  activeDepartmentIndex,
  onSelectDepartment,
  accentColor = '#00d2d4'
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Top continuous horizontal wave nodes (5 Standard Specialist Practices)
  const topJourneySteps = [
    {
      id: 'elearning',
      tag: '01. ELEARNING',
      title: 'eLearning & LXD',
      x: 100,
      y: 70,
      index: 0
    },
    {
      id: 'software',
      tag: '02. SOFTWARE',
      title: 'Software & Tech',
      x: 320,
      y: 42,
      index: 1
    },
    {
      id: 'multimedia',
      tag: '03. MULTIMEDIA',
      title: 'Multimedia & 3D',
      x: 540,
      y: 65,
      index: 2
    },
    {
      id: 'marketing',
      tag: '04. STRATEGY',
      title: 'Digital Growth',
      x: 760,
      y: 48,
      index: 3
    },
    {
      id: 'qa',
      tag: '05. QUALITY',
      title: 'QA & Compliance',
      x: 980,
      y: 68,
      index: 4
    },
  ];

  // Radial spokes radiating from the central core (at x: 740, y: 490)
  const bottomRadialNodes = [
    { label: 'eLearning & LXD', x: 500, y: 490, index: 0 },
    { label: 'Software & Apps', x: 560, y: 390, index: 1 },
    { label: 'Multimedia & 3D', x: 740, y: 310, index: 2 },
    { label: 'Digital Growth', x: 920, y: 390, index: 3 },
    { label: 'QA & Compliance', x: 980, y: 490, index: 4 }
  ];

  return (
    <div 
      className="capability-flow-card"
      style={{
        position: 'relative',
        width: '100%',
        margin: '0 auto 2rem',
        padding: 'clamp(1rem, 2.5vw, 2.25rem)',
        backgroundColor: '#000c22',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-accent, rgba(0, 210, 212, 0.25))',
        boxShadow: '0 20px 50px rgba(0, 8, 25, 0.6)',
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      {/* Radial Ambient Glow */}
      <div 
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '5%',
          width: '450px',
          height: '320px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--border-accent, #00d2d4) 0%, rgba(0, 69, 147, 0.08) 50%, transparent 80%)',
          filter: 'blur(50px)',
          opacity: 0.25,
          pointerEvents: 'none',
          zIndex: 0
        }} 
      />

      {/* SVG Container: Scalable and strictly contained within parent width */}
      <div style={{ width: '100%', position: 'relative', zIndex: 1 }}>
        <svg
          viewBox="0 0 1080 580"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="capability-desktop-svg"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            maxWidth: '100%'
          }}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Cyan Ambient Glow Filter */}
            <filter id="flowRefGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Smooth Traveling Gradient for Top Wave */}
            <linearGradient id="flowWaveLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--brand-accent, #00d2d4)" stopOpacity="0.8" />
              <stop offset="25%" stopColor="var(--brand-accent-vibrant, #00b4d8)" stopOpacity="0.9" />
              <stop offset="50%" stopColor="var(--brand-accent, #00d2d4)" stopOpacity="0.6" />
              <stop offset="75%" stopColor="var(--brand-accent-vibrant, #00b4d8)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--brand-accent, #00d2d4)" stopOpacity="0.7" />
            </linearGradient>

            {/* Core Central Gradient */}
            <radialGradient id="flowCenterCoreGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#001738" />
              <stop offset="85%" stopColor="#000c22" />
              <stop offset="100%" stopColor="var(--brand-accent, #00d2d4)" stopOpacity="0.4" />
            </radialGradient>
          </defs>

          {/* ========================================================================= */}
          {/* TOP SECTION: Organic Flowing Wave Line with 5 Strategic Journey Nodes     */}
          {/* ========================================================================= */}

          {/* Continuous Organic Sine Wave */}
          <path
            id="flowWavePath"
            d="M 20 80 C 180 30, 220 90, 360 45 C 500 5, 540 85, 680 40 C 820 -5, 880 75, 1060 25"
            stroke="url(#flowWaveLineGrad)"
            strokeWidth="1.4"
            style={{
              strokeDasharray: isVisible ? 'none' : '1200',
              strokeDashoffset: isVisible ? 0 : 1200,
              transition: 'stroke-dashoffset 1.4s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          />

          {/* Traveling Signal Particle */}
          <circle r="2.5" fill="#ffffff" filter="url(#flowRefGlow)">
            <animateMotion 
              path="M 20 80 C 180 30, 220 90, 360 45 C 500 5, 540 85, 680 40 C 820 -5, 880 75, 1060 25" 
              dur="10s" 
              repeatCount="indefinite" 
            />
          </circle>

          {/* Top 5 Journey Nodes */}
          {topJourneySteps.map((step) => {
            const isActive = activeDepartmentIndex === step.index;
            return (
              <g
                key={step.id}
                onClick={() => onSelectDepartment?.(step.index)}
                style={{ cursor: 'pointer' }}
              >
                {/* Outer Glowing Halo for Active Node */}
                {isActive && (
                  <circle
                    cx={step.x}
                    cy={step.y}
                    r="15"
                    fill="none"
                    stroke="var(--brand-accent, #00d2d4)"
                    strokeWidth="1.2"
                    filter="url(#flowRefGlow)"
                    opacity="0.85"
                  />
                )}

                {/* Node Center Dot */}
                <circle
                  cx={step.x}
                  cy={step.y}
                  r={isActive ? "5" : "3.5"}
                  fill={isActive ? "var(--brand-accent, #00d2d4)" : "#000c22"}
                  stroke="var(--brand-accent, #00d2d4)"
                  strokeWidth={isActive ? "2" : "1.2"}
                  style={{ transition: 'all 0.3s ease' }}
                />

                {/* Tag Label */}
                <text
                  x={step.x}
                  y={step.y + 35}
                  textAnchor="middle"
                  fill={isActive ? "#00d2d4" : "rgba(255, 255, 255, 0.8)"}
                  fontSize="11"
                  fontWeight="800"
                  letterSpacing="0.08em"
                  fontFamily="var(--font-heading)"
                >
                  {step.tag}
                </text>

                {/* Description */}
                <text
                  x={step.x}
                  y={step.y + 54}
                  textAnchor="middle"
                  fill="rgba(255, 255, 255, 0.6)"
                  fontSize="10.5"
                  fontFamily="var(--font-sans)"
                >
                  {step.title}
                </text>
              </g>
            );
          })}

          {/* Horizontal Divider Rule */}
          <line
            x1="40"
            y1="190"
            x2="1040"
            y2="190"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
          />

          {/* ========================================================================= */}
          {/* BOTTOM SECTION: 2-Column (Left: Narrative | Right: Radial Hub)            */}
          {/* ========================================================================= */}

          {/* LEFT COLUMN: Narrative Statement */}
          <g transform="translate(60, 0)">
            <text
              x="0"
              y="265"
              fill="#00d2d4"
              fontSize="12"
              fontWeight="800"
              letterSpacing="0.12em"
              fontFamily="var(--font-heading)"
            >
              SYNCHRONIZED ENTERPRISE PLATFORM
            </text>

            <text
              x="0"
              y="308"
              fill="#ffffff"
              fontSize="30"
              fontWeight="800"
              fontFamily="var(--font-heading)"
              letterSpacing="-0.02em"
            >
              More than one
            </text>

            <text
              x="0"
              y="350"
              fill="#ffffff"
              fontSize="30"
              fontWeight="800"
              fontFamily="var(--font-heading)"
              letterSpacing="-0.02em"
            >
              capability.
            </text>

            <text
              x="0"
              y="392"
              fill="#00d2d4"
              fontSize="30"
              fontWeight="800"
              fontFamily="var(--font-heading)"
              letterSpacing="-0.02em"
            >
              One delivery team.
            </text>

            <text
              x="0"
              y="435"
              fill="rgba(255, 255, 255, 0.7)"
              fontSize="14"
              fontFamily="var(--font-sans)"
            >
              Synchronized delivery across five specialist practices.
            </text>
          </g>

          {/* RIGHT COLUMN: Radial Hub Architecture centered at (740, 490) */}
          {/* Radial Concentric Dashed Arc Grid Lines */}
          <path
            d="M 520 490 A 220 220 0 0 1 960 490"
            stroke="var(--border-accent, #00d2d4)"
            strokeWidth="1"
            strokeDasharray="4 6"
            strokeOpacity="0.35"
          />
          <path
            d="M 570 490 A 170 170 0 0 1 910 490"
            stroke="var(--border-accent, #00d2d4)"
            strokeWidth="1"
            strokeDasharray="4 4"
            strokeOpacity="0.5"
          />
          <path
            d="M 630 490 A 110 110 0 0 1 850 490"
            stroke="var(--border-accent, #00d2d4)"
            strokeWidth="1"
            strokeOpacity="0.75"
          />

          {/* 5 Radial Spoke Lines extending to each Capability Node */}
          {bottomRadialNodes.map((node) => {
            const isActive = activeDepartmentIndex === node.index;
            return (
              <g key={node.label}>
                {/* Radial Line from Core Center (740, 490) to Node Coordinate */}
                <line
                  x1="740"
                  y1="490"
                  x2={node.x}
                  y2={node.y}
                  stroke={isActive ? "var(--brand-accent, #00d2d4)" : "rgba(0, 210, 212, 0.3)"}
                  strokeWidth={isActive ? "2.2" : "1"}
                  style={{ transition: 'all 0.3s ease' }}
                />

                {/* Node Outer Halo on Active */}
                {isActive && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="14"
                    fill="none"
                    stroke="var(--brand-accent, #00d2d4)"
                    strokeWidth="1.2"
                    filter="url(#flowRefGlow)"
                  />
                )}

                {/* Node Circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? "6" : "4"}
                  fill={isActive ? "var(--brand-accent, #00d2d4)" : "#000c22"}
                  stroke="var(--brand-accent, #00d2d4)"
                  strokeWidth="2"
                  onClick={() => onSelectDepartment?.(node.index)}
                  style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
                />

                {/* Node Text Label */}
                <text
                  x={node.x}
                  y={node.y - 14}
                  textAnchor="middle"
                  fill={isActive ? "#ffffff" : "rgba(255, 255, 255, 0.85)"}
                  fontSize="12.5"
                  fontWeight={isActive ? "800" : "600"}
                  fontFamily="var(--font-heading)"
                  onClick={() => onSelectDepartment?.(node.index)}
                  style={{ cursor: 'pointer' }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Central Core Disc at (740, 490) */}
          <g transform="translate(740, 490)">
            <circle
              r="75"
              fill="url(#flowCenterCoreGrad)"
              stroke="var(--brand-accent, #00d2d4)"
              strokeWidth="1.5"
              filter="url(#flowRefGlow)"
            />

            <text
              x="0"
              y="-8"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="14"
              fontWeight="800"
              letterSpacing="0.06em"
              fontFamily="var(--font-heading)"
            >
              HEXALEARN
            </text>
            <text
              x="0"
              y="12"
              textAnchor="middle"
              fill="#00d2d4"
              fontSize="9.5"
              fontWeight="700"
              letterSpacing="0.1em"
              fontFamily="var(--font-heading)"
            >
              INTEGRATED HUB
            </text>
          </g>
        </svg>

        {/* Tailored Native Mobile Vector Composition (Shown at <= 640px) */}
        <div className="capability-mobile-view">
          {/* Mobile Statement */}
          <div style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.35rem' }}>
              INTEGRATED ENTERPRISE ECOSYSTEM
            </span>
            <h4 style={{ fontSize: '1.35rem', color: '#ffffff', fontWeight: 800, margin: '0 0 0.25rem 0', lineHeight: 1.25 }}>
              More than one capability.<br />
              <span style={{ color: 'var(--brand-cyan-300, #00d2d4)' }}>One synchronized journey.</span>
            </h4>
            <p style={{ fontSize: '0.84rem', color: 'rgba(255, 255, 255, 0.7)', margin: '0 auto', maxWidth: '320px', lineHeight: 1.45 }}>
              Continuous delivery across five specialized practices under unified management.
            </p>
          </div>

          {/* Interactive Mobile Journey Progression */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '0.6rem',
            marginBottom: '1rem'
          }}>
            {topJourneySteps.map((step) => {
              const isSelected = activeDepartmentIndex === step.index;
              return (
                <button
                  key={step.id}
                  onClick={() => onSelectDepartment?.(step.index)}
                  style={{
                    padding: '0.65rem 0.75rem',
                    borderRadius: '8px',
                    backgroundColor: isSelected ? 'rgba(0, 210, 212, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                    border: `1.5px solid ${isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'rgba(255, 255, 255, 0.1)'}`,
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxSizing: 'border-box'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.15rem' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'rgba(255, 255, 255, 0.4)' }} />
                    <span style={{ fontSize: '0.65rem', fontWeight: 800, color: isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'rgba(255, 255, 255, 0.6)', letterSpacing: '0.04em' }}>
                      {step.tag}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.85)', lineHeight: 1.25 }}>
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Central Synchronized Pod Anchor */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '0.6rem 1rem',
            backgroundColor: 'rgba(0, 69, 147, 0.25)',
            border: '1px solid rgba(0, 210, 212, 0.3)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center'
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--brand-cyan-300, #00d2d4)', boxShadow: '0 0 8px var(--brand-cyan-300, #00d2d4)' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ffffff' }}>
              HexaLearn Centralized Delivery Pod · ISO 9001/27001
            </span>
          </div>
        </div>
      </div>

      <style>{`
        .capability-mobile-view {
          display: none;
        }
        .capability-desktop-svg {
          display: block;
        }

        @media (max-width: 640px) {
          .capability-desktop-svg {
            display: none !important;
          }
          .capability-mobile-view {
            display: block !important;
          }
          .capability-flow-card {
            padding: 1.25rem 1rem !important;
            margin-bottom: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
};

