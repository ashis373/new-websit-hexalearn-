import React from 'react';

interface ElearningMediaHeroGraphicProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * ElearningMediaHeroGraphic
 *
 * Vector implementation replicating the eLearning Media & Interactive Learning
 * Transformation Architecture from user design reference (media_1794907603880_5f7c6304.jpg).
 *
 * Architecture & Progression Pipeline:
 * 1. Stage 1 (Left): Raw Courseware & Digital Learning Assets (Stacked sheets with video, book, image, and text lines)
 * 2. Transition Arrow 1: Glowing gradient directional arrow pointing from raw content into workstation
 * 3. Stage 2 (Center): Interactive Multimedia Production Player (Laptop player with video UI, playhead, scrubber & sparks)
 *    + Semicircular Arc of 6 Floating Capability Badges:
 *      - 3D Modular Cube Assets
 *      - LXD Graduation Cap
 *      - Analytics & Growth Curve
 *      - System Topology / Flowchart
 *      - VR / Immersive Headset
 *      - Mobile Smartphone / Microlearning
 * 4. Transition Arrow 2: Glowing gradient directional arrow pointing from production into LMS delivery
 * 5. Stage 3 (Right): Modern LMS & Courseware Delivery Dashboard (Analytics chart, donut progress meter, checklist & achievement medal)
 * 6. Bottom Stage Progression Ribbon: Three-step capsule ("Create Learning" -> "Transform & Enhance" -> "Deliver Engaging Experiences")
 */
