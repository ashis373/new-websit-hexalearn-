import React from 'react';

export const ExplainerVideosHeroGraphic: React.FC = () => {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const logoHref = `${cleanBaseUrl}hexalearn-favicon.png`;

  return (
    <div className="ev-hero-graphic" role="img" aria-label="HexaLearn Animated Explainer Video Studio Workstation">
      <style>{`
        .ev-hero-graphic {
          width: 100%;
          max-width: 660px;
          margin: 0 auto;
          position: relative;
          aspect-ratio: 1.47 / 1;
          overflow: hidden;
          border-radius: 20px;
          background:
            radial-gradient(circle at 80% 15%, rgba(0, 210, 212, 0.16), transparent 38%),
            radial-gradient(circle at 18% 85%, rgba(103, 200, 74, 0.16), transparent 38%),
            linear-gradient(145deg, #001e40 0%, #00102e 50%, #00081a 100%);
          border: 1px solid rgba(0, 210, 212, 0.32);
          box-shadow: 0 24px 65px rgba(0, 18, 56, 0.45);
        }

        .ev-hero-graphic svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        .ev-float {
          animation: evFloat 4.2s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .ev-float-delay {
          animation: evFloat 4.8s ease-in-out 1s infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .ev-pulse {
          animation: evPulse 2.4s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .ev-play {
          animation: evPlay 2.8s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }

        .ev-rec-dot {
          animation: evLiveRecBlink 1.8s ease-in-out infinite;
        }

        .ev-playhead-sweep {
          animation: evPlayheadScan 8s linear infinite;
        }

        .ev-wave-bar {
          animation: evWave 1.4s ease-in-out infinite alternate;
          transform-box: fill-box;
          transform-origin: bottom;
        }

        @keyframes evPlayheadScan {
          0% {
            transform: translateX(0px);
          }
          100% {
            transform: translateX(390px);
          }
        }

        @keyframes evFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        @keyframes evPulse {
          0%, 100% { opacity: .55; transform: scale(.95); }
          50% { opacity: 1; transform: scale(1.05); }
        }

        @keyframes evLiveRecBlink {
          0%, 100% {
            opacity: 1;
            filter: drop-shadow(0 0 5px #EF4444);
          }
          50% {
            opacity: 0.3;
            filter: drop-shadow(0 0 1px #EF4444);
          }
        }

        @keyframes evPlay {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 6px rgba(103, 200, 74, 0.4));
          }
          50% {
            transform: scale(1.08);
            filter: drop-shadow(0 0 14px rgba(0, 210, 212, 0.8));
          }
        }

        @keyframes evWave {
          0% { transform: scaleY(0.35); opacity: 0.6; }
          100% { transform: scaleY(1); opacity: 1; }
        }

        @media (max-width: 520px) {
          .ev-hero-graphic {
            border-radius: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ev-hero-graphic *,
          .ev-hero-graphic *::before {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <svg
        viewBox="0 0 640 436"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="HexaLearn Animated Explainer Video Production Scene and Studio Timeline"
      >
        <defs>
          <linearGradient id="ev-screen" x1="170" y1="60" x2="470" y2="250" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0B3E63" />
            <stop offset="1" stopColor="#001733" />
          </linearGradient>

          <linearGradient id="ev-green" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#8BE66C" />
            <stop offset="1" stopColor="#3E8F2A" />
          </linearGradient>

          <linearGradient id="ev-cyan" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#4CE8E5" />
            <stop offset="1" stopColor="#00AFC0" />
          </linearGradient>

          <filter id="ev-shadow" x="-20%" y="-20%" width="140%" height="150%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="7" />
            <feOffset dy="7" />
            <feComponentTransfer>
              <feFuncA type="linear" slope=".28" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <pattern id="ev-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#8BAFCB" opacity=".18" />
          </pattern>
        </defs>

        {/* Technical Coordinate Background Grid Lines */}
        <rect width="640" height="436" fill="url(#ev-grid)" opacity=".35" />

        {/* Ambient Radial Lights */}
        <ellipse cx="320" cy="140" rx="220" ry="120" fill="rgba(0, 210, 212, 0.08)" filter="blur(30px)" />
        <ellipse cx="500" cy="340" rx="160" ry="80" fill="rgba(103, 200, 74, 0.08)" filter="blur(30px)" />

        {/* ========================================================================= */}
        {/* 01. TOP CONTROL HEADER BAR (Eliminates dead space & extraneous circles)   */}
        {/* ========================================================================= */}
        <g>
          {/* Studio Identity Pill */}
          <rect
            x="20"
            y="14"
            width="186"
            height="24"
            rx="12"
            fill="#081832"
            stroke="rgba(0, 210, 212, 0.35)"
            strokeWidth="1.2"
          />
          {/* Live Recording Dot */}
          <circle cx="34" cy="26" r="3.5" fill="#EF4444" className="ev-rec-dot" />
          <text
            x="46"
            y="30"
            fill="#E2E8F0"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.8px"
          >
            EXPLAINER VIDEO STUDIO
          </text>

          {/* Center Engine Indicator */}
          <text
            x="320"
            y="30"
            textAnchor="middle"
            fill="#64748B"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
            letterSpacing="0.8px"
          >
            HEXALEARN ANIMATION ENGINE
          </text>

          {/* Right Status Readout */}
          <text
            x="620"
            y="30"
            textAnchor="end"
            fill="#00D2D4"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
            letterSpacing="0.8px"
          >
            SCENE 04 · 4K UHD 60FPS
          </text>
        </g>

        {/* ========================================================================= */}
        {/* 02. MAIN VIDEO COMPOSITION: CHARACTER ANIMATION & STAGE                    */}
        {/* ========================================================================= */}
        <g filter="url(#ev-shadow)">
          {/* Chassis */}
          <rect x="146" y="48" width="348" height="206" rx="14" fill="#001027" stroke="#4C7797" strokeOpacity=".65" strokeWidth="1.2" />
          <rect x="154" y="56" width="332" height="190" rx="10" fill="url(#ev-screen)" />

          {/* Screen Titlebar Header */}
          <rect x="154" y="56" width="332" height="26" rx="9" fill="#FFFFFF" fillOpacity=".055" />
          <circle cx="168" cy="69" r="3" fill="#F87171" />
          <circle cx="178" cy="69" r="3" fill="#FBBF24" />
          <circle cx="188" cy="69" r="3" fill="#67C84A" />
          <text x="206" y="73" fill="#B9D1E2" fontSize="8" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
            SCENE 04 / ANIMATION PREVIEW
          </text>
          <text x="472" y="73" textAnchor="end" fill="#00D2D4" fontSize="7.5" fontWeight="800" fontFamily="monospace" letterSpacing="0.8px">
            FRAME 084 / 180
          </text>

          {/* Main Scene Background Canvas */}
          <rect x="164" y="86" width="312" height="150" rx="7" fill="#062B4B" />
          <circle cx="390" cy="120" r="36" fill="#00D2D4" fillOpacity=".08" />
          <circle cx="390" cy="120" r="22" fill="#00D2D4" fillOpacity=".08" />

          {/* Abstract Scenic Environment Hills */}
          <path d="M164 195 Q230 162 290 190 T476 180 V236 H164Z" fill="#0B4962" opacity=".8" />
          <path d="M164 210 Q240 178 315 208 T476 198 V236 H164Z" fill="#0D3C52" />
          <path d="M164 226 H476" stroke="#38BDF8" strokeOpacity=".3" />

          {/* Floating Chart Callout 1 (Top-Left) */}
          <g className="ev-float">
            <rect x="178" y="104" width="58" height="34" rx="6" fill="#00142E" fillOpacity=".85" stroke="#67C84A" strokeOpacity=".7" strokeWidth="1" />
            <path d="M188 122 L196 113 L205 121 L220 109" stroke="#8BE66C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="220" cy="109" r="2.5" fill="#8BE66C" />
          </g>

          {/* Floating Chart Callout 2 (Bottom-Right) */}
          <g className="ev-float-delay">
            <rect x="406" y="160" width="56" height="34" rx="6" fill="#00142E" fillOpacity=".85" stroke="#38BDF8" strokeOpacity=".7" strokeWidth="1" />
            <path d="M416 180 L425 170 L433 176 L444 165" stroke="#4CE8E5" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* 2D Animated Explainer Character */}
          <g className="ev-float">
            {/* Character Shadow */}
            <ellipse cx="320" cy="216" rx="30" ry="6" fill="#00152B" opacity=".55" />

            {/* Body */}
            <path d="M297 165 Q300 145 320 145 Q340 145 343 165 L350 206 Q320 220 291 206Z" fill="url(#ev-green)" />
            <path d="M306 161 Q320 173 334 161 L338 203 Q320 211 302 203Z" fill="#3E8F2A" />

            {/* Neck */}
            <rect x="312" y="134" width="16" height="18" rx="5" fill="#E9A77A" />

            {/* Head */}
            <ellipse cx="320" cy="120" rx="23" ry="26" fill="#F1B78E" />
            <path d="M297 118 Q294 94 320 92 Q344 93 344 117 Q335 104 322 106 Q308 107 297 118Z" fill="#12304C" />
            <path d="M300 114 Q298 104 305 98" stroke="#12304C" strokeWidth="5.5" strokeLinecap="round" />

            {/* Face Eyes & Smile */}
            <circle cx="312" cy="122" r="2" fill="#17344B" />
            <circle cx="329" cy="122" r="2" fill="#17344B" />
            <path d="M314 132 Q320 137 327 131" stroke="#A85D50" strokeWidth="1.6" strokeLinecap="round" />

            {/* Arms */}
            <path d="M300 164 Q286 172 276 157" stroke="#F1B78E" strokeWidth="9" strokeLinecap="round" />
            <path d="M339 164 Q354 155 362 141" stroke="#F1B78E" strokeWidth="9" strokeLinecap="round" />

            {/* Hands */}
            <circle cx="276" cy="157" r="4.5" fill="#F1B78E" />
            <circle cx="362" cy="141" r="4.5" fill="#F1B78E" />

            {/* Legs */}
            <path d="M306 203 L302 223" stroke="#B8D4E6" strokeWidth="9" strokeLinecap="round" />
            <path d="M332 203 L336 223" stroke="#B8D4E6" strokeWidth="9" strokeLinecap="round" />
            <path d="M302 223 L289 225" stroke="#D7E7F2" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M336 223 L348 225" stroke="#D7E7F2" strokeWidth="6.5" strokeLinecap="round" />
          </g>

          {/* Kinetic Energy Motion Accents */}
          <g stroke="#67C84A" strokeWidth="1.8" strokeLinecap="round" opacity=".8">
            <path d="M276 130 L266 123" />
            <path d="M270 139 L258 136" />
            <path d="M366 114 L377 105" />
            <path d="M371 125 L382 122" />
          </g>

          {/* Central Play Trigger Button */}
          <g className="ev-play">
            <circle cx="320" cy="165" r="19" fill="#001238" fillOpacity=".85" stroke="#FFFFFF" strokeOpacity=".7" />
            <circle cx="320" cy="165" r="14" fill="url(#ev-green)" />
            <path d="M316 157 L327 165 L316 173Z" fill="#001238" />
          </g>

          {/* Scene Duration Progress Capsule */}
          <rect x="178" y="222" width="95" height="10" rx="5" fill="#FFFFFF" fillOpacity=".1" />
          <rect x="178" y="222" width="60" height="10" rx="5" fill="#67C84A" fillOpacity=".85" />
        </g>

        {/* ========================================================================= */}
        {/* 03. LEFT STORYBOARD CARD & STATUS BADGE                                   */}
        {/* ========================================================================= */}
        <g className="ev-float-delay" filter="url(#ev-shadow)">
          <rect x="18" y="68" width="124" height="130" rx="12" fill="#F7FBFF" />
          <text x="30" y="86" fill="#001238" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
            STORYBOARD
          </text>
          <text x="130" y="86" fill="#3E8F2A" fontSize="8" fontWeight="800" textAnchor="end">
            03
          </text>

          {/* Thumbnail Illustration Preview */}
          <rect x="28" y="96" width="104" height="64" rx="5" fill="#DDECF2" />
          <path d="M28 143 Q55 120 78 142 T132 136 V160 H28Z" fill="#A5D5C6" />
          <circle cx="108" cy="111" r="8" fill="#F5C477" />
          <circle cx="75" cy="122" r="8" fill="#E8A77D" />
          <path d="M68 121 Q68 110 77 113 Q83 114 83 121" fill="#15334E" />
          <path d="M69 132 Q76 128 83 132 L87 148 H65Z" fill="#3E8F2A" />

          {/* Text Lines */}
          <rect x="28" y="169" width="50" height="5" rx="2.5" fill="#9FB4C4" />
          <rect x="28" y="179" width="76" height="4" rx="2" fill="#CBD7E1" />
        </g>

        {/* Storyboard Status Floating Badge */}
        <g className="ev-float">
          <rect x="20" y="208" width="118" height="36" rx="9" fill="#071833" stroke="rgba(103, 200, 74, 0.45)" strokeWidth="1" />
          <circle cx="36" cy="226" r="6.5" fill="#67C84A" fillOpacity=".25" />
          <path d="M33 226 L36 229 L41 223" stroke="#8BE66C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="48" y="223" fill="#E4F0F7" fontSize="7.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
            STORYBOARD
          </text>
          <text x="48" y="234" fill="#91AFC4" fontSize="7" fontWeight="600">
            APPROVED
          </text>
        </g>

        {/* ========================================================================= */}
        {/* 04. RIGHT MOTION ASSETS CARD & STATUS BADGE                                */}
        {/* ========================================================================= */}
        <g className="ev-float" filter="url(#ev-shadow)">
          <rect x="498" y="78" width="124" height="120" rx="12" fill="#FFFFFF" />
          <text x="510" y="96" fill="#001238" fontSize="8.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.6px">
            MOTION ASSETS
          </text>

          {/* Asset Tile 1 */}
          <rect x="510" y="108" width="45" height="28" rx="5" fill="#E8F4E8" />
          <circle cx="532" cy="122" r="7.5" fill="#67C84A" />
          <path d="M528 122 L531 125 L537 119" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />

          {/* Asset Tile 2 */}
          <rect x="563" y="108" width="47" height="28" rx="5" fill="#E5F5F8" />
          <path d="M570 126 L577 117 L584 123 L594 114" stroke="#00AFC0" strokeWidth="1.8" strokeLinecap="round" />

          {/* Progress Bars */}
          <rect x="510" y="144" width="98" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="510" y="144" width="68" height="5" rx="2.5" fill="#67C84A" />
          <rect x="510" y="157" width="80" height="4" rx="2" fill="#E2E8F0" />
          <rect x="510" y="157" width="45" height="4" rx="2" fill="#38BDF8" />
          <text x="510" y="174" fill="#64748B" fontSize="7" fontWeight="700">
            VECTOR / ICON / SCENE
          </text>
        </g>

        {/* Animation Status Floating Badge */}
        <g className="ev-float-delay">
          <rect x="502" y="208" width="118" height="36" rx="9" fill="#071833" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1" />
          <circle cx="518" cy="226" r="6.5" fill="#00D2D4" fillOpacity=".25" />
          <path d="M515 226 L518 229 L523 223" stroke="#4CE8E5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="530" y="223" fill="#E4F0F7" fontSize="7.5" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
            ANIMATION
          </text>
          <text x="530" y="234" fill="#91AFC4" fontSize="7" fontWeight="600">
            IN PROGRESS
          </text>
        </g>

        {/* ========================================================================= */}
        {/* 05. BOTTOM DOCK: REAL-WORLD MOTION & EXPLAINER VIDEO PRODUCTION SUITE      */}
        {/* ========================================================================= */}
        <g filter="url(#ev-shadow)">
          {/* Main Timeline Outer Chassis */}
          <rect
            x="18"
            y="264"
            width="604"
            height="154"
            rx="16"
            fill="#081832"
            stroke="rgba(0, 210, 212, 0.4)"
            strokeWidth="1.3"
          />

          {/* ----------------- ROW 1: TOOL LOGOS & TRANSPORT BAR ----------------- */}
          {/* Tool Logo 1: Adobe After Effects (Ae) */}
          <rect x="30" y="274" width="22" height="22" rx="5" fill="#130026" stroke="#9999FF" strokeWidth="1.2" />
          <text x="41" y="289" textAnchor="middle" fill="#9999FF" fontSize="9.5" fontWeight="900" fontFamily="system-ui, sans-serif">
            Ae
          </text>

          {/* Tool Logo 2: Adobe Premiere Pro (Pr) */}
          <rect x="56" y="274" width="22" height="22" rx="5" fill="#280A3C" stroke="#EA77FF" strokeWidth="1.2" />
          <text x="67" y="289" textAnchor="middle" fill="#EA77FF" fontSize="9.5" fontWeight="900" fontFamily="system-ui, sans-serif">
            Pr
          </text>

          {/* Tool Logo 3: Adobe Illustrator (Ai) */}
          <rect x="82" y="274" width="22" height="22" rx="5" fill="#331400" stroke="#FF9A00" strokeWidth="1.2" />
          <text x="93" y="289" textAnchor="middle" fill="#FF9A00" fontSize="9.5" fontWeight="900" fontFamily="system-ui, sans-serif">
            Ai
          </text>

          {/* Tool Logo 4: Adobe Audition (Au) */}
          <rect x="108" y="274" width="22" height="22" rx="5" fill="#001A18" stroke="#00E4BB" strokeWidth="1.2" />
          <text x="119" y="289" textAnchor="middle" fill="#00E4BB" fontSize="9.5" fontWeight="900" fontFamily="system-ui, sans-serif">
            Au
          </text>

          {/* Tool Logo 5: Authentic HexaLearn Brand Mark Emblem Badge */}
          <rect x="134" y="274" width="22" height="22" rx="5" fill="#071933" stroke="#00D2D4" strokeWidth="1.2" />
          <image
            href={logoHref}
            xlinkHref={logoHref}
            x="137"
            y="277"
            width="16"
            height="16"
            preserveAspectRatio="xMidYMid meet"
          />

          {/* Separator Divider */}
          <line x1="164" y1="275" x2="164" y2="295" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />

          {/* Transport Controls (Center) */}
          {/* Skip Start ⏮ */}
          <path d="M 174 280 L 174 289 M 174 284.5 L 179 280 L 179 289 Z" stroke="#94A3B8" strokeWidth="1" fill="#94A3B8" />

          {/* Master Play Button ▶ */}
          <circle cx="196" cy="285" r="8.5" fill="#67C84A" className="ev-play" />
          <polygon points="194,281.5 200,285 194,288.5" fill="#040916" />

          {/* Skip End ⏭ */}
          <path d="M 216 280 L 216 289 M 216 284.5 L 211 280 L 211 289 Z" stroke="#94A3B8" strokeWidth="1" fill="#94A3B8" />

          {/* Loop Icon 🔁 */}
          <path d="M 226 282 H 234 V 286 L 237 286 L 233 290 L 229 286 L 232 286 V 283.5 H 226 Z" fill="#00D2D4" />

          {/* Editing Tools: Razor Tool ✂ */}
          <rect x="246" y="275" width="18" height="18" rx="4" fill="#0a1930" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <path d="M 252 288 L 258 280 M 258 288 L 252 280" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />

          {/* Editing Tools: Magnet Snapping 🧲 */}
          <rect x="268" y="275" width="18" height="18" rx="4" fill="#0a1930" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <path d="M 273 279 V 283 C 273 286 280 286 280 283 V 279" stroke="#CBD5E1" strokeWidth="1.2" fill="none" />

          {/* Digital Timecode Clock */}
          <rect x="472" y="274" width="84" height="21" rx="4" fill="#061226" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1" />
          <text
            x="514"
            y="288"
            textAnchor="middle"
            fill="#00E5FF"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="monospace"
            letterSpacing="0.8px"
          >
            00:01:24:18
          </text>

          {/* 60 FPS Badge */}
          <rect x="562" y="274" width="46" height="21" rx="4" fill="#061226" stroke="rgba(103, 200, 74, 0.35)" strokeWidth="1" />
          <text
            x="585"
            y="288"
            textAnchor="middle"
            fill="#67C84A"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          >
            60 FPS
          </text>

          {/* ----------------- ROW 2: TIMELINE RULER & HEADERS ----------------- */}
          <line x1="18" y1="302" x2="622" y2="302" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* Column 1 Header: Layer Name */}
          <text x="32" y="316" fill="#94A3B8" fontSize="8" fontWeight="800" fontFamily="Plus Jakarta Sans, Inter, sans-serif" letterSpacing="0.8px">
            LAYER TRACKS
          </text>

          {/* Column 2 Header: Switches */}
          <text x="160" y="316" fill="#64748B" fontSize="7.5" fontWeight="700" fontFamily="Inter, sans-serif">
            👁 🔒
          </text>

          {/* Vertical Separator between Layer pane and Sequencer */}
          <line x1="192" y1="302" x2="192" y2="408" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

          {/* Column 3: Timecode Intervals & Ruler Baseline */}
          <line x1="198" y1="319" x2="612" y2="319" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
          {[
            { label: '00:00', x: 206 },
            { label: '00:15', x: 272 },
            { label: '00:30', x: 338 },
            { label: '00:45', x: 404 },
            { label: '01:00', x: 470 },
            { label: '01:15', x: 536 },
            { label: '01:30', x: 602 }
          ].map((item, idx) => (
            <g key={idx}>
              <line x1={item.x} y1="315" x2={item.x} y2="319" stroke="#64748B" strokeWidth="1" />
              <text x={item.x} y="313" textAnchor="middle" fill="#64748B" fontSize="7.5" fontWeight="600" fontFamily="monospace">
                {item.label}
              </text>
            </g>
          ))}

          {/* ----------------- ROW 3: THREE REAL TOOL MULTI-TRACKS ----------------- */}
          {/* TRACK 01: Character Animation & 2D Rig */}
          <g transform="translate(0, 324)">
            {/* Layer Icon + Label */}
            <rect x="30" y="2" width="13" height="13" rx="3" fill="#0284C7" />
            <text x="36.5" y="11.5" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800">🎭</text>
            <text x="48" y="11.5" fill="#E2E8F0" fontSize="8.5" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              Character Rig
            </text>

            {/* Switches: Eye & Lock */}
            <circle cx="164" cy="8.5" r="3" stroke="#67C84A" strokeWidth="1.2" fill="none" />
            <circle cx="164" cy="8.5" r="1.2" fill="#67C84A" />
            <rect x="174" y="5.5" width="7" height="6" rx="1" stroke="#64748B" strokeWidth="1" fill="none" />

            {/* Track Background Slot */}
            <rect x="198" y="2.5" width="410" height="12" rx="4" fill="#051022" />

            {/* Clip 1: Teal Character Intro */}
            <rect x="206" y="2.5" width="158" height="12" rx="4" fill="#0D6D83" />
            <polygon points="214,8.5 217,5.5 220,8.5 217,11.5" fill="#FFFFFF" />
            <polygon points="296,8.5 299,5.5 302,8.5 299,11.5" fill="#FFFFFF" />

            {/* Clip 2: Vibrant Green Action Gesture */}
            <rect x="370" y="2.5" width="170" height="12" rx="4" fill="#67C84A" />
            <polygon points="426,8.5 429,5.5 432,8.5 429,11.5" fill="#000c22" />
            <polygon points="506,8.5 509,5.5 512,8.5 509,11.5" fill="#000c22" />

            {/* Clip 3: Outro Scene */}
            <rect x="546" y="2.5" width="58" height="12" rx="4" fill="#0D6D83" />
          </g>

          {/* TRACK 02: Motion Graphics & Kinetic Typography */}
          <g transform="translate(0, 350)">
            {/* Layer Icon + Label */}
            <rect x="30" y="2" width="13" height="13" rx="3" fill="#00D2D4" />
            <text x="36.5" y="11.5" textAnchor="middle" fill="#000c22" fontSize="8" fontWeight="800">✨</text>
            <text x="48" y="11.5" fill="#E2E8F0" fontSize="8.5" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              Motion Graphics
            </text>

            {/* Switches */}
            <circle cx="164" cy="8.5" r="3" stroke="#67C84A" strokeWidth="1.2" fill="none" />
            <circle cx="164" cy="8.5" r="1.2" fill="#67C84A" />
            <rect x="174" y="5.5" width="7" height="6" rx="1" stroke="#64748B" strokeWidth="1" fill="none" />

            {/* Track Background Slot */}
            <rect x="198" y="2.5" width="410" height="12" rx="4" fill="#051022" />

            {/* Clip 1: Electric Cyan */}
            <rect x="220" y="2.5" width="124" height="12" rx="4" fill="#00D2D4" />
            <polygon points="260,8.5 263,5.5 266,8.5 263,11.5" fill="#FBBF24" />

            {/* Clip 2: Emerald Green Transition */}
            <rect x="350" y="2.5" width="186" height="12" rx="4" fill="#10B981" />
            <polygon points="410,8.5 413,5.5 416,8.5 413,11.5" fill="#FFFFFF" />
            <polygon points="490,8.5 493,5.5 496,8.5 493,11.5" fill="#FFFFFF" />

            {/* Clip 3: Cyan Outro */}
            <rect x="542" y="2.5" width="62" height="12" rx="4" fill="#00D2D4" />
          </g>

          {/* TRACK 03: Professional Voiceover & Sound Design (with Dynamic Audio Waveform) */}
          <g transform="translate(0, 376)">
            {/* Layer Icon + Label */}
            <rect x="30" y="4" width="13" height="13" rx="3" fill="#67C84A" />
            <text x="36.5" y="13.5" textAnchor="middle" fill="#000c22" fontSize="8" fontWeight="800">🎙️</text>
            <text x="48" y="13.5" fill="#E2E8F0" fontSize="8.5" fontWeight="700" fontFamily="Plus Jakarta Sans, Inter, sans-serif">
              Voiceover &amp; Audio
            </text>

            {/* Speaker & Mute Switches */}
            <circle cx="164" cy="11.5" r="3" stroke="#67C84A" strokeWidth="1.2" fill="none" />
            <circle cx="164" cy="11.5" r="1.2" fill="#67C84A" />
            <rect x="174" y="8.5" width="7" height="6" rx="1" stroke="#64748B" strokeWidth="1" fill="none" />

            {/* Audio Track Slot with Dual Stereo Waveform */}
            <rect x="198" y="2" width="410" height="24" rx="5" fill="#06172D" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" />

            {/* Realistic Stereo Sound Waveform (Animated Bars) */}
            <g stroke="#00E5FF" strokeWidth="1.5" strokeLinecap="round">
              {[
                { x: 206, h: 6 }, { x: 212, h: 14 }, { x: 218, h: 10 }, { x: 224, h: 18 },
                { x: 230, h: 8 }, { x: 236, h: 16 }, { x: 242, h: 12 }, { x: 248, h: 20 },
                { x: 254, h: 10 }, { x: 260, h: 15 }, { x: 266, h: 8 }, { x: 272, h: 18 },
                { x: 278, h: 14 }, { x: 284, h: 10 }, { x: 290, h: 19 }, { x: 296, h: 12 },
                { x: 302, h: 16 }, { x: 308, h: 7 }, { x: 314, h: 17 }, { x: 320, h: 13 },
                { x: 326, h: 20 }, { x: 332, h: 11 }, { x: 338, h: 15 }, { x: 344, h: 8 },
                { x: 350, h: 18 }, { x: 356, h: 14 }, { x: 362, h: 11 }, { x: 368, h: 19 },
                { x: 374, h: 9 }, { x: 380, h: 17 }, { x: 386, h: 13 }, { x: 392, h: 20 },
                { x: 398, h: 10 }, { x: 404, h: 16 }, { x: 410, h: 7 }, { x: 416, h: 18 },
                { x: 422, h: 12 }, { x: 428, h: 15 }, { x: 434, h: 9 }, { x: 440, h: 19 },
                { x: 446, h: 13 }, { x: 452, h: 17 }, { x: 458, h: 8 }, { x: 464, h: 18 },
                { x: 470, h: 11 }, { x: 476, h: 15 }, { x: 482, h: 10 }, { x: 488, h: 19 },
                { x: 494, h: 14 }, { x: 500, h: 16 }, { x: 506, h: 8 }, { x: 512, h: 17 },
                { x: 518, h: 12 }, { x: 524, h: 20 }, { x: 530, h: 10 }, { x: 536, h: 15 },
                { x: 542, h: 7 }, { x: 548, h: 18 }, { x: 554, h: 13 }, { x: 560, h: 16 },
                { x: 566, h: 9 }, { x: 572, h: 14 }
              ].map((bar, i) => (
                <line
                  key={i}
                  x1={bar.x}
                  y1={14 - bar.h / 2}
                  x2={bar.x}
                  y2={14 + bar.h / 2}
                  stroke={i % 3 === 0 ? '#67C84A' : '#00E5FF'}
                  className="ev-wave-bar"
                  style={{ animationDelay: `${(i % 5) * 0.15}s` }}
                />
              ))}
            </g>

            {/* Stereo Audio VU Level Meter (dB Peak) */}
            <rect x="582" y="5" width="20" height="18" rx="3" fill="#040c1a" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
            <rect x="585" y="8" width="4" height="12" rx="1" fill="#10B981" />
            <rect x="591" y="8" width="4" height="12" rx="1" fill="#10B981" />
            <rect x="585" y="8" width="4" height="4" rx="0.5" fill="#EF4444" />
            <rect x="591" y="8" width="4" height="4" rx="0.5" fill="#EF4444" />
          </g>

          {/* ----------------- ANIMATED PLAYHEAD SCRUBBER NEEDLE ----------------- */}
          <g className="ev-playhead-sweep">
            {/* Scrubber Top Indicator Flag */}
            <polygon points="206,306 216,306 216,316 211,321 206,316" fill="#00E5FF" />
            <text x="211" y="314" textAnchor="middle" fill="#040916" fontSize="6.5" fontWeight="900" fontFamily="monospace">
              ▼
            </text>
            {/* Scrubber Vertical Needle Line */}
            <line
              x1="211"
              y1="321"
              x2="211"
              y2="404"
              stroke="#00E5FF"
              strokeWidth="1.8"
              style={{ filter: 'drop-shadow(0 0 5px #00E5FF)' }}
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

export default ExplainerVideosHeroGraphic;
