import React from 'react';

interface BrandIdentityHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * BrandIdentityHeroGraphic
 *
 * Pixel-perfect vector implementation replicating the Brand Identity Design Ecosystem
 * from user design reference (media_1794906414237_af4f8805.jpg).
 *
 * Core Touchpoints in the Connected System:
 * 1. Central Core Node: Authentic HexaLearn Brand Mark emblem in a pristine rounded squircle hub
 * 2. Top-Center Mockup: Mobile Smartphone UI with notch, logo emblem, and app feed items
 * 3. Top-Left Slogan Card: "Make your mark matter." with vibrant green accent
 * 4. Top Far-Left Card: "Analytics" dashboard with ascending 5-tier bar chart & trendline
 * 5. Mid-Left Card: "Color Palette" card with 4 rounded swatches (Primary, Secondary, Accent, Neutral)
 * 6. Bottom Far-Left: Branded Business Card with green angular fold and contact skeleton lines
 * 7. Bottom Mid-Left: Branded stationery envelope with green body, triangular flap & logo letter
 * 8. Bottom Mid-Right: Spiral guidelines notebook with 7 white binding rings & green base accent
 * 9. Bottom Right: Laptop display mockup with keyboard base, trackpad notch, screen logo & code lines
 * 10. Top Right-Center: Web browser window ("Complete your profile") with titlebar dots, landscape preview & progress
 * 11. Top Far-Right: "Personalized Recommendations" checklist card with 3 checked items and 1 unchecked
 * 12. Interconnecting Orthogonal Circuit Bus: Dual-tone cyan & green traces with glowing pulse nodes
 */
