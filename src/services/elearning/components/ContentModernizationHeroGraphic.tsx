import React from 'react';

interface ContentModernizationHeroGraphicProps {
  className?: string;
}

/**
 * ContentModernizationHeroGraphic
 * 
 * High-fidelity vector SVG hero illustration for Content & Flash Modernization.
 * Seamlessly color-matched to the HexaLearn enterprise design system:
 * - Background: Seamless transparent stage with atmospheric radial glows (Cyan #00D2D4, Green #67C84A, Deep Navy #000c22 / #001738)
 * - Left Figure: Technical Architect holding open laptop, gesturing toward the cloud transformation flow.
 * - Center Hub: High-resolution desktop monitor displaying analytics donut & metrics on stand,
 *   integrated atop an enterprise server rack with active cooling fans, telemetry waveform, and LED arrays.
 * - Right Figure: UX & Curriculum Specialist interacting with a floating responsive courseware card.
 * - Connected Peripherals: Peripheral blade server (left) and smartphone displaying wireframe globe (right).
 * - Atmosphere: Animated rotating gears, dashed data highways, cloud silhouettes, and stylized botanical foliage.
 */
export const ContentModernizationHeroGraphic: React.FC<ContentModernizationHeroGraphicProps> = ({ 
  className = '' 
}) => {
  return (
    <div
      className={`content-modernization-hero-graphic ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '820px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      aria-label="HexaLearn Content and Flash Modernization engineering team transforming legacy assets into responsive HTML5"
      role="img"
    >
      <style>{`
        @keyframes cmGearRotateClockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes cmGearRotateCounter {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes cmDataHighwayDash {
          from { stroke-dashoffset: 60; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes cmServerFanSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes cmCardFloatGentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes cmPulseGreen {
          0%, 100% { fill: #67C84A; filter: drop-shadow(0 0 2px #67C84A); }
          50% { fill: #86efac; filter: drop-shadow(0 0 7px #67C84A); }
        }
        @keyframes cmPulseCyan {
          0%, 100% { fill: #00D2D4; filter: drop-shadow(0 0 2px #00D2D4); }
          50% { fill: #38bdf8; filter: drop-shadow(0 0 8px #00D2D4); }
        }
        @keyframes cmWaveformPulse {
          0%, 100% { opacity: 0.85; stroke-width: 1.8px; }
          50% { opacity: 1; stroke-width: 2.4px; filter: drop-shadow(0 0 6px #00D2D4); }
        }
        @keyframes cmGlowBreathe {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(1.05); }
        }

        .cm-gear-1 {
          animation: cmGearRotateClockwise 28s linear infinite;
          transform-origin: 95px 175px;
        }
        .cm-gear-2 {
          animation: cmGearRotateCounter 24s linear infinite;
          transform-origin: 520px 85px;
        }
        .cm-gear-3 {
          animation: cmGearRotateClockwise 20s linear infinite;
          transform-origin: 565px 165px;
        }
        .cm-gear-4 {
          animation: cmGearRotateCounter 22s linear infinite;
          transform-origin: 885px 385px;
        }
        .cm-data-flow {
          stroke-dasharray: 6 5;
        }
        .cm-fan-left {
          animation: cmServerFanSpin 4s linear infinite;
          transform-origin: 382px 424px;
        }
        .cm-fan-right {
          animation: cmServerFanSpin 4s linear infinite;
          transform-origin: 438px 424px;
        }
        .cm-card-floating {
          animation: cmCardFloatGentle 5s ease-in-out infinite;
        }
        .cm-led-green {
          animation: cmPulseGreen 2.2s ease-in-out infinite;
        }
        .cm-led-cyan {
          animation: cmPulseCyan 1.8s ease-in-out infinite;
        }
        .cm-waveform-anim {
          animation: cmWaveformPulse 2.5s ease-in-out infinite;
        }
        .cm-glow-aura {
          animation: cmGlowBreathe 6s ease-in-out infinite;
          transform-origin: center;
        }
      `}</style>

      <svg
        viewBox="0 0 940 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* HexaLearn Brand Ambient Lighting Radials */}
          <radialGradient id="cmBrandCyanAura" cx="48%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#004593" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="cmBrandGreenAura" cx="80%" cy="55%" r="45%">
            <stop offset="0%" stopColor="#67C84A" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#00D2D4" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="cmBrandBlueAura" cx="20%" cy="40%" r="45%">
            <stop offset="0%" stopColor="#004593" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#00D2D4" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000c22" stopOpacity="0" />
          </radialGradient>

          {/* Device Glass Surfaces (HexaLearn Deep Space Navy) */}
          <linearGradient id="cmGlassSurfaceDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#021435" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#000e26" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="cmServerChassisGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#041a42" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#010c22" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="cmMonitorScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#031e4e" />
            <stop offset="100%" stopColor="#010d24" />
          </linearGradient>

          <linearGradient id="cmFloatingCardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#031d47" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#010e28" stopOpacity="0.98" />
          </linearGradient>

          <linearGradient id="cmGroundHorizonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D2D4" stopOpacity="0" />
            <stop offset="25%" stopColor="#004593" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#00D2D4" stopOpacity="0.8" />
            <stop offset="75%" stopColor="#67C84A" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#67C84A" stopOpacity="0" />
          </linearGradient>

          {/* Glow Filters */}
          <filter id="cmCyanGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="cmSoftCardShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor="#000714" floodOpacity="0.8" />
          </filter>

          {/* Clip path for monitor screen */}
          <clipPath id="cmScreenClip">
            <rect x="334" y="152" width="192" height="132" rx="6" />
          </clipPath>

          {/* Clip path for phone screen */}
          <clipPath id="cmPhoneScreenClip">
            <rect x="578" y="378" width="52" height="92" rx="8" />
          </clipPath>
        </defs>

        {/* ========================================================================= */}
        {/* 01. SEAMLESS ATMOSPHERIC BRAND GLOWS (No harsh bounding box)              */}
        {/* ========================================================================= */}
        <circle cx="430" cy="270" r="320" fill="url(#cmBrandCyanAura)" className="cm-glow-aura" />
        <circle cx="720" cy="300" r="240" fill="url(#cmBrandGreenAura)" />
        <circle cx="180" cy="280" r="240" fill="url(#cmBrandBlueAura)" />

        {/* HexaLearn Brand Clouds (Deep Navy Silhouettes) */}
        {/* Cloud 1 - Top Center */}
        <path
          d="M 350 78 C 350 67 359 58 371 58 C 375 48 387 41 399 43 C 407 34 421 34 429 42 C 438 38 450 40 455 50 C 464 51 471 59 469 68 C 476 72 480 80 477 88 C 474 94 467 98 460 98 L 364 98 C 356 98 350 89 350 78 Z"
          fill="#021435"
          opacity="0.75"
        />

        {/* Cloud 2 - Far Left */}
        <path
          d="M 38 248 C 38 238 47 230 57 230 C 61 221 72 215 82 217 C 89 209 101 209 109 216 C 117 212 127 214 132 222 C 139 223 146 231 144 238 C 150 242 153 249 151 256 C 148 262 142 265 136 265 L 50 265 C 43 265 38 257 38 248 Z"
          fill="#021435"
          opacity="0.65"
        />

        {/* Cloud 3 - Far Right */}
        <path
          d="M 810 300 C 810 290 819 282 830 282 C 833 274 843 269 853 271 C 860 264 871 264 878 270 C 885 267 894 269 899 276 C 905 277 911 283 909 290 C 915 294 918 300 916 306 C 913 312 908 315 902 315 L 822 315 C 815 315 810 308 810 300 Z"
          fill="#021435"
          opacity="0.65"
        />

        {/* Geometric Wireframe Accents */}
        <polygon points="85,275 102,300 68,300" stroke="#00D2D4" strokeWidth="1.2" strokeOpacity="0.4" fill="none" />
        <circle cx="54" cy="298" r="8" stroke="#00D2D4" strokeWidth="1" strokeDasharray="2 3" strokeOpacity="0.45" fill="none" />
        <polygon points="830,70 846,92 814,92" stroke="#67C84A" strokeWidth="1.2" strokeOpacity="0.4" fill="none" />
        <circle cx="862" cy="80" r="2.5" fill="#67C84A" opacity="0.6" />

        {/* ========================================================================= */}
        {/* 02. FLOATING MECHANICAL GEARS (Refined Tech Cogs with Brand Accents)      */}
        {/* ========================================================================= */}
        {/* Gear 1 - Left Upper */}
        <g className="cm-gear-1" opacity="0.85">
          <circle cx="95" cy="175" r="20" fill="#031b44" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.2" />
          <circle cx="95" cy="175" r="9" fill="#000c22" stroke="#00D2D4" strokeWidth="1" />
          <path
            d="M 95 148 L 95 155 M 95 195 L 95 202 M 68 175 L 75 175 M 115 175 L 122 175 M 76 156 L 81 161 M 109 189 L 114 194 M 76 194 L 81 189 M 109 161 L 114 156"
            stroke="#00D2D4"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Gear 2 - Center Top */}
        <g className="cm-gear-2" opacity="0.85">
          <circle cx="520" cy="85" r="16" fill="#031b44" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
          <circle cx="520" cy="85" r="7" fill="#000c22" stroke="#004593" strokeWidth="1" />
          <path
            d="M 520 64 L 520 69 M 520 101 L 520 106 M 499 85 L 504 85 M 536 85 L 541 85 M 505 70 L 509 74 M 531 96 L 535 100 M 505 100 L 509 96 M 531 74 L 535 70"
            stroke="#0284c7"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>

        {/* Gear 3 - Center Right Upper */}
        <g className="cm-gear-3" opacity="0.9">
          <circle cx="565" cy="165" r="22" fill="#031b44" stroke="rgba(103, 200, 74, 0.5)" strokeWidth="1.2" />
          <circle cx="565" cy="165" r="10" fill="#000c22" stroke="#67C84A" strokeWidth="1" />
          <path
            d="M 565 136 L 565 143 M 565 187 L 565 194 M 536 165 L 543 165 M 587 165 L 594 165 M 544 144 L 550 150 M 580 180 L 586 186 M 544 186 L 550 180 M 580 150 L 586 144"
            stroke="#67C84A"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Gear 4 - Right Mid */}
        <g className="cm-gear-4" opacity="0.8">
          <circle cx="885" cy="385" r="18" fill="#031b44" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
          <circle cx="885" cy="385" r="8" fill="#000c22" stroke="#00D2D4" strokeWidth="1" />
          <path
            d="M 885 362 L 885 367 M 885 403 L 885 408 M 862 385 L 867 385 M 903 385 L 908 385 M 869 369 L 873 373 M 897 397 L 901 401 M 869 401 L 873 397 M 897 373 L 901 369"
            stroke="#00D2D4"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>

        {/* ========================================================================= */}
        {/* 03. HIGH-SPEED DOTTED DATA HIGHWAYS & TRAJECTORY ARCS                    */}
        {/* ========================================================================= */}
        {/* Upper Sweeping Orbit Curve across sky */}
        <path
          d="M 80 340 C 120 120 310 50 470 70 C 620 90 770 60 860 220"
          stroke="url(#cmGroundHorizonGrad)"
          strokeWidth="1.6"
          fill="none"
          opacity="0.85"
          className="cm-data-flow"
        />

        {/* Lower Orthogonal Glowing Data Cables (Server -> Peripherals) */}
        {/* Left Cable: Server -> Peripheral Blade Unit */}
        <path
          d="M 330 380 L 298 380 L 298 472 L 285 472"
          stroke="#004593"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 330 380 L 298 380 L 298 472 L 285 472"
          stroke="#00D2D4"
          strokeWidth="1.4"
          fill="none"
          className="cm-data-flow"
        />

        {/* Right Cable: Server -> Smartphone */}
        <path
          d="M 530 380 L 604 380 L 604 374"
          stroke="#004593"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M 530 380 L 604 380 L 604 374"
          stroke="#67C84A"
          strokeWidth="1.4"
          fill="none"
          className="cm-data-flow"
        />

        {/* Cable: Server -> Monitor */}
        <path
          d="M 530 250 L 548 250 L 548 350 L 530 350"
          stroke="#0284c7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* ========================================================================= */}
        {/* 04. BOTANICAL ELEMENTS (Teal / Emerald Foliage Framing Corners)           */}
        {/* ========================================================================= */}
        {/* Left Potted Plant */}
        <g>
          {/* Ceramic Pot */}
          <path
            d="M 52 422 L 102 422 L 102 478 C 102 482 98 485 94 485 L 60 485 C 56 485 52 482 52 478 Z"
            fill="#031b3e"
            stroke="rgba(0, 210, 212, 0.3)"
            strokeWidth="1.5"
          />
          <rect x="49" y="418" width="56" height="5" rx="2" fill="#052c66" stroke="#00D2D4" strokeWidth="1" />

          {/* Emerald / Teal Foliage Leaves */}
          <path d="M 64 420 C 48 395 30 360 34 342 C 48 346 64 378 70 420 Z" fill="#042636" stroke="#00D2D4" strokeWidth="1.2" />
          <path d="M 74 420 C 67 380 70 330 79 312 C 88 330 91 380 82 420 Z" fill="#063d3b" stroke="#67C84A" strokeWidth="1.2" />
          <path d="M 86 420 C 96 385 116 350 128 344 C 124 364 105 395 93 420 Z" fill="#042c44" stroke="#00D2D4" strokeWidth="1.2" />
        </g>

        {/* Right Botanical Foliage Framing Corner */}
        <g>
          <path d="M 660 485 C 670 435 696 400 722 390 C 718 418 692 458 674 485 Z" fill="#063d3b" stroke="#67C84A" strokeWidth="1.2" />
          <path d="M 655 485 C 638 452 634 418 647 396 C 660 422 664 458 660 485 Z" fill="#03254c" stroke="#00D2D4" strokeWidth="1.2" />
          <path d="M 678 485 C 700 444 734 418 756 414 C 748 440 712 466 686 485 Z" fill="#042838" stroke="#00D2D4" strokeWidth="1.2" />
        </g>

        {/* ========================================================================= */}
        {/* 05. HARDWARE INFRASTRUCTURE (Blade Server, Central Hub & Smartphone)     */}
        {/* ========================================================================= */}

        {/* Peripheral Blade Server (Lower Left) */}
        <g filter="url(#cmSoftCardShadow)">
          <rect x="228" y="360" width="64" height="128" rx="8" fill="url(#cmGlassSurfaceDark)" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.5" />
          <rect x="236" y="370" width="48" height="4" rx="2" fill="#004593" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((idx) => (
            <line
              key={idx}
              x1="236"
              y1={382 + idx * 8}
              x2="274"
              y2={382 + idx * 8}
              stroke="rgba(0, 210, 212, 0.4)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ))}
          <circle cx="282" cy="382" r="2.2" className="cm-led-green" />
          <circle cx="282" cy="398" r="2.2" className="cm-led-cyan" />
          <circle cx="282" cy="414" r="2.2" className="cm-led-green" />
          <circle cx="282" cy="430" r="2.2" className="cm-led-cyan" />
        </g>

        {/* Center Enterprise Server Rack (under monitor) */}
        <g filter="url(#cmSoftCardShadow)">
          {/* Server Cabinet Body */}
          <rect x="330" y="278" width="200" height="206" rx="12" fill="url(#cmServerChassisGrad)" stroke="rgba(0, 210, 212, 0.5)" strokeWidth="1.8" />

          {/* Top Vent Header Bar */}
          <rect x="344" y="288" width="172" height="5" rx="2.5" fill="#004593" opacity="0.8" />

          {/* Stacked Server Processing Blades */}
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
            <g key={idx}>
              <line
                x1="348"
                y1={304 + idx * 9}
                x2="494"
                y2={304 + idx * 9}
                stroke={idx % 2 === 0 ? '#0284c7' : '#00D2D4'}
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.85"
              />
              <circle
                cx="508"
                cy={304 + idx * 9}
                r="2.2"
                className={idx % 3 === 0 ? 'cm-led-cyan' : 'cm-led-green'}
              />
            </g>
          ))}

          {/* Bottom Enclosure Unit (Power, Telemetry & Dual Fans) */}
          <rect x="342" y="380" width="176" height="88" rx="8" fill="#010a1c" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1.2" />

          {/* Cooling Fan 1 (Left Dial) */}
          <g>
            <circle cx="382" cy="424" r="22" fill="#021435" stroke="#0284c7" strokeWidth="2" />
            <g className="cm-fan-left">
              <circle cx="382" cy="424" r="14" fill="none" stroke="#00D2D4" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.8" />
              <line x1="382" y1="404" x2="382" y2="444" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              <line x1="362" y1="424" x2="402" y2="424" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
            </g>
            <circle cx="382" cy="424" r="4" fill="#00D2D4" filter="url(#cmCyanGlow)" />
          </g>

          {/* Cooling Fan 2 (Right Dial) */}
          <g>
            <circle cx="438" cy="424" r="22" fill="#021435" stroke="#0284c7" strokeWidth="2" />
            <g className="cm-fan-right">
              <circle cx="438" cy="424" r="14" fill="none" stroke="#67C84A" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.8" />
              <line x1="438" y1="404" x2="438" y2="444" stroke="#86efac" strokeWidth="2" strokeLinecap="round" />
              <line x1="418" y1="424" x2="458" y2="424" stroke="#86efac" strokeWidth="2" strokeLinecap="round" />
            </g>
            <circle cx="438" cy="424" r="4" fill="#67C84A" />
          </g>

          {/* Waveform Telemetry Display (Top right of enclosure) */}
          <rect x="466" y="388" width="46" height="18" rx="3" fill="#021435" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1" />
          <path
            d="M 470 397 L 475 397 L 478 392 L 482 402 L 485 395 L 488 400 L 492 397 L 506 397"
            fill="none"
            stroke="#00D2D4"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="cm-waveform-anim"
          />

          {/* Bottom Exhaust Slits */}
          <g>
            <line x1="468" y1="414" x2="504" y2="414" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
            <line x1="468" y1="422" x2="504" y2="422" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
            <line x1="468" y1="430" x2="504" y2="430" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
            <line x1="468" y1="438" x2="504" y2="438" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* Connected Smartphone (Lower Right) */}
        <g filter="url(#cmSoftCardShadow)">
          <rect x="574" y="374" width="60" height="106" rx="12" fill="#010a1c" stroke="rgba(103, 200, 74, 0.5)" strokeWidth="1.8" />
          <rect x="578" y="378" width="52" height="92" rx="8" fill="#02163b" />
          <rect x="596" y="376" width="16" height="2" rx="1" fill="#64748b" />
          {/* Globe Wireframe inside phone */}
          <g clipPath="url(#cmPhoneScreenClip)">
            <circle cx="604" cy="424" r="16" fill="none" stroke="#00D2D4" strokeWidth="1.4" opacity="0.9" />
            <ellipse cx="604" cy="424" rx="7" ry="16" fill="none" stroke="#67C84A" strokeWidth="1.2" />
            <line x1="588" y1="424" x2="620" y2="424" stroke="#38bdf8" strokeWidth="1.2" />
            <line x1="591" y1="417" x2="617" y2="417" stroke="#38bdf8" strokeWidth="1" opacity="0.7" />
            <line x1="591" y1="431" x2="617" y2="431" stroke="#38bdf8" strokeWidth="1" opacity="0.7" />
            <rect x="594" y="462" width="20" height="2.5" rx="1.2" fill="#94a3b8" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 06. CENTRAL HIGH-RESOLUTION MONITOR WORKSTATION                          */}
        {/* ========================================================================= */}
        <g filter="url(#cmSoftCardShadow)">
          {/* Base Stand & Neck */}
          <path d="M 360 278 L 500 278 L 490 268 L 370 268 Z" fill="#010a1c" stroke="rgba(0, 210, 212, 0.3)" strokeWidth="1" />
          <path d="M 414 246 L 446 246 L 452 268 L 408 268 Z" fill="#021435" />

          {/* Monitor Frame */}
          <rect x="326" y="144" width="208" height="148" rx="10" fill="#010e28" stroke="rgba(0, 210, 212, 0.6)" strokeWidth="2.2" />
          <circle cx="430" cy="149" r="2" fill="#00D2D4" />

          {/* Monitor Screen Area */}
          <g clipPath="url(#cmScreenClip)">
            <rect x="334" y="152" width="192" height="132" fill="url(#cmMonitorScreenGrad)" />

            {/* Window Controls Header */}
            <rect x="334" y="152" width="192" height="14" fill="#02122c" />
            <circle cx="500" cy="159" r="2.2" fill="#f87171" />
            <circle cx="507" cy="159" r="2.2" fill="#fbbf24" />
            <circle cx="514" cy="159" r="2.2" fill="#67C84A" />

            {/* Left Screen Chart: Brand Cyan/Green Donut Chart */}
            <g>
              <circle cx="392" cy="214" r="28" fill="#032554" />
              {/* Green Segment (Flash to HTML5 Modernized) */}
              <path d="M 392 214 L 392 186 C 407 186 420 199 420 214 Z" fill="#67C84A" />
              {/* Cyan Segment */}
              <path d="M 392 214 L 420 214 C 420 229 407 242 392 242 Z" fill="#00D2D4" />
              {/* Donut Center Hole */}
              <circle cx="392" cy="214" r="12" fill="#02163b" />
            </g>

            {/* Right Screen Data Grid: Telemetry Bars */}
            <g>
              <rect x="444" y="180" width="10" height="10" rx="2" fill="#00D2D4" />
              <rect x="460" y="182" width="40" height="5" rx="2.5" fill="#38bdf8" opacity="0.8" />

              <rect x="444" y="196" width="10" height="10" rx="2" fill="#67C84A" />
              <rect x="460" y="198" width="34" height="5" rx="2.5" fill="#86efac" opacity="0.8" />

              {/* Progress Bar 1 */}
              <line x1="444" y1="216" x2="508" y2="216" stroke="#00D2D4" strokeWidth="3.5" strokeLinecap="round" />
              {/* Progress Bar 2 */}
              <line x1="444" y1="226" x2="492" y2="226" stroke="#67C84A" strokeWidth="3.5" strokeLinecap="round" />
              {/* Progress Bar 3 */}
              <line x1="444" y1="236" x2="502" y2="236" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </g>
        </g>

        {/* ========================================================================= */}
        {/* 07. FLOATING RESPONSIVE COURSEWARE CARD (Right Side)                     */}
        {/* ========================================================================= */}
        <g className="cm-card-floating" filter="url(#cmSoftCardShadow)">
          {/* Vertical Tablet Card */}
          <rect x="568" y="130" width="140" height="240" rx="14" fill="url(#cmFloatingCardGrad)" stroke="rgba(0, 210, 212, 0.55)" strokeWidth="1.8" />

          {/* Browser Header Bar */}
          <rect x="568" y="130" width="140" height="24" rx="14" fill="#021435" />
          <circle cx="672" cy="142" r="2.8" fill="#00D2D4" />
          <circle cx="682" cy="142" r="2.8" fill="#67C84A" />
          <circle cx="692" cy="142" r="2.8" fill="#38bdf8" />

          {/* Large Donut Progress Chart */}
          <g>
            <circle cx="638" cy="210" r="36" fill="none" stroke="#032554" strokeWidth="12" />
            {/* HexaLearn Cyan Sector */}
            <circle
              cx="638"
              cy="210"
              r="36"
              fill="none"
              stroke="#00D2D4"
              strokeWidth="12"
              strokeDasharray="150 250"
              strokeDashoffset="40"
              strokeLinecap="round"
            />
            {/* HexaLearn Green Sector */}
            <circle
              cx="638"
              cy="210"
              r="36"
              fill="none"
              stroke="#67C84A"
              strokeWidth="12"
              strokeDasharray="60 250"
              strokeDashoffset="-120"
              strokeLinecap="round"
            />
          </g>

          {/* Modernized Courseware Card Rows */}
          <rect x="590" y="272" width="96" height="7" rx="3.5" fill="#00D2D4" opacity="0.75" />
          <rect x="590" y="286" width="80" height="7" rx="3.5" fill="#67C84A" opacity="0.75" />
          <rect x="590" y="300" width="90" height="7" rx="3.5" fill="#38bdf8" opacity="0.65" />
          <rect x="590" y="314" width="65" height="7" rx="3.5" fill="#94a3b8" opacity="0.5" />
          <rect x="590" y="328" width="84" height="7" rx="3.5" fill="#94a3b8" opacity="0.5" />
        </g>

        {/* ========================================================================= */}
        {/* 08. CHARACTER 1 (Left): Modernization Engineer / Solution Architect       */}
        {/* ========================================================================= */}
        <g>
          {/* Shoes */}
          <ellipse cx="138" cy="485" rx="16" ry="5.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 130 485 L 145 485" stroke="#00D2D4" strokeWidth="2.2" />
          <ellipse cx="180" cy="485" rx="16" ry="5.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 172 485 L 187 485" stroke="#00D2D4" strokeWidth="2.2" />

          {/* Trousers (HexaLearn Deep Space Navy) */}
          <path d="M 152 320 L 132 480 L 145 480 L 161 320 Z" fill="#071329" />
          <path d="M 161 320 L 173 480 L 186 480 L 175 320 Z" fill="#0a1936" />

          {/* Pullover Sweater (Cyber Light Blue / Soft Tint) */}
          <path
            d="M 136 226 C 142 216 170 216 180 224 L 194 316 C 194 321 190 325 185 325 L 142 325 C 137 325 133 321 133 316 Z"
            fill="#dbeafe"
          />
          <rect x="133" y="316" width="61" height="9" rx="2.5" fill="#bfdbfe" />

          {/* Left Arm holding laptop */}
          <path
            d="M 140 228 L 124 274 L 182 280"
            fill="none"
            stroke="#dbeafe"
            strokeWidth="19"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="186" cy="280" r="7" fill="#ffdfcb" />

          {/* Open Laptop */}
          <path d="M 205 284 L 270 284 L 261 288 L 200 288 Z" fill="#010a1c" stroke="#334155" strokeWidth="0.8" />
          <path d="M 261 284 L 290 228 L 283 226 L 256 282 Z" fill="#021435" />
          <polygon points="258,279 285,230 281,228 255,277" fill="#00D2D4" filter="url(#cmCyanGlow)" opacity="0.9" />

          {/* Right Arm pointing upward */}
          <path
            d="M 176 226 L 214 260 L 274 220"
            fill="none"
            stroke="#dbeafe"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Pointing Hand */}
          <ellipse cx="278" cy="216" rx="5" ry="5" fill="#ffdfcb" />
          <path d="M 276 218 L 284 205" stroke="#ffdfcb" strokeWidth="4.5" strokeLinecap="round" />

          {/* Head & Neck — Seamlessly centered on torso collar (x: 142 to 170) */}
          <rect x="154" y="202" width="11" height="18" fill="#ffdfcb" />
          <circle cx="160" cy="188" r="14" fill="#ffdfcb" />
          {/* Dark Hair & Beard */}
          <path
            d="M 148 186 C 148 174 162 168 172 174 C 179 177 181 184 177 190 L 177 193 C 177 202 167 207 158 207 L 153 207 C 150 202 148 195 148 186 Z"
            fill="#050e1f"
          />
          <circle cx="156" cy="190" r="3" fill="#fbcbb3" />
        </g>

        {/* ========================================================================= */}
        {/* 09. CHARACTER 2 (Right): UX & Courseware Modernization Specialist        */}
        {/* ========================================================================= */}
        <g>
          {/* Shoes */}
          <ellipse cx="710" cy="485" rx="16" ry="5.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 702 485 L 717 485" stroke="#67C84A" strokeWidth="2.2" />
          <ellipse cx="830" cy="485" rx="16" ry="5.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 822 485 L 837 485" stroke="#67C84A" strokeWidth="2.2" />

          {/* Trousers (HexaLearn Deep Space Navy) */}
          <path d="M 742 335 L 722 480 L 735 480 L 751 335 Z" fill="#071329" />
          <path d="M 760 335 L 812 480 L 826 480 L 770 335 Z" fill="#0a1936" />

          {/* Pullover Sweater (Cyber Light Blue / Soft Tint) */}
          <path
            d="M 736 244 C 742 234 772 234 784 242 L 798 333 C 798 338 794 341 789 341 L 740 341 C 735 341 731 338 731 333 Z"
            fill="#dbeafe"
          />
          <rect x="731" y="333" width="67" height="8" rx="2.5" fill="#bfdbfe" />

          {/* Left Arm touching the floating card */}
          <path
            d="M 746 246 L 708 276 L 668 272"
            fill="none"
            stroke="#dbeafe"
            strokeWidth="17"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="666" cy="272" rx="5.5" ry="4.5" fill="#ffdfcb" />

          {/* Head & Neck */}
          <rect x="738" y="220" width="11" height="15" fill="#ffdfcb" />
          <circle cx="740" cy="211" r="13" fill="#ffdfcb" />
          {/* Long Dark Hair */}
          <path
            d="M 750 196 C 735 196 730 207 731 216 L 728 262 C 728 272 740 277 748 274 C 753 269 757 259 755 242 C 758 240 769 233 772 222 C 776 208 765 196 750 196 Z"
            fill="#050e1f"
          />
          <circle cx="743" cy="214" r="2" fill="#00D2D4" />
        </g>

        {/* ========================================================================= */}
        {/* 10. GROUND HORIZON LINE (Fades seamlessly into the page background)       */}
        {/* ========================================================================= */}
        <line x1="20" y1="490" x2="920" y2="490" stroke="url(#cmGroundHorizonGrad)" strokeWidth="1.8" />
      </svg>
    </div>
  );
};
