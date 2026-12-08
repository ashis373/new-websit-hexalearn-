import React, { useState, useEffect } from 'react';
import {
  Workflow,
  ShieldCheck,
  UserCheck,
  Cpu,
  Layers,
  Code2,
  Layout,
  CheckCircle2
} from 'lucide-react';

interface IndustryContentBlueprintGraphicProps {
  className?: string;
  onSelectPractice?: (practiceKey: string) => void;
  onSelectIndustry?: (industrySlug: string) => void;
}

/**
 * Industry Alignment Engine Graphic
 * 
 * Clean 3-Stage Architecture (Left to Right):
 * 1. INDUSTRY REALITIES: Operating Models, Regulatory Demands, User Expectations, Technology Landscape
 * 2. HEXALEARN: Central Convergence & Synthesis Core
 * 3. CAPABILITIES: Learning & LXD, Technology & Cloud, Digital Experiences, Quality & Governance
 */
export const IndustryContentBlueprintGraphic: React.FC<IndustryContentBlueprintGraphicProps> = ({
  className = ''
}) => {
  const [pulseTime, setPulseTime] = useState<number>(0);
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  useEffect(() => {
    let animId: number;
    let lastTime: number | null = null;

    const loop = (time: number) => {
      if (!lastTime) lastTime = time;
      const delta = (time - lastTime) / 1000;
      setPulseTime((prev) => prev + delta);
      lastTime = time;
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Left Column: The 4 Industry Realities (Input Demands)
  const industryRealities = [
    {
      id: 'operating-models',
      label: 'Operating models',
      icon: Workflow,
      color: '#38bdf8',
      x: 125,
      y: 75
    },
    {
      id: 'regulatory-demands',
      label: 'Regulatory demands',
      icon: ShieldCheck,
      color: '#34d399',
      x: 125,
      y: 185
    },
    {
      id: 'user-expectations',
      label: 'User expectations',
      icon: UserCheck,
      color: '#00d2d4',
      x: 125,
      y: 295
    },
    {
      id: 'tech-landscape',
      label: 'Technology landscape',
      icon: Cpu,
      color: '#ffcd26',
      x: 125,
      y: 405
    }
  ];

  // Right Column: The 4 HexaLearn Disciplines (Aligned Capabilities)
  const capabilities = [
    {
      id: 'learning',
      label: 'Learning & LXD',
      icon: Layers,
      color: '#00d2d4',
      x: 675,
      y: 75
    },
    {
      id: 'technology',
      label: 'Technology & cloud',
      icon: Code2,
      color: '#38bdf8',
      x: 675,
      y: 185
    },
    {
      id: 'digital-exp',
      label: 'Digital experiences',
      icon: Layout,
      color: '#67C84A',
      x: 675,
      y: 295
    },
    {
      id: 'qa-governance',
      label: 'Quality & governance',
      icon: CheckCircle2,
      color: '#34d399',
      x: 675,
      y: 405
    }
  ];

  const hubX = 400;
  const hubY = 240;
  const cardW = 208;
  const cardH = 50;

  return (
    <div
      className={`industry-alignment-engine-wrapper ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        borderRadius: '20px',
        background: 'radial-gradient(ellipse at 50% 50%, #00173d 0%, #000c22 70%, #000511 100%)',
        border: '1px solid rgba(0, 210, 212, 0.28)',
        boxShadow: '0 25px 70px rgba(0, 4, 16, 0.92), 0 0 50px rgba(0, 210, 212, 0.1)',
        padding: '0.85rem',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Background Soft Glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.12) 0%, rgba(103, 200, 74, 0.05) 50%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <svg
        viewBox="0 0 800 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          zIndex: 1,
          overflow: 'visible'
        }}
        aria-label="HexaLearn Alignment Architecture Graphic"
      >
        <defs>
          {/* Laser Line Glow Filter */}
          <filter id="alignGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Node Glass Gradient */}
          <linearGradient id="nodeGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 28, 64, 0.92)" />
            <stop offset="100%" stopColor="rgba(0, 12, 32, 0.96)" />
          </linearGradient>

          {/* Center Hub Gradient */}
          <radialGradient id="centerHubGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#003577" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#001438" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#00091d" stopOpacity="1" />
          </radialGradient>
        </defs>

        {/* =========================================================================
            01. BACKGROUND TECHNICAL RADAR GRID
        ========================================================================= */}
        <g transform={`translate(${hubX}, ${hubY})`}>
          <circle cx="0" cy="0" r="185" fill="none" stroke="rgba(0, 210, 212, 0.12)" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="0" cy="0" r="125" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
          <circle
            cx="0"
            cy="0"
            r="85"
            fill="none"
            stroke="rgba(103, 200, 74, 0.22)"
            strokeWidth="1"
            strokeDasharray="4 8"
            style={{ transformOrigin: '0 0' }}
          >
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="40s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* =========================================================================
            02. TOP COLUMN HEADERS (SECTION LABELS)
        ========================================================================= */}
        {/* Left Column Header */}
        <g transform="translate(125, 22)">
          <text
            x="0"
            y="0"
            dominantBaseline="central"
            textAnchor="middle"
            fill="#38bdf8"
            fontSize="10"
            fontWeight="800"
            fontFamily="'JetBrains Mono', monospace"
            letterSpacing="0.12em"
          >
            INDUSTRY REALITIES
          </text>
          <line x1="-65" y1="12" x2="65" y2="12" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1" />
        </g>

        {/* Right Column Header */}
        <g transform="translate(675, 22)">
          <text
            x="0"
            y="0"
            dominantBaseline="central"
            textAnchor="middle"
            fill="#67C84A"
            fontSize="10"
            fontWeight="800"
            fontFamily="'JetBrains Mono', monospace"
            letterSpacing="0.12em"
          >
            HEXALEARN CAPABILITIES
          </text>
          <line x1="-75" y1="12" x2="75" y2="12" stroke="rgba(103, 200, 74, 0.35)" strokeWidth="1" />
        </g>

        {/* =========================================================================
            03. DYNAMIC CONVERGENCE CONDUITS (INPUTS -> ALIGNMENT HUB -> OUTPUTS)
        ========================================================================= */}
        {/* Left Inputs Conduits (Center Hub -> Industry Realities) */}
        {industryRealities.map((item, idx) => {
          const speed = 0.6 + idx * 0.1;
          const t = (pulseTime * speed) % 1;
          const startX = hubX - 58;
          const startY = hubY;
          const endX = item.x + cardW / 2;
          const endY = item.y;
          const cp1x = startX - 50;
          const cp1y = startY;
          const cp2x = endX + 50;
          const cp2y = endY;

          // Cubic Bezier interpolation: B(t) = (1-t)^3 * P0 + 3(1-t)^2 * t * P1 + 3(1-t) * t^2 * P2 + t^3 * P3
          const u = 1 - t;
          const tt = t * t;
          const uu = u * u;
          const uuu = uu * u;
          const ttt = tt * t;

          const photonX = uuu * startX + 3 * uu * t * cp1x + 3 * u * tt * cp2x + ttt * endX;
          const photonY = uuu * startY + 3 * uu * t * cp1y + 3 * u * tt * cp2y + ttt * endY;

          return (
            <g key={`in-line-${item.id}`}>
              {/* Thin curved pathway */}
              <path
                d={`M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`}
                stroke={item.color}
                strokeWidth="1.2"
                strokeOpacity="0.45"
                fill="none"
              />
              {/* Traveling photon from center to card - precisely centered on the curve */}
              <circle
                cx={photonX}
                cy={photonY}
                r="3"
                fill="#ffffff"
                stroke={item.color}
                strokeWidth="1.2"
                filter="url(#alignGlow)"
              />
            </g>
          );
        })}

        {/* Right Outputs Conduits (Center Hub -> Aligned Capabilities) */}
        {capabilities.map((item, idx) => {
          const speed = 0.6 + idx * 0.1;
          const t = (pulseTime * speed) % 1;
          const startX = hubX + 58;
          const startY = hubY;
          const endX = item.x - cardW / 2;
          const endY = item.y;
          const cp1x = startX + 50;
          const cp1y = startY;
          const cp2x = endX - 50;
          const cp2y = endY;

          // Cubic Bezier interpolation: B(t) = (1-t)^3 * P0 + 3(1-t)^2 * t * P1 + 3(1-t) * t^2 * P2 + t^3 * P3
          const u = 1 - t;
          const tt = t * t;
          const uu = u * u;
          const uuu = uu * u;
          const ttt = tt * t;

          const photonX = uuu * startX + 3 * uu * t * cp1x + 3 * u * tt * cp2x + ttt * endX;
          const photonY = uuu * startY + 3 * uu * t * cp1y + 3 * u * tt * cp2y + ttt * endY;

          return (
            <g key={`out-line-${item.id}`}>
              {/* Thin curved pathway */}
              <path
                d={`M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`}
                stroke={item.color}
                strokeWidth="1.2"
                strokeOpacity="0.45"
                fill="none"
              />
              {/* Traveling photon out from center - precisely centered on the curve */}
              <circle
                cx={photonX}
                cy={photonY}
                r="3"
                fill="#ffffff"
                stroke={item.color}
                strokeWidth="1.2"
                filter="url(#alignGlow)"
              />
            </g>
          );
        })}

        {/* =========================================================================
            04. LEFT COLUMN CARDS: THE 4 INDUSTRY REALITIES
        ========================================================================= */}
        {industryRealities.map((item) => {
          const IconComp = item.icon;

          return (
            <g
              key={`card-left-${item.id}`}
              transform={`translate(${item.x - cardW / 2}, ${item.y - cardH / 2})`}
            >
              {/* Card Container */}
              <rect
                x="0"
                y="0"
                width={cardW}
                height={cardH}
                rx="8"
                fill="url(#nodeGlass)"
                stroke="rgba(0, 210, 212, 0.35)"
                strokeWidth="1"
              />

              {/* Left Color Accent Stripe */}
              <rect x="0" y="0" width="3.5" height={cardH} rx="1.75" fill={item.color} />

              {/* Icon Container */}
              <rect
                x="10"
                y="10"
                width="30"
                height="30"
                rx="6"
                fill="rgba(0, 210, 212, 0.08)"
                stroke={`${item.color}55`}
                strokeWidth="1"
              />
              <g transform="translate(17, 17)">
                <IconComp size={16} color={item.color} strokeWidth={2.2} />
              </g>

              {/* Label Text */}
              <text
                x="48"
                y="26"
                dominantBaseline="central"
                fill="#ffffff"
                fontSize="12.5"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
                letterSpacing="-0.01em"
              >
                {item.label}
              </text>
            </g>
          );
        })}

        {/* =========================================================================
            05. RIGHT COLUMN CARDS: THE 4 ALIGNED CAPABILITIES
        ========================================================================= */}
        {capabilities.map((item) => {
          const IconComp = item.icon;

          return (
            <g
              key={`card-right-${item.id}`}
              transform={`translate(${item.x - cardW / 2}, ${item.y - cardH / 2})`}
            >
              {/* Card Container */}
              <rect
                x="0"
                y="0"
                width={cardW}
                height={cardH}
                rx="8"
                fill="url(#nodeGlass)"
                stroke="rgba(103, 200, 74, 0.35)"
                strokeWidth="1"
              />

              {/* Left Color Accent Stripe */}
              <rect x="0" y="0" width="3.5" height={cardH} rx="1.75" fill={item.color} />

              {/* Icon Container */}
              <rect
                x="10"
                y="10"
                width="30"
                height="30"
                rx="6"
                fill="rgba(103, 200, 74, 0.08)"
                stroke={`${item.color}55`}
                strokeWidth="1"
              />
              <g transform="translate(17, 17)">
                <IconComp size={16} color={item.color} strokeWidth={2.2} />
              </g>

              {/* Label Text */}
              <text
                x="48"
                y="26"
                dominantBaseline="central"
                fill="#ffffff"
                fontSize="12.5"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
                letterSpacing="-0.01em"
              >
                {item.label}
              </text>
            </g>
          );
        })}

        {/* =========================================================================
            06. CENTRAL "HEXALEARN" SYNTHESIS CORE
        ========================================================================= */}
        <g transform={`translate(${hubX}, ${hubY})`}>
          {/* Outer Hexagon Orbit */}
          <polygon
            points="0,-64 55,-32 55,32 0,64 -55,32 -55,-32"
            fill="url(#centerHubGrad)"
            stroke="#00d2d4"
            strokeWidth="1.8"
            filter="url(#alignGlow)"
          />

          {/* Inner Dotted Boundary */}
          <polygon
            points="0,-52 45,-26 45,26 0,52 -45,26 -45,-26"
            fill="none"
            stroke="rgba(103, 200, 74, 0.5)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />

          {/* Main Brand Favicon Emblem (Centered visually within central hexagon) */}
          <image
            href={`${cleanBaseUrl}hexalearn-favicon.png`}
            x="-27"
            y="-28"
            width="62"
            height="62"
            preserveAspectRatio="xMidYMid meet"
            style={{ filter: 'drop-shadow(0 0 10px rgba(0, 210, 212, 0.45))' }}
          />
        </g>
      </svg>
    </div>
  );
};