export const BrandIdentityHeroGraphic: React.FC<BrandIdentityHeroGraphicProps> = ({
  className = '',
  style
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const logoHref = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className={`brand-identity-hero-graphic-root ${className}`}
      style={{
        width: '100%',
        maxWidth: '740px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="HexaLearn Brand Identity Design Ecosystem and Multi-Touchpoint Architecture"
      role="img"
    >
      <style>{`
        @keyframes brandCorePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.65;
          }
          50% {
            transform: scale(1.08);
            opacity: 0.95;
          }
        }

        @keyframes brandNodePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.85;
          }
          50% {
            transform: scale(1.4);
            opacity: 0.35;
          }
        }

        @keyframes brandBusFlow {
          0% {
            stroke-dashoffset: 40;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        @keyframes brandFloatTouchpoint {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @keyframes brandFloatAlt {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(4px);
          }
        }

        .brand-core-pulse-bg {
          transform-origin: 510px 310px;
          animation: brandCorePulse 4s ease-in-out infinite;
        }

        .brand-bus-flow-cyan {
          stroke-dasharray: 6 6;
          animation: brandBusFlow 2.8s linear infinite;
        }

        .brand-bus-flow-green {
          stroke-dasharray: 6 6;
          animation: brandBusFlow 2.4s linear infinite reverse;
        }

        .brand-pulse-ring {
          transform-origin: center;
          animation: brandNodePulse 2.4s ease-out infinite;
        }

        .brand-float-phone {
          animation: brandFloatTouchpoint 4.5s ease-in-out infinite;
        }

        .brand-float-laptop {
          animation: brandFloatAlt 5s ease-in-out infinite;
        }

        .brand-float-stationery {
          animation: brandFloatTouchpoint 4.2s ease-in-out infinite 0.6s;
        }

        .brand-float-browser {
          animation: brandFloatAlt 4.8s ease-in-out infinite 0.4s;
        }
      `}</style>

      <svg
        viewBox="0 0 1020 620"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          overflow: 'visible'
        }}
      >
        <defs>
          {/* Outer Blueprint Canvas Gradient */}
          <linearGradient id="brand-outer-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#040916" />
            <stop offset="45%" stopColor="#061226" />
            <stop offset="100%" stopColor="#030814" />
          </linearGradient>

          {/* Touchpoint Card Dark Panel Gradient */}
          <linearGradient id="brand-panel-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0b172c" />
            <stop offset="100%" stopColor="#060e1d" />
          </linearGradient>

          {/* Central Master Hub Gradient (Clean Porcelain White) */}
          <linearGradient id="brand-core-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#edf2f7" />
          </linearGradient>

          {/* Master Ambient Breathing Aura Glow */}
          <radialGradient id="brand-core-aura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(0, 210, 212, 0.35)" />
            <stop offset="45%" stopColor="rgba(103, 200, 74, 0.22)" />
            <stop offset="75%" stopColor="rgba(0, 18, 56, 0.12)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          {/* Drop Shadows */}
          <filter id="brand-card-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000000" floodOpacity="0.45" />
          </filter>

          <filter id="brand-core-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="16" stdDeviation="22" floodColor="#000000" floodOpacity="0.55" />
            <feDropShadow dx="0" dy="0" stdDeviation="12" floodColor="rgba(0, 210, 212, 0.35)" />
          </filter>

          {/* Grid pattern for the blueprint */}
          <pattern id="brand-bg-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255, 255, 255, 0.025)" strokeWidth="0.8" />
          </pattern>
        </defs>

        {/* ========================================================================= */}
        {/* 01. OUTER BLUEPRINT CANVAS CONTAINER                                      */}
        {/* ========================================================================= */}
        <g>
          {/* Main Blueprint Chassis */}
          <rect
            x="26"
            y="20"
            width="968"
            height="580"
            rx="26"
            fill="url(#brand-outer-bg)"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.5"
            filter="url(#brand-card-shadow)"
          />
          {/* Subtle Grid Texture */}
          <rect x="26" y="20" width="968" height="580" rx="26" fill="url(#brand-bg-grid)" />

          {/* Ambient Corner Atmosphere Glows */}
          <circle cx="100" cy="80" r="140" fill="rgba(0, 210, 212, 0.08)" filter="blur(40px)" />
          <circle cx="900" cy="520" r="160" fill="rgba(103, 200, 74, 0.08)" filter="blur(45px)" />
        </g>

        {/* Ambient Core Breathing Aura */}
        <ellipse
          cx="510"
          cy="310"
          rx="175"
          ry="165"
          fill="url(#brand-core-aura)"
          className="brand-core-pulse-bg"
        />

        {/* ========================================================================= */}
        {/* 02. INTERCONNECTING CIRCUIT BUS NETWORK (Orthogonal Traces & Flow Dashes) */}
        {/* ========================================================================= */}
        <g>
          {/* Bus 1: Central Core -> Mobile Phone (Top) */}
          <path d="M 510 224 L 510 190" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="2.5" />
          <path d="M 510 224 L 510 190" stroke="#67C84A" strokeWidth="2" className="brand-bus-flow-green" />

          {/* Bus 2: Central Core -> Slogan Card ("Make your mark matter.") */}
          <path d="M 436 224 L 436 204 L 356 204 L 356 182" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="2.5" fill="none" />
          <path d="M 436 224 L 436 204 L 356 204 L 356 182" stroke="#00D2D4" strokeWidth="2" fill="none" className="brand-bus-flow-cyan" />

          {/* Bus 3: Central Core -> Analytics Dashboard (Far Top-Left) */}
          <path d="M 356 204 L 230 204 L 230 162 L 212 162" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="2.5" fill="none" />
          <path d="M 356 204 L 230 204 L 230 162 L 212 162" stroke="#67C84A" strokeWidth="2" fill="none" className="brand-bus-flow-green" />

          {/* Bus 4: Central Core -> Color Palette (Mid-Left) */}
          <path d="M 416 310 L 292 310" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="2.5" />
          <path d="M 416 310 L 292 310" stroke="#00D2D4" strokeWidth="2" className="brand-bus-flow-cyan" />

          {/* Bus 5: Central Core -> Business Card (Bottom Far-Left) */}
          <path d="M 416 356 L 334 356 L 334 466 L 306 466" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="2.5" fill="none" />
          <path d="M 416 356 L 334 356 L 334 466 L 306 466" stroke="#67C84A" strokeWidth="2" fill="none" className="brand-bus-flow-green" />

          {/* Bus 6: Central Core -> Envelope (Bottom Mid-Left) */}
          <path d="M 460 398 L 460 422" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="2.5" />
          <path d="M 460 398 L 460 422" stroke="#00D2D4" strokeWidth="2" className="brand-bus-flow-cyan" />

          {/* Bus 7: Central Core -> Notebook (Bottom Mid-Right) */}
          <path d="M 558 398 L 558 452 L 568 452" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="2.5" fill="none" />
          <path d="M 558 398 L 558 452 L 568 452" stroke="#67C84A" strokeWidth="2" fill="none" className="brand-bus-flow-green" />

          {/* Bus 8: Central Core -> Laptop (Bottom Right) */}
          <path d="M 604 346 L 684 346 L 684 438 L 706 438" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="2.5" fill="none" />
          <path d="M 604 346 L 684 346 L 684 438 L 706 438" stroke="#67C84A" strokeWidth="2" fill="none" className="brand-bus-flow-green" />

          {/* Bus 9: Central Core -> Web Browser (Top Right-Center) */}
          <path d="M 604 258 L 650 258 L 650 230" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="2.5" fill="none" />
          <path d="M 604 258 L 650 258 L 650 230" stroke="#00D2D4" strokeWidth="2" fill="none" className="brand-bus-flow-cyan" />

          {/* Bus 10: Central Core -> Recommendations Checklist (Far Top-Right) */}
          <path d="M 650 258 L 814 258 L 814 232" stroke="rgba(103, 200, 74, 0.3)" strokeWidth="2.5" fill="none" />
          <path d="M 650 258 L 814 258 L 814 232" stroke="#67C84A" strokeWidth="2" fill="none" className="brand-bus-flow-green" />

          {/* Circuit Junction Glowing Nodes */}
          {/* Node 1: Top phone entry */}
          <circle cx="510" cy="204" r="8" fill="#67C84A" fillOpacity="0.25" className="brand-pulse-ring" />
          <circle cx="510" cy="204" r="4" fill="#67C84A" />

          {/* Node 2: Slogan corner */}
          <circle cx="356" cy="204" r="8" fill="#00D2D4" fillOpacity="0.25" className="brand-pulse-ring" />
          <circle cx="356" cy="204" r="4" fill="#00D2D4" />

          {/* Node 3: Analytics turn */}
          <circle cx="230" cy="204" r="7" fill="#67C84A" fillOpacity="0.25" />
          <circle cx="230" cy="204" r="3.5" fill="#67C84A" />
          <circle cx="230" cy="162" r="7" fill="#00D2D4" fillOpacity="0.25" />
          <circle cx="230" cy="162" r="3.5" fill="#00D2D4" />

          {/* Node 4: Palette bus nodes */}
          <circle cx="360" cy="310" r="7" fill="#00D2D4" fillOpacity="0.25" />
          <circle cx="360" cy="310" r="4" fill="#00D2D4" />
          <circle cx="320" cy="310" r="8" fill="#67C84A" fillOpacity="0.25" className="brand-pulse-ring" />
          <circle cx="320" cy="310" r="4" fill="#67C84A" />

          {/* Node 5: Business card corner */}
          <circle cx="334" cy="356" r="7" fill="#67C84A" fillOpacity="0.25" />
          <circle cx="334" cy="356" r="3.5" fill="#67C84A" />
          <circle cx="334" cy="466" r="8" fill="#00D2D4" fillOpacity="0.25" className="brand-pulse-ring" />
          <circle cx="334" cy="466" r="4" fill="#00D2D4" />

          {/* Node 6: Envelope node */}
          <circle cx="460" cy="411" r="7" fill="#00D2D4" fillOpacity="0.25" />
          <circle cx="460" cy="411" r="3.5" fill="#00D2D4" />

          {/* Node 7: Notebook corner */}
          <circle cx="558" cy="452" r="8" fill="#67C84A" fillOpacity="0.25" className="brand-pulse-ring" />
          <circle cx="558" cy="452" r="4" fill="#67C84A" />

          {/* Node 8: Laptop junction */}
          <circle cx="644" cy="346" r="8" fill="#67C84A" fillOpacity="0.25" className="brand-pulse-ring" />
          <circle cx="644" cy="346" r="4" fill="#67C84A" />
          <circle cx="684" cy="346" r="7" fill="#00D2D4" fillOpacity="0.25" />
          <circle cx="684" cy="346" r="3.5" fill="#00D2D4" />
          <circle cx="684" cy="438" r="7" fill="#67C84A" fillOpacity="0.25" />
          <circle cx="684" cy="438" r="3.5" fill="#67C84A" />

          {/* Node 9: Browser bus junction */}
          <circle cx="650" cy="258" r="8" fill="#00D2D4" fillOpacity="0.25" className="brand-pulse-ring" />
          <circle cx="650" cy="258" r="4" fill="#00D2D4" />

          {/* Node 10: Recommendations corner */}
          <circle cx="732" cy="258" r="7" fill="#67C84A" fillOpacity="0.25" />
          <circle cx="732" cy="258" r="3.5" fill="#67C84A" />
          <circle cx="814" cy="258" r="8" fill="#00D2D4" fillOpacity="0.25" className="brand-pulse-ring" />
          <circle cx="814" cy="258" r="4" fill="#00D2D4" />
        </g>

        {/* ========================================================================= */}
        {/* 03. TOP CENTER: MOBILE SMARTPHONE TOUCHPOINT                              */}
        {/* ========================================================================= */}
        <g className="brand-float-phone" filter="url(#brand-card-shadow)">
          {/* Phone Outer Chassis */}
          <rect
            x="465"
            y="38"
            width="90"
            height="152"
            rx="18"
            fill="#091224"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="1.5"
          />

          {/* Top Speaker / Dynamic Island Notch */}
          <rect x="495" y="44" width="30" height="4.5" rx="2.25" fill="#040814" />

          {/* Phone Screen Logo Emblem */}
          <image
            href={logoHref}
            xlinkHref={logoHref}
            x="492"
            y="55"
            width="36"
            height="36"
            preserveAspectRatio="xMidYMid meet"
            style={{
              filter: 'drop-shadow(0 4px 10px rgba(0, 210, 212, 0.4))'
            }}
          />

          {/* App Feed Row 1 */}
          <rect x="479" y="98" width="13" height="13" rx="3.5" fill="#67C84A" />
          <rect x="498" y="101" width="42" height="3.5" rx="1.75" fill="#ffffff" />
          <rect x="498" y="107" width="28" height="2.5" rx="1.25" fill="#64748B" />

          {/* App Feed Row 2 */}
          <rect x="479" y="118" width="13" height="13" rx="3.5" fill="#67C84A" />
          <rect x="498" y="121" width="42" height="3.5" rx="1.75" fill="#ffffff" />
          <rect x="498" y="127" width="28" height="2.5" rx="1.25" fill="#64748B" />

          {/* Bottom Home Indicator Bar */}
          <rect x="495" y="180" width="30" height="2.5" rx="1.25" fill="rgba(255, 255, 255, 0.4)" />
        </g>

        {/* ========================================================================= */}
        {/* 04. TOP LEFT-CENTER: SLOGAN CARD ("Make your mark matter.")                */}
        {/* ========================================================================= */}
        <g filter="url(#brand-card-shadow)">
          <rect
            x="268"
            y="86"
            width="176"
            height="96"
            rx="14"
            fill="url(#brand-panel-bg)"
            stroke="rgba(0, 210, 212, 0.3)"
            strokeWidth="1.2"
          />

          {/* Slogan Headline */}
          <text
            x="286"
            y="118"
            fill="#ffffff"
            fontSize="18"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="-0.3px"
          >
            Make your
          </text>
          <text
            x="286"
            y="142"
            fontSize="18"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="-0.3px"
          >
            <tspan fill="#ffffff">mark </tspan>
            <tspan fill="#67C84A">matter.</tspan>
          </text>

          {/* Decorative Content Skeleton Bars */}
          <rect x="286" y="158" width="90" height="3.5" rx="1.75" fill="rgba(255, 255, 255, 0.22)" />
          <rect x="286" y="166" width="60" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.12)" />
        </g>

        {/* ========================================================================= */}
        {/* 05. TOP FAR-LEFT: ANALYTICS DASHBOARD CARD                                */}
        {/* ========================================================================= */}
        <g filter="url(#brand-card-shadow)">
          <rect
            x="60"
            y="86"
            width="152"
            height="136"
            rx="14"
            fill="url(#brand-panel-bg)"
            stroke="rgba(0, 210, 212, 0.3)"
            strokeWidth="1.2"
          />

          {/* Title */}
          <text
            x="78"
            y="112"
            fill="#ffffff"
            fontSize="15"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            Analytics
          </text>
          {/* Green Title Underline */}
          <line x1="78" y1="118" x2="104" y2="118" stroke="#67C84A" strokeWidth="2.5" strokeLinecap="round" />

          {/* Ascending 5-Tier Bar Chart */}
          <rect x="80" y="178" width="14" height="24" rx="2" fill="#38BDF8" />
          <rect x="98" y="164" width="14" height="38" rx="2" fill="#00D2D4" />
          <rect x="116" y="148" width="14" height="54" rx="2" fill="#0386A5" />
          <rect x="134" y="134" width="14" height="68" rx="2" fill="#10B981" />
          <rect x="152" y="120" width="14" height="82" rx="2" fill="#67C84A" />

          {/* Trend Growth Curve with Arrow Overlay */}
          <polyline
            points="82,174 105,158 123,144 141,128 160,114"
            fill="none"
            stroke="#67C84A"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Arrow Head */}
          <path d="M 154 114 L 160 114 L 160 120" fill="none" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" />

          {/* Data Points on Curve */}
          <circle cx="82" cy="174" r="2.5" fill="#38BDF8" />
          <circle cx="105" cy="158" r="2.5" fill="#00D2D4" />
          <circle cx="123" cy="144" r="2.5" fill="#0386A5" />
          <circle cx="141" cy="128" r="2.5" fill="#10B981" />
          <circle cx="160" cy="114" r="3" fill="#67C84A" />
        </g>

        {/* ========================================================================= */}
        {/* 06. MID-LEFT: COLOR PALETTE SPECIFICATION CARD                            */}
        {/* ========================================================================= */}
        <g filter="url(#brand-card-shadow)">
          <rect
            x="60"
            y="246"
            width="232"
            height="124"
            rx="14"
            fill="url(#brand-panel-bg)"
            stroke="rgba(0, 210, 212, 0.3)"
            strokeWidth="1.2"
          />

          {/* Header */}
          <text
            x="78"
            y="272"
            fill="#ffffff"
            fontSize="15"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            Color Palette
          </text>

          {/* 4 Brand Swatches */}
          {/* Swatch 1: Primary (HexaLearn Vibrant Green) */}
          <rect x="78" y="284" width="38" height="38" rx="8" fill="#67C84A" />
          {/* Swatch 2: Secondary (Deep Teal/Cyan) */}
          <rect x="124" y="284" width="38" height="38" rx="8" fill="#0386A5" />
          {/* Swatch 3: Accent (Electric Cyan) */}
          <rect x="170" y="284" width="38" height="38" rx="8" fill="#00D2D4" />
          {/* Swatch 4: Neutral (Pure White) */}
          <rect x="216" y="284" width="38" height="38" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />

          {/* Metadata Labels Below Swatches */}
          {/* Swatch 1 */}
          <text x="78" y="336" fill="#94A3B8" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">Primary</text>
          <text x="78" y="348" fill="#CBD5E1" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">#67C84A</text>

          {/* Swatch 2 */}
          <text x="124" y="336" fill="#94A3B8" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">Secondary</text>
          <text x="124" y="348" fill="#CBD5E1" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">#0386A5</text>

          {/* Swatch 3 */}
          <text x="170" y="336" fill="#94A3B8" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">Accent</text>
          <text x="170" y="348" fill="#CBD5E1" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">#00D2D4</text>

          {/* Swatch 4 */}
          <text x="216" y="336" fill="#94A3B8" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">Neutral</text>
          <text x="216" y="348" fill="#CBD5E1" fontSize="9" fontWeight="700" fontFamily="Inter, sans-serif">#FFFFFF</text>
        </g>

        {/* ========================================================================= */}
        {/* 07. BOTTOM FAR-LEFT: BRANDED BUSINESS CARD                                */}
        {/* ========================================================================= */}
        <g className="brand-float-stationery" filter="url(#brand-card-shadow)">
          {/* White Business Card Body */}
          <rect
            x="144"
            y="418"
            width="162"
            height="94"
            rx="12"
            fill="#FFFFFF"
            stroke="rgba(0, 210, 212, 0.25)"
            strokeWidth="1"
          />

          {/* Geometric Vibrant Green Bottom-Left Corner Accent */}
          <path d="M 144 472 L 144 502 A 10 10 0 0 0 154 512 L 188 512 Z" fill="#67C84A" />

          {/* HexaLearn Logo Emblem on Business Card */}
          <image
            href={logoHref}
            xlinkHref={logoHref}
            x="166"
            y="438"
            width="46"
            height="46"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Contact & Name Skeleton Lines */}
          <rect x="226" y="452" width="62" height="4.5" rx="2.25" fill="#334155" />
          <rect x="226" y="464" width="46" height="3.5" rx="1.75" fill="#64748B" />
          <rect x="226" y="476" width="38" height="3.5" rx="1.75" fill="#94A3B8" />
        </g>

        {/* ========================================================================= */}
        {/* 08. BOTTOM MID-LEFT: BRANDED STATIONERY ENVELOPE                          */}
        {/* ========================================================================= */}
        <g className="brand-float-stationery" filter="url(#brand-card-shadow)">
          {/* Peeking White Letter Card */}
          <rect
            x="355"
            y="408"
            width="116"
            height="62"
            rx="8"
            fill="#FFFFFF"
            stroke="rgba(0, 210, 212, 0.2)"
            strokeWidth="1"
          />
          {/* Logo on Peeking Card */}
          <image
            href={logoHref}
            xlinkHref={logoHref}
            x="394"
            y="415"
            width="38"
            height="38"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Green Envelope Body */}
          <rect
            x="345"
            y="422"
            width="136"
            height="90"
            rx="12"
            fill="#67C84A"
          />

          {/* Triangular Fold Flap Shade */}
          <polygon
            points="345,422 413,462 481,422"
            fill="#4FA533"
            opacity="0.85"
          />
        </g>

        {/* ========================================================================= */}
        {/* 09. BOTTOM MID-RIGHT: BRAND GUIDELINES SPIRAL NOTEBOOK                     */}
        {/* ========================================================================= */}
        <g filter="url(#brand-card-shadow)">
          {/* Notebook Dark Body */}
          <rect
            x="568"
            y="406"
            width="84"
            height="118"
            rx="8"
            fill="#091325"
            stroke="rgba(255, 255, 255, 0.18)"
            strokeWidth="1"
          />

          {/* 7 Spiral Wire Binding Rings on Spine */}
          {[418, 432, 446, 460, 474, 488, 502].map((yCoord, idx) => (
            <ellipse
              key={idx}
              cx="568"
              cy={yCoord}
              rx="6"
              ry="2.4"
              fill="#FFFFFF"
              stroke="#060e1d"
              strokeWidth="0.9"
            />
          ))}

          {/* Bottom Vibrant Green Brand Accent Band */}
          <path
            d="M 568 504 L 652 504 L 652 516 A 8 8 0 0 1 644 524 L 576 524 A 8 8 0 0 1 568 516 Z"
            fill="#67C84A"
          />
        </g>

        {/* ========================================================================= */}
        {/* 10. BOTTOM RIGHT: BRANDED LAPTOP DISPLAY MOCKUP                           */}
        {/* ========================================================================= */}
        <g className="brand-float-laptop" filter="url(#brand-card-shadow)">
          {/* Laptop Screen Bezel */}
          <rect
            x="706"
            y="368"
            width="208"
            height="132"
            rx="8"
            fill="#070e1c"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="1.2"
          />

          {/* Laptop Base / Keyboard Deck */}
          <polygon
            points="690,498 706,498 914,498 932,498 924,507 698,507"
            fill="#1e293b"
            stroke="rgba(255, 255, 255, 0.25)"
            strokeWidth="0.8"
          />
          {/* Trackpad Notch */}
          <rect x="788" y="499" width="44" height="3" rx="1.5" fill="#00D2D4" opacity="0.6" />

          {/* Inside Screen: Brand Logo Emblem */}
          <image
            href={logoHref}
            xlinkHref={logoHref}
            x="722"
            y="402"
            width="62"
            height="62"
            preserveAspectRatio="xMidYMid meet"
            style={{
              filter: 'drop-shadow(0 4px 12px rgba(0, 210, 212, 0.45))'
            }}
          />

          {/* Vertical Divider Line */}
          <line x1="796" y1="395" x2="796" y2="472" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />

          {/* Content / Code Skeleton Lines */}
          <rect x="810" y="415" width="76" height="4" rx="2" fill="#FFFFFF" opacity="0.8" />
          <rect x="810" y="428" width="60" height="3.5" rx="1.75" fill="rgba(255, 255, 255, 0.4)" />
          <rect x="810" y="440" width="68" height="3.5" rx="1.75" fill="rgba(255, 255, 255, 0.4)" />
          <rect x="810" y="453" width="46" height="3.5" rx="1.75" fill="#00D2D4" />
        </g>

        {/* ========================================================================= */}
        {/* 11. TOP RIGHT-CENTER: WEB BROWSER WINDOW ("Complete your profile")        */}
        {/* ========================================================================= */}
        <g className="brand-float-browser" filter="url(#brand-card-shadow)">
          <rect
            x="572"
            y="86"
            width="212"
            height="144"
            rx="14"
            fill="url(#brand-panel-bg)"
            stroke="rgba(0, 210, 212, 0.3)"
            strokeWidth="1.2"
          />

          {/* Browser Titlebar Window Dots */}
          <circle cx="588" cy="98" r="3.5" fill="#10B981" />
          <circle cx="598" cy="98" r="3.5" fill="#F59E0B" />
          <circle cx="608" cy="98" r="3.5" fill="#00D2D4" />
          {/* Titlebar Separator Line */}
          <line x1="572" y1="108" x2="784" y2="108" stroke="rgba(255, 255, 255, 0.08)" />

          {/* Headline */}
          <text
            x="586"
            y="128"
            fill="#ffffff"
            fontSize="14"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            Complete
          </text>
          <text
            x="586"
            y="145"
            fill="#ffffff"
            fontSize="14"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            your profile
          </text>

          {/* Mini Brand Logo Card on Top Right */}
          <rect x="696" y="116" width="46" height="46" rx="8" fill="#FFFFFF" />
          <image
            href={logoHref}
            xlinkHref={logoHref}
            x="699"
            y="119"
            width="40"
            height="40"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Landscape Thumbnail Preview Box with Mountain & Sun */}
          <rect x="586" y="162" width="76" height="44" rx="6" fill="#0386A5" />
          {/* Sun */}
          <circle cx="638" cy="174" r="4.5" fill="#00E5FF" />
          {/* Mountains */}
          <path d="M 592 200 L 608 182 L 624 200 Z" fill="#00D2D4" />
          <path d="M 616 200 L 630 186 L 648 200 Z" fill="#00E5FF" opacity="0.8" />

          {/* Skeleton Lines Beside Thumbnail */}
          <rect x="674" y="174" width="76" height="3.5" rx="1.75" fill="#ffffff" opacity="0.75" />
          <rect x="674" y="184" width="56" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.4)" />

          {/* Progress Bar Track */}
          <rect x="586" y="214" width="138" height="6" rx="3" fill="rgba(255, 255, 255, 0.12)" />
          {/* Filled Progress */}
          <rect x="586" y="214" width="90" height="6" rx="3" fill="#67C84A" />
        </g>

        {/* ========================================================================= */}
        {/* 12. TOP FAR-RIGHT: "PERSONALIZED RECOMMENDATIONS" CHECKLIST CARD           */}
        {/* ========================================================================= */}
        <g filter="url(#brand-card-shadow)">
          <rect
            x="814"
            y="86"
            width="146"
            height="188"
            rx="14"
            fill="url(#brand-panel-bg)"
            stroke="rgba(0, 210, 212, 0.3)"
            strokeWidth="1.2"
          />

          {/* Header */}
          <text
            x="828"
            y="110"
            fill="#ffffff"
            fontSize="13"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            Personalized
          </text>
          <text
            x="828"
            y="125"
            fill="#ffffff"
            fontSize="13"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            Recommendations
          </text>

          {/* Item 1 (Checked) */}
          <g>
            <rect x="828" y="140" width="16" height="16" rx="4" fill="#67C84A" />
            <path d="M 832 148 L 835 151 L 840 144" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="852" y="145" width="68" height="3.5" rx="1.75" fill="#ffffff" opacity="0.85" />
            <rect x="852" y="152" width="46" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.4)" />
          </g>

          {/* Item 2 (Checked) */}
          <g>
            <rect x="828" y="166" width="16" height="16" rx="4" fill="#67C84A" />
            <path d="M 832 174 L 835 177 L 840 170" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="852" y="171" width="68" height="3.5" rx="1.75" fill="#ffffff" opacity="0.85" />
            <rect x="852" y="178" width="46" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.4)" />
          </g>

          {/* Item 3 (Checked) */}
          <g>
            <rect x="828" y="192" width="16" height="16" rx="4" fill="#67C84A" />
            <path d="M 832 200 L 835 203 L 840 196" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="852" y="197" width="68" height="3.5" rx="1.75" fill="#ffffff" opacity="0.85" />
            <rect x="852" y="204" width="46" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.4)" />
          </g>

          {/* Item 4 (Unchecked Outline) */}
          <g>
            <rect x="828" y="218" width="16" height="16" rx="4" fill="none" stroke="#64748B" strokeWidth="1.5" />
            <rect x="852" y="223" width="68" height="3.5" rx="1.75" fill="#ffffff" opacity="0.6" />
            <rect x="852" y="230" width="46" height="3" rx="1.5" fill="rgba(255, 255, 255, 0.3)" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 13. CENTRAL MASTER BRAND CORE (The Heart of the Identity System)          */}
        {/* ========================================================================= */}
        <g filter="url(#brand-core-shadow)">
          {/* Pristine White Squircle Hub */}
          <rect
            x="416"
            y="222"
            width="188"
            height="176"
            rx="36"
            fill="url(#brand-core-bg)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.6"
          />

          {/* Authentic HexaLearn Brand Mark Emblem */}
          <image
            href={logoHref}
            xlinkHref={logoHref}
            x="452"
            y="244"
            width="132"
            height="132"
            preserveAspectRatio="xMidYMid meet"
            // style={{
            //   filter: 'drop-shadow(0 8px 24px rgba(0, 210, 212, 0.45)) drop-shadow(0 2px 10px rgba(103, 200, 74, 0.35))'
            // }}
          />
        </g>
      </svg>
    </div>
  );
};

export default BrandIdentityHeroGraphic;
