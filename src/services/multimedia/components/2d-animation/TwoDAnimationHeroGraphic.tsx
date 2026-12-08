import React from 'react';

export const TwoDAnimationHeroGraphic: React.FC = () => {
  return (
    <div
      className="tda-hero-graphic"
      role="img"
      aria-label="HexaLearn 2D Character Animation Studio and Multi-Track Production Workstation"
    >
      <style>{`
        .tda-hero-graphic {
          width: 100%;
          max-width: 640px;
          margin: 0 auto;
          position: relative;
          aspect-ratio: 1.39 / 1;
          overflow: hidden;
          border-radius: 20px;
          box-shadow: 0 20px 50px rgba(0, 18, 56, 0.35);
        }

        .tda-hero-graphic svg {
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .tda-float {
          animation: tdaFloat 4.2s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .tda-float-delay {
          animation: tdaFloat 4.8s ease-in-out 1.2s infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .tda-pulse {
          animation: tdaPulse 2.6s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .tda-play {
          animation: tdaPlay 2.6s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .tda-dash {
          animation: tdaDash 8s linear infinite;
        }

        .tda-playhead-pulse {
          animation: tdaPinPulse 2s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        @keyframes tdaFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes tdaPulse {
          0%, 100% { opacity: 0.65; transform: scale(0.96); }
          50% { opacity: 1; transform: scale(1.04); }
        }

        @keyframes tdaPlay {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 4px rgba(103, 200, 74, 0.4));
          }
          50% {
            transform: scale(1.06);
            filter: drop-shadow(0 0 10px rgba(0, 210, 212, 0.7));
          }
        }

        @keyframes tdaDash {
          to { stroke-dashoffset: -40; }
        }

        @keyframes tdaPinPulse {
          0%, 100% { filter: drop-shadow(0 0 3px #00E5FF); }
          50% { filter: drop-shadow(0 0 7px #67C84A); }
        }

        @media (max-width: 640px) {
          .tda-hero-graphic {
            border-radius: 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .tda-hero-graphic *,
          .tda-hero-graphic *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 640 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HexaLearn 2D Character Animation Studio and Multi-Track Sequencer Workstation"
      >
        <defs>
          <linearGradient id="tda-navy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#183C75" />
            <stop offset="100%" stopColor="#001238" />
          </linearGradient>

          <linearGradient id="tda-screen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EFF6FC" />
          </linearGradient>

          <linearGradient id="tda-cyan-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Crisp, Subtle Soft Shadow */}
          <filter id="tda-shadow" x="-15%" y="-15%" width="130%" height="135%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="5" />
            <feOffset dy="5" />
            <feComponentTransfer>
              <feFuncA type="linear" slope=".22" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Refined Technical Glow Filter */}
          <filter id="tda-subtle-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#00D2D4" floodOpacity="0.32" />
          </filter>

          {/* Background Technical Grid */}
          <pattern id="tda-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#8BAFCB" opacity=".16" />
          </pattern>
        </defs>

        {/* Technical Coordinate Background Grid Lines */}
        <rect width="640" height="460" fill="url(#tda-grid)" opacity=".3" />

        {/* Ambient Radial Lights */}
        <ellipse cx="320" cy="140" rx="220" ry="120" fill="rgba(0, 210, 212, 0.06)" filter="blur(35px)" />
        <ellipse cx="120" cy="360" rx="150" ry="70" fill="rgba(103, 200, 74, 0.06)" filter="blur(30px)" />
        <ellipse cx="530" cy="280" rx="110" ry="80" fill="rgba(0, 210, 212, 0.07)" filter="blur(30px)" />

        {/* Decorative Technical Nodes */}
        <circle cx="28" cy="245" r="3.5" fill="#67C84A" className="tda-pulse" />
        <circle cx="612" cy="105" r="4" fill="#00D2D4" className="tda-pulse" />

        {/* ========================================================================= */}
        {/* 01. TOP-LEFT: EXPRESSION SHEET STORYBOARD PANEL (Clear of Monitor)         */}
        {/* ========================================================================= */}
        <g className="tda-float" filter="url(#tda-shadow)">
          <rect x="20" y="46" width="124" height="152" rx="12" fill="#FFFFFF" stroke="#C9DDF0" strokeWidth="1.5" />
          <rect x="20" y="46" width="124" height="24" rx="12" fill="#14366A" />
          <path d="M20 58V70H144V58" fill="#14366A" />
          <circle cx="32" cy="58" r="2.5" fill="#F59E5B" />
          <circle cx="41" cy="58" r="2.5" fill="#67C84A" />
          <circle cx="50" cy="58" r="2.5" fill="#38BDF8" />
          <text x="62" y="61" fontSize="7.5" fill="#FFFFFF" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.6px">
            EXPRESSIONS
          </text>

          {/* Expression 1: Joy / Smile */}
          <g transform="translate(0, 0)">
            <circle cx="82" cy="98" r="18" fill="#F5C69E" />
            <path d="M66 93Q67 73 83 79Q98 79 97 95Q88 86 81 87Q74 87 66 93" fill="#172A4D" />
            <circle cx="76" cy="100" r="2" fill="#001238" />
            <circle cx="89" cy="100" r="2" fill="#001238" />
            <path d="M77 107Q83 113 90 107" fill="none" stroke="#001238" strokeWidth="1.6" strokeLinecap="round" />
            <text x="82" y="125" textAnchor="middle" fontSize="6.5" fill="#64748B" fontWeight="700">JOY / SMILE</text>
          </g>

          {/* Divider */}
          <line x1="32" y1="133" x2="132" y2="133" stroke="#E2EBF4" strokeWidth="1" strokeDasharray="3 3" />

          {/* Expression 2: Dialogue / Wink */}
          <g transform="translate(0, 48)">
            <circle cx="52" cy="116" r="10.5" fill="#F5C69E" />
            <path d="M43 113Q43 100 53 103Q62 103 62 114Q56 109 52 109Q48 109 43 113" fill="#172A4D" />
            <path d="M48 115L52 116.5M55 116.5L59 115" stroke="#001238" strokeWidth="1.2" strokeLinecap="round" />
            <ellipse cx="53" cy="122" rx="2" ry="1.5" fill="#001238" />
            <text x="70" y="120" fontSize="7" fill="#14366A" fontWeight="800">TALK / WINK</text>
            <text x="70" y="129" fontSize="6" fill="#94A3B8" fontWeight="600">Phoneme sync</text>
          </g>

          {/* Bottom tag */}
          <rect x="28" y="181" width="108" height="11" rx="4" fill="#F0F6FC" />
          <text x="82" y="189" textAnchor="middle" fontSize="6.5" fill="#0284C7" fontWeight="700" letterSpacing="0.4px">
            RIGGED MODEL SHEET
          </text>
        </g>

        {/* ========================================================================= */}
        {/* 02. CENTER: MAIN 2D CHARACTER ANIMATION MONITOR                            */}
        {/*     (Centered, Clean 3-Frame Walk Sequence, Zero Overlap)                  */}
        {/* ========================================================================= */}
        <g filter="url(#tda-shadow)">
          {/* Monitor Chassis */}
          <rect x="156" y="50" width="336" height="228" rx="14" fill="url(#tda-navy)" stroke="#4A7599" strokeOpacity=".45" strokeWidth="1.2" />
          <rect x="165" y="59" width="318" height="202" rx="9" fill="url(#tda-screen)" />

          {/* Titlebar Header */}
          <path d="M165 68Q165 59 174 59H474Q483 59 483 68V79H165Z" fill="#DCE8F5" />
          <circle cx="178" cy="69" r="2.8" fill="#F59E5B" />
          <circle cx="187" cy="69" r="2.8" fill="#67C84A" />
          <circle cx="196" cy="69" r="2.8" fill="#38BDF8" />
          <text x="214" y="72" fontSize="7.8" fill="#4B6079" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.6px">
            2D CHARACTER ANIMATION
          </text>
          <text x="473" y="72" textAnchor="end" fontSize="7" fill="#0284C7" fontWeight="800" fontFamily="monospace">
            60 FPS HD
          </text>

          {/* Animation Keyframe Slots (3 Clean, Spacious Viewports) */}
          <g>
            <rect x="174" y="87" width="94" height="136" rx="6" fill="#EAF3FC" stroke="#D3E4F4" strokeWidth="1" />
            <rect x="278" y="87" width="94" height="136" rx="6" fill="#EAF3FC" stroke="#D3E4F4" strokeWidth="1" />
            <rect x="382" y="87" width="94" height="136" rx="6" fill="#EAF3FC" stroke="#D3E4F4" strokeWidth="1" />
          </g>

          {/* Keyframe Slot Headers */}
          <text x="221" y="100" textAnchor="middle" fontSize="6.5" fill="#64748B" fontWeight="700">POSE 01: CONTACT</text>
          <text x="325" y="100" textAnchor="middle" fontSize="6.5" fill="#0284C7" fontWeight="800">POSE 02: PASSING</text>
          <text x="429" y="100" textAnchor="middle" fontSize="6.5" fill="#64748B" fontWeight="700">POSE 03: APEX</text>

          {/* Character 1 (Pose 01: Contact) */}
          <g transform="translate(182, 98)">
            <circle cx="39" cy="40" r="13" fill="#F5C69E" />
            <path d="M26 37Q26 19 39 22Q53 22 51 38Q43 28 38 29Q30 29 26 37" fill="#172A4D" />
            <circle cx="34" cy="41" r="1.8" fill="#001238" />
            <circle cx="44" cy="41" r="1.8" fill="#001238" />
            <path d="M34 47Q39 52 45 47" fill="none" stroke="#001238" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M25 56Q39 48 53 56L57 88H21Z" fill="#67C84A" />
            <path d="M27 61L15 74" stroke="#F5C69E" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M51 61L63 72" stroke="#F5C69E" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M29 86L18 111" stroke="#17396C" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M49 86L60 110" stroke="#17396C" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M8 114H70" stroke="#B7D3E6" strokeWidth="1.4" strokeDasharray="3 3" />
          </g>

          {/* Character 2 (Pose 02: Passing - Highlighted Active) */}
          <g transform="translate(286, 94)">
            <circle cx="39" cy="40" r="13" fill="#F5C69E" />
            <path d="M26 37Q26 19 39 22Q53 22 51 38Q43 28 38 29Q30 29 26 37" fill="#172A4D" />
            <circle cx="34" cy="41" r="1.8" fill="#001238" />
            <circle cx="44" cy="41" r="1.8" fill="#001238" />
            <path d="M34 47Q39 52 45 47" fill="none" stroke="#001238" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M25 56Q39 48 53 56L57 88H21Z" fill="#67C84A" />
            <path d="M27 61L25 75" stroke="#F5C69E" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M51 61L54 75" stroke="#F5C69E" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M32 86L34 112" stroke="#17396C" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M46 86L54 102L47 111" stroke="#17396C" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M8 118H70" stroke="#0284C7" strokeWidth="1.6" />
          </g>

          {/* Character 3 (Pose 03: Apex / Follow-Through) */}
          <g transform="translate(390, 96)">
            <circle cx="39" cy="40" r="13" fill="#F5C69E" />
            <path d="M26 37Q26 19 39 22Q53 22 51 38Q43 28 38 29Q30 29 26 37" fill="#172A4D" />
            <circle cx="34" cy="41" r="1.8" fill="#001238" />
            <circle cx="44" cy="41" r="1.8" fill="#001238" />
            <path d="M34 47Q39 52 45 47" fill="none" stroke="#001238" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M25 56Q39 48 53 56L57 88H21Z" fill="#67C84A" />
            <path d="M27 61L39 74" stroke="#F5C69E" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M51 61L41 73" stroke="#F5C69E" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M29 86L40 111" stroke="#17396C" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M49 86L38 111" stroke="#17396C" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M8 116H70" stroke="#B7D3E6" strokeWidth="1.4" strokeDasharray="3 3" />
          </g>

          {/* Playback Controls Scrubber Bar Inside Monitor */}
          <g transform="translate(0, 7)">
            <circle cx="192" cy="235" r="9" fill="#001F51" />
            <polygon points="190,231 197,235 190,239" fill="#FFFFFF" />
            <rect x="210" y="232" width="254" height="6" rx="3" fill="#DCE7F3" />
            <rect x="210" y="232" width="160" height="6" rx="3" fill="#67C84A" />
            <circle cx="370" cy="235" r="4.5" fill="#00E5FF" />
          </g>
        </g>

        {/* Monitor Base Stand (Clean, Centered, Stable) */}
        <path d="M308 278V296H340V278" fill="#17396C" />
        <path d="M280 296H368L378 306H270Z" fill="#0C2752" />

        {/* ========================================================================= */}
        {/* 03. TOP-RIGHT: ASSETS READY BADGE (Spacious, Clear of Monitor)             */}
        {/* ========================================================================= */}
        <g className="tda-float-delay" filter="url(#tda-shadow)">
          <rect x="504" y="46" width="116" height="46" rx="10" fill="#FFFFFF" stroke="#D3E3F0" strokeWidth="1.5" />
          <circle cx="522" cy="69" r="10" fill="#EAF5E6" />
          <path d="M517 69L521 73L528 65" fill="none" stroke="#3E8F2A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="538" y="66" fill="#001238" fontSize="8" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
            ASSETS READY
          </text>
          <text x="538" y="78" fill="#64748B" fontSize="6.8" fontWeight="600">
            Rigged & approved
          </text>
        </g>

        {/* ========================================================================= */}
        {/* 04. RIGHT: VERTICAL GLOWING TOOL PALETTE & 3D ISOMETRIC LAYER STACK        */}
        {/* ========================================================================= */}
        <g filter="url(#tda-subtle-glow)">
          {/* Vertical Tool Palette Capsule */}
          <rect
            x="540"
            y="108"
            width="44"
            height="144"
            rx="22"
            fill="#06152D"
            stroke="#00D2D4"
            strokeWidth="1.6"
          />

          {/* Tool 1: Pointer Arrow Tool */}
          <g transform="translate(553, 120)">
            <path
              d="M 2 2 L 14 14 L 8 14.5 L 11 20 L 8.5 21.2 L 5.5 15.5 L 1.5 19 Z"
              fill="#67C84A"
            />
          </g>

          {/* Tool 2: Vector Pen Tool */}
          <g transform="translate(553, 150)">
            <path
              d="M 8 2 L 13 7 C 14 8 12.5 10 10.5 10 L 8 16 L 6 16 L 3.5 10 C 1.5 10 0 8 1 7 Z"
              fill="none"
              stroke="#67C84A"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="7" cy="7.5" r="1" fill="#67C84A" />
            <line x1="7" y1="9" x2="7" y2="16" stroke="#67C84A" strokeWidth="1" />
          </g>

          {/* Tool 3: Flat Layer Stack */}
          <g transform="translate(553, 180)">
            <polygon points="8,2 15,5.5 8,9 1,5.5" fill="none" stroke="#67C84A" strokeWidth="1.4" />
            <path d="M 1 8.5 L 8 12 L 15 8.5" fill="none" stroke="#67C84A" strokeWidth="1.4" />
            <path d="M 1 11.5 L 8 15 L 15 11.5" fill="none" stroke="#67C84A" strokeWidth="1.4" />
          </g>

          {/* Tool 4: Typography Serif 'T' */}
          <g transform="translate(554, 210)">
            <line x1="1" y1="2" x2="13" y2="2" stroke="#00D2D4" strokeWidth="1.6" />
            <line x1="1" y1="2" x2="1" y2="5" stroke="#00D2D4" strokeWidth="1.6" />
            <line x1="13" y1="2" x2="13" y2="5" stroke="#00D2D4" strokeWidth="1.6" />
            <line x1="7" y1="2" x2="7" y2="15" stroke="#00D2D4" strokeWidth="1.6" />
            <line x1="3.5" y1="15" x2="10.5" y2="15" stroke="#00D2D4" strokeWidth="1.6" />
          </g>
        </g>

        {/* Dotted Trace Wire connecting Palette to 3D Layers */}
        <path
          d="M 562 254 C 562 263 562 266 562 272"
          stroke="#00D2D4"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          fill="none"
          className="tda-dash"
        />

        {/* 3D Isometric Glowing Layer Stack */}
        <g filter="url(#tda-subtle-glow)" className="tda-float">
          {/* Top Layer Plate (Lime Outline) */}
          <polygon
            points="562,274 584,285 562,296 540,285"
            fill="rgba(103, 200, 74, 0.2)"
            stroke="#67C84A"
            strokeWidth="1.6"
          />

          {/* Middle Layer Plate (Electric Cyan Outline) */}
          <polygon
            points="562,286 584,297 562,308 540,297"
            fill="rgba(0, 210, 212, 0.18)"
            stroke="#00D2D4"
            strokeWidth="1.6"
          />

          {/* Bottom Layer Plate (Deep Cyan) */}
          <polygon
            points="562,298 584,309 562,320 540,309"
            fill="rgba(0, 210, 212, 0.12)"
            stroke="#00D2D4"
            strokeWidth="1.6"
          />
        </g>

        {/* ========================================================================= */}
        {/* 05. BOTTOM: UNIFIED ANIMATION SEQUENCER & DRAWING CONSOLE                  */}
        {/*     (Spacious, Non-Congested, Level & Level Margin)                       */}
        {/* ========================================================================= */}
        <g filter="url(#tda-shadow)">
          {/* Main Console Chassis */}
          <rect
            x="24"
            y="320"
            width="592"
            height="116"
            rx="16"
            fill="#05142B"
            stroke="#00D2D4"
            strokeOpacity=".75"
            strokeWidth="1.5"
          />

          {/* ---------------- LEFT CONSOLE: MULTI-TRACK SEQUENCER ---------------- */}
          {/* Track 1: Camera Track */}
          <g transform="translate(42, 332)">
            <rect x="0" y="2" width="12" height="9" rx="2" fill="none" stroke="#67C84A" strokeWidth="1.4" />
            <path d="M 12 4 L 16 2 L 16 11 L 12 9 Z" fill="none" stroke="#67C84A" strokeWidth="1.4" strokeLinejoin="round" />
            <text x="22" y="9.5" fontSize="6.5" fill="#67C84A" fontWeight="800">CAMERA</text>
            <line x1="68" y1="6.5" x2="350" y2="6.5" stroke="#00D2D4" strokeWidth="1" strokeOpacity=".3" />
            <rect x="74" y="2" width="180" height="9" rx="3" fill="rgba(0, 210, 212, 0.22)" />
            <circle cx="254" cy="6.5" r="3" fill="#00E5FF" />
          </g>

          {/* Track 2: Scene & Character Keyframe Track */}
          <g transform="translate(42, 358)">
            <rect x="0" y="0" width="14" height="11" rx="2" fill="none" stroke="#67C84A" strokeWidth="1.4" />
            <path d="M 2.5 8 L 5 4.5 L 8 8 L 10 6.5 L 11.5 8" fill="none" stroke="#67C84A" strokeWidth="1.2" strokeLinecap="round" />
            <text x="22" y="8" fontSize="6.5" fill="#67C84A" fontWeight="800">ACTION</text>
            <line x1="68" y1="5.5" x2="350" y2="5.5" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
            {/* Action Block 1 (Cyan) */}
            <rect x="74" y="1" width="90" height="9" rx="3" fill="#00D2D4" />
            {/* Action Block 2 (Lime) */}
            <rect x="172" y="1" width="128" height="9" rx="3" fill="#67C84A" />
          </g>

          {/* Track 3: Audio & Voiceover Lip-Sync Track */}
          <g transform="translate(42, 384)">
            <circle cx="3" cy="9" r="2" fill="#67C84A" />
            <circle cx="10" cy="7" r="2" fill="#67C84A" />
            <line x1="5" y1="9" x2="5" y2="2" stroke="#67C84A" strokeWidth="1.4" />
            <line x1="12" y1="7" x2="12" y2="0.5" stroke="#67C84A" strokeWidth="1.4" />
            <line x1="5" y1="2" x2="12" y2="0.5" stroke="#67C84A" strokeWidth="1.8" />
            <text x="22" y="8" fontSize="6.5" fill="#67C84A" fontWeight="800">AUDIO</text>
            <line x1="68" y1="5.5" x2="350" y2="5.5" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
            {/* Audio waveform blocks */}
            <rect x="74" y="1" width="60" height="9" rx="3" fill="#67C84A" opacity=".85" />
            <line x1="134" y1="5.5" x2="228" y2="5.5" stroke="#67C84A" strokeWidth="1.4" />
            <rect x="228" y="1" width="76" height="9" rx="3" fill="#67C84A" opacity=".85" />

            {/* Keyframe Diamonds ◆ */}
            <polygon points="144,5.5 148,2 152,5.5 148,9" fill="#001238" stroke="#67C84A" strokeWidth="1.4" />
            <polygon points="186,5.5 190,1.5 194,5.5 190,9.5" fill="#67C84A" stroke="#FFFFFF" strokeWidth="1.4" />
            <polygon points="214,5.5 218,2 222,5.5 218,9" fill="#001238" stroke="#67C84A" strokeWidth="1.4" />
            <polygon points="274,5.5 278,1.5 282,5.5 278,9.5" fill="#67C84A" stroke="#FFFFFF" strokeWidth="1.4" />
          </g>

          {/* Glowing Playhead Scrubber Needle */}
          <g className="tda-playhead-pulse">
            <circle cx="232" cy="330" r="3.2" fill="#FFFFFF" stroke="#00E5FF" strokeWidth="1.2" />
            <line x1="232" y1="333" x2="232" y2="408" stroke="#FFFFFF" strokeWidth="1.6" />
          </g>

          {/* Center Vertical Divider Line */}
          <line x1="406" y1="330" x2="406" y2="426" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" strokeDasharray="3 3" />

          {/* ---------------- RIGHT CONSOLE: DIGITAL DRAWING TABLET ---------------- */}
          {/* Inner Drawing Canvas Screen */}
          <g transform="translate(420, 330)">
            <rect x="0" y="0" width="144" height="96" rx="8" fill="#F8FBFF" stroke="#C9DCED" strokeWidth="1.2" />
            {/* Tablet Header */}
            <rect x="0" y="0" width="144" height="18" rx="8" fill="#EAF3FC" />
            <text x="10" y="12" fontSize="6.5" fill="#14366A" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              STYLUS CANVAS
            </text>
            <text x="134" y="12" textAnchor="end" fontSize="6" fill="#3E8F2A" fontWeight="700">
              PRESSURE 100%
            </text>

            {/* Character Sketch on Tablet */}
            <g transform="translate(68, 56)">
              <circle cx="0" cy="-12" r="8" fill="#E2EDF8" stroke="#7B9BB8" strokeWidth="1.2" />
              <path d="M -7 -14 Q -6 -23 1 -21 Q 8 -21 8 -13" fill="#17396C" />
              <path d="M -8 -4 Q 0 -9 9 -4 L 10 14 H -12 Z" fill="#D3F1C7" stroke="#3E8F2A" strokeWidth="1.2" />
              <path d="M -6 0 L -13 7 M 6 0 L 14 5" stroke="#7B9BB8" strokeWidth="2" strokeLinecap="round" />
              <path d="M -5 14 L -8 20 M 6 14 L 9 20" stroke="#7B9BB8" strokeWidth="2" strokeLinecap="round" />
              {/* Motion arcs */}
              <path d="M -18 -8 Q -24 -14 -17 -19" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="2 2" fill="none" />
              <path d="M 17 -8 Q 24 -14 19 -19" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="2 2" fill="none" />
            </g>

            {/* Stylus Pen resting along right edge of canvas */}
            <g transform="translate(148, 8)">
              <rect x="18" y="0" width="6" height="78" rx="3" fill="#0E244B" stroke="#00D2D4" strokeWidth="1" />
              <polygon points="18,0 21,-9 24,0" fill="#67C84A" />
              <rect x="18" y="68" width="6" height="10" rx="2" fill="#00D2D4" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default TwoDAnimationHeroGraphic;
