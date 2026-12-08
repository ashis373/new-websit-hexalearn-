import React, { useState } from 'react';

interface SoftwareHeroEcosystemProps {
  className?: string;
  onSelectPractice?: (slug: string) => void;
}

export const SoftwareHeroEcosystem: React.FC<SoftwareHeroEcosystemProps> = ({
  className = '',
  onSelectPractice
}) => {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  // 8 radial engineering nodes specifically mapped to enterprise software disciplines
  // Center is at (270, 270), radius R = 180
  const nodes = [
    {
      id: 'custom-software',
      label: 'Custom Applications',
      subtitle: 'Bespoke Business Logic',
      slug: '/services/software/custom-software',
      angle: -90,
      textPos: 'top',
      accentColor: '#00d2d4'
    },
    {
      id: 'saas-development',
      label: 'Multi-Tenant SaaS',
      subtitle: 'Cloud Platforms & Metering',
      slug: '/services/software/saas-development',
      angle: -45,
      textPos: 'top-right',
      accentColor: '#67C84A'
    },
    {
      id: 'apis-integration',
      label: 'APIs & Enterprise Sync',
      subtitle: 'REST/GraphQL Data Bridges',
      slug: '/services/software/apis',
      angle: 0,
      textPos: 'right',
      accentColor: '#38bdf8'
    },
    {
      id: 'modernization',
      label: 'System Modernization',
      subtitle: 'Strangler Fig Refactoring',
      slug: '/services/software/modernization',
      angle: 45,
      textPos: 'bottom-right',
      accentColor: '#00d2d4'
    },
    {
      id: 'enterprise-portals',
      label: 'Enterprise Portals',
      subtitle: 'DMS, LMS & Power Dashboards',
      slug: '/services/software/enterprise-applications',
      angle: 90,
      textPos: 'bottom',
      accentColor: '#67C84A'
    },
    {
      id: 'backend-engineering',
      label: 'Backend & Data ACID',
      subtitle: 'PostgreSQL, Redis & Queues',
      slug: '/services/software/custom-software',
      angle: 135,
      textPos: 'bottom-left',
      accentColor: '#ffcd26'
    },
    {
      id: 'frontend-engineering',
      label: 'Frontend UI/UX',
      subtitle: 'React & WCAG 2.1 AA Tokens',
      slug: '/services/software/web-applications',
      angle: 180,
      textPos: 'left',
      accentColor: '#38bdf8'
    },
    {
      id: 'cloud-devops',
      label: 'AWS & Kubernetes',
      subtitle: 'Zero-Downtime Blue/Green',
      slug: '/services/software/aws-cloud',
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
      className={`software-hero-ecosystem-wrapper ${className}`}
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
        aria-label="HexaLearn Enterprise Software Engineering Connected Ecosystem Hub"
        role="img"
      >
        <defs>
          {/* Deep glowing multi-stop ambient radial flare behind center */}
          <radialGradient id="softRadialGlowDeep" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.4" />
            <stop offset="25%" stopColor="#004593" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#001238" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#001238" stopOpacity="0" />
          </radialGradient>

          {/* Central Hub Core Gradient */}
          <radialGradient id="softCenterHubGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#002d75" />
            <stop offset="50%" stopColor="#001a4d" />
            <stop offset="100%" stopColor="#000e2b" />
          </radialGradient>

          {/* Hexa Core Neon Gradient */}
          <linearGradient id="softHexaCoreNeon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d2d4" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="softLaserGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="softCenterPulseGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Radial Node Gradient */}
          <radialGradient id="softNodeBgGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#002661" />
            <stop offset="100%" stopColor="#001030" />
          </radialGradient>

          {/* Dynamic Laser Beam Gradients for each node */}
          {nodes.map((node, i) => {
            const rad = (node.angle * Math.PI) / 180;
            const x = cx + r * Math.cos(rad);
            const y = cy + r * Math.sin(rad);
            return (
              <linearGradient
                key={`laser-${i}`}
                id={`softLaser-${i}`}
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.8" />
                <stop offset="45%" stopColor={node.accentColor} stopOpacity="0.9" />
                <stop offset="100%" stopColor={node.accentColor} stopOpacity="0.3" />
              </linearGradient>
            );
          })}
        </defs>

        {/* Ambient Deep Flare Background */}
        <circle cx={cx} cy={cy} r="255" fill="url(#softRadialGlowDeep)" />

        {/* Ambient Ring 1: Outer Circuit Ring */}
        <circle
          cx={cx}
          cy={cy}
          r="215"
          stroke="rgba(0, 210, 212, 0.12)"
          strokeWidth="1"
          strokeDasharray="4 8"
          fill="none"
        />

        {/* Ambient Ring 2: Primary Orbit Track with slow rotation */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          stroke="rgba(0, 210, 212, 0.22)"
          strokeWidth="1.5"
          strokeDasharray="3 6"
          fill="none"
          className="software-orbit-spin-slow"
        />

        {/* Ambient Ring 3: Inner Orbital Ring */}
        <circle
          cx={cx}
          cy={cy}
          r="125"
          stroke="rgba(103, 200, 74, 0.2)"
          strokeWidth="1"
          strokeDasharray="8 8"
          fill="none"
          className="software-orbit-spin-reverse"
        />

        {/* Ambient Ring 4: Inner Core Circuit Boundary */}
        <circle
          cx={cx}
          cy={cy}
          r="82"
          stroke="rgba(0, 210, 212, 0.4)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* 8 Radial Connecting Laser Beams & Pulsing Current Photons */}
        {nodes.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const x = cx + r * Math.cos(rad);
          const y = cy + r * Math.sin(rad);
          const isHovered = hoveredNode === i;

          return (
            <g key={`beam-group-${node.id}`}>
              {/* Background trace beam */}
              <line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke={`url(#softLaser-${i})`}
                strokeWidth={isHovered ? '2.5' : '1.5'}
                opacity={isHovered ? 1 : 0.65}
                filter={isHovered ? 'url(#softLaserGlow)' : undefined}
                style={{ transition: 'all 0.3s ease' }}
              />

              {/* Animated Current Beam Pulse */}
              <line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke="#ffffff"
                strokeWidth={isHovered ? '3' : '2'}
                strokeDasharray="16 120"
                className="software-laser-photon"
                style={{
                  animationDelay: `${i * 0.35}s`
                }}
              />
            </g>
          );
        })}

        {/* Center HexaLearn Core Hub */}
        <g
          style={{ cursor: 'pointer' }}
          onClick={() => onSelectPractice?.('/services/software')}
          onMouseEnter={() => setHoveredNode(null)}
        >
          {/* Deep Core Glow */}
          <circle
            cx={cx}
            cy={cy}
            r="65"
            fill="url(#softCenterHubGrad)"
            stroke="url(#softHexaCoreNeon)"
            strokeWidth="2.5"
            filter="url(#softCenterPulseGlow)"
          />

          {/* Hexagon Blueprint Pattern inside Center */}
          <polygon
            points={`${cx},${cy - 46} ${cx + 40},${cy - 23} ${cx + 40},${cy + 23} ${cx},${cy + 46} ${cx - 40},${cy + 23} ${cx - 40},${cy - 23}`}
            fill="none"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Center Brand Text */}
          <text
            x={cx}
            y={cy - 10}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="13"
            fontWeight="900"
            letterSpacing="0.08em"
            fontFamily="Inter, system-ui, sans-serif"
          >
            HEXALEARN
          </text>

          <text
            x={cx}
            y={cy + 8}
            textAnchor="middle"
            fill="#00d2d4"
            fontSize="9"
            fontWeight="800"
            letterSpacing="0.12em"
            fontFamily="Inter, system-ui, sans-serif"
          >
            SOFTWARE
          </text>

          <text
            x={cx}
            y={cy + 22}
            textAnchor="middle"
            fill="rgba(255, 255, 255, 0.65)"
            fontSize="7"
            fontWeight="600"
            letterSpacing="0.08em"
            fontFamily="Inter, system-ui, sans-serif"
          >
            ENGINEERING
          </text>
        </g>

        {/* 8 Radial Discipline Nodes */}
        {nodes.map((node, i) => {
          const rad = (node.angle * Math.PI) / 180;
          const x = cx + r * Math.cos(rad);
          const y = cy + r * Math.sin(rad);
          const isHovered = hoveredNode === i;

          // Text positioning offsets based on angle
          let textX = x;
          let textY = y;
          let textAnchor: 'start' | 'middle' | 'end' = 'middle';

          if (node.textPos === 'top') {
            textY = y - 26;
          } else if (node.textPos === 'top-right') {
            textX = x + 24;
            textY = y - 10;
            textAnchor = 'start';
          } else if (node.textPos === 'right') {
            textX = x + 26;
            textY = y + 4;
            textAnchor = 'start';
          } else if (node.textPos === 'bottom-right') {
            textX = x + 24;
            textY = y + 18;
            textAnchor = 'start';
          } else if (node.textPos === 'bottom') {
            textY = y + 32;
          } else if (node.textPos === 'bottom-left') {
            textX = x - 24;
            textY = y + 18;
            textAnchor = 'end';
          } else if (node.textPos === 'left') {
            textX = x - 26;
            textY = y + 4;
            textAnchor = 'end';
          } else if (node.textPos === 'top-left') {
            textX = x - 24;
            textY = y - 10;
            textAnchor = 'end';
          }

          return (
            <g
              key={`node-${node.id}`}
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectPractice?.(node.slug)}
              onMouseEnter={() => setHoveredNode(i)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {/* Outer Glow Halo on Hover */}
              {isHovered && (
                <circle
                  cx={x}
                  cy={y}
                  r="24"
                  fill="none"
                  stroke={node.accentColor}
                  strokeWidth="2"
                  filter="url(#softLaserGlow)"
                  className="software-node-hover-pulse"
                />
              )}

              {/* Node Circular Base */}
              <circle
                cx={x}
                cy={y}
                r={isHovered ? '19' : '15'}
                fill="url(#softNodeBgGrad)"
                stroke={isHovered ? node.accentColor : 'rgba(255, 255, 255, 0.35)'}
                strokeWidth={isHovered ? '2.5' : '1.5'}
                style={{ transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              {/* Node Center Bright Core Dot */}
              <circle
                cx={x}
                cy={y}
                r={isHovered ? '6' : '4'}
                fill={node.accentColor}
                style={{ transition: 'all 0.2s ease' }}
              />

              {/* Node Text Label */}
              <text
                x={textX}
                y={textY}
                textAnchor={textAnchor}
                fill={isHovered ? '#ffffff' : 'rgba(255, 255, 255, 0.9)'}
                fontSize={isHovered ? '10' : '9'}
                fontWeight={isHovered ? '800' : '700'}
                fontFamily="Inter, system-ui, sans-serif"
                style={{ transition: 'all 0.2s ease' }}
              >
                {node.label}
              </text>

              {/* Node Subtitle */}
              <text
                x={textX}
                y={textY + 11}
                textAnchor={textAnchor}
                fill={isHovered ? node.accentColor : 'rgba(255, 255, 255, 0.5)'}
                fontSize="7.5"
                fontWeight="600"
                fontFamily="Inter, system-ui, sans-serif"
                style={{ transition: 'all 0.2s ease' }}
              >
                {node.subtitle}
              </text>
            </g>
          );
        })}
      </svg>

      {/* SVG Animation Keyframes */}
      <style>{`
        @keyframes softOrbitSpin {
          from {
            transform: rotate(0deg);
            transform-origin: 270px 270px;
          }
          to {
            transform: rotate(360deg);
            transform-origin: 270px 270px;
          }
        }

        @keyframes softLaserPhotonFlow {
          0% {
            stroke-dashoffset: 140;
            opacity: 0.1;
          }
          30% {
            opacity: 1;
          }
          70% {
            opacity: 0.9;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0.1;
          }
        }

        .software-orbit-spin-slow {
          animation: softOrbitSpin 45s linear infinite;
        }

        .software-orbit-spin-reverse {
          animation: softOrbitSpin 32s linear infinite reverse;
        }

        .software-laser-photon {
          animation: softLaserPhotonFlow 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        @keyframes softNodePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.15);
            opacity: 1;
          }
        }

        .software-node-hover-pulse {
          animation: softNodePulse 1.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
