import React from 'react';

interface GraphicDesignHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * GraphicDesignHeroGraphic
 * Pixel-perfect SVG UI implementation replicating the modern Creative Vector Studio &
 * Brand Identity Design suite (Figma / Illustrator high-tech interface):
 * - Dark Glassmorphism Studio Window with macOS traffic lights & Canvas tab
 * - Left Tool Rail: Active selection pointer, node tool, pen, type (T), crop, eyedropper, hand
 * - Central Blueprint Canvas: Golden-ratio construction circles, tangent guide rays, anchor nodes
 * - Hero Brand Logo: Swirling 4-blade vortex crest in electric cyan & lime green gradients
 * - Bold Typography: "graphic design" + "making complex ideas clear"
 * - Active Selection Bounding Box with 8 anchor transform handles
 * - Right Layers Inspector: Layer hierarchy tree (Photography, Text, Assets, Effects, Grid)
 * - Top Floating Inspector: Vector geometry tools, dual-tone gradient bar & attribute sliders
 * - Bottom-Left Floating Card: "Brand logo" asset card with mini crest & twin progress sliders
 * - Bottom-Right Floating Palette: Color swatch matrix & vibrant master color blocks
 * - 3 Exterior Callouts with Glowing Anchors: "Brand consistency", "Visual identity", "Creative assets"
 * - Background: 3D perspective wireframe terrain wave & ambient neon cyan/green aura
 * - Micro-Animations: Organic floating levitation, glowing pulse beacons, and subtle dash flow
 */
