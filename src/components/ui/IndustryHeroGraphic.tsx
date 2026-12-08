import React from 'react';
import {
  Building2,
  Compass,
  HardHat,
  Wifi,
  KeyRound,
  ShieldCheck,
  Home,
  Cog,
  Factory,
  Wrench,
  Zap,
  Car,
  Gauge,
  ShoppingBag,
  Store,
  Barcode,
  Smartphone,
  ShoppingCart,
  CreditCard,
  TrendingUp,
  Users,
  Briefcase,
  Award,
  Globe,
  FileCheck,
  Handshake
} from 'lucide-react';

// =========================================================================
// SHARED HIGH-TECH CYBER SVG FRAME WRAPPER
// Common viewBox 0 0 600 360, dark cyber navy background, technical grid & circuit dots
// =========================================================================
interface SharedFrameProps {
  id: string;
  industryName: string;
  children: React.ReactNode;
}

const SharedIllustrationFrame: React.FC<SharedFrameProps> = ({ id, industryName, children }) => {
  const glowId = `cyber-glow-${id}`;
  const gradId = `cyber-grad-${id}`;
  const patternId = `cyber-grid-${id}`;

  return (
    <svg
      viewBox="0 0 600 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: '100%',
        height: 'auto',
        aspectRatio: '600 / 360',
        display: 'block',
        overflow: 'visible'
      }}
      aria-label={`${industryName} Architecture Illustration`}
      role="img"
    >
      <defs>
        <style>{`
          @keyframes cyberDash {
            to { stroke-dashoffset: -48; }
          }
          .cyber-circuit-flowing {
            stroke-dasharray: 6 14;
            animation: cyberDash 3s linear infinite;
          }
        `}</style>

        {/* Cyber Neon Glow Filter */}
        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Soft Ambient Node Glow */}
        <filter id={`${glowId}-soft`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Background Deep Cyan/Navy Radial Gradient */}
        <radialGradient id={gradId} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="rgba(0, 210, 212, 0.14)" />
          <stop offset="45%" stopColor="rgba(0, 23, 56, 0.75)" />
          <stop offset="100%" stopColor="rgba(0, 10, 28, 0.98)" />
        </radialGradient>

        {/* Dual-Color Cyan & Green Linear Gradient for Nodes */}
        <linearGradient id={`${id}-node-stroke-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D2D4" />
          <stop offset="100%" stopColor="#67C84A" />
        </linearGradient>
        <linearGradient id={`${id}-node-stroke-rev`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#67C84A" />
          <stop offset="100%" stopColor="#00D2D4" />
        </linearGradient>

        {/* High-Tech Circuit Dot Matrix Pattern */}
        <pattern id={patternId} x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.8" fill="rgba(0, 210, 212, 0.15)" />
        </pattern>
      </defs>

      {/* Frame Container */}
      <rect
        x="6"
        y="6"
        width="588"
        height="348"
        rx="18"
        fill={`url(#${gradId})`}
        stroke="rgba(0, 210, 212, 0.28)"
        strokeWidth="1.2"
      />

      {/* Background Matrix Pattern Fill */}
      <rect x="6" y="6" width="588" height="348" rx="18" fill={`url(#${patternId})`} pointerEvents="none" />

      {/* =========================================================================
          GLOBAL ANIMATED SVG LAYER (FOR ALL 12 INDUSTRIES)
      ========================================================================= */}
      {/* Background Rotating Telemetry Radar Rings */}
      <g transform="translate(300, 180)" pointerEvents="none">
        {/* Pulsing Core Ambient Radius */}
        <circle cx="0" cy="0" r="142" fill="none" stroke="rgba(0, 210, 212, 0.08)" strokeWidth="1">
          <animate attributeName="r" values="136;146;136" dur="6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.35;0.75;0.35" dur="6s" repeatCount="indefinite" />
        </circle>

        {/* Clockwise Dashed Telemetry Ring */}
        <circle
          cx="0"
          cy="0"
          r="118"
          fill="none"
          stroke="rgba(0, 210, 212, 0.2)"
          strokeWidth="1.2"
          strokeDasharray="6 14"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0"
            to="360"
            dur="32s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Counter-Clockwise Precision Orbit */}
        <circle
          cx="0"
          cy="0"
          r="156"
          fill="none"
          stroke="rgba(103, 200, 74, 0.16)"
          strokeWidth="1"
          strokeDasharray="4 22"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="360"
            to="0"
            dur="45s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Sweeping Radar Scanner Vector Line */}
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="-156"
          stroke="rgba(0, 210, 212, 0.28)"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0"
            to="360"
            dur="14s"
            repeatCount="indefinite"
          />
        </line>
      </g>

      {/* Cyber Laser Scanline sweeping vertically */}
      <line
        x1="24"
        y1="0"
        x2="576"
        y2="0"
        stroke="rgba(0, 210, 212, 0.18)"
        strokeWidth="1"
        strokeDasharray="6 8"
        pointerEvents="none"
      >
        <animate attributeName="y1" values="24;336;24" dur="10s" repeatCount="indefinite" />
        <animate attributeName="y2" values="24;336;24" dur="10s" repeatCount="indefinite" />
      </line>

      {/* Outer Corner Futuristic Tech Registration Marks */}
      <g stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.4">
        <path d="M 22 36 H 36 V 22" fill="none" />
        <path d="M 578 36 H 564 V 22" fill="none" />
        <path d="M 22 324 H 36 V 338" fill="none" />
        <path d="M 578 324 H 564 V 338" fill="none" />
      </g>

      {/* Illustration Content Assembly */}
      {children}
    </svg>
  );
};

// =========================================================================
// HELPER: HEXAGON NODE GENERATOR
// =========================================================================
interface HexNodeProps {
  cx: number;
  cy: number;
  r?: number;
  stroke?: string;
  fill?: string;
  glow?: boolean;
  children?: React.ReactNode;
}

const HexNode: React.FC<HexNodeProps> = ({
  cx,
  cy,
  r = 28,
  stroke = '#00D2D4',
  fill = 'rgba(0, 18, 48, 0.88)',
  glow = false,
  children
}) => {
  const points = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <g>
      {glow && (
        <polygon
          points={points.join(' ')}
          fill="none"
          stroke={stroke}
          strokeWidth="3.5"
          opacity="0.25"
        >
          <animate attributeName="stroke-width" values="2;4.5;2" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.18;0.55;0.18" dur="3s" repeatCount="indefinite" />
        </polygon>
      )}
      {/* Node Pulsing Aura */}
      <circle cx={cx} cy={cy} r={r + 3} fill="none" stroke={stroke} strokeWidth="1" opacity="0.3">
        <animate attributeName="r" values={`${r + 1};${r + 7};${r + 1}`} dur="3.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.45;0.08;0.45" dur="3.6s" repeatCount="indefinite" />
      </circle>
      <polygon
        points={points.join(' ')}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.6"
      />
      {/* Node pin dot */}
      <circle cx={cx} cy={cy} r="1.5" fill={stroke}>
        <animate attributeName="r" values="1;2;1" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
      </circle>
      {children}
    </g>
  );
};

