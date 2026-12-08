import React, { useState } from 'react';

interface QaMainHeroGraphicProps {
  className?: string;
  onSelectTrack?: (track: string) => void;
}

export const QaMainHeroGraphic: React.FC<QaMainHeroGraphicProps> = ({
  className = '',
  onSelectTrack
}) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const handleNodeClick = (track: string) => {
    onSelectTrack?.(track);
  };

  const handleKey = (
    event: React.KeyboardEvent<SVGGElement>,
    track: string
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectTrack?.(track);
    }
  };

  return (
    <div
      className={`qa-video-hero-visual ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '820px',
        aspectRatio: '16 / 10',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <style>{`
        .qa-video-hero-visual svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        /* Ambient HexaLearn Aura Pulse */
        @keyframes qaHexaAuraPulse {
          0%, 100% {
            opacity: 0.8;
            transform: scale(0.97);
          }
          50% {
            opacity: 1;
            transform: scale(1.04);
          }
        }

        /* Central Gear Ring Rotation */
        @keyframes qaRotateClockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Reverse Rotation for Counter-Rings */
        @keyframes qaRotateCounter {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        /* Slow Oscillation for Outer Tech Brackets */
        @keyframes qaBracketOscillate {
          0% { transform: rotate(0deg); }
          50% { transform: rotate(26deg); }
          100% { transform: rotate(0deg); }
        }

        /* High-Speed Data Packet Flow on Circuit Tracks */
        @keyframes qaDataFlowForward {
          to { stroke-dashoffset: -44; }
        }

        @keyframes qaDataFlowBackward {
          to { stroke-dashoffset: 44; }
        }

        /* Target Green Bullseye Ping */
        @keyframes qaBullseyePing {
          0%, 100% {
            r: 5px;
            opacity: 1;
            filter: drop-shadow(0 0 6px #67C84A);
          }
          50% {
            r: 7.5px;
            opacity: 0.85;
            filter: drop-shadow(0 0 16px #67C84A);
          }
        }

        /* Node Hover Effects - ZERO JERK: all decorative rotating elements have pointer-events: none */
        .qa-hud-node {
          cursor: pointer;
          outline: none;
        }

        .qa-hud-node .qa-node-hitbox {
          pointer-events: all;
          cursor: pointer;
        }

        .qa-hud-node .qa-node-hub {
          pointer-events: none;
          transition: fill 0.25s ease, stroke 0.25s ease, stroke-width 0.25s ease, filter 0.25s ease;
        }

        .qa-hud-node .qa-node-icon {
          pointer-events: none;
          transform-origin: 0px 0px;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), filter 0.25s ease;
        }

        .qa-hud-node .qa-node-glow-ring {
          pointer-events: none;
          transition: stroke 0.25s ease, filter 0.25s ease;
        }

        .qa-hud-node:hover .qa-node-hub,
        .qa-hud-node:focus-visible .qa-node-hub {
          fill: #001f3f;
          stroke: #67C84A;
          stroke-width: 2.8;
          filter: drop-shadow(0 0 14px rgba(103, 200, 74, 0.85));
        }

        .qa-hud-node:hover .qa-node-icon,
        .qa-hud-node:focus-visible .qa-node-icon {
          transform: scale(1.12);
          filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.95));
        }

        .qa-hud-node:hover .qa-node-glow-ring,
        .qa-hud-node:focus-visible .qa-node-glow-ring {
          stroke: #67C84A;
          filter: drop-shadow(0 0 10px rgba(103, 200, 74, 0.9));
        }

        .qa-center-core {
          cursor: pointer;
          transition: filter 0.3s ease;
        }

        .qa-center-core:hover {
          filter: drop-shadow(0 0 24px rgba(103, 200, 74, 0.95)) drop-shadow(0 0 35px rgba(0, 210, 212, 0.7));
        }

        @media (max-width: 640px) {
          .qa-video-hero-visual {
            max-width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .qa-video-hero-visual *,
          .qa-video-hero-visual *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 960 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HexaLearn Quality Assurance telemetry network connecting functional testing, automation, security, performance, client satisfaction, and ROI."
      >
        <defs>
          {/* HexaLearn Brand Neon Glow Filters */}
          <filter id="qaHexaGreenGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="qaHexaCyanGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="cblur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="cblur2" />
            <feMerge>
              <feMergeNode in="cblur2" />
              <feMergeNode in="cblur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="qaTargetGreenGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="greenBlur" />
            <feMerge>
              <feMergeNode in="greenBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* HexaLearn Signature Brand Gradients */}
          <linearGradient id="qaHexaBrandGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>

          <linearGradient id="qaGreenCyanGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          <linearGradient id="qaCyanBlueGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          <linearGradient id="qaCoreSurfaceGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#02142d" />
            <stop offset="50%" stopColor="#000d20" />
            <stop offset="100%" stopColor="#000714" />
          </linearGradient>

          {/* HexaLearn Ambient Core Aura */}
          <radialGradient id="qaHexaAtmosphere" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(103, 200, 74, 0.24)" />
            <stop offset="40%" stopColor="rgba(0, 210, 212, 0.14)" />
            <stop offset="75%" stopColor="rgba(2, 132, 199, 0.05)" />
            <stop offset="100%" stopColor="rgba(0, 12, 34, 0)" />
          </radialGradient>
        </defs>

        {/* Ambient HexaLearn Brand Radiant Atmosphere */}
        <ellipse
          cx="480"
          cy="300"
          rx="270"
          ry="270"
          fill="url(#qaHexaAtmosphere)"
          style={{
            transformOrigin: '480px 300px',
            animation: 'qaHexaAuraPulse 6s ease-in-out infinite',
            pointerEvents: 'none'
          }}
        />

        {/* =====================================================================
            1. DATA CIRCUIT NETWORK (HexaLearn Green & Cyan Streaming Channels)
        ===================================================================== */}
        <g className="qa-circuit-network" opacity="0.92" style={{ pointerEvents: 'none' }}>
          {/* Main Horizontal Spine - Green to Cyan to Blue */}
          <line
            x1="156"
            y1="300"
            x2="382"
            y2="300"
            stroke="url(#qaGreenCyanGrad)"
            strokeWidth="2.8"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowForward 2s linear infinite' }}
          />
          <line
            x1="578"
            y1="300"
            x2="804"
            y2="300"
            stroke="url(#qaGreenCyanGrad)"
            strokeWidth="2.8"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowForward 2s linear infinite' }}
          />

          {/* Left Wing Branches */}
          <line
            x1="150"
            y1="268"
            x2="242"
            y2="174"
            stroke="#67C84A"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowBackward 2.4s linear infinite' }}
          />
          <line
            x1="150"
            y1="332"
            x2="216"
            y2="436"
            stroke="#00D2D4"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowForward 2.4s linear infinite' }}
          />
          <line
            x1="305"
            y1="174"
            x2="408"
            y2="242"
            stroke="#67C84A"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowForward 2.6s linear infinite' }}
          />
          <line
            x1="275"
            y1="436"
            x2="408"
            y2="358"
            stroke="#00D2D4"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowBackward 2.6s linear infinite' }}
          />

          {/* Right Wing Branches */}
          <line
            x1="810"
            y1="268"
            x2="718"
            y2="174"
            stroke="#38BDF8"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowForward 2.4s linear infinite' }}
          />
          <line
            x1="810"
            y1="332"
            x2="718"
            y2="436"
            stroke="#67C84A"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowBackward 2.4s linear infinite' }}
          />
          <line
            x1="552"
            y1="242"
            x2="655"
            y2="174"
            stroke="#38BDF8"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowBackward 2.6s linear infinite' }}
          />
          <line
            x1="552"
            y1="358"
            x2="655"
            y2="436"
            stroke="#67C84A"
            strokeWidth="2.4"
            strokeDasharray="4 6"
            style={{ animation: 'qaDataFlowForward 2.6s linear infinite' }}
          />
        </g>

        {/* Traveling HexaLearn Telemetry Packet Particles */}
        <g filter="url(#qaHexaGreenGlow)" style={{ pointerEvents: 'none' }}>
          <circle cx="260" cy="300" r="4" fill="#67C84A">
            <animate attributeName="cx" from="156" to="382" dur="1.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="690" cy="300" r="4" fill="#67C84A">
            <animate attributeName="cx" from="578" to="804" dur="1.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="1.8s" repeatCount="indefinite" />
          </circle>
        </g>
        <g filter="url(#qaHexaCyanGlow)" style={{ pointerEvents: 'none' }}>
          <circle cx="200" cy="220" r="3.5" fill="#00D2D4">
            <animate attributeName="cx" from="150" to="242" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="cy" from="268" to="174" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <circle cx="760" cy="220" r="3.5" fill="#38BDF8">
            <animate attributeName="cx" from="718" to="810" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="cy" from="174" to="268" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="2.2s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* =====================================================================
            2. CENTRAL QUALITY ASSURANCE REACTOR HUD
        ===================================================================== */}
        <g id="center-reactor">
          {/* Outer Rotating Dual Bracket Arcs (Radius ~175) */}
          <g
            style={{
              transformOrigin: '480px 300px',
              animation: 'qaBracketOscillate 12s ease-in-out infinite',
              pointerEvents: 'none'
            }}
          >
            <path
              d="M440,136 A175,175 0 0,1 645,240"
              stroke="#67C84A"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#qaHexaGreenGlow)"
            />
            <path
              d="M520,464 A175,175 0 0,1 315,360"
              stroke="#67C84A"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#qaHexaGreenGlow)"
            />
            <path
              d="M335,230 A165,165 0 0,1 425,145"
              stroke="#00D2D4"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              filter="url(#qaHexaCyanGlow)"
            />
            <path
              d="M625,370 A165,165 0 0,1 535,455"
              stroke="#00D2D4"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              filter="url(#qaHexaCyanGlow)"
            />
          </g>

          {/* Stepped Segmented Cyber Arcs (Radius ~148) - Counter-Clockwise */}
          <g
            style={{
              transformOrigin: '480px 300px',
              animation: 'qaRotateCounter 24s linear infinite',
              pointerEvents: 'none'
            }}
          >
            <path
              d="M480,152 A148,148 0 0,1 620,240"
              stroke="#00D2D4"
              strokeWidth="11"
              fill="none"
              strokeDasharray="24 10 38 12 18 8"
              opacity="0.9"
            />
            <path
              d="M480,448 A148,148 0 0,1 340,360"
              stroke="#00D2D4"
              strokeWidth="11"
              fill="none"
              strokeDasharray="24 10 38 12 18 8"
              opacity="0.9"
            />
          </g>

          {/* Precision Gear Tooth Ring (Radius ~128) - Clockwise */}
          <g
            style={{
              transformOrigin: '480px 300px',
              animation: 'qaRotateClockwise 16s linear infinite',
              pointerEvents: 'none'
            }}
          >
            <circle
              cx="480"
              cy="300"
              r="128"
              stroke="url(#qaGreenCyanGrad)"
              strokeWidth="16"
              strokeDasharray="10 6"
              fill="none"
              opacity="0.95"
            />
            <circle
              cx="480"
              cy="300"
              r="114"
              stroke="#38BDF8"
              strokeWidth="5"
              strokeDasharray="2 4"
              fill="none"
              opacity="0.85"
            />
          </g>

          {/* Central Core: "QUALITY ASSURANCE" */}
          <g className="qa-center-core" onClick={() => handleNodeClick('test-automation')}>
            <rect
              x="390"
              y="264"
              width="180"
              height="72"
              rx="18"
              fill="#001838"
              stroke="url(#qaHexaBrandGrad)"
              strokeWidth="3.8"
              filter="url(#qaHexaGreenGlow)"
            />
            <rect
              x="393"
              y="267"
              width="174"
              height="66"
              rx="15"
              fill="url(#qaCoreSurfaceGrad)"
              stroke="rgba(0, 210, 212, 0.45)"
              strokeWidth="1"
            />

            <text
              x="480"
              y="296"
              fill="#ffffff"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", "Inter", sans-serif)'
              fontSize="18"
              fontWeight="800"
              letterSpacing="0.09em"
              textAnchor="middle"
            >
              QUALITY
            </text>
            <text
              x="480"
              y="321"
              fill="#ffffff"
              fontFamily='var(--font-heading, "Plus Jakarta Sans", "Inter", sans-serif)'
              fontSize="18"
              fontWeight="800"
              letterSpacing="0.09em"
              textAnchor="middle"
            >
              ASSURANCE
            </text>
          </g>
        </g>

        {/* =====================================================================
            3. SIX PERIPHERAL NODES (Rock-Solid Hit Target, Zero Jerk)
        ===================================================================== */}

        {/* -----------------------------------------------------------------
            NODE 1: Middle Left - USER / CLIENT SATISFACTION (120, 300)
        ----------------------------------------------------------------- */}
        <g
          className="qa-hud-node"
          transform="translate(120, 300)"
          tabIndex={0}
          role="button"
          aria-label="User & Client Satisfaction Quality Gate"
          onClick={() => handleNodeClick('functional-testing')}
          onKeyDown={(e) => handleKey(e, 'functional-testing')}
          onMouseEnter={() => setHoveredNode('user')}
          onMouseLeave={() => setHoveredNode(null)}
        >
          {/* Static Transparent Hitbox - Eliminates all hover jerking */}
          <circle cx="0" cy="0" r="48" fill="transparent" className="qa-node-hitbox" />

          {/* Rotating Chain Rings (pointerEvents: none) */}
          <circle
            cx="0"
            cy="0"
            r="45"
            stroke="#00D2D4"
            strokeWidth="3.5"
            strokeDasharray="5 7"
            fill="none"
            className="qa-node-glow-ring"
            style={{ animation: 'qaRotateClockwise 18s linear infinite' }}
          />
          <circle
            cx="0"
            cy="0"
            r="39"
            stroke="#0284C7"
            strokeWidth="2.2"
            strokeDasharray="7 10"
            fill="none"
            style={{ animation: 'qaRotateCounter 22s linear infinite' }}
          />

          {/* Solid Central Hub */}
          <circle cx="0" cy="0" r="33" fill="#000c22" stroke="#00D2D4" strokeWidth="2" className="qa-node-hub" />

          {/* User Silhouette Icon */}
          <g className="qa-node-icon">
            <circle cx="0" cy="-8" r="9.5" fill="#ffffff" />
            <path
              d="M-15,16 C-15,6 -6,4 0,4 C6,4 15,6 15,16 Z"
              fill="#ffffff"
            />
          </g>
        </g>

        {/* -----------------------------------------------------------------
            NODE 2: Top Left - ROI & FINANCIAL GROWTH (270, 140)
        ----------------------------------------------------------------- */}
        <g
          className="qa-hud-node"
          transform="translate(270, 140)"
          tabIndex={0}
          role="button"
          aria-label="ROI & Value Assurance Gate"
          onClick={() => handleNodeClick('test-automation')}
          onKeyDown={(e) => handleKey(e, 'test-automation')}
          onMouseEnter={() => setHoveredNode('roi')}
          onMouseLeave={() => setHoveredNode(null)}
        >
          <circle cx="0" cy="0" r="48" fill="transparent" className="qa-node-hitbox" />

          <circle
            cx="0"
            cy="0"
            r="45"
            stroke="#67C84A"
            strokeWidth="3.5"
            strokeDasharray="5 7"
            fill="none"
            className="qa-node-glow-ring"
            style={{ animation: 'qaRotateClockwise 18s linear infinite' }}
          />
          <circle
            cx="0"
            cy="0"
            r="39"
            stroke="#00D2D4"
            strokeWidth="2.2"
            strokeDasharray="7 10"
            fill="none"
            style={{ animation: 'qaRotateCounter 22s linear infinite' }}
          />
          <circle cx="0" cy="0" r="33" fill="#000c22" stroke="#67C84A" strokeWidth="2" className="qa-node-hub" />

          <g className="qa-node-icon">
            <text
              x="-12"
              y="-7"
              fill="#67C84A"
              fontFamily='var(--font-sans, "Inter", sans-serif)'
              fontSize="15"
              fontWeight="900"
              textAnchor="middle"
            >
              $
            </text>
            <rect x="-6" y="2" width="6" height="15" fill="#ffffff" rx="1" />
            <rect x="3" y="-4" width="6" height="21" fill="#ffffff" rx="1" />
            <rect x="12" y="-10" width="6" height="27" fill="#67C84A" rx="1" />
            <path
              d="M-8,1 L18,-15 M11,-15 L18,-15 L18,-8"
              stroke="#67C84A"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* -----------------------------------------------------------------
            NODE 3: Bottom Left - COST EFFICIENCY / BUDGET (240, 470)
        ----------------------------------------------------------------- */}
        <g
          className="qa-hud-node"
          transform="translate(240, 470)"
          tabIndex={0}
          role="button"
          aria-label="Cost Efficiency & Defect Prevention"
          onClick={() => handleNodeClick('uat-governance')}
          onKeyDown={(e) => handleKey(e, 'uat-governance')}
          onMouseEnter={() => setHoveredNode('cost')}
          onMouseLeave={() => setHoveredNode(null)}
        >
          <circle cx="0" cy="0" r="48" fill="transparent" className="qa-node-hitbox" />

          <circle
            cx="0"
            cy="0"
            r="45"
            stroke="#00D2D4"
            strokeWidth="3.5"
            strokeDasharray="5 7"
            fill="none"
            className="qa-node-glow-ring"
            style={{ animation: 'qaRotateClockwise 18s linear infinite' }}
          />
          <circle
            cx="0"
            cy="0"
            r="39"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeDasharray="7 10"
            fill="none"
            style={{ animation: 'qaRotateCounter 22s linear infinite' }}
          />
          <circle cx="0" cy="0" r="33" fill="#000c22" stroke="#00D2D4" strokeWidth="2" className="qa-node-hub" />

          <g className="qa-node-icon">
            <path d="M-6,-14 L-9,-19 L9,-19 L6,-14 Z" fill="#ffffff" />
            <rect x="-8" y="-14" width="16" height="2.5" fill="#000c22" rx="1" />
            <path
              d="M-6,-12 C-17,-7 -19,7 -17,16 C-15,22 -8,22 0,22 C8,22 15,22 17,16 C19,7 17,-7 6,-12 Z"
              fill="#ffffff"
            />
            <text
              x="0"
              y="12"
              fill="#004593"
              fontFamily='var(--font-sans, "Inter", sans-serif)'
              fontSize="15"
              fontWeight="900"
              textAnchor="middle"
            >
              $
            </text>
          </g>
        </g>

        {/* -----------------------------------------------------------------
            NODE 4: Top Right - AUTOMATION & ENGINEERING GEARS (690, 140)
        ----------------------------------------------------------------- */}
        <g
          className="qa-hud-node"
          transform="translate(690, 140)"
          tabIndex={0}
          role="button"
          aria-label="Automated Regression & Engineering"
          onClick={() => handleNodeClick('test-automation')}
          onKeyDown={(e) => handleKey(e, 'test-automation')}
          onMouseEnter={() => setHoveredNode('gears')}
          onMouseLeave={() => setHoveredNode(null)}
        >
          <circle cx="0" cy="0" r="48" fill="transparent" className="qa-node-hitbox" />

          <circle
            cx="0"
            cy="0"
            r="45"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeDasharray="5 7"
            fill="none"
            className="qa-node-glow-ring"
            style={{ animation: 'qaRotateClockwise 18s linear infinite' }}
          />
          <circle
            cx="0"
            cy="0"
            r="39"
            stroke="#00D2D4"
            strokeWidth="2.2"
            strokeDasharray="7 10"
            fill="none"
            style={{ animation: 'qaRotateCounter 22s linear infinite' }}
          />
          <circle cx="0" cy="0" r="33" fill="#000c22" stroke="#38BDF8" strokeWidth="2" className="qa-node-hub" />

          <g className="qa-node-icon">
            <g transform="translate(-4, -7) scale(0.72)">
              <circle cx="0" cy="0" r="14" fill="#ffffff" />
              <rect x="-3" y="-17" width="6" height="34" fill="#ffffff" rx="1.5" />
              <rect x="-3" y="-17" width="6" height="34" fill="#ffffff" rx="1.5" transform="rotate(45)" />
              <rect x="-3" y="-17" width="6" height="34" fill="#ffffff" rx="1.5" transform="rotate(90)" />
              <rect x="-3" y="-17" width="6" height="34" fill="#ffffff" rx="1.5" transform="rotate(135)" />
              <circle cx="0" cy="0" r="5" fill="#000c22" />
            </g>

            <g transform="translate(-11, 9) scale(0.55)">
              <circle cx="0" cy="0" r="14" fill="#00D2D4" />
              <rect x="-3" y="-17" width="6" height="34" fill="#00D2D4" rx="1.5" />
              <rect x="-3" y="-17" width="6" height="34" fill="#00D2D4" rx="1.5" transform="rotate(60)" />
              <rect x="-3" y="-17" width="6" height="34" fill="#00D2D4" rx="1.5" transform="rotate(120)" />
              <circle cx="0" cy="0" r="5" fill="#000c22" />
            </g>

            <g transform="translate(10, 5) scale(0.62)">
              <circle cx="0" cy="0" r="14" fill="#ffffff" />
              <rect x="-3" y="-17" width="6" height="34" fill="#ffffff" rx="1.5" />
              <rect x="-3" y="-17" width="6" height="34" fill="#ffffff" rx="1.5" transform="rotate(60)" />
              <rect x="-3" y="-17" width="6" height="34" fill="#ffffff" rx="1.5" transform="rotate(120)" />
              <circle cx="0" cy="0" r="5" fill="#000c22" />
            </g>
          </g>
        </g>

        {/* -----------------------------------------------------------------
            NODE 5: Middle Right - PRECISION TARGET / ZERO DEFECT (840, 300)
        ----------------------------------------------------------------- */}
        <g
          className="qa-hud-node"
          transform="translate(840, 300)"
          tabIndex={0}
          role="button"
          aria-label="Precision Zero-Defect Target Gate"
          onClick={() => handleNodeClick('performance-testing')}
          onKeyDown={(e) => handleKey(e, 'performance-testing')}
          onMouseEnter={() => setHoveredNode('target')}
          onMouseLeave={() => setHoveredNode(null)}
        >
          <circle cx="0" cy="0" r="48" fill="transparent" className="qa-node-hitbox" />

          <circle
            cx="0"
            cy="0"
            r="45"
            stroke="#67C84A"
            strokeWidth="3.5"
            strokeDasharray="5 7"
            fill="none"
            className="qa-node-glow-ring"
            style={{ animation: 'qaRotateClockwise 18s linear infinite' }}
          />
          <circle
            cx="0"
            cy="0"
            r="39"
            stroke="#00D2D4"
            strokeWidth="2.2"
            strokeDasharray="7 10"
            fill="none"
            style={{ animation: 'qaRotateCounter 22s linear infinite' }}
          />
          <circle cx="0" cy="0" r="33" fill="#000c22" stroke="#67C84A" strokeWidth="2" className="qa-node-hub" />

          <g className="qa-node-icon">
            <circle cx="0" cy="0" r="23" stroke="#ffffff" strokeWidth="2.4" fill="none" />
            <circle cx="0" cy="0" r="16" stroke="#00D2D4" strokeWidth="2.2" fill="none" />
            <circle cx="0" cy="0" r="9" stroke="#ffffff" strokeWidth="2" fill="none" />

            <circle
              cx="0"
              cy="0"
              r="4.8"
              fill="#67C84A"
              filter="url(#qaTargetGreenGlow)"
              style={{ animation: 'qaBullseyePing 2s infinite ease-in-out' }}
            />

            <line x1="28" y1="-28" x2="3" y2="-3" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M28,-28 L20,-30 L24,-22 Z M28,-28 L30,-20 L22,-24 Z"
              fill="#67C84A"
            />
          </g>
        </g>

        {/* -----------------------------------------------------------------
            NODE 6: Bottom Right - INNOVATION & QUALITY INTELLIGENCE (690, 470)
        ----------------------------------------------------------------- */}
        <g
          className="qa-hud-node"
          transform="translate(690, 470)"
          tabIndex={0}
          role="button"
          aria-label="AI Innovation & Quality Intelligence Gate"
          onClick={() => handleNodeClick('ai-testing')}
          onKeyDown={(e) => handleKey(e, 'ai-testing')}
          onMouseEnter={() => setHoveredNode('bulb')}
          onMouseLeave={() => setHoveredNode(null)}
        >
          <circle cx="0" cy="0" r="48" fill="transparent" className="qa-node-hitbox" />

          <circle
            cx="0"
            cy="0"
            r="45"
            stroke="#67C84A"
            strokeWidth="3.5"
            strokeDasharray="5 7"
            fill="none"
            className="qa-node-glow-ring"
            style={{ animation: 'qaRotateClockwise 18s linear infinite' }}
          />
          <circle
            cx="0"
            cy="0"
            r="39"
            stroke="#F5A623"
            strokeWidth="2.2"
            strokeDasharray="7 10"
            fill="none"
            style={{ animation: 'qaRotateCounter 22s linear infinite' }}
          />
          <circle cx="0" cy="0" r="33" fill="#000c22" stroke="#67C84A" strokeWidth="2" className="qa-node-hub" />

          <g className="qa-node-icon">
            <path
              d="M-13,-6 C-13,-14 -7,-19 0,-19 C7,-19 13,-14 13,-6 C13,0 9,6 7,9 L-7,9 C-9,6 -13,0 -13,-6 Z"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M-6,13 L6,13 M-5,16 L5,16 M-3,19 L3,19" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M-4,9 L-4,-1 C-4,-5 -2,-8 0,-8 C2,-8 4,-5 4,-1 L4,9"
              fill="none"
              stroke="#F5A623"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="0" cy="-4" r="1.8" fill="#67C84A" filter="url(#qaTargetGreenGlow)" />
          </g>
        </g>
      </svg>
    </div>
  );
};
