import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Code2,
  Palette,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { useBusinessFact } from '../../services/businessFacts';

interface HexaLearnEcosystemGraphicProps {
  className?: string;
  onSelectCapability?: (capabilityKey: string) => void;
}

interface CapabilityNode {
  id: string;
  title: string;
  icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  color: string;
  glowColor: string;
  startX: number;
  startY: number;
  cp1X: number;
  cp1Y: number;
  cp2X: number;
  cp2Y: number;
  endX: number;
  endY: number;
  metrics: string;
  route: string;
}

export const HexaLearnEcosystemGraphic: React.FC<HexaLearnEcosystemGraphicProps> = ({
  className = '',
  onSelectCapability
}) => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [pulseTime, setPulseTime] = useState<number>(0);

  // Smooth continuous requestAnimationFrame timer for particle flow
  useEffect(() => {
    let animationFrameId: number;
    let startTimestamp: number | null = null;

    const updatePulse = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = (timestamp - startTimestamp) / 1000;
      setPulseTime(progress);
      animationFrameId = requestAnimationFrame(updatePulse);
    };

    animationFrameId = requestAnimationFrame(updatePulse);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const capabilities: CapabilityNode[] = [
    {
      id: 'elearning',
      title: 'eLearning & LXD',
      icon: GraduationCap,
      color: '#00d2d4',
      glowColor: 'rgba(0, 210, 212, 0.4)',
      startX: 330,
      startY: 230,
      cp1X: 420,
      cp1Y: 200,
      cp2X: 520,
      cp2Y: 90,
      endX: 620,
      endY: 90,
      metrics: 'Custom LXD, Microlearning & SCORM & xAPI',
      route: '/services/elearning/custom-elearning'
    },
    {
      id: 'software',
      title: 'Software Engineering',
      icon: Code2,
      color: '#38bdf8',
      glowColor: 'rgba(56, 189, 248, 0.4)',
      startX: 330,
      startY: 255,
      cp1X: 430,
      cp1Y: 230,
      cp2X: 520,
      cp2Y: 175,
      endX: 620,
      endY: 175,
      metrics: 'Multi-Tenant Cloud, SSO & Microservices',
      route: '/services/software/custom-software'
    },
    {
      id: 'multimedia',
      title: 'Multimedia',
      icon: Palette,
      color: '#67C84A',
      glowColor: 'rgba(103, 200, 74, 0.45)',
      startX: 330,
      startY: 280,
      cp1X: 440,
      cp1Y: 260,
      cp2X: 520,
      cp2Y: 260,
      endX: 620,
      endY: 260,
      metrics: 'Interactive 3D, Motion & Visual Design',
      route: '/services/multimedia/video-production'
    },
    {
      id: 'digital-growth',
      title: 'Digital Growth',
      icon: TrendingUp,
      color: '#f59e0b',
      glowColor: 'rgba(245, 158, 11, 0.4)',
      startX: 330,
      startY: 305,
      cp1X: 430,
      cp1Y: 290,
      cp2X: 520,
      cp2Y: 345,
      endX: 620,
      endY: 345,
      metrics: 'Enterprise SEO, Telemetry & Performance',
      route: '/services/digital-marketing'
    },
    {
      id: 'qa-testing',
      title: 'Quality Assurance',
      icon: ShieldCheck,
      color: '#10b981',
      glowColor: 'rgba(16, 185, 129, 0.45)',
      startX: 330,
      startY: 330,
      cp1X: 420,
      cp1Y: 320,
      cp2X: 520,
      cp2Y: 430,
      endX: 620,
      endY: 430,
      metrics: `WCAG, ADA, and 508 compliance & ${iso27001Fact.display || 'ISO/IEC 27001:2022'}`,
      route: '/quality-assurance'
    }
  ];

  return (
    <div
      className={`hexalearn-animated-ecosystem ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '940px',
        margin: '0 auto',
        borderRadius: '24px',
        background: 'radial-gradient(ellipse at 25% 45%, rgba(0, 48, 105, 0.38) 0%, rgba(0, 12, 34, 0.92) 65%, #00081a 100%)',
        border: '1px solid rgba(0, 210, 212, 0.28)',
        boxShadow: '0 30px 80px rgba(0, 4, 16, 0.95), 0 0 60px rgba(0, 210, 212, 0.15)',
        padding: '1.4rem 1.25rem 1rem',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}
    >
      {/* Background Animated Cyan & Emerald Aurora Flare */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '10%',
          width: '480px',
          height: '360px',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.16) 0%, rgba(103, 200, 74, 0.09) 45%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      {/* Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.6rem',
          position: 'relative',
          zIndex: 5,
          fontSize: '0.74rem',
          fontFamily: 'monospace',
          color: 'rgba(148, 163, 184, 0.85)'
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: '#67C84A',
              boxShadow: '0 0 10px #67C84A'
            }}
          />
          <span style={{ color: '#ffffff', fontWeight: 700, letterSpacing: '0.06em' }}>
            HEXALEARN INTEGRATED ARCHITECTURE
          </span>
        </div>
      </div>

      {/* Main SVG Vector Canvas */}
      <svg
        viewBox="0 0 960 570"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          position: 'relative',
          zIndex: 2,
          overflow: 'visible'
        }}
        aria-label="HexaLearn Enterprise Architectural Blueprint"
      >
        <defs>
          {/* Laser Glow Filters */}
          <filter id="neonBeamGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur1" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="nodeHaloGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradients */}
          <linearGradient id="laserBeamCyanGreen" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#67C84A" stopOpacity="1" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="straightBuildingGlass" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 48, 105, 0.85)" />
            <stop offset="60%" stopColor="rgba(0, 20, 50, 0.95)" />
            <stop offset="100%" stopColor="rgba(0, 10, 28, 0.98)" />
          </linearGradient>

          <linearGradient id="pedestalRingsGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#67C84A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00d2d4" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* =========================================================================
            01. GLOBAL WIREFRAME GEODESIC SPHERE BACKDROP (LEFT SIDE)
        ========================================================================= */}
        <g opacity="0.45" transform="translate(195, 275)">
          <circle cx="0" cy="0" r="185" fill="none" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" strokeDasharray="4 6" />
          <ellipse cx="0" cy="0" rx="185" ry="75" fill="none" stroke="rgba(103, 200, 74, 0.22)" strokeWidth="0.9" strokeDasharray="3 5" />
          <ellipse cx="0" cy="0" rx="80" ry="185" fill="none" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="0.9" strokeDasharray="3 5" />
          <ellipse cx="0" cy="0" rx="185" ry="135" fill="none" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="0.8" strokeDasharray="2 6" />

          {/* Orbiting Telemetry Dot */}
          <circle
            cx={185 * Math.cos(pulseTime * 0.75)}
            cy={75 * Math.sin(pulseTime * 0.75)}
            r="3.5"
            fill="#00d2d4"
            filter="url(#neonBeamGlow)"
          />
        </g>

        {/* =========================================================================
            02. HOLOGRAPHIC 3D ISOMETRIC HEXAGON POLYGON PEDESTAL UNDER THE COMPANY
        ========================================================================= */}
        <g transform="translate(195, 415)">
          {/* Base Hexagon Depth Block */}
          <polygon
            points="0,-32 155,-8 155,18 0,42 -155,18 -155,-8"
            fill="rgba(0, 32, 75, 0.75)"
            stroke="url(#pedestalRingsGrad)"
            strokeWidth="2.2"
            filter="url(#neonBeamGlow)"
          />
          {/* Top Face of Hexagon Platform */}
          <polygon
            points="0,-32 155,-8 0,16 -155,-8"
            fill="rgba(0, 18, 46, 0.95)"
            stroke="#00d2d4"
            strokeWidth="1.8"
          />
          {/* Inner Concentric Hexagon Grid */}
          <polygon
            points="0,-20 105,-5 0,10 -105,-5"
            fill="rgba(0, 48, 105, 0.5)"
            stroke="#67C84A"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          {/* Glowing Center Hexagon Core */}
          <polygon
            points="0,-10 50,-2.5 0,5 -50,-2.5"
            fill="rgba(0, 210, 212, 0.25)"
            stroke="#00d2d4"
            strokeWidth="1.2"
          />
        </g>

        {/* =========================================================================
            03. STRAIGHT, CLEAN ARCHITECTURAL ENTERPRISE HEADQUARTERS
        ========================================================================= */}
        <g
          transform="translate(60, 160)"
          className="building-draw-group animate-building"
        >
          {/* Baseline Ground Line */}
          <line x1="0" y1="240" x2="270" y2="240" stroke="rgba(103, 200, 74, 0.95)" strokeWidth="2.4" />

          {/* Left Wing (Straight Vertical Rectangle) */}
          <rect
            x="15"
            y="70"
            width="65"
            height="170"
            fill="url(#straightBuildingGlass)"
            stroke="#00d2d4"
            strokeWidth="1.8"
            className="blueprint-stroke"
          />
          {/* Left Wing Floor Slices */}
          <line x1="15" y1="110" x2="80" y2="110" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1" />
          <line x1="15" y1="150" x2="80" y2="150" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1" />
          <line x1="15" y1="190" x2="80" y2="190" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1" />
          {/* Left Wing Vertical Mullions */}
          <line x1="36" y1="70" x2="36" y2="240" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="58" y1="70" x2="58" y2="240" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1" strokeDasharray="2 2" />

          {/* Center Tower (Main Tall High-Rise Hub) */}
          <polygon
            points="80,35 135,5 190,35 190,240 80,240"
            fill="rgba(0, 18, 48, 0.98)"
            stroke="#67C84A"
            strokeWidth="2.4"
            strokeLinejoin="round"
            className="blueprint-stroke"
          />

          {/* Center Glass Curtain Wall */}
          <rect
            x="92"
            y="48"
            width="86"
            height="192"
            fill="rgba(0, 30, 72, 0.85)"
            stroke="rgba(0, 210, 212, 0.85)"
            strokeWidth="1.4"
          />
          {/* Upper & Lower Decorative Level Lines (Avoiding Emblem and Wordmark Plaque) */}
          <line x1="92" y1="124" x2="178" y2="124" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1" />
          <line x1="92" y1="195" x2="178" y2="195" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1" />
          <line x1="92" y1="220" x2="178" y2="220" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1" />

          {/* Center Tower Glowing HexaLearn Emblem - Placed strictly inside upper tower */}
          <g transform="translate(135, 82)">
            {/* Outer Hexagon Halo */}
            <polygon
              points="0,-22 19.05,-11 19.05,11 0,22 -19.05,11 -19.05,-11"
              fill="rgba(0, 69, 147, 0.65)"
              stroke="#67C84A"
              strokeWidth="3.2"
              strokeLinejoin="round"
              filter="url(#neonBeamGlow)"
            />
            {/* Inner Hexagon Core */}
            <polygon
              points="0,-12 10.39,-6 10.39,6 0,12 -10.39,6 -10.39,-6"
              fill="#000c22"
              stroke="#00d2d4"
              strokeWidth="2"
            />
            <circle cx="0" cy="0" r="4" fill="#ffffff" filter="url(#nodeHaloGlow)" />
          </g>

          {/* Illuminated HexaLearn Wordmark Plaque & Typography */}
          <g transform="translate(135, 158)">
            {/* Solid High-Contrast Background Plaque with Generous Padding */}
            <rect
              x="-49"
              y="-35"
              width="98"
              height="34"
              rx="7"
              fill="#00081a"
              stroke="#67C84A"
              strokeWidth="1.5"
              filter="url(#neonBeamGlow)"
            />
            <rect
              x="-49"
              y="-35"
              width="98"
              height="34"
              rx="7"
              fill="#000e26"
              stroke="rgba(0, 210, 212, 0.85)"
              strokeWidth="1.2"
            />
            {/* Clean, Crisp, Centered HexaLearn Typography */}
            <text
              x="0"
              y="-20"
              dominantBaseline="central"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="14"
              fontWeight="700"
              fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
              letterSpacing="0.04em"
            >
              HexaLearn
            </text>
          </g>

          {/* Right Wing (Straight Vertical Rectangle where conduits stream out) */}
          <rect
            x="190"
            y="70"
            width="80"
            height="170"
            fill="url(#straightBuildingGlass)"
            stroke="#00d2d4"
            strokeWidth="1.8"
            className="blueprint-stroke"
          />
          {/* Right Wing Floor Slices */}
          <line x1="190" y1="110" x2="270" y2="110" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1" />
          <line x1="190" y1="150" x2="270" y2="150" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1" />
          <line x1="190" y1="190" x2="270" y2="190" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1" />
          {/* Right Wing Vertical Mullions */}
          <line x1="216" y1="70" x2="216" y2="240" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="244" y1="70" x2="244" y2="240" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1" strokeDasharray="2 2" />

          {/* Conduit Output Ports on Right Edge of Building */}
          <circle cx="270" cy="70" r="3.5" fill="#00d2d4" filter="url(#neonBeamGlow)" />
          <circle cx="270" cy="95" r="3.5" fill="#38bdf8" filter="url(#neonBeamGlow)" />
          <circle cx="270" cy="120" r="3.5" fill="#67C84A" filter="url(#neonBeamGlow)" />
          <circle cx="270" cy="145" r="3.5" fill="#f59e0b" filter="url(#neonBeamGlow)" />
          <circle cx="270" cy="170" r="3.5" fill="#10b981" filter="url(#neonBeamGlow)" />
        </g>

        {/* =========================================================================
            04. FLOWING FIBER-OPTIC ENERGY CONDUITS (ANIMATED LASER STREAMS)
        ========================================================================= */}
        {capabilities.map((cap, index) => {
          const isNodeActive = activeNode === cap.id;
          const pathD = `M ${cap.startX} ${cap.startY} C ${cap.cp1X} ${cap.cp1Y}, ${cap.cp2X} ${cap.cp2Y}, ${cap.endX} ${cap.endY}`;

          // Calculate moving light particle position along Bezier curve
          const speedFactor = 0.45 + index * 0.08;
          const t = ((pulseTime * speedFactor) % 1);

          const p0 = { x: cap.startX, y: cap.startY };
          const p1 = { x: cap.cp1X, y: cap.cp1Y };
          const p2 = { x: cap.cp2X, y: cap.cp2Y };
          const p3 = { x: cap.endX, y: cap.endY };

          const beadX = Math.pow(1 - t, 3) * p0.x + 3 * Math.pow(1 - t, 2) * t * p1.x + 3 * (1 - t) * Math.pow(t, 2) * p2.x + Math.pow(t, 3) * p3.x;
          const beadY = Math.pow(1 - t, 3) * p0.y + 3 * Math.pow(1 - t, 2) * t * p1.y + 3 * (1 - t) * Math.pow(t, 2) * p2.y + Math.pow(t, 3) * p3.y;

          // Second staggered bead
          const t2 = ((pulseTime * speedFactor + 0.5) % 1);
          const bead2X = Math.pow(1 - t2, 3) * p0.x + 3 * Math.pow(1 - t2, 2) * t2 * p1.x + 3 * (1 - t2) * Math.pow(t2, 2) * p2.x + Math.pow(t2, 3) * p3.x;
          const bead2Y = Math.pow(1 - t2, 3) * p0.y + 3 * Math.pow(1 - t2, 2) * t2 * p1.y + 3 * (1 - t2) * Math.pow(t2, 2) * p2.y + Math.pow(t2, 3) * p3.y;

          return (
            <g
              key={`conduit-${cap.id}`}
            >
              {/* Outer Wide Neon Halo Stream */}
              <path
                d={pathD}
                stroke={cap.color}
                strokeWidth={isNodeActive ? 6 : 3.5}
                strokeOpacity={isNodeActive ? 0.45 : 0.2}
                fill="none"
                filter="url(#neonBeamGlow)"
              />

              {/* Core High-Intensity Fiber Optic Cable */}
              <path
                d={pathD}
                stroke={isNodeActive ? '#ffffff' : cap.color}
                strokeWidth={isNodeActive ? 2.8 : 1.8}
                strokeOpacity={isNodeActive ? 1 : 0.85}
                fill="none"
              />

              {/* Glowing High-Speed Telemetry Bead 1 */}
              <circle
                cx={beadX}
                cy={beadY}
                r={isNodeActive ? 4.5 : 3.2}
                fill="#ffffff"
                stroke={cap.color}
                strokeWidth="1.5"
                filter="url(#neonBeamGlow)"
              />

              {/* Glowing High-Speed Telemetry Bead 2 */}
              <circle
                cx={bead2X}
                cy={bead2Y}
                r={isNodeActive ? 3.5 : 2.5}
                fill={cap.color}
                stroke="#ffffff"
                strokeWidth="1"
                opacity="0.9"
              />
            </g>
          );
        })}

        {/* =========================================================================
            05. RIGHT-HAND CAPABILITY NODES (CLEAN ARCHITECTURAL LABELS)
        ========================================================================= */}
        {capabilities.map((cap) => {
          const IconComp = cap.icon;

          return (
            <g
              key={`node-badge-${cap.id}`}
              transform={`translate(${cap.endX}, ${cap.endY})`}
              style={{
                cursor: 'default',
                opacity: 1
              }}
            >
              {/* Outer Radar Concentric Ring */}
              <circle
                cx="0"
                cy="0"
                r={24}
                fill="none"
                stroke={cap.color}
                strokeWidth={1.2}
                strokeDasharray="3 3"
                opacity={0.45}
              />

              {/* Node Circular Badge Base */}
              <circle
                cx="0"
                cy="0"
                r={20}
                fill="#00142e"
                stroke={cap.color}
                strokeWidth={2}
                filter="url(#neonBeamGlow)"
              />

              {/* Icon Container */}
              <g transform="translate(-8, -8)">
                <IconComp
                  size={16}
                  color="#ffffff"
                  strokeWidth={2.2}
                />
              </g>

              {/* Capability Label */}
              <g transform="translate(32, 0)">
                {/* Crisp, Clean Title on single line without blurring drop-shadow */}
                <text
                  x="0"
                  y="0"
                  dominantBaseline="central"
                  fill="#ffffff"
                  fontSize="15.5"
                  fontWeight="600"
                  fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
                  letterSpacing="0.01em"
                >
                  {cap.title}
                </text>
              </g>
            </g>
          );
        })}

      </svg>

      {/* Static Architectural Legend Strip */}
      {/* <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '0.5rem',
          marginTop: '0.75rem',
          paddingTop: '0.75rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          zIndex: 5,
          cursor: 'default'
        }}
      >
        {capabilities.map((cap) => (
          <div
            key={`bar-tag-${cap.id}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.55rem',
              borderRadius: '6px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#e2e8f0',
              fontSize: '0.75rem',
              fontWeight: 700,
              cursor: 'default',
              userSelect: 'none'
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: cap.color,
                boxShadow: `0 0 6px ${cap.color}`,
                flexShrink: 0
              }}
            />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {cap.title}
            </span>
          </div>
        ))}
      </div> */}

      <style>{`
        .building-draw-group .blueprint-stroke {
          stroke-dasharray: 600;
          stroke-dashoffset: 600;
          animation: drawBlueprint 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        @keyframes drawBlueprint {
          0% {
            stroke-dashoffset: 600;
            opacity: 0.2;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};