// =========================================================================
// HELPER: CIRCLE NODE GENERATOR
// =========================================================================
interface CircleNodeProps {
  cx: number;
  cy: number;
  r?: number;
  stroke?: string;
  fill?: string;
  glow?: boolean;
  children?: React.ReactNode;
}

const CircleNode: React.FC<CircleNodeProps> = ({
  cx,
  cy,
  r = 26,
  stroke = '#00D2D4',
  fill = 'rgba(0, 18, 48, 0.88)',
  glow = false,
  children
}) => {
  return (
    <g>
      {glow && (
        <circle cx={cx} cy={cy} r={r + 5} fill="none" stroke={stroke} strokeWidth="3" opacity="0.25">
          <animate attributeName="stroke-width" values="2;4.5;2" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.18;0.55;0.18" dur="3s" repeatCount="indefinite" />
        </circle>
      )}
      <circle cx={cx} cy={cy} r={r + 3} fill="none" stroke={stroke} strokeWidth="1" opacity="0.3">
        <animate attributeName="r" values={`${r + 1};${r + 7};${r + 1}`} dur="3.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.45;0.08;0.45" dur="3.6s" repeatCount="indefinite" />
      </circle>
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1.6" />
      {/* Node pin dot */}
      <circle cx={cx} cy={cy} r="1.5" fill={stroke}>
        <animate attributeName="r" values="1;2;1" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" repeatCount="indefinite" />
      </circle>
      {children}
    </g>
  );
};

// =========================================================================
// UNIFIED CENTRAL HERO BADGE COMPONENT
// Fixes text overlapping, guarantees ample vertical spacing, balanced width & crisp typography
// =========================================================================
interface CentralHeroBadgeProps {
  title: string;
  subtitle: string;
  titleFontSize?: number;
  subtitleFontSize?: number;
  badgeWidth?: number;
  badgeHeight?: number;
}

const CentralHeroBadge: React.FC<CentralHeroBadgeProps> = ({
  title,
  subtitle,
  titleFontSize = 17,
  subtitleFontSize = 9.5,
  badgeWidth = 168,
  badgeHeight = 84
}) => {
  const halfW = badgeWidth / 2;
  const halfH = badgeHeight / 2;
  const innerHalfW = halfW - 8;
  const innerHalfH = halfH - 6;

  return (
    <g transform="translate(300, 180)">
      {/* Outer Cyan Neon Glow Aura with subtle breathing animation */}
      <rect
        x={-halfW}
        y={-halfH}
        width={badgeWidth}
        height={badgeHeight}
        rx="14"
        fill="rgba(0, 210, 212, 0.12)"
        stroke="#00D2D4"
        strokeWidth="2.2"
      >
        <animate attributeName="stroke-opacity" values="0.65;1;0.65" dur="3.2s" repeatCount="indefinite" />
        <animate attributeName="stroke-width" values="1.8;2.6;1.8" dur="3.2s" repeatCount="indefinite" />
      </rect>

      {/* Inner High-Density Glass Layer */}
      <rect
        x={-innerHalfW}
        y={-innerHalfH}
        width={innerHalfW * 2}
        height={innerHalfH * 2}
        rx="10"
        fill="rgba(0, 14, 38, 0.94)"
        stroke="rgba(103, 200, 74, 0.55)"
        strokeWidth="1.2"
      />

      {/* 4 Corner Tech Highlight Pips with staggered pulsing */}
      <circle cx={-innerHalfW + 6} cy={-innerHalfH + 6} r="2.2" fill="#00D2D4">
        <animate attributeName="r" values="1.6;2.8;1.6" dur="2.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" />
      </circle>
      <circle cx={innerHalfW - 6} cy={-innerHalfH + 6} r="2.2" fill="#00D2D4">
        <animate attributeName="r" values="1.6;2.8;1.6" dur="2.2s" repeatCount="indefinite" begin="0.55s" />
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" begin="0.55s" />
      </circle>
      <circle cx={-innerHalfW + 6} cy={innerHalfH - 6} r="2.2" fill="#67C84A">
        <animate attributeName="r" values="1.6;2.8;1.6" dur="2.2s" repeatCount="indefinite" begin="1.1s" />
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" begin="1.1s" />
      </circle>
      <circle cx={innerHalfW - 6} cy={innerHalfH - 6} r="2.2" fill="#67C84A">
        <animate attributeName="r" values="1.6;2.8;1.6" dur="2.2s" repeatCount="indefinite" begin="1.65s" />
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" begin="1.65s" />
      </circle>

      {/* Subtle Central Divider Track with flowing dashes */}
      <line
        x1={-innerHalfW + 18}
        y1="3"
        x2={innerHalfW - 18}
        y2="3"
        stroke="rgba(0, 210, 212, 0.35)"
        strokeWidth="0.8"
        strokeDasharray="4 3"
      />

      {/* Primary Bold Title - Upper Chamber (Zero Overlap) */}
      <text
        x="0"
        y="-12"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#FFFFFF"
        fontSize={titleFontSize}
        fontWeight="900"
        fontFamily="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        letterSpacing="0.04em"
        style={{ textShadow: '0 0 10px rgba(0, 210, 212, 0.7)' }}
      >
        {title}
      </text>

      {/* Technical Subtitle / Badges - Lower Chamber (Zero Overlap) */}
      <text
        x="0"
        y="18"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#67C84A"
        fontSize={subtitleFontSize}
        fontWeight="800"
        fontFamily="'JetBrains Mono', 'Fira Code', 'Roboto Mono', monospace"
        letterSpacing="0.08em"
      >
        {subtitle}
      </text>
    </g>
  );
};

