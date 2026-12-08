import React from 'react';

interface LxdHeroGraphicProps {
  className?: string;
}

/**
 * LxdHeroGraphic
 * High-authority, premium SVG vector illustration for Learning Experience Design (LXD).
 * Perfectly implements the client's reference intersection architecture with:
 * - Generous breathing room between all text and circle borders (zero crowding)
 * - Fixed "INSTRUCTIONAL DESIGN" and "USER EXPERIENCE" pill badges with zero overflow
 * - Perfectly centered and spaced curved text along outer and orbital arcs
 * - Centered HexaLearn favicon emblem (/hexalearn-favicon.png) + bold LXD acronym
 * - Clean, high-contrast HexaLearn brand aesthetics (Deep Navy, Cyan #00D2D4, Vibrant Green #67C84A)
 */
export const LxdHeroGraphic: React.FC<LxdHeroGraphicProps> = ({ className = '' }) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const faviconUrl = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className={`lxd-hero-graphic-container ${className}`}
      style={{
        width: '100%',
        maxWidth: '560px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
      aria-label="HexaLearn LXD Architecture: Intersection of User Experience (UX) and Instructional Design (ID)"
      role="img"
    >
      <style>{`
        @keyframes lxdOrbitRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes lxdPulseGlow {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.75; transform: scale(1.06); }
        }
        .lxd-rotating-orbit {
          transform-origin: 310px 235px;
          animation: lxdOrbitRotate 36s linear infinite;
        }
        .lxd-glow-pulse {
          transform-origin: 310px 235px;
          animation: lxdPulseGlow 3.8s ease-in-out infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 620 470"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          height: 'auto',
          fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)",
          filter: 'drop-shadow(0 25px 60px rgba(0, 4, 16, 0.95))'
        }}
      >
        <defs>
          {/* Main Background Canvas Gradient */}
          <linearGradient id="lxdBgGrad" x1="0" y1="0" x2="620" y2="470" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#000e24" />
            <stop offset="50%" stopColor="#001833" />
            <stop offset="100%" stopColor="#000816" />
          </linearGradient>

          {/* Left UX Circle Radial Gradient (Cyan glow) */}
          <radialGradient id="uxRadialGrad" cx="185" cy="235" r="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.32" />
            <stop offset="70%" stopColor="#004593" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#001026" stopOpacity="0.04" />
          </radialGradient>

          {/* Right ID Circle Radial Gradient (Vibrant Green glow) */}
          <radialGradient id="idRadialGrad" cx="435" cy="235" r="145" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67C84A" stopOpacity="0.32" />
            <stop offset="70%" stopColor="#0b5e22" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#001026" stopOpacity="0.04" />
          </radialGradient>

          {/* Central Intersection Core Radial Glow */}
          <radialGradient id="lxdCoreGlow" cx="310" cy="235" r="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00d2d4" stopOpacity="0.4" />
            <stop offset="45%" stopColor="#67C84A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#001026" stopOpacity="0" />
          </radialGradient>

          {/* Glowing Filter */}
          <filter id="lxdFilterGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* CURVED TEXT PATHS: GENEROUS DISTANCE AWAY FROM CIRCLES */}
          {/* 1. Left outer arc: radius 158 (circle is 132), so 26px of clean distance */}
          <path id="uxOuterArc" d="M 68 130 A 158 158 0 0 0 68 340" fill="none" />

          {/* 2. Right outer arc: radius 158 (circle is 132), so 26px of clean distance */}
          <path id="idOuterArc" d="M 552 340 A 158 158 0 0 0 552 130" fill="none" />

          {/* 3. Top Ring Arc: radius 85 (added 2px extra distance from inner circle) */}
          <path id="topRingArc" d="M 225 235 A 85 85 0 0 1 395 235" fill="none" />

          {/* 4. Bottom Ring Arc: radius 81 -> upright and 29px from inner circle */}
          <path id="bottomRingArc" d="M 218 235 A 81 81 0 0 0 402 235" fill="none" />
        </defs>

        {/* ======================================================== */}
        {/* 1. MAIN CONTAINER CANVAS WITH BLUEPRINT GRID             */}
        {/* ======================================================== */}
        <rect
          x="4"
          y="4"
          width="612"
          height="462"
          rx="22"
          fill="url(#lxdBgGrad)"
          stroke="rgba(0, 210, 212, 0.35)"
          strokeWidth="1.5"
        />

        {/* Subtle Grid Overlay */}
        <g opacity="0.05" stroke="#00d2d4" strokeWidth="1">
          <line x1="30" y1="80" x2="590" y2="80" />
          <line x1="30" y1="235" x2="590" y2="235" strokeDasharray="4 4" />
          <line x1="30" y1="390" x2="590" y2="390" />
          <line x1="140" y1="30" x2="140" y2="440" />
          <line x1="310" y1="30" x2="310" y2="440" strokeDasharray="4 4" />
          <line x1="480" y1="30" x2="480" y2="440" />
        </g>

        {/* Corner Tech Marks */}
        <path d="M18 24 H30 M18 24 V36" stroke="#67C84A" strokeWidth="1.5" opacity="0.6" />
        <path d="M602 24 H590 M602 24 V36" stroke="#00d2d4" strokeWidth="1.5" opacity="0.6" />
        <path d="M18 446 H30 M18 446 V434" stroke="#00d2d4" strokeWidth="1.5" opacity="0.6" />
        <path d="M602 446 H590 M602 446 V434" stroke="#67C84A" strokeWidth="1.5" opacity="0.6" />

        {/* ======================================================== */}
        {/* 2. TOP STATUS BADGE                                      */}
        {/* ======================================================== */}
        <g id="lxd-header-badge">
          <rect
            x="175"
            y="20"
            width="270"
            height="32"
            rx="16"
            fill="#00182c"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.2"
          />
          <circle cx="196" cy="36" r="4" fill="#67C84A" />
          <circle cx="196" cy="36" r="7.5" stroke="#67C84A" strokeWidth="1" opacity="0.4" />
          <text
            x="212"
            y="40"
            fill="#67C84A"
            fontSize="11"
            fontWeight="800"
            letterSpacing="0.09em"
            fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)"
          >
            LXD cognitive architecture
          </text>
        </g>

        {/* Ambient Center Glow */}
        <circle cx="310" cy="235" r="145" fill="url(#lxdCoreGlow)" className="lxd-glow-pulse" />

        {/* ======================================================== */}
        {/* 3. LEFT DOMAIN: USER EXPERIENCE (UX)                     */}
        {/* ======================================================== */}
        <g id="ux-domain">
          {/* Main UX Circle */}
          <circle
            cx="185"
            cy="235"
            r="132"
            fill="url(#uxRadialGrad)"
            stroke="#00d2d4"
            strokeWidth="2.4"
            strokeOpacity="0.85"
          />

          {/* UX Outer Guide Ring (r=140, placed between circle and text) */}
          <circle
            cx="185"
            cy="235"
            r="140"
            stroke="rgba(0, 210, 212, 0.2)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Left Arc Label: Design theory approach (Generous distance from circle) */}
          <text fill="#00d2d4" fontSize="11" fontWeight="800" letterSpacing="0.08em" opacity="0.95">
            <textPath href="#uxOuterArc" startOffset="50%" textAnchor="middle">
              Design theory approach
            </textPath>
          </text>

          {/* UX Big Acronym (Shifted left to x=130 for breathing room from center orbit) */}
          <text
            x="130"
            y="228"
            fill="#ffffff"
            fontSize="42"
            fontWeight="900"
            textAnchor="middle"
            letterSpacing="-0.02em"
          >
            UX
          </text>

          {/* UX Subtitle Pill (Shifted left to x=78..182, completely clear of r=118 orbit at x=192) */}
          <rect
            x="78"
            y="244"
            width="104"
            height="22"
            rx="6"
            fill="rgba(0, 210, 212, 0.15)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1"
          />
          <text
            x="130"
            y="259"
            fill="#00d2d4"
            fontSize="8.5"
            fontWeight="800"
            textAnchor="middle"
            letterSpacing="0.05em"
          >
            User experience
          </text>
        </g>

        {/* ======================================================== */}
        {/* 4. RIGHT DOMAIN: INSTRUCTIONAL DESIGN (ID)               */}
        {/* ======================================================== */}
        <g id="id-domain">
          {/* Main ID Circle */}
          <circle
            cx="435"
            cy="235"
            r="132"
            fill="url(#idRadialGrad)"
            stroke="#67C84A"
            strokeWidth="2.4"
            strokeOpacity="0.85"
          />

          {/* ID Outer Guide Ring (r=140, placed between circle and text) */}
          <circle
            cx="435"
            cy="235"
            r="140"
            stroke="rgba(103, 200, 74, 0.2)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Right Arc Label: Learning theory approach (Generous distance from circle) */}
          <text fill="#67C84A" fontSize="11" fontWeight="800" letterSpacing="0.08em" opacity="0.95">
            <textPath href="#idOuterArc" startOffset="50%" textAnchor="middle">
              Learning theory approach
            </textPath>
          </text>

          {/* ID Big Acronym (Shifted right to x=490 for breathing room from center orbit) */}
          <text
            x="490"
            y="228"
            fill="#ffffff"
            fontSize="42"
            fontWeight="900"
            textAnchor="middle"
            letterSpacing="-0.02em"
          >
            ID
          </text>

          {/* ID Subtitle Pill (Shifted right to x=434..546, completely clear of r=118 orbit at x=428) */}
          <rect
            x="434"
            y="244"
            width="116"
            height="22"
            rx="6"
            fill="rgba(103, 200, 74, 0.15)"
            stroke="rgba(103, 200, 74, 0.45)"
            strokeWidth="1"
          />
          <text
            x="492"
            y="259"
            fill="#67C84A"
            fontSize="8.5"
            fontWeight="800"
            textAnchor="middle"
            letterSpacing="0.04em"
          >
            Instructional design
          </text>
        </g>

        {/* ======================================================== */}
        {/* 5. CENTRAL INTERSECTION: LXD WITH HEXALEARN EMBLEM       */}
        {/* ======================================================== */}
        <g id="lxd-intersection-core">
          {/* Outer Flow Ring Band (Generous 108px radius with dark navy glass) */}
          <circle
            cx="310"
            cy="235"
            r="108"
            fill="#001728"
            fillOpacity="0.96"
            stroke="rgba(0, 210, 212, 0.5)"
            strokeWidth="1.5"
          />

          {/* Subtle Outer Orbit Dash (Placed comfortably outside the ring at r=118) */}
          <circle
            cx="310"
            cy="235"
            r="118"
            stroke="rgba(103, 200, 74, 0.35)"
            strokeWidth="1"
            strokeDasharray="6 8"
            className="lxd-rotating-orbit"
          />

          {/* Directional Flow Chevrons (matching client reference) */}
          {/* Left White Arrow (Pointing UP on entrance from UX) */}
          <polygon points="214,229 222,241 206,241" fill="#ffffff" />
          {/* Right White Arrow (Pointing DOWN on exit to ID) */}
          <polygon points="406,241 398,229 414,229" fill="#ffffff" />

          {/* Curved Text - Top Arc: Building a great learning experience (r=83, clear air all around) */}
          <text fill="#ffffff" fontSize="9.2" fontWeight="800" letterSpacing="0.04em">
            <textPath href="#topRingArc" startOffset="50%" textAnchor="middle">
              Building a great learning experience
            </textPath>
          </text>

          {/* Curved Text - Bottom Arc: Learning goal orientation & strategy (r=81, upright, clear air) */}
          <text fill="#a5f3fc" fontSize="9.2" fontWeight="800" letterSpacing="0.04em">
            <textPath href="#bottomRingArc" startOffset="50%" textAnchor="middle">
              Learning goal orientation & strategy
            </textPath>
          </text>

          {/* Inner Pedestal Circle: r=52 (Leaves 31px of clearance to curved texts!) */}
          <circle
            cx="310"
            cy="235"
            r="52"
            fill="#001424"
            stroke="rgba(103, 200, 74, 0.85)"
            strokeWidth="2"
            filter="url(#lxdFilterGlow)"
          />
          <circle
            cx="310"
            cy="235"
            r="48"
            fill="#000e1c"
            stroke="#00d2d4"
            strokeWidth="1.5"
          />

          {/* Centered HexaLearn Favicon Emblem */}
          <image
            href={faviconUrl}
            xlinkHref={faviconUrl}
            x="288"
            y="192"
            width="44"
            height="44"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* LXD Big Center Bold Acronym */}
          <text
            x="310"
            y="262"
            fill="#ffffff"
            fontSize="24"
            fontWeight="900"
            textAnchor="middle"
            letterSpacing="0.06em"
          >
            LXD
          </text>
        </g>

        {/* ======================================================== */}
        {/* 6. BOTTOM EXECUTIVE TELEMETRY BAR (CLEAN & MINIMAL)      */}
        {/* ======================================================== */}
        <g id="lxd-bottom-telemetry">
          <rect
            x="58"
            y="405"
            width="504"
            height="44"
            rx="12"
            fill="#00162a"
            stroke="rgba(0, 210, 212, 0.3)"
            strokeWidth="1.2"
          />

          {/* Left: Human-Centered Design */}
          <g transform="translate(88, 417)">
            <circle cx="8" cy="11" r="3.5" fill="#00d2d4" />
            <text x="18" y="15" fill="#ffffff" fontSize="11" fontWeight="700">
              Human-centered UX
            </text>
            <text x="145" y="15" fill="#94a3b8" fontSize="10.5">
              · Formative flow
            </text>
          </g>

          {/* Center Divider */}
          <line x1="300" y1="413" x2="300" y2="441" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />

          {/* Right: Pedagogy & Compliance */}
          <g transform="translate(325, 417)">
            <circle cx="8" cy="11" r="3.5" fill="#67C84A" />
            <text x="18" y="15" fill="#ffffff" fontSize="11" fontWeight="700">
              Cognitive ID mastery
            </text>
            <text x="148" y="15" fill="#67C84A" fontSize="10.5" fontWeight="800" fontFamily="var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif)">
              · WCAG & xAPI
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