export const GraphicDesignHeroGraphic: React.FC<GraphicDesignHeroGraphicProps> = ({
  className = '',
  style
}) => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const logoHref = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div
      className={`graphic-design-hero-graphic-root ${className}`}
      style={{
        width: '100%',
        maxWidth: '720px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="Graphic Design and Visual Identity Creative Studio Graphic"
      role="img"
    >
      <svg
        viewBox="0 0 960 620"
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
          {/* Ambient Outer Aura Glow Filter */}
          <filter id="gd-studio-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="35" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          {/* Card Soft Drop Shadow Filter */}
          <filter id="gd-card-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="#000714" floodOpacity="0.85" />
            <feDropShadow dx="0" dy="2" stdDeviation="6" floodColor="#00D2D4" floodOpacity="0.15" />
          </filter>

          {/* Blueprint Construction Grid Pattern */}
          <pattern id="gd-canvas-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M 22 0 L 0 0 0 22" fill="none" stroke="rgba(56, 189, 248, 0.08)" strokeWidth="0.8" />
          </pattern>

          {/* Studio Window Background Gradient */}
          <linearGradient id="gd-window-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0a1226" />
            <stop offset="60%" stopColor="#080e1e" />
            <stop offset="100%" stopColor="#050a17" />
          </linearGradient>

          {/* Floating Tool Card Background */}
          <linearGradient id="gd-panel-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0d1833" />
            <stop offset="100%" stopColor="#070d1d" />
          </linearGradient>

          {/* Swirl Blade Gradient 1: Electric Cyan to Deep Sky Blue */}
          <linearGradient id="gd-swirl-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="50%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>

          {/* Swirl Blade Gradient 2: Neon Lime to Vivid Emerald */}
          <linearGradient id="gd-swirl-lime" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A3E635" />
            <stop offset="50%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>

          {/* Swirl Blade Gradient 3: Vibrant Teal to Deep Green */}
          <linearGradient id="gd-swirl-teal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>

          {/* Swirl Blade Gradient 4: Cyan Highlight */}
          <linearGradient id="gd-swirl-highlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#00E5FF" />
          </linearGradient>

          {/* Dual-Tone Master Color Slider Bar Gradient */}
          <linearGradient id="gd-gradient-bar" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="45%" stopColor="#67C84A" />
            <stop offset="75%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>

          {/* Slider Track Gradient */}
          <linearGradient id="gd-slider-track" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>
        </defs>

        {/* ========================================================================= */}
        {/* SCOPED CSS ANIMATIONS (Floating levitation, gentle pulse, dash flow)      */}
        {/* ========================================================================= */}
        <style>{`
          /* Smooth Floating Levitation */
          @keyframes gdFloatSlow1 {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-7px); }
          }
          @keyframes gdFloatSlow2 {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(7px); }
          }
          @keyframes gdFloatSlow3 {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
          }

          /* Beacon Radar Pulse */
          @keyframes gdAnchorPulse {
            0%, 100% {
              r: 3.5px;
              opacity: 0.9;
            }
            50% {
              r: 6.5px;
              opacity: 0.4;
            }
          }

          /* Connector Line Glow Pulse */
          @keyframes gdCircuitBreathe {
            0%, 100% { stroke-opacity: 0.45; }
            50% { stroke-opacity: 0.95; }
          }

          /* Bounding Box Dash Flow */
          @keyframes gdBboxDash {
            to { stroke-dashoffset: -24; }
          }

          .gd-float-top {
            animation: gdFloatSlow1 5.4s ease-in-out infinite;
          }
          .gd-float-bottom-left {
            animation: gdFloatSlow2 5.8s ease-in-out infinite 0.4s;
          }
          .gd-float-bottom-right {
            animation: gdFloatSlow3 6.2s ease-in-out infinite 0.8s;
          }
          .gd-pulse-anchor {
            animation: gdAnchorPulse 2.8s ease-in-out infinite;
            transform-origin: center;
          }
          .gd-circuit-flow {
            animation: gdCircuitBreathe 3.6s ease-in-out infinite;
          }
          .gd-dash-box {
            animation: gdBboxDash 12s linear infinite;
          }
        `}</style>

        {/* ========================================================================= */}
        {/* 01. AMBIENT ATMOSPHERIC NEON AURA & 3D TERRAIN WAVE MESH                   */}
        {/* ========================================================================= */}
        {/* Cyan Ambient Glow Aura */}
        <ellipse cx="260" cy="220" rx="280" ry="190" fill="#00D2D4" opacity="0.08" filter="url(#gd-studio-glow)" />
        {/* Green Ambient Glow Aura */}
        <ellipse cx="680" cy="340" rx="260" ry="200" fill="#67C84A" opacity="0.07" filter="url(#gd-studio-glow)" />

        {/* Upper-Right 3D Perspective Wireframe Terrain Mesh Wave */}
        <g opacity="0.45" stroke="#00D2D4" strokeWidth="0.85" fill="none">
          {/* Longitudinal wave curves */}
          <path d="M 720 215 Q 755 178 788 218 T 850 200 T 905 224" />
          <path d="M 725 228 Q 760 190 793 230 T 855 212 T 910 236" />
          <path d="M 730 241 Q 765 202 798 242 T 860 224 T 915 248" />
          <path d="M 735 254 Q 770 214 803 254 T 865 236 T 920 260" />
          <path d="M 740 267 Q 775 226 808 266 T 870 248 T 925 272" />
          {/* Latitudinal perspective rib lines */}
          <line x1="720" y1="215" x2="740" y2="267" />
          <line x1="738" y1="202" x2="758" y2="254" />
          <line x1="755" y1="188" x2="775" y2="240" />
          <line x1="772" y1="198" x2="792" y2="250" />
          <line x1="788" y1="218" x2="808" y2="266" />
          <line x1="810" y1="212" x2="830" y2="260" />
          <line x1="830" y1="206" x2="850" y2="254" />
          <line x1="850" y1="200" x2="870" y2="248" />
          <line x1="875" y1="208" x2="895" y2="256" />
          <line x1="905" y1="224" x2="925" y2="272" />
        </g>

        {/* ========================================================================= */}
        {/* 02. CALLOUT LABELS & GLOWING CIRCUIT CONNECTOR TRACES                     */}
        {/* ========================================================================= */}
        {/* Trace 1: From Canvas Logo Area up to Top Floating Geometry Inspector */}
        <path
          d="M 425 190 L 425 140 Q 425 125 440 125 L 475 125"
          fill="none"
          stroke="#00D2D4"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          className="gd-circuit-flow"
        />

        {/* Trace 2: From Bottom Label "Creative assets" up to Floating "Brand logo" Card */}
        <path
          d="M 320 545 L 360 545 Q 375 545 375 530 L 375 485 Q 375 470 360 470 L 275 470"
          fill="none"
          stroke="#00D2D4"
          strokeWidth="1.4"
          className="gd-circuit-flow"
        />

        {/* Top-Left Callout: "Brand consistency" */}
        <g>
          <circle cx="212" cy="74" r="8" fill="#00D2D4" fillOpacity="0.25" />
          <circle cx="212" cy="74" r="4" fill="#00E5FF" className="gd-pulse-anchor" />
          <line x1="212" y1="74" x2="212" y2="105" stroke="#00D2D4" strokeWidth="1.4" strokeDasharray="3 3" />
          <text
            x="230"
            y="79"
            fill="#ffffff"
            fontSize="17"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.25px"
          >
            Brand consistency
          </text>
        </g>

        {/* Top-Right Callout: "Visual identity" */}
        <g>
          <circle cx="640" cy="74" r="8" fill="#00D2D4" fillOpacity="0.25" />
          <circle cx="640" cy="74" r="4" fill="#00E5FF" className="gd-pulse-anchor" />
          <line x1="640" y1="74" x2="640" y2="105" stroke="#00D2D4" strokeWidth="1.4" strokeDasharray="3 3" />
          <text
            x="658"
            y="79"
            fill="#ffffff"
            fontSize="17"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.25px"
          >
            Visual identity
          </text>
        </g>

        {/* Bottom Callout: "Creative assets" */}
        <g>
          <circle cx="176" cy="546" r="8" fill="#00D2D4" fillOpacity="0.25" />
          <circle cx="176" cy="546" r="4" fill="#00E5FF" className="gd-pulse-anchor" />
          <text
            x="196"
            y="552"
            fill="#ffffff"
            fontSize="17"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.25px"
          >
            Creative assets
          </text>
        </g>

        {/* ========================================================================= */}
        {/* 03. MAIN CREATIVE STUDIO WINDOW                                            */}
        {/* ========================================================================= */}
        <g filter="url(#gd-card-shadow)">
          {/* Main Window Frame Container (640x395) */}
          <rect
            x="160"
            y="110"
            width="640"
            height="395"
            rx="16"
            fill="url(#gd-window-bg)"
            stroke="rgba(0, 210, 212, 0.4)"
            strokeWidth="1.5"
          />

          {/* Window Title Bar */}
          <path
            d="M 160 126 A 16 16 0 0 1 176 110 L 784 110 A 16 16 0 0 1 800 126 L 800 144 L 160 144 Z"
            fill="#0b1428"
          />

          {/* macOS Traffic Lights (Red, Yellow, Green) */}
          <circle cx="180" cy="127" r="4.5" fill="#FF5F56" />
          <circle cx="195" cy="127" r="4.5" fill="#FFBD2E" />
          <circle cx="210" cy="127" r="4.5" fill="#27C93F" />

          {/* Window Triple-Dot Menu on Far Right */}
          <circle cx="776" cy="127" r="1.5" fill="#64748B" />
          <circle cx="781" cy="127" r="1.5" fill="#64748B" />
          <circle cx="786" cy="127" r="1.5" fill="#64748B" />

          {/* Canvas Tab Indicator */}
          <text
            x="262"
            y="164"
            fill="#E2E8F0"
            fontSize="15"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.4px"
          >
            Canvas
          </text>

          {/* Blueprint Construction Canvas Workspace */}
          <rect
            x="260"
            y="174"
            width="365"
            height="315"
            fill="#060c1d"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1"
          />
          <rect
            x="260"
            y="174"
            width="365"
            height="315"
            fill="url(#gd-canvas-grid)"
          />

          {/* ======================================================================= */}
          {/* LEFT TOOLBAR DOCK (Tool Icons with Active Selection Pointer)            */}
          {/* ======================================================================= */}
          <g>
            <rect
              x="174"
              y="156"
              width="36"
              height="250"
              rx="9"
              fill="#080f22"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
            />

            {/* 1. Selection Pointer Tool (ACTIVE - Cyan Rounded Pill) */}
            <rect x="178" y="162" width="28" height="28" rx="6" fill="#00D2D4" />
            <path
              d="M 188 170 L 188 183 L 192 179 L 196 185 L 198 184 L 194 178 L 199 178 Z"
              fill="#ffffff"
            />

            {/* 2. Direct Selection / Node Tool */}
            <path
              d="M 189 202 L 197 206 L 194 214 L 186 210 Z"
              fill="none"
              stroke="#64748B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="189" cy="202" r="1.5" fill="#64748B" />

            {/* 3. Pen Tool (Bezier Vector Pen) */}
            <path
              d="M 188 238 L 196 230 C 197 229 199 231 198 232 L 190 240 L 187 241 Z"
              fill="none"
              stroke="#64748B"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="194" cy="232" r="1" fill="#64748B" />

            {/* 4. Pencil / Brush Tool */}
            <path
              d="M 197 258 L 189 266 L 187 270 L 191 268 L 199 260 Z"
              fill="none"
              stroke="#64748B"
              strokeWidth="1.4"
            />

            {/* 5. Typography Tool 'T' */}
            <text x="186" y="298" fill="#94A3B8" fontSize="15.5" fontWeight="800" fontFamily="sans-serif">
              T
            </text>

            {/* 6. Crop / Frame Tool */}
            <path
              d="M 188 318 L 197 318 M 190 316 L 190 326 M 192 328 L 200 328 M 198 320 L 198 330"
              stroke="#64748B"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* 7. Eyedropper / Color Picker Tool */}
            <path
              d="M 197 348 L 194 345 C 193 344 191 344 190 345 L 187 348 C 186 349 186 351 187 352 L 189 354 L 186 358 L 190 357 L 192 355 Z"
              fill="none"
              stroke="#64748B"
              strokeWidth="1.3"
            />

            {/* 8. Hand / Pan Tool */}
            <path
              d="M 188 382 C 188 379 191 379 191 382 L 191 378 C 191 376 193 376 193 378 L 193 377 C 193 375 195 375 195 377 L 195 385 L 191 388 L 188 385 Z"
              fill="none"
              stroke="#64748B"
              strokeWidth="1.2"
            />
          </g>

          {/* ======================================================================= */}
          {/* CENTER CANVAS: GEOMETRIC LOGO BLUEPRINT & ACTIVE SELECTION              */}
          {/* ======================================================================= */}
          {/* Compass / Golden Ratio Construction Circles */}
          <g stroke="#00D2D4" fill="none">
            {/* Primary Construction Arc */}
            <circle cx="340" cy="275" r="76" strokeWidth="1.2" strokeOpacity="0.45" />
            {/* Secondary Golden Circle */}
            <circle cx="365" cy="255" r="48" strokeWidth="1" strokeOpacity="0.32" strokeDasharray="3 3" />
            {/* Inner Tangent Ring */}
            <circle cx="350" cy="305" r="38" strokeWidth="0.9" strokeOpacity="0.3" stroke="#67C84A" />

            {/* Tangent Guide Rays */}
            <line x1="315" y1="202" x2="520" y2="335" strokeWidth="1" strokeOpacity="0.4" strokeDasharray="4 4" />
            <line x1="260" y1="275" x2="550" y2="275" strokeWidth="0.75" strokeOpacity="0.2" />

            {/* Construction Anchor Dots */}
            <circle cx="315" cy="202" r="3" fill="#00D2D4" />
            <circle cx="365" cy="207" r="3" fill="#00D2D4" />
            <circle cx="520" cy="335" r="3" fill="#00D2D4" />
          </g>

          {/* Active Selection Bounding Box with Transform Handles */}
          <g>
            <rect
              x="286"
              y="222"
              width="288"
              height="130"
              fill="none"
              stroke="#00D2D4"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              className="gd-dash-box"
            />
            {/* 8 Anchor Transform Handles */}
            <rect x="283" y="219" width="6" height="6" fill="#00D2D4" stroke="#050a17" strokeWidth="1" />
            <rect x="427" y="219" width="6" height="6" fill="#00D2D4" stroke="#050a17" strokeWidth="1" />
            <rect x="571" y="219" width="6" height="6" fill="#00D2D4" stroke="#050a17" strokeWidth="1" />
            <rect x="283" y="284" width="6" height="6" fill="#00D2D4" stroke="#050a17" strokeWidth="1" />
            <rect x="571" y="284" width="6" height="6" fill="#00D2D4" stroke="#050a17" strokeWidth="1" />
            <rect x="283" y="349" width="6" height="6" fill="#00D2D4" stroke="#050a17" strokeWidth="1" />
            <rect x="427" y="349" width="6" height="6" fill="#00D2D4" stroke="#050a17" strokeWidth="1" />
            <rect x="571" y="349" width="6" height="6" fill="#00D2D4" stroke="#050a17" strokeWidth="1" />
          </g>

          {/* ======================================================================= */}
          {/* THE BRAND LOGO MARK (HexaLearn Official Brand Logo with Vector Guides)   */}
          {/* ======================================================================= */}
          <g>
            {/* Vector Control Polygon Line Overlay */}
            <polygon
              points="350,244 385,264 385,314 350,334 315,314 315,264"
              fill="none"
              stroke="#00D2D4"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.5"
            />
            {/* Hexagonal Geometric Anchor Control Nodes */}
            <circle cx="350" cy="244" r="2.5" fill="#00D2D4" />
            <circle cx="385" cy="264" r="2.5" fill="#00D2D4" />
            <circle cx="385" cy="314" r="2.5" fill="#00D2D4" />
            <circle cx="350" cy="334" r="2.5" fill="#00D2D4" />
            <circle cx="315" cy="314" r="2.5" fill="#00D2D4" />
            <circle cx="315" cy="264" r="2.5" fill="#00D2D4" />

            {/* HexaLearn Official Brand Icon Emblem */}
            <image
              href={logoHref}
              xlinkHref={logoHref}
              x="312"
              y="252"
              width="74"
              height="74"
              preserveAspectRatio="xMidYMid meet"
              style={{
                filter: 'drop-shadow(0 6px 18px rgba(0, 210, 212, 0.45)) drop-shadow(0 2px 8px rgba(103, 200, 74, 0.35))'
              }}
            />
          </g>

          {/* ======================================================================= */}
          {/* TYPOGRAPHY: "graphic design" & SUBTITLE                                 */}
          {/* ======================================================================= */}
          <g>
            <text
              x="414"
              y="278"
              fill="#ffffff"
              fontSize="42"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.8px"
            >
              graphic
            </text>
            <text
              x="414"
              y="322"
              fill="#ffffff"
              fontSize="42"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.8px"
            >
              design
            </text>
            <text
              x="305"
              y="384"
              fill="#E2E8F0"
              fontSize="17"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
              letterSpacing="0.25px"
            >
              making complex ideas clear
            </text>
          </g>

          {/* ======================================================================= */}
          {/* RIGHT SIDE: LAYERS INSPECTOR DOCK                                       */}
          {/* ======================================================================= */}
          <g>
            {/* Vertical Separator */}
            <line x1="640" y1="144" x2="640" y2="505" stroke="rgba(255, 255, 255, 0.07)" strokeWidth="1" />

            {/* Layers Header */}
            <text
              x="656"
              y="166"
              fill="#94A3B8"
              fontSize="12"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
              letterSpacing="0.8px"
            >
              LAYERS
            </text>

            <text
              x="656"
              y="190"
              fill="#ffffff"
              fontSize="14.5"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
            >
              ▾ Layers
            </text>

            {/* Active Layer Highlight Bar */}
            <rect x="648" y="250" width="144" height="24" rx="5" fill="rgba(0, 210, 212, 0.16)" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="0.8" />

            {/* Layer 1: Photography */}
            <g transform="translate(668, 214)">
              {/* Eye Icon */}
              <ellipse cx="6" cy="4" rx="5" ry="3" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
              <circle cx="6" cy="4" r="1.5" fill="#94A3B8" />
              <text x="18" y="8" fill="#CBD5E1" fontSize="13" fontWeight="500" fontFamily="Inter, sans-serif">Photography</text>
            </g>

            {/* Layer 2: Text */}
            <g transform="translate(658, 238)">
              <text x="0" y="8" fill="#64748B" fontSize="10">▸</text>
              <text x="9" y="8" fill="#38BDF8" fontSize="12" fontWeight="800">T</text>
              <text x="22" y="8" fill="#CBD5E1" fontSize="13" fontWeight="500" fontFamily="Inter, sans-serif">Text</text>
            </g>

            {/* Layer 3: Assets (Active Selected Layer) */}
            <g transform="translate(658, 262)">
              <text x="0" y="8" fill="#00D2D4" fontSize="10">▸</text>
              <rect x="9" y="1" width="9" height="9" rx="2" fill="none" stroke="#00D2D4" strokeWidth="1.2" />
              <text x="22" y="8" fill="#ffffff" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">Assets</text>
            </g>

            {/* Layer 4: fx Effects */}
            <g transform="translate(668, 286)">
              <text x="4" y="8" fill="#67C84A" fontSize="11" fontWeight="800" fontStyle="italic">fx</text>
              <text x="19" y="8" fill="#CBD5E1" fontSize="13" fontWeight="500" fontFamily="Inter, sans-serif">Effects</text>
            </g>

            {/* Layer 5: Frame */}
            <g transform="translate(668, 310)">
              <rect x="3" y="1" width="9" height="9" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
              <text x="18" y="8" fill="#CBD5E1" fontSize="13" fontWeight="500" fontFamily="Inter, sans-serif">Frame</text>
            </g>

            {/* Layer 6: Layout */}
            <g transform="translate(668, 334)">
              <ellipse cx="6" cy="4" rx="5" ry="3" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
              <circle cx="6" cy="4" r="1.5" fill="#94A3B8" />
              <text x="18" y="8" fill="#CBD5E1" fontSize="13" fontWeight="500" fontFamily="Inter, sans-serif">Layout</text>
            </g>

            {/* Layer 7: Grid */}
            <g transform="translate(668, 358)">
              <ellipse cx="6" cy="4" rx="5" ry="3" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
              <circle cx="6" cy="4" r="1.5" fill="#94A3B8" />
              <text x="18" y="8" fill="#CBD5E1" fontSize="13" fontWeight="500" fontFamily="Inter, sans-serif">Grid</text>
            </g>

            {/* Layer 8: Assets */}
            <g transform="translate(668, 382)">
              <rect x="3" y="1" width="9" height="9" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
              <text x="18" y="8" fill="#CBD5E1" fontSize="13" fontWeight="500" fontFamily="Inter, sans-serif">Assets</text>
            </g>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 04. TOP FLOATING PANEL: GEOMETRY & EFFECTS ATTRIBUTES INSPECTOR           */}
        {/* ========================================================================= */}
        <g className="gd-float-top" filter="url(#gd-card-shadow)">
          <rect
            x="485"
            y="42"
            width="148"
            height="90"
            rx="12"
            fill="url(#gd-panel-bg)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.2"
          />

          {/* Row 1 Icons: 3D Polyhedron, Dual Squares, Fountain Pen, Bezier Wave */}
          <g transform="translate(497, 52)">
            {/* 3D Polyhedron / Isometric Cube */}
            <path d="M 9 2 L 17 6 L 17 14 L 9 18 L 1 14 L 1 6 Z M 9 2 L 9 18 M 1 6 L 9 10 L 17 6" fill="none" stroke="#00D2D4" strokeWidth="0.9" />
            {/* Overlapping Squares */}
            <rect x="25" y="4" width="9" height="9" fill="none" stroke="#38BDF8" strokeWidth="1" />
            <rect x="29" y="8" width="9" height="9" fill="none" stroke="#38BDF8" strokeWidth="1" />
            {/* Fountain Pen Tip */}
            <path d="M 52 4 L 56 14 L 52 17 L 48 14 Z M 52 10 L 52 17" fill="none" stroke="#67C84A" strokeWidth="1" />
            {/* Bezier Sine Wave */}
            <path d="M 68 14 Q 72 4 76 10 T 84 8" fill="none" stroke="#67C84A" strokeWidth="1.2" />
          </g>

          {/* Row 2: Diamond Gem, Hexagon, and Dual-Tone Gradient Bar */}
          <g transform="translate(497, 76)">
            {/* Gem Polyhedron */}
            <path d="M 7 2 L 13 8 L 7 14 L 1 8 Z" fill="none" stroke="#67C84A" strokeWidth="1" />
            {/* Hexagon */}
            <polygon points="25,4 32,4 35,9 32,14 25,14 22,9" fill="none" stroke="#00D2D4" strokeWidth="1" />
            {/* Master Color Gradient Bar Block */}
            <rect x="42" y="3" width="76" height="12" rx="3" fill="url(#gd-gradient-bar)" />
          </g>

          {/* Row 3: Horizontal Attribute Slider Tracks with Neon Knobs */}
          <g transform="translate(497, 102)">
            {/* Slider 1 */}
            <line x1="0" y1="4" x2="118" y2="4" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="0" y1="4" x2="68" y2="4" stroke="url(#gd-slider-track)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="68" cy="4" r="4.5" fill="#67C84A" stroke="#091024" strokeWidth="1.5" />

            {/* Slider 2 */}
            <line x1="0" y1="16" x2="118" y2="16" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="0" y1="16" x2="92" y2="16" stroke="#00D2D4" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="92" cy="16" r="4.5" fill="#00D2D4" stroke="#091024" strokeWidth="1.5" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 05. BOTTOM-LEFT FLOATING CARD: "Brand logo" ASSET CARD                    */}
        {/* ========================================================================= */}
        <g className="gd-float-bottom-left" filter="url(#gd-card-shadow)">
          <rect
            x="130"
            y="404"
            width="144"
            height="102"
            rx="12"
            fill="url(#gd-panel-bg)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.2"
          />

          {/* HexaLearn Brand Logo Mini Icon */}
          <image
            href={logoHref}
              xlinkHref={logoHref}
            x="142"
            y="416"
            width="34"
            height="34"
            preserveAspectRatio="xMidYMid meet"
            style={{
              filter: 'drop-shadow(0 2px 8px rgba(0, 210, 212, 0.4))'
            }}
          />

          {/* "Brand logo" Label */}
          <text
            x="185"
            y="432"
            fill="#ffffff"
            fontSize="15"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            Brand
          </text>
          <text
            x="185"
            y="448"
            fill="#00D2D4"
            fontSize="13"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
            letterSpacing="0.3px"
          >
            logo
          </text>

          {/* Twin Progress Slider Track Bars */}
          <g transform="translate(144, 477)">
            {/* Slider 1 */}
            <line x1="0" y1="0" x2="116" y2="0" stroke="rgba(255, 255, 255, 0.16)" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="0" x2="48" y2="0" stroke="#67C84A" strokeWidth="3" strokeLinecap="round" />
            <circle cx="48" cy="0" r="4" fill="#67C84A" />

            {/* Slider 2 */}
            <line x1="0" y1="13" x2="116" y2="13" stroke="rgba(255, 255, 255, 0.16)" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="13" x2="74" y2="13" stroke="#00D2D4" strokeWidth="3" strokeLinecap="round" />
            <circle cx="74" cy="13" r="4" fill="#00D2D4" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 06. BOTTOM-RIGHT FLOATING PANEL: COLOR PALETTE & SWATCH MATRIX            */}
        {/* ========================================================================= */}
        <g className="gd-float-bottom-right" filter="url(#gd-card-shadow)">
          <rect
            x="636"
            y="350"
            width="156"
            height="115"
            rx="12"
            fill="url(#gd-panel-bg)"
            stroke="rgba(0, 210, 212, 0.45)"
            strokeWidth="1.2"
          />

          {/* Top Master Color Bars (Vibrant Green, Lime, Cyan, Blue) */}
          <g transform="translate(646, 362)">
            <rect x="0" y="0" width="16" height="15" rx="3" fill="#10B981" />
            <rect x="19" y="0" width="16" height="15" rx="3" fill="#67C84A" />
            <rect x="38" y="0" width="16" height="15" rx="3" fill="#00D2D4" />
            <rect x="57" y="0" width="16" height="15" rx="3" fill="#0284C7" />
          </g>

          {/* Color Swatch Matrix (3 Rows of Color Chips) */}
          <g transform="translate(646, 386)">
            {/* Row 1: Cyan & Teal Spectrum */}
            <rect x="0" y="0" width="17" height="12" rx="2" fill="#00E5FF" />
            <rect x="20" y="0" width="17" height="12" rx="2" fill="#00D2D4" />
            <rect x="40" y="0" width="17" height="12" rx="2" fill="#06B6D4" />
            <rect x="60" y="0" width="17" height="12" rx="2" fill="#0284C7" />
            <rect x="80" y="0" width="17" height="12" rx="2" fill="#0369A1" />
            <rect x="100" y="0" width="17" height="12" rx="2" fill="#044E72" />
            <rect x="120" y="0" width="17" height="12" rx="2" fill="#073B52" />

            {/* Row 2: Emerald & Lime Spectrum */}
            <rect x="0" y="16" width="17" height="12" rx="2" fill="#A3E635" />
            <rect x="20" y="16" width="17" height="12" rx="2" fill="#67C84A" />
            <rect x="40" y="16" width="17" height="12" rx="2" fill="#3E8F2A" />
            <rect x="60" y="16" width="17" height="12" rx="2" fill="#10B981" />
            <rect x="80" y="16" width="17" height="12" rx="2" fill="#059669" />
            <rect x="100" y="16" width="17" height="12" rx="2" fill="#047857" />
            <rect x="120" y="16" width="17" height="12" rx="2" fill="#064E3B" />

            {/* Row 3: Dark Slate & Neutral Palette */}
            <rect x="0" y="32" width="17" height="12" rx="2" fill="#020817" />
            <rect x="20" y="32" width="17" height="12" rx="2" fill="#0F172A" />
            <rect x="40" y="32" width="17" height="12" rx="2" fill="#1E293B" />
            <rect x="60" y="32" width="17" height="12" rx="2" fill="#334155" />
            <rect x="80" y="32" width="17" height="12" rx="2" fill="#475569" />
            <rect x="100" y="32" width="17" height="12" rx="2" fill="#64748B" />
            <rect x="120" y="32" width="17" height="12" rx="2" fill="#94A3B8" />
          </g>

          {/* Bottom Utility Controls */}
          <g transform="translate(646, 442)">
            <line x1="0" y1="2" x2="3" y2="2" stroke="#64748B" strokeWidth="1" />
            <line x1="0" y1="5" x2="6" y2="5" stroke="#64748B" strokeWidth="1" />
            <line x1="0" y1="8" x2="4" y2="8" stroke="#64748B" strokeWidth="1" />
            {/* Triple Dots */}
            <circle cx="128" cy="5" r="1.5" fill="#64748B" />
            <circle cx="133" cy="5" r="1.5" fill="#64748B" />
            <circle cx="138" cy="5" r="1.5" fill="#64748B" />
          </g>
        </g>
      </svg>
    </div>
  );
};