// =========================================================================
// 01. BANKING & FINANCIAL SERVICES (BFSI)
// =========================================================================
export const BFSIIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="bfsi" industryName="Banking & Financial Services (BFSI)">
      <g>
        {/* Circuit Bus Lines Connecting Satellites to Center */}
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 85 95 H 170 V 160 H 215" />
          <path d="M 140 145 H 215" />
          <path d="M 115 225 H 175 V 190 H 215" />
          <path d="M 195 275 H 235 V 215" />

          <path d="M 515 95 H 430 V 160 H 385" />
          <path d="M 460 145 H 385" />
          <path d="M 485 225 H 425 V 190 H 385" />
          <path d="M 405 275 H 365 V 215" />

          <path d="M 300 75 V 135" />
          <path d="M 300 225 V 275" />
        </g>

        {/* Intersection Dots */}
        {[
          [170, 160], [215, 160], [140, 145], [175, 190], [215, 190], [235, 215],
          [430, 160], [385, 160], [460, 145], [425, 190], [385, 190], [365, 215],
          [300, 105], [300, 255]
        ].map(([x, y], idx) => (
          <g key={idx}>
            <circle cx={x} cy={y} r="3.5" fill="#00D2D4" opacity="0.3" />
            <circle cx={x} cy={y} r="1.8" fill="#FFFFFF" />
          </g>
        ))}

        {/* Top Node: Cloud Connectivity / Data Sync */}
        <HexNode cx={300} cy={75} r={24} stroke="#00D2D4" glow>
          <path d="M 292 78 C 290 78, 288 76, 288 74 C 288 71.5, 290 69.5, 292.5 69.5 C 293.2 67, 295.5 65, 298.5 65 C 302 65, 305 67.5, 305.5 71 C 307.5 71.5, 309 73, 309 75 C 309 77.2, 307.2 78, 305 78 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 296 74 L 298 72 L 300 74 M 304 74 L 302 76 L 300 74" fill="none" stroke="#67C84A" strokeWidth="1.2" />
        </HexNode>

        {/* Left Node 1 (Top-Left): Global Financial Network */}
        <HexNode cx={85} cy={95} r={25} stroke="#00D2D4">
          <circle cx={85} cy={95} r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <ellipse cx={85} cy={95} rx="5" ry="10" fill="none" stroke="#FFFFFF" strokeWidth="1.1" />
          <line x1="75" y1="95" x2="95" y2="95" stroke="#FFFFFF" strokeWidth="1.1" />
        </HexNode>

        {/* Left Node 2 (Mid-Left): User KYC Verification */}
        <HexNode cx={140} cy={145} r={24} stroke="#67C84A" glow>
          <circle cx={140} cy={140} r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 132 153 C 132 148, 135.5 147, 140 147 C 144.5 147, 148 148, 148 153" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
        </HexNode>

        {/* Left Node 3 (Bottom-Left): Bank Vault Safe */}
        <HexNode cx={115} cy={225} r={25} stroke="#00D2D4">
          <rect x="106" y="217" width="18" height="16" rx="2.5" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="115" cy="225" r="4.5" fill="none" stroke="#67C84A" strokeWidth="1.2" />
          <circle cx="115" cy="225" r="1.5" fill="#67C84A" />
          <line x1="110.5" y1="225" x2="119.5" y2="225" stroke="#67C84A" strokeWidth="1.1" />
        </HexNode>

        {/* Left Node 4 (Bottom-Center-Left): Location Pin */}
        <HexNode cx={195} cy={275} r={24} stroke="#00D2D4">
          <path d="M 195 267 C 191.5 267, 189 269.5, 189 273 C 189 277, 195 283, 195 283 C 195 283, 201 277, 201 273 C 201 269.5, 198.5 267, 195 267 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="195" cy="272" r="2" fill="#67C84A" />
        </HexNode>

        {/* Right Node 1 (Top-Right): AI Assistant */}
        <HexNode cx={515} cy={95} r={25} stroke="#00D2D4">
          <rect x="507" y="88" width="16" height="14" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="512" cy="94" r="1.5" fill="#67C84A" />
          <circle cx="518" cy="94" r="1.5" fill="#67C84A" />
          <path d="M 504 94 C 504 92, 506 90, 507 90" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M 526 94 C 526 92, 524 90, 523 90" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
        </HexNode>

        {/* Right Node 2 (Mid-Top-Right): Banking Institution */}
        <HexNode cx={460} cy={145} r={25} stroke="#67C84A" glow>
          <polygon points="460,135 448,141 472,141" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <line x1="452" y1="143" x2="452" y2="152" stroke="#FFFFFF" strokeWidth="1.3" />
          <line x1="460" y1="143" x2="460" y2="152" stroke="#FFFFFF" strokeWidth="1.3" />
          <line x1="468" y1="143" x2="468" y2="152" stroke="#FFFFFF" strokeWidth="1.3" />
          <line x1="446" y1="154" x2="474" y2="154" stroke="#FFFFFF" strokeWidth="1.4" />
        </HexNode>

        {/* Right Node 3 (Mid-Bottom-Right): Security Padlock */}
        <HexNode cx={485} cy={225} r={25} stroke="#00D2D4" glow>
          <rect x="477" y="221" width="16" height="12" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 481 221 V 216 C 481 213.5, 483 212, 485 212 C 487 212, 489 213.5, 489 216 V 221" fill="none" stroke="#67C84A" strokeWidth="1.3" />
          <circle cx="485" cy="226" r="1.5" fill="#67C84A" />
        </HexNode>

        {/* Right Node 4 (Bottom-Center-Right): Mobile Banking */}
        <HexNode cx={405} cy={275} r={24} stroke="#00D2D4">
          <rect x="397" y="265" width="16" height="22" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="405" cy="282" r="1.2" fill="#67C84A" />
          <line x1="401" y1="268" x2="409" y2="268" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
        </HexNode>

        {/* Bottom Node: Financial Growth & Analytics */}
        <HexNode cx={300} cy={275} r={24} stroke="#67C84A" glow>
          <path d="M 290 283 H 310" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="292" y="275" width="3" height="6" fill="#67C84A" rx="0.5" />
          <rect x="298.5" y="270" width="3" height="11" fill="#00D2D4" rx="0.5" />
          <rect x="305" y="265" width="3" height="16" fill="#67C84A" rx="0.5" />
          <path d="M 292 272 L 298.5 267 L 305 262" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </HexNode>

        {/* Central BFSI Hero Badge */}
        <CentralHeroBadge
          title="BFSI"
          subtitle="AML · FINTECH · SEC"
          titleFontSize={22}
          subtitleFontSize={9.5}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 02. HEALTHCARE & LIFE SCIENCES
