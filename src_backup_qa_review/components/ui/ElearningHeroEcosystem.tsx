import React, { useState } from 'react';

interface ElearningHeroEcosystemProps {
  className?: string;
  onSelectPractice?: (slug: string) => void;
}

export const ElearningHeroEcosystem: React.FC<ElearningHeroEcosystemProps> = ({
  className = '',
  onSelectPractice
}) => {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  // 8 radial nodes specifically mapped to enterprise eLearning & LXD disciplines
  // Center is at (270, 270), radius R = 175
  const nodes = [
    {
      id: 'custom-elearning',
      label: 'Custom eLearning',
      subtitle: 'Bespoke HTML5 Courseware',
      slug: '/services/elearning/custom-elearning',
      angle: -90,
      textPos: 'top',
      accentColor: '#00d2d4'
    },
    {
      id: 'scorm-xapi',
      label: 'SCORM & xAPI',
      subtitle: 'Telemetry & Interoperability',
      slug: '/services/elearning/custom-elearning',
      angle: -45,
      textPos: 'top-right',
      accentColor: '#67C84A'
    },
    {
      id: 'lxd',
      label: 'Learning Experience Design',
      subtitle: 'Pedagogy & Bloom Taxonomy',
      slug: '/services/elearning/learning-experience-design',
      angle: 0,
      textPos: 'right',
      accentColor: '#38bdf8'
    },
    {
      id: 'scenario-based',
      label: 'Scenario Simulations',
      subtitle: 'Branching Risk-Free Decision Trees',
      slug: '/services/elearning/scenario-based',
      angle: 45,
      textPos: 'bottom-right',
      accentColor: '#00d2d4'
    },
    {
      id: 'content-conversion',
      label: 'Content Modernization',
      subtitle: 'Flash & PDF to Responsive HTML5',
      slug: '/services/elearning/content-conversion',
      angle: 90,
      textPos: 'bottom',
      accentColor: '#67C84A'
    },
    {
      id: 'gamified-learning',
      label: 'Gamified Learning',
      subtitle: 'Mastery Gating & Serious Games',
      slug: '/services/elearning/gamified-learning',
      angle: 135,
      textPos: 'bottom-left',
      accentColor: '#ffcd26'
    },
    {
      id: 'microlearning',
      label: 'Microlearning',
      subtitle: 'Mobile Point-of-Need Job Aids',
      slug: '/services/elearning/microlearning',
      angle: 180,
      textPos: 'left',
      accentColor: '#38bdf8'
    },
    {
      id: 'blended-learning',
      label: 'LMS & Blended Portals',
      subtitle: 'Moodle, VILT & Architecture',
      slug: '/services/elearning/blended-learning',
      angle: 225,
      textPos: 'top-left',
      accentColor: '#00d2d4'
    }
  ];

  const cx = 270;
  const cy = 270;
  const r = 180;

  return (
    <div
      className={`elearning-hero-ecosystem-wrapper ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '560px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <svg
        viewBox="0 0 540 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
        aria-label="HexaLearn Enterprise eLearning & LXD Connected Ecosystem Hub"
        role="img"
      >
        <defs>
          {/* Deep glowing multi-stop ambient radial flare behind center */}
          <radialGradient id="hexRadialGlowDeep" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.45" />
            <stop offset="25%" stopColor="#006699" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#002b55" stopOpacity="0.14" />
            <stop offset="85%" stopColor="#001238" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#001238" stopOpacity="0" />
          </radialGradient>

          {/* Intense center core bloom */}
          <radialGradient id="coreBloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="20%" stopColor="#00d2d4" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#004593" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#001238" stopOpacity="0" />
          </radialGradient>

          {/* High-fidelity blur filter for neon aura */}
          <filter id="ultraCoreGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="16" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Particle Node Glow */}
          <filter id="nodeNeonGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Shimmer linear gradients for rays */}
          {nodes.map((node, i) => (
            <linearGradient key={`rayGrad-${i}`} id={`rayGrad-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.9" />
              <stop offset="60%" stopColor={node.accentColor} stopOpacity="0.75" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
            </linearGradient>
          ))}
        </defs>

        {/* 01. Large Ambient Background Energy Field */}
        <circle cx={cx} cy={cy} r="220" fill="url(#hexRadialGlowDeep)" />

        {/* 02. Hexagonal Constellation Geometry (Futuristic Mesh) */}
        <polygon
          points={`
            ${cx + r * 0.95 * Math.cos(0)},${cy + r * 0.95 * Math.sin(0)}
            ${cx + r * 0.95 * Math.cos(Math.PI / 3)},${cy + r * 0.95 * Math.sin(Math.PI / 3)}
            ${cx + r * 0.95 * Math.cos((2 * Math.PI) / 3)},${cy + r * 0.95 * Math.sin((2 * Math.PI) / 3)}
            ${cx + r * 0.95 * Math.cos(Math.PI)},${cy + r * 0.95 * Math.sin(Math.PI)}
            ${cx + r * 0.95 * Math.cos((4 * Math.PI) / 3)},${cy + r * 0.95 * Math.sin((4 * Math.PI) / 3)}
            ${cx + r * 0.95 * Math.cos((5 * Math.PI) / 3)},${cy + r * 0.95 * Math.sin((5 * Math.PI) / 3)}
          `}
          stroke="rgba(0, 210, 212, 0.14)"
          strokeWidth="1"
          strokeDasharray="4 6"
          fill="none"
          className="rotating-slow-hex"
        />

        {/* Outer Circular Orbit Tracks */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          stroke="rgba(0, 210, 212, 0.25)"
          strokeWidth="1"
          strokeDasharray="3 7"
          fill="none"
          className="rotating-orbit-ring"
        />
        <circle
          cx={cx}
          cy={cy}
          r={r * 0.62}
          stroke="rgba(73, 164, 41, 0.16)"
          strokeWidth="1"
          strokeDasharray="2 6"
          fill="none"
          className="rotating-orbit-reverse"
        />

        {/* 03. Slim High-Tech Connector Rays with Center-to-Edge Animated Pulses */}
        {nodes.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const targetX = cx + r * Math.cos(rad);
          const targetY = cy + r * Math.sin(rad);
          const isHovered = hoveredNode === i;

          return (
            <g key={`ray-${i}`}>
              {/* Base ultra-slim structural hairline */}
              <line
                x1={cx}
                y1={cy}
                x2={targetX}
                y2={targetY}
                stroke={isHovered ? node.accentColor : 'rgba(0, 210, 212, 0.35)'}
                strokeWidth={isHovered ? '1.5' : '1'}
                style={{ transition: 'all 0.25s ease' }}
              />

              {/* Dynamic Laser Signal Pulse moving from Center Core to Node */}
              <line
                x1={cx}
                y1={cy}
                x2={targetX}
                y2={targetY}
                stroke={`url(#rayGrad-${i})`}
                strokeWidth="1.8"
                strokeDasharray="30 150"
                className="animated-pulse-ray"
                style={{
                  animationDelay: `${i * 0.3}s`
                }}
              />

              {/* Secondary particle beam */}
              <line
                x1={cx}
                y1={cy}
                x2={targetX}
                y2={targetY}
                stroke="#ffffff"
                strokeWidth="1.2"
                strokeDasharray="6 174"
                className="animated-pulse-sparkle"
                style={{
                  animationDelay: `${i * 0.3 + 0.15}s`
                }}
              />
            </g>
          );
        })}

        {/* 04. Radial Endpoint Nodes with Dynamic Halo Rings & Badges */}
        {nodes.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const nx = cx + r * Math.cos(rad);
          const ny = cy + r * Math.sin(rad);
          const isHovered = hoveredNode === i;

          // Responsive Label Typography Alignment
          let textX = nx;
          let textY = ny;
          let textAnchor: 'start' | 'middle' | 'end' = 'middle';
          let baseline: 'middle' | 'auto' = 'middle';

          if (node.textPos === 'top') {
            textY = ny - 20;
          } else if (node.textPos === 'bottom') {
            textY = ny + 24;
          } else if (node.textPos === 'right') {
            textX = nx + 18;
            textAnchor = 'start';
          } else if (node.textPos === 'left') {
            textX = nx - 18;
            textAnchor = 'end';
          } else if (node.textPos === 'top-right') {
            textX = nx + 14;
            textY = ny - 14;
            textAnchor = 'start';
          } else if (node.textPos === 'top-left') {
            textX = nx - 14;
            textY = ny - 14;
            textAnchor = 'end';
          } else if (node.textPos === 'bottom-right') {
            textX = nx + 14;
            textY = ny + 18;
            textAnchor = 'start';
          } else if (node.textPos === 'bottom-left') {
            textX = nx - 14;
            textY = ny + 18;
            textAnchor = 'end';
          }

          return (
            <g
              key={`node-${i}`}
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHoveredNode(i)}
              onMouseLeave={() => setHoveredNode(null)}
              onClick={() => onSelectPractice?.(node.slug)}
            >
              {/* Outer pulsing neon aura */}
              <circle
                cx={nx}
                cy={ny}
                r={isHovered ? '8' : '5'}
                fill={node.accentColor}
                filter="url(#nodeNeonGlow)"
                className="pulsing-node-dot"
                style={{
                  animationDelay: `${i * 0.3}s`,
                  transition: 'all 0.2s ease'
                }}
              />

              {/* Crisp inner satellite node */}
              <circle
                cx={nx}
                cy={ny}
                r={isHovered ? '4.5' : '3'}
                fill="#ffffff"
                stroke={node.accentColor}
                strokeWidth="1.5"
                style={{ transition: 'all 0.2s ease' }}
              />

              {/* Node Main Title */}
              <text
                x={textX}
                y={textY}
                textAnchor={textAnchor}
                dominantBaseline={baseline}
                fill={isHovered ? '#ffffff' : '#f1f5f9'}
                fontSize={isHovered ? '12.5' : '11.5'}
                fontWeight={isHovered ? '800' : '600'}
                letterSpacing="0.02em"
                className="node-label-text"
                style={{
                  textShadow: isHovered
                    ? `0 0 12px ${node.accentColor}`
                    : '0 1px 4px rgba(0, 0, 0, 0.8)',
                  transition: 'all 0.2s ease'
                }}
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {/* 05. Center Glowing Core Badge (Hexagonal Cyber-Optic Core) */}
        {/* Soft glowing ambient backing behind center text */}
        <circle cx={cx} cy={cy} r="54" fill="url(#coreBloom)" filter="url(#ultraCoreGlow)" />
        <circle cx={cx} cy={cy} r="48" fill="#001845" stroke="#00d2d4" strokeWidth="1.75" />

        {/* Concentric rotating micro-dial in center */}
        <circle
          cx={cx}
          cy={cy}
          r="42"
          stroke="rgba(0, 210, 212, 0.4)"
          strokeWidth="1"
          strokeDasharray="4 8"
          fill="none"
          className="rotating-dial-ring"
        />

        {/* Center Neon Pulse Dot */}
        <circle cx={cx} cy={cy - 18} r="3" fill="#67C84A" filter="url(#nodeNeonGlow)" />

        {/* Center Typography */}
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#ffffff"
          fontSize="15"
          fontWeight="900"
          letterSpacing="0.1em"
          style={{ textShadow: '0 0 16px rgba(0, 210, 212, 0.9)' }}
        >
          HexaLearn
        </text>
        <text
          x={cx}
          y={cy + 15}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#38bdf8"
          fontSize="8"
          fontWeight="800"
          letterSpacing="0.14em"
          opacity="0.95"
        >
          Learning
        </text>
      </svg>

      {/* Embedded High Performance Keyframes & Micro-Animations */}
      <style>{`
        @keyframes pulseTravel {
          0% {
            stroke-dashoffset: 180;
            opacity: 0.08;
          }
          45% {
            opacity: 0.9;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0.08;
          }
        }

        @keyframes sparkleTravel {
          0% {
            stroke-dashoffset: 180;
            opacity: 0;
          }
          50% {
            opacity: 0.95;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0;
          }
        }

        @keyframes nodePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.85;
          }
          50% {
            transform: scale(1.3);
            opacity: 1;
          }
        }

        @keyframes orbitRotate {
          from {
            transform: rotate(0deg);
            transform-origin: 270px 270px;
          }
          to {
            transform: rotate(360deg);
            transform-origin: 270px 270px;
          }
        }

        @keyframes orbitRotateRev {
          from {
            transform: rotate(360deg);
            transform-origin: 270px 270px;
          }
          to {
            transform: rotate(0deg);
            transform-origin: 270px 270px;
          }
        }

        .animated-pulse-ray {
          animation: pulseTravel 4.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .animated-pulse-sparkle {
          animation: sparkleTravel 4.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .pulsing-node-dot {
          transform-origin: center;
          animation: nodePulse 4.2s ease-in-out infinite;
        }

        .rotating-orbit-ring {
          animation: orbitRotate 120s linear infinite;
        }

        .rotating-orbit-reverse {
          animation: orbitRotateRev 90s linear infinite;
        }

        .rotating-slow-hex {
          animation: orbitRotate 180s linear infinite;
        }

        .rotating-dial-ring {
          animation: orbitRotateRev 45s linear infinite;
        }

        .node-label-text {
          font-family: var(--font-sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
          user-select: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .animated-pulse-ray,
          .animated-pulse-sparkle,
          .pulsing-node-dot,
          .rotating-orbit-ring,
          .rotating-orbit-reverse,
          .rotating-slow-hex,
          .rotating-dial-ring {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};
