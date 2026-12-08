import React, { useState } from 'react';

interface SaasArchitectureGraphicProps {
  className?: string;
  onSelectPillar?: (pillarIndex: number) => void;
}

interface PillarItem {
  id: string;
  titleLines: string[];
}

export const SaasArchitectureGraphic: React.FC<SaasArchitectureGraphicProps> = ({
  className = '',
  onSelectPillar
}) => {
  const [hoveredPillar, setHoveredPillar] = useState<number | null>(null);

  // 6 Core SaaS Architecture Pillars matching user reference image
  const pillars: PillarItem[] = [
    {
      id: 'centralized-management',
      titleLines: ['Centralized', 'management']
    },
    {
      id: 'multi-tenant-architecture',
      titleLines: ['Multi-tenant', 'architecture']
    },
    {
      id: 'maintenance',
      titleLines: ['Maintenance']
    },
    {
      id: 'scalability',
      titleLines: ['Scalability']
    },
    {
      id: 'subscription-pricing',
      titleLines: ['Subscription', 'pricing model']
    },
    {
      id: 'builtin-security',
      titleLines: ['Built-in', 'security']
    }
  ];

  // 6 cards horizontally balanced across 900px canvas width
  // Center is 450. Width per card: 130px. Centers: 80, 228, 376, 524, 672, 820.
  const cardCenters = [80, 228, 376, 524, 672, 820];
  const cardWidth = 130;
  const cardHeight = 180;
  const cardTopY = 265;

  const handleCardClick = (index: number) => {
    if (onSelectPillar) {
      onSelectPillar(index);
    }
  };

  return (
    <div
      className={`saas-architecture-graphic-root ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes saasBusSignalFlow {
          0% { stroke-dashoffset: 80; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes saasPulseGlow {
          0%, 100% { opacity: 0.65; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        @keyframes saasLedBlink {
          0%, 100% { opacity: 0.9; }
          50% { opacity: 0.25; }
        }
        .saas-bus-signal {
          stroke-dasharray: 8 16;
          animation: saasBusSignalFlow 2.4s linear infinite;
        }
        .saas-led-1 { animation: saasLedBlink 1.4s infinite ease-in-out; }
        .saas-led-2 { animation: saasLedBlink 1.9s infinite ease-in-out 0.4s; }
        .saas-led-3 { animation: saasLedBlink 1.2s infinite ease-in-out 0.7s; }
        .saas-pillar-card {
          cursor: default;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), filter 0.22s ease;
        }
        .saas-pillar-card:hover, .saas-pillar-card.is-active {
          transform: translateY(-4px);
          filter: drop-shadow(0 12px 24px rgba(103, 200, 74, 0.4));
        }
        .saas-pillar-card:focus-visible {
          outline: none;
        }
      `}</style>

      {/* Main SVG Vector Architectural Schematic */}
      <svg
        viewBox="0 0 900 530"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible'
        }}
        role="img"
        aria-label="HexaLearn SaaS Architecture Diagram: SaaS central platform engine branching to Centralized Management, Multi-Tenant Architecture, Maintenance, Scalability, Subscription Pricing Model, and Built-In Security"
      >
        <defs>
          {/* Radial Ambient Core Glow */}
          <radialGradient id="saasAmbientBackdrop" cx="50%" cy="25%" r="70%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#3E8F2A" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          {/* SaaS Core Halo */}
          <radialGradient id="saasCoreHaloGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#67C84A" stopOpacity="0.38" />
            <stop offset="70%" stopColor="#00D2D4" stopOpacity="0.1" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          {/* Master SaaS Top Box Fill */}
          <linearGradient id="saasTopCardBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#021d46" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#011434" stopOpacity="0.97" />
            <stop offset="100%" stopColor="#000d24" stopOpacity="0.99" />
          </linearGradient>

          {/* Master SaaS Top Box Border */}
          <linearGradient id="saasTopCardBorder" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#3E8F2A" />
          </linearGradient>

          {/* Pillar Card Backgrounds */}
          <linearGradient id="pillarCardBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#02173c" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#000e26" stopOpacity="0.96" />
          </linearGradient>

          <linearGradient id="pillarCardBgActive" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#03265c" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#011636" stopOpacity="0.98" />
          </linearGradient>

          {/* Pillar Card Borders */}
          <linearGradient id="pillarCardBorder" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(103, 200, 74, 0.45)" />
            <stop offset="50%" stopColor="rgba(0, 210, 212, 0.35)" />
            <stop offset="100%" stopColor="rgba(62, 143, 42, 0.25)" />
          </linearGradient>

          <linearGradient id="pillarCardBorderActive" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          {/* Bus Fiber-Optic Line Gradient */}
          <linearGradient id="busLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3E8F2A" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Bottom Chassis Rail Gradient */}
          <linearGradient id="chassisBgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#011330" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#021f4a" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#011330" stopOpacity="0.9" />
          </linearGradient>

          {/* Neon Drop Glow Filters */}
          <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="cardShadow" x="-15%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000000" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* Ambient Radial Mesh Backdrop */}
        <rect x="0" y="0" width="900" height="530" fill="url(#saasAmbientBackdrop)" />

        {/* ========================================================================= */}
        {/* TOP ARCHITECTURAL DESIGN ELEMENT: Upstream Cloud Ingress Mesh (Pure Design) */}
        {/* ========================================================================= */}
        <g id="top-ingress-mesh">
          {/* Subtle Ambient Ingress Glow */}
          <ellipse cx="450" cy="22" rx="220" ry="14" fill="rgba(0, 210, 212, 0.08)" />

          {/* Horizontal Edge Bus Rail */}
          <line
            x1="180"
            y1="22"
            x2="720"
            y2="22"
            stroke="url(#busLineGrad)"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            opacity="0.65"
          />

          {/* Symmetrical Edge Node Beacons */}
          {[220, 310, 400, 450, 500, 590, 680].map((nx, i) => (
            <g key={`edge-${i}`}>
              <circle cx={nx} cy="22" r="3.2" fill="#011636" stroke="#00D2D4" strokeWidth="1.2" />
              <circle cx={nx} cy="22" r="1.4" fill="#67C84A" />
            </g>
          ))}

          {/* 3 Feeder Conduit Traces entering the top of the SaaS core */}
          {/* Center Vertical Feeder */}
          <line x1="450" y1="22" x2="450" y2="58" stroke="url(#busLineGrad)" strokeWidth="2.2" />
          <line x1="450" y1="22" x2="450" y2="58" stroke="#ffffff" strokeWidth="1" className="saas-bus-signal" />

          {/* Left Angled Feeder */}
          <path
            d="M 380 22 L 380 38 Q 380 48 395 48 L 415 48 Q 425 48 425 58"
            fill="none"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.4"
          />

          {/* Right Angled Feeder */}
          <path
            d="M 520 22 L 520 38 Q 520 48 505 48 L 485 48 Q 475 48 475 58"
            fill="none"
            stroke="rgba(103, 200, 74, 0.45)"
            strokeWidth="1.4"
          />

          {/* Feeder Entry Beacons on top edge of SaaS Card */}
          <circle cx="425" cy="58" r="2.5" fill="#00D2D4" />
          <circle cx="450" cy="58" r="3.5" fill="#67C84A" filter="url(#glowGreen)" />
          <circle cx="475" cy="58" r="2.5" fill="#00D2D4" />
        </g>

        {/* ========================================================================= */}
        {/* TOP MASTER SAAS CORE PLATFORM (Centered, bold, crystal clear) */}
        {/* ========================================================================= */}
        <g id="saas-top-master">
          {/* Ambient Glow Halo */}
          <rect
            x="344"
            y="54"
            width="212"
            height="96"
            rx="22"
            fill="url(#saasCoreHaloGlow)"
          />

          {/* SaaS Core Glass Card */}
          <rect
            x="350"
            y="58"
            width="200"
            height="88"
            rx="18"
            fill="url(#saasTopCardBg)"
            stroke="url(#saasTopCardBorder)"
            strokeWidth="2"
            filter="url(#cardShadow)"
          />

          {/* Top Edge Specular Reflection */}
          <path
            d="M 372 61 L 528 61"
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Central Bold "SaaS" Typography */}
          <text
            x="450"
            y="114"
            fill="#ffffff"
            fontSize="36"
            fontWeight="900"
            letterSpacing="-0.025em"
            textAnchor="middle"
            filter="drop-shadow(0 2px 10px rgba(0, 210, 212, 0.45))"
          >
            SaaS
          </text>

          {/* Bottom Glowing Emitter Port */}
          <circle cx="450" cy="146" r="5" fill="#011434" stroke="#67C84A" strokeWidth="2" />
          <circle cx="450" cy="146" r="2.2" fill="#00D2D4" />
        </g>

        {/* ========================================================================= */}
        {/* BUS CONDUITS & BRANCHING CONNECTIONS (Tracing from SaaS Core down to 6 Cards) */}
        {/* ========================================================================= */}
        <g id="saas-bus-tree">
          {/* Main Trunk Bus Trace descending from SaaS Core */}
          <line
            x1="450"
            y1="146"
            x2="450"
            y2="195"
            stroke="url(#busLineGrad)"
            strokeWidth="3.2"
            filter="url(#glowGreen)"
          />
          <line
            x1="450"
            y1="146"
            x2="450"
            y2="195"
            stroke="#ffffff"
            strokeWidth="1.2"
          />

          {/* Central Junction Splitter Node */}
          <circle cx="450" cy="195" r="5.5" fill="#00D2D4" filter="url(#glowCyan)" />
          <circle cx="450" cy="195" r="2.5" fill="#ffffff" />

          {/* 6 Curved Conduits branching down to each card */}
          {cardCenters.map((cx, idx) => {
            const isActive = hoveredPillar === idx;
            const pathD =
              cx === 450
                ? `M 450 195 L 450 265`
                : cx < 450
                ? `M 450 195 L ${cx + 20} 195 Q ${cx} 195 ${cx} 215 L ${cx} 265`
                : `M 450 195 L ${cx - 20} 195 Q ${cx} 195 ${cx} 215 L ${cx} 265`;

            return (
              <g key={`branch-${idx}`}>
                {/* Outer Conduit Halo */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? 'rgba(0, 210, 212, 0.45)' : 'rgba(73, 164, 41, 0.2)'}
                  strokeWidth={isActive ? '6' : '3.8'}
                />

                {/* Core Bus Path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? '#00D2D4' : 'url(#busLineGrad)'}
                  strokeWidth={isActive ? '2.5' : '1.8'}
                  filter={isActive ? 'url(#glowCyan)' : undefined}
                />

                {/* Flowing Signal Pulse Animation */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={isActive ? '#ffffff' : '#67C84A'}
                  strokeWidth={isActive ? '2.4' : '1.8'}
                  className="saas-bus-signal"
                  style={{ animationDuration: `${2.0 + idx * 0.2}s` }}
                />

                {/* Diamond Connector Beacon (Exact shape from reference diagram, in HexaLearn green/cyan) */}
                <polygon
                  points={`${cx},257 ${cx + 5.5},265 ${cx},273 ${cx - 5.5},265`}
                  fill={isActive ? '#00D2D4' : '#67C84A'}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                  filter={isActive ? 'url(#glowCyan)' : 'url(#glowGreen)'}
                />
                <circle cx={cx} cy={265} r="1.5" fill="#ffffff" />
              </g>
            );
          })}
        </g>

        {/* ========================================================================= */}
        {/* THE 6 SAAS PILLAR CARDS (Clean, uncluttered, highly readable) */}
        {/* ========================================================================= */}
        {pillars.map((pillar, idx) => {
          const cx = cardCenters[idx];
          const x = cx - cardWidth / 2;
          const y = cardTopY;
          const isActive = hoveredPillar === idx;

          return (
            <g
              key={pillar.id}
              className={`saas-pillar-card ${isActive ? 'is-active' : ''}`}
              onMouseEnter={() => setHoveredPillar(idx)}
              onMouseLeave={() => setHoveredPillar(null)}
              aria-label={`${pillar.titleLines.join(' ')} capability`}
            >
              {/* Card Body */}
              <rect
                x={x}
                y={y}
                width={cardWidth}
                height={cardHeight}
                rx="16"
                fill={isActive ? 'url(#pillarCardBgActive)' : 'url(#pillarCardBg)'}
                stroke={isActive ? 'url(#pillarCardBorderActive)' : 'url(#pillarCardBorder)'}
                strokeWidth={isActive ? '2' : '1.3'}
                filter="url(#cardShadow)"
              />

              {/* Top Specular Edge Highlight */}
              <path
                d={`M ${x + 14} ${y + 1.5} L ${x + cardWidth - 14} ${y + 1.5}`}
                stroke={isActive ? 'rgba(0, 210, 212, 0.75)' : 'rgba(255, 255, 255, 0.28)'}
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* ------------------------------------------------------------- */}
              {/* LARGE CUSTOM VECTOR ICON (Detailed, clean, high-contrast) */}
              {/* ------------------------------------------------------------- */}
              <circle
                cx={cx}
                cy={y + 54}
                r="25"
                fill={isActive ? 'rgba(0, 210, 212, 0.18)' : 'rgba(62, 143, 42, 0.14)'}
                stroke={isActive ? '#00D2D4' : 'rgba(103, 200, 74, 0.4)'}
                strokeWidth="1.4"
              />

              {/* ICON 1: Centralized management (Hub & Spoke Network) */}
              {idx === 0 && (
                <g transform={`translate(${cx}, ${y + 54})`}>
                  <circle cx="0" cy="0" r="16" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1" strokeDasharray="2.5 2.5" />
                  <circle cx="0" cy="0" r="5.5" fill="#3E8F2A" stroke="#ffffff" strokeWidth="1.2" />
                  {[0, 60, 120, 180, 240, 300].map((deg, i) => {
                    const rad = (deg * Math.PI) / 180;
                    const sx = Math.cos(rad) * 14;
                    const sy = Math.sin(rad) * 14;
                    return (
                      <g key={i}>
                        <line x1="0" y1="0" x2={sx} y2={sy} stroke="#67C84A" strokeWidth="1.2" />
                        <circle cx={sx} cy={sy} r="2.8" fill={isActive ? '#00D2D4' : '#67C84A'} stroke="#ffffff" strokeWidth="0.8" />
                      </g>
                    );
                  })}
                </g>
              )}

              {/* ICON 2: Multi-tenant architecture (Database Tier Stacks) */}
              {idx === 1 && (
                <g transform={`translate(${cx}, ${y + 54})`}>
                  <ellipse cx="0" cy="-11" rx="14" ry="4.5" fill="rgba(62, 143, 42, 0.5)" stroke="#67C84A" strokeWidth="1.2" />
                  <path d="M -14 -11 L -14 -5 A 14 4.5 0 0 0 14 -5 L 14 -11" fill="none" stroke="#67C84A" strokeWidth="1.2" />

                  <ellipse cx="0" cy="-3" rx="14" ry="4.5" fill="rgba(0, 210, 212, 0.35)" stroke="#00D2D4" strokeWidth="1.2" />
                  <path d="M -14 -3 L -14 3 A 14 4.5 0 0 0 14 3 L 14 -3" fill="none" stroke="#00D2D4" strokeWidth="1.2" />

                  <ellipse cx="0" cy="5" rx="14" ry="4.5" fill="rgba(62, 143, 42, 0.5)" stroke="#67C84A" strokeWidth="1.2" />
                  <path d="M -14 5 L -14 11 A 14 4.5 0 0 0 14 11 L 14 5" fill="none" stroke="#67C84A" strokeWidth="1.2" />

                  <line x1="16" y1="-9" x2="16" y2="10" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="2 2" />
                </g>
              )}

              {/* ICON 3: Maintenance (Mechanical Gear with Code < / >) */}
              {idx === 2 && (
                <g transform={`translate(${cx}, ${y + 54})`}>
                  <circle cx="0" cy="0" r="13" fill="none" stroke="#67C84A" strokeWidth="2" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
                    const rad = (deg * Math.PI) / 180;
                    const tx = Math.cos(rad) * 15;
                    const ty = Math.sin(rad) * 15;
                    return (
                      <circle key={i} cx={tx} cy={ty} r="2" fill="#67C84A" />
                    );
                  })}
                  <path d="M -5 -4 L -8.5 0 L -5 4" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M 2 -5.5 L -2 5.5" fill="none" stroke="#00D2D4" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M 5 -4 L 8.5 0 L 5 4" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}

              {/* ICON 4: Scalability (Distributed Elastic 3D Cluster) */}
              {idx === 3 && (
                <g transform={`translate(${cx}, ${y + 54})`}>
                  <polygon points="0,-12 10,-6 0,0 -10,-6" fill="rgba(0, 210, 212, 0.7)" stroke="#00D2D4" strokeWidth="1" />
                  <polygon points="-10,-6 0,0 0,11 -10,5" fill="rgba(62, 143, 42, 0.8)" stroke="#67C84A" strokeWidth="1" />
                  <polygon points="10,-6 0,0 0,11 10,5" fill="rgba(2, 45, 110, 0.9)" stroke="#38bdf8" strokeWidth="1" />

                  <circle cx="-15" cy="-9" r="2.5" fill="#67C84A" />
                  <circle cx="15" cy="-9" r="2.5" fill="#00D2D4" />
                  <circle cx="-15" cy="9" r="2.5" fill="#00D2D4" />
                  <circle cx="15" cy="9" r="2.5" fill="#67C84A" />

                  <line x1="-10" y1="-6" x2="-15" y2="-9" stroke="rgba(103, 200, 74, 0.7)" strokeWidth="1" strokeDasharray="1.5 1.5" />
                  <line x1="10" y1="-6" x2="15" y2="-9" stroke="rgba(0, 210, 212, 0.7)" strokeWidth="1" strokeDasharray="1.5 1.5" />
                  <line x1="-10" y1="5" x2="-15" y2="9" stroke="rgba(0, 210, 212, 0.7)" strokeWidth="1" strokeDasharray="1.5 1.5" />
                  <line x1="10" y1="5" x2="15" y2="9" stroke="rgba(103, 200, 74, 0.7)" strokeWidth="1" strokeDasharray="1.5 1.5" />
                </g>
              )}

              {/* ICON 5: Subscription pricing model (Monetization Engine) */}
              {idx === 4 && (
                <g transform={`translate(${cx}, ${y + 54})`}>
                  <circle cx="0" cy="0" r="14" fill="none" stroke="#67C84A" strokeWidth="1.8" />
                  <rect x="-9.5" y="2" width="3.8" height="6.5" rx="1" fill="#67C84A" />
                  <rect x="-3.5" y="-2" width="3.8" height="10.5" rx="1" fill="#00D2D4" />
                  <rect x="2.5" y="-7" width="3.8" height="15.5" rx="1" fill="#ffcd26" />
                  <path
                    d="M 6 -8.5 Q 8 -11 10 -11 M 10 -11 Q 12 -11 12 -8.5 Q 12 -6 8 -6 Q 6 -6 6 -3.5 Q 6 -1 9 -1 Q 11 -1 12 -2.5 M 9 -13 L 9 1"
                    fill="none"
                    stroke="#ffcd26"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </g>
              )}

              {/* ICON 6: Built in security (Cyber Shield with Lock) */}
              {idx === 5 && (
                <g transform={`translate(${cx}, ${y + 54})`}>
                  <path
                    d="M 0 -15 Q 13 -13 13 0 Q 13 10 0 16 Q -13 10 -13 0 Q -13 -13 0 -15 Z"
                    fill="rgba(62, 143, 42, 0.3)"
                    stroke={isActive ? '#00D2D4' : '#67C84A'}
                    strokeWidth="1.6"
                  />
                  <path
                    d="M -4.5 -2.5 L -4.5 -7 A 4.5 4.5 0 0 1 4.5 -7 L 4.5 -2.5"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <rect x="-6.5" y="-2.5" width="13" height="9.5" rx="2" fill="#3E8F2A" stroke="#ffffff" strokeWidth="1" />
                  <circle cx="0" cy="1.2" r="1.3" fill="#ffffff" />
                  <line x1="0" y1="2" x2="0" y2="4" stroke="#ffffff" strokeWidth="1" />
                </g>
              )}

              {/* ------------------------------------------------------------- */}
              {/* CLEAR, BOLD, LARGE READABLE TITLE (High-Contrast White) */}
              {/* ------------------------------------------------------------- */}
              <text
                x={cx}
                y={pillar.titleLines.length === 1 ? y + 128 : y + 120}
                fill="#ffffff"
                fontSize="13.5"
                fontWeight="700"
                letterSpacing="-0.015em"
                textAnchor="middle"
              >
                {pillar.titleLines.map((line, lIdx) => (
                  <tspan
                    key={lIdx}
                    x={cx}
                    dy={lIdx === 0 ? 0 : 17}
                  >
                    {line}
                  </tspan>
                ))}
              </text>

              {/* Bottom Card Connector Port */}
              <circle
                cx={cx}
                cy={y + cardHeight}
                r="3.5"
                fill="#011434"
                stroke={isActive ? '#00D2D4' : '#67C84A'}
                strokeWidth="1.5"
              />
              <circle
                cx={cx}
                cy={y + cardHeight}
                r="1.4"
                fill="#ffffff"
              />
            </g>
          );
        })}

        {/* ========================================================================= */}
        {/* BOTTOM ARCHITECTURAL DESIGN ELEMENT: Unified Platform Backbone Chassis */}
        {/* ========================================================================= */}
        <g id="bottom-chassis-foundation">
          {/* Vertical Collector Traces descending from each card into the foundation */}
          {cardCenters.map((cx, idx) => {
            const isActive = hoveredPillar === idx;
            return (
              <g key={`collector-${idx}`}>
                <line
                  x1={cx}
                  y1={cardTopY + cardHeight}
                  x2={cx}
                  y2={482}
                  stroke={isActive ? 'rgba(0, 210, 212, 0.45)' : 'rgba(73, 164, 41, 0.25)'}
                  strokeWidth="3"
                />
                <line
                  x1={cx}
                  y1={cardTopY + cardHeight}
                  x2={cx}
                  y2={482}
                  stroke={isActive ? '#00D2D4' : 'url(#busLineGrad)'}
                  strokeWidth="1.6"
                />
                <line
                  x1={cx}
                  y1={cardTopY + cardHeight}
                  x2={cx}
                  y2={482}
                  stroke="#ffffff"
                  strokeWidth="1.4"
                  className="saas-bus-signal"
                />
              </g>
            );
          })}

          {/* Perspective Ground Glow */}
          <ellipse cx="450" cy="514" rx="360" ry="12" fill="rgba(62, 143, 42, 0.15)" />

          {/* Unified Platform Backbone Chassis Enclosure */}
          <rect
            x="40"
            y="482"
            width="820"
            height="32"
            rx="10"
            fill="url(#chassisBgGrad)"
            stroke="rgba(73, 164, 41, 0.45)"
            strokeWidth="1.4"
            filter="url(#cardShadow)"
          />

          {/* Internal Specular Top Highlight */}
          <line
            x1="52"
            y1="483.5"
            x2="848"
            y2="483.5"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Central High-Speed Fiber Backbone Trace */}
          <line
            x1="60"
            y1="498"
            x2="840"
            y2="498"
            stroke="url(#busLineGrad)"
            strokeWidth="2.2"
          />
          <line
            x1="60"
            y1="498"
            x2="840"
            y2="498"
            stroke="#ffffff"
            strokeWidth="1"
            strokeDasharray="16 28"
            className="saas-bus-signal"
          />

          {/* 6 Optical Collector Nodes on Backbone */}
          {cardCenters.map((cx, idx) => {
            const isActive = hoveredPillar === idx;
            return (
              <g key={`backbone-node-${idx}`}>
                <circle
                  cx={cx}
                  cy="498"
                  r={isActive ? '5.5' : '4.5'}
                  fill={isActive ? '#00D2D4' : '#67C84A'}
                  filter={isActive ? 'url(#glowCyan)' : 'url(#glowGreen)'}
                />
                <circle cx={cx} cy="498" r="1.8" fill="#ffffff" />
              </g>
            );
          })}

          {/* Hardware Rack Activity Status LEDs (Pure visual design) */}
          <g transform="translate(68, 498)">
            <circle cx="0" cy="0" r="2.2" fill="#10b981" className="saas-led-1" />
            <circle cx="8" cy="0" r="2.2" fill="#00D2D4" className="saas-led-2" />
            <circle cx="16" cy="0" r="2.2" fill="#ffcd26" className="saas-led-3" />
          </g>

          <g transform="translate(808, 498)">
            <circle cx="0" cy="0" r="2.2" fill="#ffcd26" className="saas-led-3" />
            <circle cx="8" cy="0" r="2.2" fill="#00D2D4" className="saas-led-2" />
            <circle cx="16" cy="0" r="2.2" fill="#10b981" className="saas-led-1" />
          </g>
        </g>
      </svg>
    </div>
  );
};