// =========================================================================
export const HealthcareIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="healthcare" industryName="Healthcare & Life Sciences">
      <g>
        {/* Direct Straight Connector Lines: Radiating straight from each satellite node to the center circle */}
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          {/* Left Satellites: Straight radial lines */}
          <line x1="90" y1="180" x2="246" y2="180" />
          <line x1="140" y1="100" x2="252" y2="156" />
          <line x1="140" y1="260" x2="252" y2="204" />
          <line x1="220" y1="70" x2="268" y2="136" />
          <line x1="220" y1="290" x2="268" y2="224" />

          {/* Right Satellites: Straight radial lines */}
          <line x1="510" y1="180" x2="354" y2="180" />
          <line x1="460" y1="100" x2="348" y2="156" />
          <line x1="460" y1="260" x2="348" y2="204" />
          <line x1="380" y1="70" x2="332" y2="136" />
          <line x1="380" y1="290" x2="332" y2="224" />
        </g>

        {/* Terminal Connection Dots on Center Circle Perimeter */}
        {[
          // Left contact points on circle perimeter (r=54)
          [246, 180],
          [252, 156],
          [252, 204],
          [268, 136],
          [268, 224],
          // Right contact points on circle perimeter (r=54)
          [354, 180],
          [348, 156],
          [348, 204],
          [332, 136],
          [332, 224]
        ].map(([x, y], idx) => (
          <g key={idx}>
            <circle cx={x} cy={y} r="3.5" fill="#00D2D4" opacity="0.4" />
            <circle cx={x} cy={y} r="1.8" fill="#FFFFFF" />
          </g>
        ))}

        {/* Left Satellites: Dual-Color Cyan & Green Ring Outline */}
        <CircleNode cx={90} cy={180} r={24} stroke="url(#healthcare-node-stroke-grad)" glow>
          <path d="M 78 180 H 83 L 86 173 L 90 187 L 94 170 L 98 184 L 100 180 H 104" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </CircleNode>

        <CircleNode cx={140} cy={100} r={25} stroke="url(#healthcare-node-stroke-grad)" glow>
          <path d="M 132 93 V 101 C 132 105, 135 108, 139 108 C 143 108, 146 105, 146 101 V 93" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M 139 108 V 111 C 139 113, 142 114, 145 114" fill="none" stroke="#67C84A" strokeWidth="1.3" />
          <circle cx="147" cy="114" r="2.5" fill="#67C84A" />
        </CircleNode>

        <CircleNode cx={220} cy={70} r={24} stroke="url(#healthcare-node-stroke-grad)" glow>
          <g transform="translate(220, 70) rotate(-45)">
            <rect x="-3" y="-8" width="6" height="14" rx="1.5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
            <line x1="0" y1="-8" x2="0" y2="-13" stroke="#FFFFFF" strokeWidth="1.3" />
            <line x1="0" y1="6" x2="0" y2="12" stroke="#67C84A" strokeWidth="1.3" />
            <line x1="-5" y1="-13" x2="5" y2="-13" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </CircleNode>

        <CircleNode cx={140} cy={260} r={25} stroke="url(#healthcare-node-stroke-grad)" glow>
          <rect x="129" y="251" width="22" height="18" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 136 251 V 248 C 136 247, 137 246, 138 246 H 142 C 143 246, 144 247, 144 248 V 251" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M 137 260 H 143 M 140 257 V 263" stroke="#67C84A" strokeWidth="1.4" strokeLinecap="round" />
        </CircleNode>

        <CircleNode cx={220} cy={290} r={24} stroke="url(#healthcare-node-stroke-grad)" glow>
          <path d="M 217 280 H 223 M 218 280 V 285 L 211 298 C 210 300, 212 302, 215 302 H 225 C 228 302, 230 300, 229 298 L 222 285 V 280" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="218" cy="295" r="1.5" fill="#67C84A" />
          <circle cx="223" cy="293" r="1" fill="#67C84A" />
        </CircleNode>

        {/* Right Satellites: Dual-Color Cyan & Green Ring Outline */}
        <CircleNode cx={510} cy={180} r={24} stroke="url(#healthcare-node-stroke-rev)" glow>
          <g transform="translate(510, 180) rotate(35)">
            <rect x="-6" y="-12" width="12" height="24" rx="6" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
            <line x1="-6" y1="0" x2="6" y2="0" stroke="#67C84A" strokeWidth="1.3" />
          </g>
        </CircleNode>

        <CircleNode cx={460} cy={100} r={25} stroke="url(#healthcare-node-stroke-rev)" glow>
          <g transform="translate(460, 100) rotate(45)">
            <rect x="-6" y="-14" width="12" height="28" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
            <circle cx="0" cy="-2" r="1" fill="#67C84A" />
            <circle cx="0" cy="2" r="1" fill="#67C84A" />
          </g>
        </CircleNode>

        <CircleNode cx={380} cy={70} r={24} stroke="url(#healthcare-node-stroke-rev)" glow>
          <circle cx="380" cy="70" r="12" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 376 64 V 76 M 384 64 V 76 M 376 70 H 384" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </CircleNode>

        <CircleNode cx={460} cy={260} r={25} stroke="url(#healthcare-node-stroke-rev)" glow>
          <rect x="450" y="250" width="20" height="24" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 456 250 V 247 H 464 V 250" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="454" y1="256" x2="466" y2="256" stroke="#FFFFFF" strokeWidth="1.1" />
          <line x1="454" y1="261" x2="463" y2="261" stroke="rgba(255,255,255,0.6)" strokeWidth="1.1" />
          <line x1="454" y1="266" x2="466" y2="266" stroke="#67C84A" strokeWidth="1.2" />
        </CircleNode>

        <CircleNode cx={380} cy={290} r={24} stroke="url(#healthcare-node-stroke-rev)" glow>
          <path d="M 374 280 Q 380 290, 386 280 M 374 300 Q 380 290, 386 300" stroke="#FFFFFF" strokeWidth="1.3" fill="none" />
          <line x1="375" y1="284" x2="385" y2="284" stroke="#67C84A" strokeWidth="1.2" />
          <line x1="375" y1="296" x2="385" y2="296" stroke="#67C84A" strokeWidth="1.2" />
          <circle cx="380" cy="290" r="1.5" fill="#67C84A" />
        </CircleNode>

        {/* Central HUD Medical Cross Scope */}
        <g transform="translate(300, 180)">
          <circle cx="0" cy="0" r="76" fill="none" stroke="rgba(0, 210, 212, 0.22)" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="0" cy="0" r="64" fill="none" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="54" fill="rgba(0, 210, 212, 0.08)" stroke="#00D2D4" strokeWidth="1.6" strokeDasharray="14 4" />
          
          <circle cx="0" cy="0" r="42" fill="rgba(0, 14, 38, 0.94)" stroke="#67C84A" strokeWidth="2.4" />
          <circle cx="0" cy="0" r="35" fill="none" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />

          <path
            d="M -7 -22 H 7 V -7 H 22 V 7 H 7 V 22 H -7 V 7 H -22 V -7 H -7 Z"
            fill="rgba(0, 210, 212, 0.35)"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
            style={{ filter: 'drop-shadow(0 0 8px rgba(0, 210, 212, 0.9))' }}
          />
          <circle cx="0" cy="0" r="3" fill="#67C84A" />
        </g>
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 03. PHARMACEUTICALS
// =========================================================================
export const PharmaIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="pharma" industryName="Pharmaceuticals">
      <g>
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        {[[180, 160], [215, 160], [180, 190], [215, 190], [420, 160], [385, 160], [420, 190], [385, 190]].map(([x, y], idx) => (
          <circle key={idx} cx={x} cy={y} r="2.5" fill="#00D2D4" />
        ))}

        <HexNode cx={90} cy={100} r={25} stroke="#00D2D4" glow>
          <path d="M 86 92 V 102 M 83 92 H 89 M 93 96 C 96 99, 96 104, 91 106 H 84 M 80 108 H 100" stroke="#FFFFFF" strokeWidth="1.3" fill="none" />
        </HexNode>

        <HexNode cx={120} cy={220} r={25} stroke="#67C84A">
          <polygon points="120,211 127,215 127,225 120,229 113,225 113,215" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="120" cy="220" r="3.5" fill="none" stroke="#67C84A" strokeWidth="1" />
        </HexNode>

        <HexNode cx={210} cy={280} r={24} stroke="#00D2D4">
          <circle cx="207" cy="277" r="5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="211" y1="281" x2="217" y2="287" stroke="#67C84A" strokeWidth="1.4" />
        </HexNode>

        <HexNode cx={300} cy={70} r={24} stroke="#67C84A" glow>
          <path d="M 294 62 Q 300 70, 306 62 M 294 78 Q 300 70, 306 78" stroke="#FFFFFF" strokeWidth="1.3" fill="none" />
          <line x1="295" y1="65" x2="305" y2="65" stroke="#67C84A" strokeWidth="1" />
          <line x1="295" y1="75" x2="305" y2="75" stroke="#67C84A" strokeWidth="1" />
        </HexNode>

        <HexNode cx={510} cy={100} r={25} stroke="#00D2D4">
          <g transform="translate(510, 100) rotate(45)">
            <rect x="-5" y="-11" width="10" height="22" rx="5" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
            <line x1="-5" y1="0" x2="5" y2="0" stroke="#67C84A" strokeWidth="1.2" />
          </g>
        </HexNode>

        <HexNode cx={480} cy={220} r={25} stroke="#67C84A" glow>
          <circle cx={480} cy={220} r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeDasharray="3 2" />
          <path d="M 476 220 L 479 223 L 485 217" stroke="#67C84A" strokeWidth="1.4" fill="none" />
        </HexNode>

        <HexNode cx={390} cy={280} r={24} stroke="#00D2D4">
          <rect x="382" y="271" width="16" height="20" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="385" y1="276" x2="395" y2="276" stroke="#67C84A" strokeWidth="1.2" />
          <line x1="385" y1="281" x2="392" y2="281" stroke="#FFFFFF" strokeWidth="1" />
        </HexNode>

        <CentralHeroBadge
          title="PHARMA"
          subtitle="GxP · 21 CFR 11 · RAG"
          titleFontSize={19}
          subtitleFontSize={9}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 04. AUTOMOTIVE & MANUFACTURING