export const ElearningMediaHeroGraphic: React.FC<ElearningMediaHeroGraphicProps> = ({
  className = '',
  style
}) => {
  return (
    <div
      className={`elearning-media-hero-graphic-root ${className}`}
      style={{
        width: '100%',
        maxWidth: '780px',
        margin: '0 auto',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        ...style
      }}
      aria-label="HexaLearn eLearning Media and Interactive Courseware Transformation Architecture"
      role="img"
    >
      <style>{`
        @keyframes elArrowFlow {
          0%, 100% {
            transform: translateX(0);
            opacity: 0.85;
            filter: drop-shadow(0 0 6px rgba(103, 200, 74, 0.4));
          }
          50% {
            transform: translateX(5px);
            opacity: 1;
            filter: drop-shadow(0 0 14px rgba(0, 210, 212, 0.75));
          }
        }

        @keyframes elBadgeLevitate {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @keyframes elSparkPulse {
          0%, 100% {
            opacity: 0.6;
            transform: scale(0.95);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }

        @keyframes elScrubberGlow {
          0%, 100% {
            filter: drop-shadow(0 0 4px rgba(103, 200, 74, 0.5));
          }
          50% {
            filter: drop-shadow(0 0 10px rgba(0, 210, 212, 0.85));
          }
        }

        @keyframes elRayDash {
          0% {
            stroke-dashoffset: 20;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        .el-arrow-left {
          animation: elArrowFlow 2.6s ease-in-out infinite;
        }

        .el-arrow-right {
          animation: elArrowFlow 2.6s ease-in-out infinite 0.4s;
        }

        .el-badge-float-1 {
          animation: elBadgeLevitate 4.2s ease-in-out infinite;
        }

        .el-badge-float-2 {
          animation: elBadgeLevitate 4.6s ease-in-out infinite 0.5s;
        }

        .el-badge-float-3 {
          animation: elBadgeLevitate 4s ease-in-out infinite 1s;
        }

        .el-spark-glow {
          transform-origin: 512px 165px;
          animation: elSparkPulse 2.8s ease-in-out infinite;
        }

        .el-scrub-pulse {
          animation: elScrubberGlow 2.5s ease-in-out infinite;
        }

        .el-ray-anim {
          stroke-dasharray: 4 4;
          animation: elRayDash 3s linear infinite;
        }

        @keyframes elPillGlowPulse {
          0%, 100% {
            filter: drop-shadow(0 14px 28px rgba(0, 15, 35, 0.7)) drop-shadow(0 0 10px rgba(0, 210, 212, 0.25));
          }
          50% {
            filter: drop-shadow(0 18px 36px rgba(0, 15, 35, 0.85)) drop-shadow(0 0 20px rgba(103, 200, 74, 0.45));
          }
        }

        @keyframes elParticleTravel {
          0% {
            transform: translateX(-6px);
            opacity: 0.15;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(14px);
            opacity: 0.15;
          }
        }

        @keyframes elVerticalArrowUp {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.85;
          }
          50% {
            transform: translateY(-5px);
            opacity: 1;
            filter: drop-shadow(0 0 8px rgba(0, 210, 212, 0.75));
          }
        }

        @keyframes elVerticalArrowDown {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.85;
          }
          50% {
            transform: translateY(5px);
            opacity: 1;
            filter: drop-shadow(0 0 8px rgba(103, 200, 74, 0.75));
          }
        }

        .el-vertical-arrow-up {
          animation: elVerticalArrowUp 2.4s ease-in-out infinite;
        }

        .el-vertical-arrow-down {
          animation: elVerticalArrowDown 2.4s ease-in-out infinite 0.3s;
        }

        .el-bottom-pill-wrap {
          animation: elPillGlowPulse 4s ease-in-out infinite;
        }

        .el-arrow-particle-1 {
          animation: elParticleTravel 2s ease-in-out infinite;
        }

        .el-arrow-particle-2 {
          animation: elParticleTravel 2s ease-in-out infinite 0.5s;
        }
      `}</style>

      <svg
        viewBox="0 0 1000 560"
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
          {/* Cyan to Green Vibrant Neon Gradient */}
          <linearGradient id="el-cyan-green" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D2D4" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Green to Cyan Directional Gradient */}
          <linearGradient id="el-green-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00D2D4" />
          </linearGradient>

          {/* Arrow Flow Gradient */}
          <linearGradient id="el-arrow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#67C84A" />
            <stop offset="100%" stopColor="#00E5FF" />
          </linearGradient>

          {/* Golden Yellow to Green Gradient */}
          <linearGradient id="el-yellow-green" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#67C84A" />
          </linearGradient>

          {/* Bottom Ribbon Pill Background Gradient */}
          <linearGradient id="el-pill-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#081832" />
            <stop offset="50%" stopColor="#051226" />
            <stop offset="100%" stopColor="#081832" />
          </linearGradient>

          {/* Badge Inner Radial Glow */}
          <radialGradient id="el-badge-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(103, 200, 74, 0.22)" />
            <stop offset="70%" stopColor="rgba(0, 210, 212, 0.08)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          {/* Neon Glow Drop Shadows */}
          <filter id="el-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#00D2D4" floodOpacity="0.6" />
          </filter>

          <filter id="el-glow-green" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#67C84A" floodOpacity="0.65" />
          </filter>

          <filter id="el-panel-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="#000000" floodOpacity="0.5" />
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="rgba(0, 210, 212, 0.25)" />
          </filter>
        </defs>

        {/* Ambient Neon Aura Fields in Background */}
        <ellipse cx="230" cy="260" rx="130" ry="110" fill="rgba(103, 200, 74, 0.08)" filter="blur(40px)" />
        <ellipse cx="512" cy="240" rx="180" ry="140" fill="rgba(0, 210, 212, 0.1)" filter="blur(45px)" />
        <ellipse cx="805" cy="260" rx="130" ry="110" fill="rgba(103, 200, 74, 0.08)" filter="blur(40px)" />

        {/* ========================================================================= */}
        {/* 01. STAGE 1 (LEFT): RAW COURSEWARE & DIGITAL LEARNING ASSETS              */}
        {/* ========================================================================= */}
        <g filter="url(#el-panel-shadow)">
          {/* Back Sheet 3 */}
          <path
            d="M 160 195 A 12 12 0 0 1 172 183 L 260 183 L 278 201 L 278 335 A 12 12 0 0 1 266 347 L 172 347 A 12 12 0 0 1 160 335 Z"
            fill="#061224"
            stroke="#67C84A"
            strokeWidth="1.8"
            strokeOpacity="0.45"
          />

          {/* Middle Sheet 2 */}
          <path
            d="M 170 185 A 12 12 0 0 1 182 173 L 270 173 L 288 191 L 288 340 A 12 12 0 0 1 276 352 L 182 352 A 12 12 0 0 1 170 340 Z"
            fill="#07152b"
            stroke="#00D2D4"
            strokeWidth="1.8"
            strokeOpacity="0.65"
          />

          {/* Front Primary Sheet 1 */}
          <path
            d="M 180 175 A 14 14 0 0 1 194 161 L 278 161 L 302 185 L 302 345 A 14 14 0 0 1 288 359 L 194 359 A 14 14 0 0 1 180 345 Z"
            fill="#081832"
            stroke="url(#el-cyan-green)"
            strokeWidth="2.4"
          />

          {/* Top-Right Folded Dog-Ear Corner Triangle */}
          <path
            d="M 278 161 L 278 185 L 302 185 Z"
            fill="#0e2345"
            stroke="#00D2D4"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Inside Content: Horizontal Text Skeleton Bars */}
          <line x1="198" y1="184" x2="246" y2="184" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="198" y1="195" x2="236" y2="195" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <line x1="198" y1="206" x2="228" y2="206" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="198" y1="217" x2="242" y2="217" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="198" y1="228" x2="224" y2="228" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="198" y1="239" x2="238" y2="239" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />

          {/* Inside Content: Video Play Badge (Upper-Right) */}
          <circle cx="270" cy="214" r="15" stroke="#00D2D4" strokeWidth="2" fill="rgba(0, 210, 212, 0.12)" />
          <polygon points="266,207 277,214 266,221" fill="#67C84A" />

          {/* Inside Content: Image Thumbnail Placeholder (Lower-Right) */}
          <rect x="248" y="246" width="44" height="34" rx="6" stroke="#00D2D4" strokeWidth="1.6" fill="rgba(0, 210, 212, 0.08)" />
          {/* Sun */}
          <circle cx="280" cy="254" r="3" fill="#FBBF24" />
          {/* Mountains */}
          <path d="M 252 274 L 262 262 L 272 274 Z" fill="none" stroke="#67C84A" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M 268 274 L 278 264 L 288 274 Z" fill="none" stroke="#00D2D4" strokeWidth="1.4" strokeLinejoin="round" />

          {/* Inside Content: Open Learning Book Icon (Bottom-Center) */}
          <path
            d="M 218 300 Q 229 295 240 300 Q 251 295 262 300 L 262 318 Q 251 313 240 318 Q 229 313 218 318 Z"
            stroke="#67C84A"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Book Spine */}
          <line x1="240" y1="300" x2="240" y2="318" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* ========================================================================= */}
        {/* 02. TRANSITION CHEVRON 1: FROM CONTENT TO PRODUCTION WORKSTATION          */}
        {/* ========================================================================= */}
        <g className="el-arrow-left">
          {/* Glowing Chevron Flow Marker */}
          <path
            d="M 334 246 L 348 260 L 334 274"
            fill="none"
            stroke="url(#el-arrow-grad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* ========================================================================= */}
        {/* 03. STAGE 2 (CENTER): INTERACTIVE PRODUCTION WORKSTATION & CAPABILITIES   */}
        {/* ========================================================================= */}
        {/* Semicircular Radial Ray Connectors */}
        <g className="el-ray-anim">
          <line x1="360" y1="204" x2="435" y2="225" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
          <line x1="414" y1="130" x2="465" y2="188" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
          <line x1="482" y1="88" x2="495" y2="175" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
          <line x1="582" y1="92" x2="560" y2="175" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
          <line x1="656" y1="138" x2="600" y2="190" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
          <line x1="698" y1="206" x2="628" y2="230" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.2" />
        </g>

        {/* Top Radiating Sparks over Center Laptop */}
        <g className="el-spark-glow">
          <line x1="512" y1="168" x2="512" y2="148" stroke="#67C84A" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="495" y1="172" x2="483" y2="155" stroke="#67C84A" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="529" y1="172" x2="541" y2="155" stroke="#67C84A" strokeWidth="2.4" strokeLinecap="round" />
        </g>

        {/* 6 Semicircular Floating Capability Badges */}
        {/* Badge 1: 3D Modular Cube (Bottom-Left) */}
        <g className="el-badge-float-1" filter="url(#el-glow-green)">
          <circle cx="360" cy="204" r="21" stroke="#67C84A" strokeWidth="2.2" fill="#07152b" />
          <path
            d="M 360 193 L 370 199 L 370 210 L 360 216 L 350 210 L 350 199 Z M 360 193 L 360 216 M 350 199 L 360 205 L 370 199"
            fill="none"
            stroke="#67C84A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Badge 2: LXD Graduation Cap (Mid-Left) */}
        <g className="el-badge-float-2" filter="url(#el-glow-cyan)">
          <circle cx="414" cy="130" r="21" stroke="#00D2D4" strokeWidth="2.2" fill="#07152b" />
          {/* Cap Diamond */}
          <polygon points="414,120 426,126 414,132 402,126" stroke="#00D2D4" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
          {/* Cap Base */}
          <path d="M 406 128 L 406 135 C 406 138 422 138 422 135 L 422 128" stroke="#00D2D4" strokeWidth="1.5" fill="none" />
          {/* Tassel */}
          <path d="M 426 126 L 427 136" stroke="#67C84A" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* Badge 3: Analytics & Growth Curve (Top-Left) */}
        <g className="el-badge-float-3" filter="url(#el-panel-shadow)">
          <circle cx="482" cy="88" r="22" stroke="url(#el-cyan-green)" strokeWidth="2.4" fill="#07152b" />
          {/* Bars */}
          <rect x="471" y="94" width="3.5" height="7" rx="1" fill="#67C84A" />
          <rect x="476" y="90" width="3.5" height="11" rx="1" fill="#67C84A" />
          <rect x="481" y="86" width="3.5" height="15" rx="1" fill="#67C84A" />
          <rect x="486" y="81" width="3.5" height="20" rx="1" fill="#67C84A" />
          {/* Trend Line */}
          <path d="M 470 95 L 477 87 L 483 90 L 493 78" fill="none" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 487 78 L 493 78 L 493 84" fill="none" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Badge 4: Flowchart / Topology (Top-Right) */}
        <g className="el-badge-float-2" filter="url(#el-glow-cyan)">
          <circle cx="582" cy="92" r="22" stroke="#00D2D4" strokeWidth="2.4" fill="#07152b" />
          <rect x="578" y="79" width="8" height="6" rx="1.5" fill="none" stroke="#00D2D4" strokeWidth="1.4" />
          <rect x="570" y="96" width="8" height="6" rx="1.5" fill="none" stroke="#00D2D4" strokeWidth="1.4" />
          <rect x="586" y="96" width="8" height="6" rx="1.5" fill="none" stroke="#00D2D4" strokeWidth="1.4" />
          <path d="M 582 85 L 582 91 L 574 91 L 574 96 M 582 91 L 590 91 L 590 96" stroke="#00D2D4" strokeWidth="1.3" fill="none" />
        </g>

        {/* Badge 5: VR Headset / Immersive Simulation (Mid-Right) */}
        <g className="el-badge-float-1" filter="url(#el-glow-cyan)">
          <circle cx="656" cy="138" r="21" stroke="#00D2D4" strokeWidth="2.2" fill="#07152b" />
          <rect x="643" y="132" width="26" height="12" rx="4" fill="none" stroke="#00D2D4" strokeWidth="1.6" />
          <line x1="640" y1="138" x2="643" y2="138" stroke="#00D2D4" strokeWidth="1.5" />
          <line x1="669" y1="138" x2="672" y2="138" stroke="#00D2D4" strokeWidth="1.5" />
          <path d="M 653 144 C 654 141 658 141 659 144" stroke="#00D2D4" strokeWidth="1.4" fill="none" />
        </g>

        {/* Badge 6: Mobile Smartphone / Microlearning (Bottom-Right) */}
        <g className="el-badge-float-3" filter="url(#el-glow-green)">
          <circle cx="698" cy="206" r="21" stroke="#67C84A" strokeWidth="2.2" fill="#07152b" />
          <rect x="691" y="195" width="14" height="22" rx="3" fill="none" stroke="#67C84A" strokeWidth="1.5" />
          <circle cx="698" cy="213" r="1.2" fill="#67C84A" />
          <line x1="694" y1="198" x2="702" y2="198" stroke="#67C84A" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Central Laptop / Media Player Workstation */}
        <g filter="url(#el-panel-shadow)">
          {/* Screen Frame */}
          <rect
            x="396"
            y="180"
            width="232"
            height="152"
            rx="14"
            fill="#07142a"
            stroke="url(#el-cyan-green)"
            strokeWidth="2.4"
          />

          {/* Titlebar Dots */}
          <circle cx="414" cy="194" r="2.8" fill="#67C84A" />
          <circle cx="423" cy="194" r="2.8" fill="#00D2D4" />
          <circle cx="432" cy="194" r="2.8" fill="#ffffff" />
          {/* Titlebar Divider Line */}
          <line x1="396" y1="202" x2="628" y2="202" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* Central Big Glowing Play Button */}
          <circle cx="506" cy="250" r="28" stroke="#67C84A" strokeWidth="2.8" fill="rgba(103, 200, 74, 0.12)" />
          <polygon points="500,238 520,250 500,262" fill="#67C84A" />

          {/* Right Video Playlist Items */}
          <circle cx="568" cy="238" r="2.5" fill="#00D2D4" />
          <line x1="576" y1="238" x2="606" y2="238" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

          <circle cx="568" cy="250" r="2.5" fill="#00D2D4" />
          <line x1="576" y1="250" x2="606" y2="250" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

          <circle cx="568" cy="262" r="2.5" fill="#00D2D4" />
          <line x1="576" y1="262" x2="606" y2="262" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

          {/* Video Scrubber Progress Track */}
          <line x1="424" y1="298" x2="600" y2="298" stroke="rgba(255, 255, 255, 0.18)" strokeWidth="3" strokeLinecap="round" />
          <line x1="424" y1="298" x2="500" y2="298" stroke="#00D2D4" strokeWidth="3" strokeLinecap="round" />
          {/* Scrubber Knob */}
          <circle cx="500" cy="298" r="5.5" fill="#67C84A" stroke="#ffffff" strokeWidth="1.8" className="el-scrub-pulse" />

          {/* Laptop Base / Ergonomic Keyboard Deck */}
          <path
            d="M 368 332 L 656 332 L 634 346 A 8 8 0 0 1 626 350 L 398 350 A 8 8 0 0 1 390 346 Z"
            fill="#050e1f"
            stroke="#00D2D4"
            strokeWidth="2.2"
          />
          {/* Trackpad Notch */}
          <line x1="492" y1="337" x2="532" y2="337" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* ========================================================================= */}
        {/* 04. TRANSITION CHEVRON 2: FROM WORKSTATION TO DELIVERY DASHBOARD          */}
        {/* ========================================================================= */}
        <g className="el-arrow-right">
          {/* Glowing Chevron Flow Marker */}
          <path
            d="M 686 246 L 700 260 L 686 274"
            fill="none"
            stroke="url(#el-arrow-grad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* ========================================================================= */}
        {/* 05. STAGE 3 (RIGHT): LMS & COURSEWARE DELIVERY DASHBOARD                  */}
        {/* ========================================================================= */}
        <g filter="url(#el-panel-shadow)">
          {/* Dashboard Window Frame */}
          <rect
            x="728"
            y="184"
            width="154"
            height="152"
            rx="14"
            fill="#07142a"
            stroke="url(#el-cyan-green)"
            strokeWidth="2.4"
          />

          {/* Titlebar Window Dots */}
          <circle cx="742" cy="196" r="2.5" fill="#67C84A" />
          <circle cx="750" cy="196" r="2.5" fill="#00D2D4" />
          <circle cx="758" cy="196" r="2.5" fill="#ffffff" />
          {/* Titlebar Line */}
          <line x1="728" y1="204" x2="882" y2="204" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* Upper-Left Analytics Chart */}
          <rect x="742" y="244" width="6" height="14" rx="1.5" fill="#67C84A" />
          <rect x="751" y="238" width="6" height="20" rx="1.5" fill="#67C84A" />
          <rect x="760" y="230" width="6" height="28" rx="1.5" fill="#67C84A" />
          <rect x="769" y="222" width="6" height="36" rx="1.5" fill="#67C84A" />
          {/* Growth Curve */}
          <path d="M 744 240 L 753 232 L 762 226 L 773 216" fill="none" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 767 216 L 773 216 L 773 222" fill="none" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Upper-Right Progress Donut & Check */}
          <circle cx="844" cy="235" r="16" stroke="rgba(255,255,255,0.15)" strokeWidth="3.5" fill="none" />
          <path d="M 844 219 A 16 16 0 1 1 832 245" stroke="#FBBF24" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 839 235 L 843 239 L 850 231" stroke="#67C84A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

          {/* Lower-Left Checklist Rows */}
          {/* Row 1 */}
          <rect x="742" y="270" width="10" height="10" rx="2.5" stroke="#67C84A" strokeWidth="1.4" fill="none" />
          <path d="M 744 275 L 746 277 L 750 273" stroke="#67C84A" strokeWidth="1.5" fill="none" />
          <line x1="758" y1="273" x2="794" y2="273" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="758" y1="279" x2="784" y2="279" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />

          {/* Row 2 */}
          <rect x="742" y="288" width="10" height="10" rx="2.5" stroke="#67C84A" strokeWidth="1.4" fill="none" />
          <path d="M 744 293 L 746 295 L 750 291" stroke="#67C84A" strokeWidth="1.5" fill="none" />
          <line x1="758" y1="291" x2="794" y2="291" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="758" y1="297" x2="784" y2="297" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />

          {/* Lower-Right Achievement Medal with Ribbon */}
          <circle cx="846" cy="284" r="14" stroke="#FBBF24" strokeWidth="1.8" fill="none" />
          {/* Star */}
          <polygon
            points="846,276 848,281 853,281 849,284 851,289 846,286 841,289 843,284 839,281 844,281"
            fill="#FBBF24"
          />
          {/* Ribbon Tail */}
          <path
            d="M 840 295 L 838 312 L 846 307 L 854 312 L 852 295"
            stroke="#FBBF24"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="none"
          />
        </g>

        {/* ========================================================================= */}
        {/* VERTICAL CORRELATION FLOW ARROWS (LINKING UPPER STATIONS WITH LOWER PILL) */}
        {/* ========================================================================= */}
        {/* Left Arrow: From Stage 01 UP to Document Stack */}
        <g className="el-vertical-arrow-up">
          <line
            x1="235"
            y1="438"
            x2="235"
            y2="368"
            stroke="#67C84A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 228 376 L 235 364 L 242 376"
            fill="#67C84A"
            stroke="#67C84A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* Center Arrow: From Laptop Base DOWN to Stage 02 */}
        <g className="el-vertical-arrow-down">
          <line
            x1="512"
            y1="354"
            x2="512"
            y2="426"
            stroke="#67C84A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 505 418 L 512 430 L 519 418"
            fill="#67C84A"
            stroke="#67C84A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* Right Arrow: From Stage 03 UP to Delivery Dashboard */}
        <g className="el-vertical-arrow-up">
          <line
            x1="805"
            y1="438"
            x2="805"
            y2="348"
            stroke="#67C84A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 798 356 L 805 344 L 812 356"
            fill="#67C84A"
            stroke="#67C84A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* ========================================================================= */}
        {/* 06. PERFECTLY ALIGNED & ENHANCED BOTTOM STAGE PROGRESSION RIBBON PILL     */}
        {/* Left edge (160) aligns with Document stack; Right edge (882) with LMS     */}
        {/* ========================================================================= */}
        <g className="el-bottom-pill-wrap" filter="url(#el-panel-shadow)">
          {/* Main Capsule Pill Body (Aligned 722x90 from x=160 to x=882) */}
          <rect
            x="160"
            y="440"
            width="722"
            height="90"
            rx="45"
            fill="url(#el-pill-bg)"
            stroke="url(#el-cyan-green)"
            strokeWidth="2.2"
          />
          {/* Subtle Inner Glass Horizon Line */}
          <rect
            x="162"
            y="442"
            width="718"
            height="86"
            rx="43"
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1"
          />

          {/* ----------------- STAGE 1: Create Learning ----------------- */}
          <g>
            {/* Enlarged Badge (54x54) with Glowing Radial Interior */}
            <rect
              x="180"
              y="458"
              width="54"
              height="54"
              rx="15"
              stroke="#67C84A"
              strokeWidth="2.2"
              fill="url(#el-badge-glow)"
            />
            {/* Open Learning Book Vector Icon */}
            <path
              d="M 193 480 Q 200 475 207 479 Q 214 475 221 480 L 221 496 Q 214 491 207 495 Q 200 491 193 496 Z"
              stroke="#67C84A"
              strokeWidth="2.4"
              fill="rgba(103, 200, 74, 0.12)"
              strokeLinejoin="round"
            />
            <line x1="207" y1="479" x2="207" y2="495" stroke="#67C84A" strokeWidth="2.2" strokeLinecap="round" />
            {/* Page Highlights */}
            <line x1="196" y1="485" x2="203" y2="485" stroke="#00D2D4" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="211" y1="485" x2="218" y2="485" stroke="#00D2D4" strokeWidth="1.4" strokeLinecap="round" />

            {/* Stage Eyebrow Pill */}
            <text
              x="246"
              y="472"
              fill="#00D2D4"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
              letterSpacing="0.8px"
            >
              STAGE 01
            </text>

            {/* Clean Uncongested Headline Typography */}
            <text
              x="246"
              y="490"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.2px"
            >
              Create
            </text>
            <text
              x="246"
              y="507"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.2px"
            >
              Learning
            </text>
          </g>

          {/* Glowing Animated Transition Arrow 1 */}
          <g>
            <path
              d="M 356 485 L 380 485 M 374 480 L 380 485 L 374 490"
              fill="none"
              stroke="url(#el-arrow-grad)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="366" cy="485" r="2.5" fill="#00E5FF" className="el-arrow-particle-1" />
          </g>

          {/* ----------------- STAGE 2: Transform & Enhance ----------------- */}
          <g>
            {/* Enlarged Badge (54x54) */}
            <rect
              x="420"
              y="458"
              width="54"
              height="54"
              rx="15"
              stroke="#67C84A"
              strokeWidth="2.2"
              fill="url(#el-badge-glow)"
            />
            {/* Cog / Gear Vector Icon with Planetary Core */}
            <circle cx="447" cy="485" r="8" stroke="#67C84A" strokeWidth="2.2" fill="none" />
            <circle cx="447" cy="485" r="2.8" fill="#00D2D4" />
            {/* 8 Gear Teeth */}
            <path
              d="M 447 472 L 447 475 M 447 495 L 447 498 M 434 485 L 437 485 M 457 485 L 460 485 M 438 476 L 440 478 M 454 492 L 456 494 M 438 494 L 440 492 M 454 478 L 456 476"
              stroke="#67C84A"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Stage Eyebrow Pill */}
            <text
              x="486"
              y="472"
              fill="#00D2D4"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
              letterSpacing="0.8px"
            >
              STAGE 02
            </text>

            {/* Clean Uncongested Headline Typography */}
            <text
              x="486"
              y="490"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.2px"
            >
              Transform
            </text>
            <text
              x="486"
              y="507"
              fill="#ffffff"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.2px"
            >
              &amp; Enhance
            </text>
          </g>

          {/* Glowing Animated Transition Arrow 2 */}
          <g>
            <path
              d="M 622 485 L 646 485 M 640 480 L 646 485 L 640 490"
              fill="none"
              stroke="url(#el-arrow-grad)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="632" cy="485" r="2.5" fill="#00E5FF" className="el-arrow-particle-2" />
          </g>

          {/* ----------------- STAGE 3: Deliver Engaging Experiences ----------------- */}
          <g>
            {/* Enlarged Badge (54x54) */}
            <rect
              x="692"
              y="458"
              width="54"
              height="54"
              rx="15"
              stroke="#67C84A"
              strokeWidth="2.2"
              fill="url(#el-badge-glow)"
            />
            {/* High-Tech Rocket Ship Vector with Dual Thrust Flames */}
            <path
              d="M 721 472 C 721 472 732 475 733 486 L 723 496 C 712 497 710 486 710 486 Z"
              stroke="#67C84A"
              strokeWidth="2.2"
              fill="rgba(103, 200, 74, 0.12)"
              strokeLinejoin="round"
            />
            {/* Porthole */}
            <circle cx="723" cy="483" r="2.2" fill="#00D2D4" />
            {/* Left & Right Fins */}
            <path d="M 712 494 L 707 498" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
            <path d="M 721 503 L 725 508" stroke="#67C84A" strokeWidth="2" strokeLinecap="round" />
            {/* Dynamic Thrust Flame Rays */}
            <path d="M 713 499 L 708 504 M 716 502 L 713 508" stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" />

            {/* Stage Eyebrow Pill */}
            <text
              x="756"
              y="472"
              fill="#00D2D4"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="Inter, sans-serif"
              letterSpacing="0.8px"
            >
              STAGE 03
            </text>

            {/* Clean Uncongested Headline Typography */}
            <text
              x="756"
              y="490"
              fill="#ffffff"
              fontSize="12.5"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.2px"
            >
              Deliver Engaging
            </text>
            <text
              x="756"
              y="507"
              fill="#ffffff"
              fontSize="12.5"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              letterSpacing="-0.2px"
            >
              Experiences
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default ElearningMediaHeroGraphic;