// =========================================================================
export const AutomotiveIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="automotive" industryName="Automotive & Manufacturing">
      <g>
        {/* Base Circuit Conduits */}
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        {/* Animated Circuit Pulse Overlay (Flowing Data Pulses) */}
        <g stroke="#00D2D4" strokeWidth="1.5" fill="none" opacity="0.8" className="cyber-circuit-flowing">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        {/* Pulsing Intersection Junction Dots */}
        {[
          [180, 160], [215, 160], [180, 190], [215, 190], [260, 220],
          [300, 135], [420, 160], [385, 160], [420, 190], [385, 190], [340, 220]
        ].map(([x, y], idx) => (
          <g key={idx}>
            <circle cx={x} cy={y} r="3.2" fill="#00D2D4" opacity="0.35" />
            <circle cx={x} cy={y} r="1.6" fill="#FFFFFF">
              <animate
                attributeName="r"
                values="1.2;2.2;1.2"
                dur="2s"
                repeatCount="indefinite"
                begin={`${(idx * 0.18).toFixed(1)}s`}
              />
            </circle>
          </g>
        ))}

        {/* 1. Top-Left: Precision Machinery & Industrial Automation */}
        <HexNode cx={90} cy={100} r={26} stroke="#00D2D4" glow>
          <g transform="translate(80, 90)">
            <Cog size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 2. Mid-Left: Smart Manufacturing Plant & Assembly Line */}
        <HexNode cx={120} cy={220} r={26} stroke="#67C84A" glow>
          <g transform="translate(110, 210)">
            <Factory size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 3. Bottom-Left: Maintenance, Tooling, & Service Operations */}
        <HexNode cx={210} cy={280} r={25} stroke="#00D2D4" glow>
          <g transform="translate(200, 270)">
            <Wrench size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 4. Top-Center: Electric Powertrain & EV Battery Architecture */}
        <HexNode cx={300} cy={70} r={25} stroke="#67C84A" glow>
          <g transform="translate(290, 60)">
            <Zap size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 5. Top-Right: Vehicle Engineering & Connected Mobility */}
        <HexNode cx={510} cy={100} r={26} stroke="#00D2D4" glow>
          <g transform="translate(500, 90)">
            <Car size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 6. Mid-Right: ISO 9001 Quality & Functional Safety Compliance */}
        <HexNode cx={480} cy={220} r={26} stroke="#67C84A" glow>
          <g transform="translate(470, 210)">
            <ShieldCheck size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 7. Bottom-Right: Real-Time Telemetry & Digital Diagnostics */}
        <HexNode cx={390} cy={280} r={25} stroke="#00D2D4" glow>
          <g transform="translate(380, 270)">
            <Gauge size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        <CentralHeroBadge
          title="AUTO & MFG"
          subtitle="DMS · EV · ISO 9001"
          titleFontSize={18}
          subtitleFontSize={9.2}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 05. TECHNOLOGY & SOFTWARE
// =========================================================================
export const TechnologyIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="tech" industryName="Technology & Software">
      <g>
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        <HexNode cx={90} cy={100} r={25} stroke="#00D2D4" glow>
          {/* Code Terminal Syntax */}
          <path d="M 85 94 L 80 100 L 85 106 M 95 94 L 100 100 L 95 106 M 91 93 L 88 107" stroke="#FFFFFF" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </HexNode>

        <HexNode cx={120} cy={220} r={25} stroke="#67C84A">
          <circle cx="114" cy="216" r="3" fill="#67C84A" />
          <circle cx="126" cy="216" r="3" fill="#00D2D4" />
          <circle cx="120" cy="226" r="3" fill="#FFFFFF" />
          <line x1="114" y1="216" x2="126" y2="216" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <line x1="114" y1="216" x2="120" y2="226" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <line x1="126" y1="216" x2="120" y2="226" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        </HexNode>

        <HexNode cx={210} cy={280} r={24} stroke="#00D2D4">
          <ellipse cx="210" cy="274" rx="8" ry="3" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M 202 274 V 284 C 202 287, 218 287, 218 284 V 274" fill="none" stroke="#67C84A" strokeWidth="1.2" />
        </HexNode>

        <HexNode cx={300} cy={70} r={24} stroke="#67C84A" glow>
          <path d="M 292 74 C 290 74, 288 72, 288 70 C 288 67.5, 290 65.5, 292.5 65.5 C 293.2 63, 295.5 61, 298.5 61 C 302 61, 305 63.5, 305.5 67 C 307.5 67.5, 309 69, 309 71 C 309 73.2, 307.2 74, 305 74 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
        </HexNode>

        <HexNode cx={510} cy={100} r={25} stroke="#00D2D4">
          <circle cx="510" cy="100" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 506 100 L 509 103 L 515 97" stroke="#67C84A" strokeWidth="1.4" fill="none" />
        </HexNode>

        <HexNode cx={480} cy={220} r={25} stroke="#67C84A" glow>
          <rect x="472" y="215" width="16" height="12" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 476 215 V 211 C 476 208.5, 484 208.5, 484 211 V 215" stroke="#67C84A" strokeWidth="1.3" fill="none" />
        </HexNode>

        <HexNode cx={390} cy={280} r={24} stroke="#00D2D4">
          <rect x="383" y="272" width="14" height="18" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="390" cy="286" r="1" fill="#67C84A" />
        </HexNode>

        <CentralHeroBadge
          title="TECH & SAAS"
          subtitle="CLOUD · CI/CD · API"
          titleFontSize={18}
          subtitleFontSize={9.2}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 06. EDUCATION & EDTECH
// =========================================================================
export const EducationIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="education" industryName="Education & EdTech">
      <g>
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        <HexNode cx={90} cy={100} r={25} stroke="#00D2D4" glow>
          {/* Graduation Mortarboard */}
          <polygon points="90,92 78,98 90,104 102,98" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 82 101 V 107 C 82 110, 98 110, 98 107 V 101" stroke="#67C84A" strokeWidth="1.3" fill="none" />
          <line x1="102" y1="98" x2="102" y2="105" stroke="#FFFFFF" strokeWidth="1.1" />
        </HexNode>

        <HexNode cx={120} cy={220} r={25} stroke="#67C84A">
          <circle cx="120" cy="214" r="3" fill="#67C84A" />
          <circle cx="114" cy="226" r="2.5" fill="#00D2D4" />
          <circle cx="126" cy="226" r="2.5" fill="#00D2D4" />
          <line x1="120" y1="217" x2="114" y2="223" stroke="#FFFFFF" strokeWidth="1.1" />
          <line x1="120" y1="217" x2="126" y2="223" stroke="#FFFFFF" strokeWidth="1.1" />
        </HexNode>

        <HexNode cx={210} cy={280} r={24} stroke="#00D2D4">
          <rect x="202" y="272" width="16" height="16" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="205" y1="280" x2="215" y2="280" stroke="#67C84A" strokeWidth="1.2" />
        </HexNode>

        <HexNode cx={300} cy={70} r={24} stroke="#67C84A" glow>
          <circle cx="300" cy="70" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeDasharray="4 2" />
          <circle cx="300" cy="70" r="4" fill="#67C84A" />
        </HexNode>

        <HexNode cx={510} cy={100} r={25} stroke="#00D2D4">
          <rect x="502" y="92" width="16" height="16" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <polygon points="508,97 514,100 508,103" fill="#67C84A" />
        </HexNode>

        <HexNode cx={480} cy={220} r={25} stroke="#67C84A" glow>
          <circle cx="480" cy="217" r="6" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 477 222 L 475 229 L 480 226 L 485 229 L 483 222" stroke="#67C84A" strokeWidth="1.2" fill="none" />
        </HexNode>

        <HexNode cx={390} cy={280} r={24} stroke="#00D2D4">
          <rect x="382" y="272" width="16" height="14" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="390" cy="282" r="1" fill="#67C84A" />
        </HexNode>

        {/* Central EdTech Hub Badge with Perfect Non-Overlapping Spacing */}
        <CentralHeroBadge
          title="EDTECH & LMS"
          subtitle="LTI 1.3 · MOODLE · STEM"
          titleFontSize={17}
          subtitleFontSize={9}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 07. RETAIL & CONSUMER
// =========================================================================
export const RetailIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="retail" industryName="Retail & Consumer">
      <g>
        {/* Base Circuit Conduits */}
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        {/* Animated Circuit Pulse Overlay (Flowing Data Pulses) */}
        <g stroke="#00D2D4" strokeWidth="1.5" fill="none" opacity="0.8" className="cyber-circuit-flowing">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        {/* Pulsing Intersection Junction Dots */}
        {[
          [180, 160], [215, 160], [180, 190], [215, 190], [260, 220],
          [300, 135], [420, 160], [385, 160], [420, 190], [385, 190], [340, 220]
        ].map(([x, y], idx) => (
          <g key={idx}>
            <circle cx={x} cy={y} r="3.2" fill="#00D2D4" opacity="0.35" />
            <circle cx={x} cy={y} r="1.6" fill="#FFFFFF">
              <animate
                attributeName="r"
                values="1.2;2.2;1.2"
                dur="2s"
                repeatCount="indefinite"
                begin={`${(idx * 0.18).toFixed(1)}s`}
              />
            </circle>
          </g>
        ))}

        {/* 1. Top-Left: Digital Merchandising & E-Commerce */}
        <HexNode cx={90} cy={100} r={26} stroke="#00D2D4" glow>
          <g transform="translate(80, 90)">
            <ShoppingBag size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 2. Mid-Left: Physical Retail Stores & Omnichannel Branches */}
        <HexNode cx={120} cy={220} r={26} stroke="#67C84A" glow>
          <g transform="translate(110, 210)">
            <Store size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 3. Bottom-Left: POS Inventory & Barcode Tracking */}
        <HexNode cx={210} cy={280} r={25} stroke="#00D2D4" glow>
          <g transform="translate(200, 270)">
            <Barcode size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 4. Top-Center: Consumer Mobile App & In-Store Associate PWA */}
        <HexNode cx={300} cy={70} r={25} stroke="#67C84A" glow>
          <g transform="translate(290, 60)">
            <Smartphone size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 5. Top-Right: Online Shopping Cart & Checkout Funnel */}
        <HexNode cx={510} cy={100} r={26} stroke="#00D2D4" glow>
          <g transform="translate(500, 90)">
            <ShoppingCart size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 6. Mid-Right: Secure Payments & Point of Sale Gateway */}
        <HexNode cx={480} cy={220} r={26} stroke="#67C84A" glow>
          <g transform="translate(470, 210)">
            <CreditCard size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 7. Bottom-Right: Sales Velocity & Consumer Analytics */}
        <HexNode cx={390} cy={280} r={25} stroke="#00D2D4" glow>
          <g transform="translate(380, 270)">
            <TrendingUp size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        <CentralHeroBadge
          title="RETAIL & POS"
          subtitle="OMNICHANNEL · PWA"
          titleFontSize={18}
          subtitleFontSize={9.2}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 08. LOGISTICS & SUPPLY CHAIN
// =========================================================================
export const LogisticsIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="logistics" industryName="Logistics & Supply Chain">
      <g>
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        <HexNode cx={90} cy={100} r={25} stroke="#00D2D4" glow>
          {/* Freight Cargo Semi-Truck */}
          <rect x="80" y="94" width="14" height="10" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <path d="M 94 98 H 98 V 104 H 94 Z" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="84" cy="106" r="2" fill="#67C84A" />
          <circle cx="94" cy="106" r="2" fill="#67C84A" />
        </HexNode>

        <HexNode cx={120} cy={220} r={25} stroke="#67C84A">
          <polygon points="120,211 110,217 130,217" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
          <rect x="112" y="217" width="16" height="12" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
        </HexNode>

        <HexNode cx={210} cy={280} r={24} stroke="#00D2D4">
          <path d="M 204 284 H 216 M 206 284 V 275 H 211 V 284" stroke="#67C84A" strokeWidth="1.3" />
        </HexNode>

        <HexNode cx={300} cy={70} r={24} stroke="#67C84A" glow>
          <path d="M 300 62 C 296.5 62, 294 64.5, 294 68 C 294 72, 300 78, 300 78 C 300 78, 306 72, 306 68 C 306 64.5, 303.5 62, 300 62 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <circle cx="300" cy="67" r="2" fill="#67C84A" />
        </HexNode>

        <HexNode cx={510} cy={100} r={25} stroke="#00D2D4">
          <path d="M 500 102 L 504 108 H 516 L 520 102 Z" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <rect x="506" y="96" width="8" height="6" fill="none" stroke="#67C84A" strokeWidth="1.2" />
        </HexNode>

        <HexNode cx={480} cy={220} r={25} stroke="#67C84A" glow>
          <path d="M 480 212 L 489 216 V 224 C 489 229, 480 233, 480 233 C 480 233, 471 229, 471 224 V 216 Z" fill="none" stroke="#67C84A" strokeWidth="1.3" />
        </HexNode>

        <HexNode cx={390} cy={280} r={24} stroke="#00D2D4">
          <path d="M 383 274 V 286 M 386 274 V 286 M 390 274 V 286 M 394 274 V 286 M 397 274 V 286" stroke="#FFFFFF" strokeWidth="1.2" />
        </HexNode>

        <CentralHeroBadge
          title="SUPPLY CHAIN"
          subtitle="FLEET · OSHA · WMS"
          titleFontSize={16.5}
          subtitleFontSize={9.2}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 09. ENERGY & UTILITIES
// =========================================================================
export const EnergyIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="energy" industryName="Energy & Utilities">
      <g>
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        <HexNode cx={90} cy={100} r={25} stroke="#00D2D4" glow>
          {/* High-Voltage Grid Pylon */}
          <polygon points="90,90 84,110 96,110" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
          <line x1="82" y1="96" x2="98" y2="96" stroke="#67C84A" strokeWidth="1.2" />
        </HexNode>

        <HexNode cx={120} cy={220} r={25} stroke="#67C84A">
          <path d="M 121 211 L 115 220 H 122 L 118 229" stroke="#FFFFFF" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        </HexNode>

        <HexNode cx={210} cy={280} r={24} stroke="#00D2D4">
          <circle cx="210" cy="280" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="210" y1="280" x2="216" y2="274" stroke="#67C84A" strokeWidth="1.3" />
        </HexNode>

        <HexNode cx={300} cy={70} r={24} stroke="#67C84A" glow>
          <circle cx="300" cy="70" r="2.5" fill="#FFFFFF" />
          <line x1="300" y1="70" x2="300" y2="60" stroke="#67C84A" strokeWidth="1.3" />
          <line x1="300" y1="70" x2="309" y2="75" stroke="#67C84A" strokeWidth="1.3" />
          <line x1="300" y1="70" x2="291" y2="75" stroke="#67C84A" strokeWidth="1.3" />
        </HexNode>

        <HexNode cx={510} cy={100} r={25} stroke="#00D2D4">
          <circle cx="506" cy="100" r="6" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="514" cy="100" r="6" fill="none" stroke="#67C84A" strokeWidth="1.2" />
        </HexNode>

        <HexNode cx={480} cy={220} r={25} stroke="#67C84A" glow>
          <rect x="472" y="215" width="16" height="12" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M 476 215 V 211 C 476 208.5, 484 208.5, 484 211 V 215" stroke="#67C84A" strokeWidth="1.3" fill="none" />
        </HexNode>

        <HexNode cx={390} cy={280} r={24} stroke="#00D2D4">
          <circle cx="390" cy="280" r="9" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="390" cy="280" r="3" fill="#67C84A" />
        </HexNode>

        <CentralHeroBadge
          title="ENERGY & GRID"
          subtitle="SCADA · NERC · LOTO"
          titleFontSize={17}
          subtitleFontSize={9.2}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 10. PROFESSIONAL SERVICES
// =========================================================================
export const ProfessionalServicesIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="professional" industryName="Professional Services">
      <g>
        {/* Base Circuit Conduits */}
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        {/* Animated Circuit Pulse Overlay (Flowing Data Pulses) */}
        <g stroke="#00D2D4" strokeWidth="1.5" fill="none" opacity="0.8" className="cyber-circuit-flowing">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        {/* Pulsing Intersection Junction Dots */}
        {[
          [180, 160], [215, 160], [180, 190], [215, 190], [260, 220],
          [300, 135], [420, 160], [385, 160], [420, 190], [385, 190], [340, 220]
        ].map(([x, y], idx) => (
          <g key={idx}>
            <circle cx={x} cy={y} r="3.2" fill="#00D2D4" opacity="0.35" />
            <circle cx={x} cy={y} r="1.6" fill="#FFFFFF">
              <animate
                attributeName="r"
                values="1.2;2.2;1.2"
                dur="2s"
                repeatCount="indefinite"
                begin={`${(idx * 0.18).toFixed(1)}s`}
              />
            </circle>
          </g>
        ))}

        {/* 1. Top-Left: Advisory Consulting & Talent Teams */}
        <HexNode cx={90} cy={100} r={26} stroke="#00D2D4" glow>
          <g transform="translate(80, 90)">
            <Users size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 2. Mid-Left: Corporate Practice & Management Consulting */}
        <HexNode cx={120} cy={220} r={26} stroke="#67C84A" glow>
          <g transform="translate(110, 210)">
            <Briefcase size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 3. Bottom-Left: Corporate Academy & Professional Certification */}
        <HexNode cx={210} cy={280} r={25} stroke="#00D2D4" glow>
          <g transform="translate(200, 270)">
            <Award size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 4. Top-Center: Global Engagements & International Delivery */}
        <HexNode cx={300} cy={70} r={25} stroke="#67C84A" glow>
          <g transform="translate(290, 60)">
            <Globe size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 5. Top-Right: Strategic Business Growth & Advisory Impact */}
        <HexNode cx={510} cy={100} r={26} stroke="#00D2D4" glow>
          <g transform="translate(500, 90)">
            <TrendingUp size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 6. Mid-Right: Governance, Audit & Compliance Verification */}
        <HexNode cx={480} cy={220} r={26} stroke="#67C84A" glow>
          <g transform="translate(470, 210)">
            <FileCheck size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 7. Bottom-Right: Client Collaboration & Enterprise Partnerships */}
        <HexNode cx={390} cy={280} r={25} stroke="#00D2D4" glow>
          <g transform="translate(380, 270)">
            <Handshake size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        <CentralHeroBadge
          title="CONSULTING"
          subtitle="TRAINING · ACADEMY"
          titleFontSize={17}
          subtitleFontSize={9}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 11. AVIATION, AEROSPACE, & DEFENSE
// =========================================================================
export const AviationIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="aviation" industryName="Aviation, Aerospace, & Defense">
      <g>
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        <HexNode cx={90} cy={100} r={25} stroke="#00D2D4" glow>
          {/* Aircraft Jet Silhouette */}
          <path d="M 90 88 V 112 M 78 98 H 102 M 84 110 H 96" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
        </HexNode>

        <HexNode cx={120} cy={220} r={25} stroke="#67C84A">
          <circle cx="120" cy="220" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="120" y1="220" x2="127" y2="213" stroke="#67C84A" strokeWidth="1.4" />
        </HexNode>

        <HexNode cx={210} cy={280} r={24} stroke="#00D2D4">
          <polygon points="210,272 213,280 210,288 207,280" stroke="#67C84A" strokeWidth="1.3" fill="none" />
        </HexNode>

        <HexNode cx={300} cy={70} r={24} stroke="#67C84A" glow>
          <rect x="296" y="66" width="8" height="8" rx="1" fill="#FFFFFF" />
          <line x1="289" y1="67" x2="296" y2="70" stroke="#67C84A" strokeWidth="1.2" />
          <line x1="304" y1="70" x2="311" y2="67" stroke="#67C84A" strokeWidth="1.2" />
        </HexNode>

        <HexNode cx={510} cy={100} r={25} stroke="#00D2D4">
          <circle cx="510" cy="100" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="504" y1="100" x2="516" y2="100" stroke="#67C84A" strokeWidth="1.4" />
          <polygon points="510,94 513,98 507,98" fill="#FFFFFF" />
        </HexNode>

        <HexNode cx={480} cy={220} r={25} stroke="#67C84A" glow>
          <path d="M 480 212 L 489 216 V 224 C 489 229, 480 233, 480 233 C 480 233, 471 229, 471 224 V 216 Z" fill="none" stroke="#67C84A" strokeWidth="1.3" />
        </HexNode>

        <HexNode cx={390} cy={280} r={24} stroke="#00D2D4">
          <rect x="382" y="272" width="16" height="14" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="390" cy="282" r="1" fill="#67C84A" />
        </HexNode>

        <CentralHeroBadge
          title="AEROSPACE"
          subtitle="AVIONICS · FAA · EFB"
          titleFontSize={18}
          subtitleFontSize={9.2}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// 12. REAL ESTATE, CONSTRUCTION, & INFRASTRUCTURE
// =========================================================================
export const InfrastructureIndustryIllustration: React.FC = () => {
  return (
    <SharedIllustrationFrame id="infrastructure" industryName="Real Estate, Construction, & Infrastructure">
      <g>
        {/* Base Circuit Conduits */}
        <g stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" fill="none">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        {/* Animated Circuit Pulse Overlay (Flowing Data Pulses) */}
        <g stroke="#00D2D4" strokeWidth="1.5" fill="none" opacity="0.8" className="cyber-circuit-flowing">
          <path d="M 90 100 H 180 V 160 H 215" />
          <path d="M 120 220 H 180 V 190 H 215" />
          <path d="M 210 280 H 260 V 220" />
          <path d="M 300 70 V 135" />
          <path d="M 510 100 H 420 V 160 H 385" />
          <path d="M 480 220 H 420 V 190 H 385" />
          <path d="M 390 280 H 340 V 220" />
        </g>

        {/* Pulsing Intersection Junction Dots */}
        {[
          [180, 160], [215, 160], [180, 190], [215, 190], [260, 220],
          [300, 135], [420, 160], [385, 160], [420, 190], [385, 190], [340, 220]
        ].map(([x, y], idx) => (
          <g key={idx}>
            <circle cx={x} cy={y} r="3.2" fill="#00D2D4" opacity="0.35" />
            <circle cx={x} cy={y} r="1.6" fill="#FFFFFF">
              <animate
                attributeName="r"
                values="1.2;2.2;1.2"
                dur="2s"
                repeatCount="indefinite"
                begin={`${(idx * 0.18).toFixed(1)}s`}
              />
            </circle>
          </g>
        ))}

        {/* 1. Top-Left: Commercial Real Estate & High-Rise Towers */}
        <HexNode cx={90} cy={100} r={26} stroke="#00D2D4" glow>
          <g transform="translate(80, 90)">
            <Building2 size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 2. Mid-Left: BIM Architectural Blueprint & Drafting Geometry */}
        <HexNode cx={120} cy={220} r={26} stroke="#67C84A" glow>
          <g transform="translate(110, 210)">
            <Compass size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 3. Bottom-Left: Jobsite Construction Crew & OSHA Safety Helmet */}
        <HexNode cx={210} cy={280} r={25} stroke="#00D2D4" glow>
          <g transform="translate(200, 270)">
            <HardHat size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 4. Top-Center: Smart Building IoT & Telemetry Sensor */}
        <HexNode cx={300} cy={70} r={25} stroke="#67C84A" glow>
          <g transform="translate(290, 60)">
            <Wifi size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 5. Top-Right: Commercial Property Leasing & Asset Acquisition Key */}
        <HexNode cx={510} cy={100} r={26} stroke="#00D2D4" glow>
          <g transform="translate(500, 90)">
            <KeyRound size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 6. Mid-Right: Jobsite Safety Audit & Compliance Shield */}
        <HexNode cx={480} cy={220} r={26} stroke="#67C84A" glow>
          <g transform="translate(470, 210)">
            <ShieldCheck size={20} color="#67C84A" strokeWidth={1.9} />
          </g>
        </HexNode>

        {/* 7. Bottom-Right: Residential Property & Community Development */}
        <HexNode cx={390} cy={280} r={25} stroke="#00D2D4" glow>
          <g transform="translate(380, 270)">
            <Home size={20} color="#00D2D4" strokeWidth={1.9} />
          </g>
        </HexNode>

        <CentralHeroBadge
          title="INFRASTRUCTURE"
          subtitle="BIM · SMART IOT · OSHA"
          titleFontSize={15}
          subtitleFontSize={8.8}
        />
      </g>
    </SharedIllustrationFrame>
  );
};

// =========================================================================
// MAIN DISPATCHER COMPONENT
// =========================================================================
export interface IndustryHeroGraphicProps {
  industryId: string;
  industryName?: string;
  className?: string;
}

export const IndustryHeroGraphic: React.FC<IndustryHeroGraphicProps> = ({
  industryId,
  industryName = 'Industry Architecture',
  className = ''
}) => {
  const renderIllustration = () => {
    switch (industryId) {
      case 'bfsi':
        return <BFSIIndustryIllustration />;
      case 'healthcare-life-sciences':
        return <HealthcareIndustryIllustration />;
      case 'pharmaceuticals':
        return <PharmaIndustryIllustration />;
      case 'automotive-manufacturing':
        return <AutomotiveIndustryIllustration />;
      case 'technology-software':
        return <TechnologyIndustryIllustration />;
      case 'education-edtech':
        return <EducationIndustryIllustration />;
      case 'retail-consumer':
        return <RetailIndustryIllustration />;
      case 'logistics-supply-chain':
        return <LogisticsIndustryIllustration />;
      case 'energy-utilities':
        return <EnergyIndustryIllustration />;
      case 'professional-services':
        return <ProfessionalServicesIllustration />;
      case 'aviation-aerospace':
        return <AviationIndustryIllustration />;
      case 'real-estate-infrastructure':
        return <InfrastructureIndustryIllustration />;
      default:
        return <BFSIIndustryIllustration />;
    }
  };

  return (
    <div
      className={`industry-hero-graphic-wrap ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '680px',
        margin: '0 auto',
        borderRadius: '18px',
        boxShadow: '0 25px 60px rgba(0, 4, 18, 0.8), 0 0 45px rgba(0, 210, 212, 0.12)',
        background: 'transparent',
        boxSizing: 'border-box'
      }}
    >
      {renderIllustration()}
    </div>
  );
};
